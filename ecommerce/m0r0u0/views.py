from django.contrib.auth import authenticate
from rest_framework.views import APIView
from django.views import View
from django.shortcuts import render
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .serializer import RegisterSerializer, LoginSerializer,ProductSerializer
from .models import Product
from rest_framework_simplejwt.tokens import RefreshToken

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
        

        
# --- API to create Stripe Checkout Session ---
class CreateCheckoutSessionAPIView(APIView):
    def post(self, request, *args, **kwargs):
        product_id = self.kwargs["pk"]
        product = Product.objects.get(id=product_id)

        session = stripe.checkout.Session.create(
            payment_method_types=["card"],
            line_items=[{
                "price_data": {
                    "currency": "usd",
                    "product_data": {
                        "name": product.name,
                    },
                    "unit_amount": product.price,
                },
                "quantity": 1,
            }],
            mode="payment",
            success_url="http://localhost:8000/success/",
            cancel_url="http://localhost:8000/cancel/",
        )
        return Response({"id": session.id})
    
    
class SuccessView(View):
    def get(self, request):
        return render(request, "success.html")

class CancelView(View):
    def get(self, request):
        return render(request, "cancel.html")
    

class ProductListAPI(APIView):
    def get(self, request):
        products = Product.objects.all()
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)   


# Create your views here.
