from django.contrib.auth import authenticate
from rest_framework.views import APIView
from django.views import View
from django.shortcuts import render,get_object_or_404
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .serializer import RegisterSerializer, LoginSerializer,ProductSerializer,CartSerializer
from .models import Product,Cart
from rest_framework_simplejwt.tokens import RefreshToken

from rest_framework.pagination import PageNumberPagination

import stripe
from django.conf import settings

stripe.api_key = settings.STRIPE_SECRET_KEY



class HomeAPI(APIView):
    def get(self, request):
        return Response({"message": "welcome to the m0r0u0"})


class RegisterAPI(APIView):
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()

            # Create JWT tokens for new user
            refresh = RefreshToken.for_user(user)

            return Response({
                "message": "You have registered successfully",
                "user": serializer.data,
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginAPI(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data["username"]
            password = serializer.validated_data["password"]
            user = authenticate(username=username, password=password)

            if user is not None:
                refresh = RefreshToken.for_user(user)
                return Response({
                    "message": "You are logged in successfully",
                    "refresh": str(refresh),
                    "access": str(refresh.access_token),
                }, status=status.HTTP_200_OK)
            return Response({
                "message": "Invalid credentials"
            }, status=status.HTTP_401_UNAUTHORIZED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogoutAPI(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            refresh_token = request.data.get("refresh")
            if refresh_token is None:
                return Response({"message": "Refresh token required"}, status=status.HTTP_400_BAD_REQUEST)

            from rest_framework_simplejwt.tokens import RefreshToken
            token = RefreshToken(refresh_token)
            token.blacklist()  # Optional, if you enable blacklisting

            return Response({"message": "Logged out successfully"}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        


    
class CreateCheckoutSessionAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        product_id = kwargs.get("pk")
        line_items = []

        # BUY SINGLE PRODUCT
        if product_id:
            try:
                product = Product.objects.get(id=product_id)
            except Product.DoesNotExist:
                return Response({"error": "Product not found"}, status=404)

            line_items.append({
                "price_data": {
                    "currency": "usd",
                    "product_data": {"name": product.name},
                    "unit_amount": int(float(product.price) * 100),
                },
                "quantity": 1,
            })

        # BUY ALL FROM CART
        else:
            cart_items = Cart.objects.filter(user=request.user)
            if not cart_items.exists():
                return Response({"error": "Cart is empty"}, status=400)

            for item in cart_items:
                line_items.append({
                    "price_data": {
                        "currency": "inr",
                        "product_data": {"name": item.product.name},
                        "unit_amount": int(float(item.product.price) * 100),
                    },
                    "quantity": item.quantity,
                })

        try:
            session = stripe.checkout.Session.create(
            payment_method_types=["card"],
            line_items=line_items,
            mode="payment",
            success_url="http://localhost:3000/success",
            cancel_url="http://localhost:3000/cancel",
             )

            
        except stripe.error.StripeError as e:
         print("STRIPE ERROR:", e.user_message)
         return Response(
        {"error": e.user_message},
        status=400
    )


        return Response({"url": session.url})


    
    
class SuccessView(View):
    def get(self, request):
        return render(request, "success.html")

class CancelView(View):
    def get(self, request):
        return render(request, "cancel.html")
    

class ProductListAPI(APIView):
    def get(self, request):
        products = Product.objects.all().order_by('id')
        paginator = PageNumberPagination()
        paginator.page_size = 5  # Optional: override global PAGE_SIZE
        paginated_products = paginator.paginate_queryset(products, request)
        serializer = ProductSerializer(paginated_products, many=True, context={'request': request})
        return paginator.get_paginated_response(serializer.data)
  
    


class CartListCreateAPI(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        print("Current user:", request.user)
        cart_items = Cart.objects.filter(user=request.user)
        print("Found cart items:", cart_items)
        serializer = CartSerializer(cart_items, many=True,context={'request':request})
        return Response(serializer.data)

    def post(self, request):
        # Get raw data first
        product_id = request.data.get("product_id")
        quantity_raw = request.data.get("quantity", 1)
        
        # Check if product_id exists
        if not product_id:
            return Response({
                "error": "product_id is required"
            }, status=status.HTTP_400_BAD_REQUEST)

        # Convert to integers with error handling
        try:
            product_id = int(product_id)
            quantity = int(quantity_raw)
        except (ValueError, TypeError):
            return Response({
                "error": "Invalid product_id or quantity format"
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Validate quantity is positive
        if quantity <= 0:
            return Response({
                "error": "Quantity must be positive"
            }, status=status.HTTP_400_BAD_REQUEST)

        # Check if product exists
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({
                "error": "Invalid product_id"
            }, status=status.HTTP_400_BAD_REQUEST)

        # Create or update cart item
        cart_item, created = Cart.objects.get_or_create(
            user=request.user,
            product=product,
            defaults={'quantity': quantity}
        )
        
        if not created:
            cart_item.quantity += quantity
            cart_item.save()

        serializer = CartSerializer(cart_item,context={'request':request})
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class CartDetailsAPI(APIView):
    permission_classes = [IsAuthenticated]
    
    def delete(self, request, pk):
        cart_item = get_object_or_404(Cart, pk=pk, user=request.user)
        cart_item.delete()
        return Response({
            "message": "Item removed from cart"
        }, status=status.HTTP_204_NO_CONTENT)    


# Create your views here.
