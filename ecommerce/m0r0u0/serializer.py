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
    class Meta:
        model=Product

        fields="__all__"

class CartSerializer(serializers.ModelSerializer):
    product = ProductSerializer(source='name', read_only=True)
    class Meta:
        model=Cart

        fields=["id","user","product","quantity"]       
