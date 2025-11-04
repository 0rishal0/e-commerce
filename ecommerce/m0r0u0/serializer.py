from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Product,Cart


class RegisterSerializer(serializers.ModelSerializer):
    password=serializers.CharField(write_only=True)

    class Meta:
        model=User 
        fields = ["username","password","email"]

    def create(self, validated_data):
         user = User.objects.create_user(
            username=validated_data["username"],
            password=validated_data["password"],
            email=validated_data["email"]
            
        )
         return user
        

class LoginSerializer(serializers.Serializer):
    username=serializers.CharField()
    password=serializers.CharField()


class ProductSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    class Meta:
        model=Product

        fields=['id', 'name', 'description', 'image', 'price', 'quantity']

    def get_image(self, obj):
        request = self.context.get('request')
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        return None

class CartSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    class Meta:
        model=Cart

        fields=["id","user","product","quantity"]   
 
