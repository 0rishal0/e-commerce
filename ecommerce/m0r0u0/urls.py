from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import RegisterAPI, LoginAPI, LogoutAPI, HomeAPI,CreateCheckoutSessionAPIView,SuccessView,CancelView,ProductListAPI,CartListCreateAPI,CartDetailsAPI

urlpatterns = [
    path('', HomeAPI.as_view()),
    path('register/', RegisterAPI.as_view(),name='register'),
    path('login/', LoginAPI.as_view(),name='login'),
    path('logout/', LogoutAPI.as_view(),name='logout'),
    path('products/',ProductListAPI.as_view(),name='products'),
    path('cart/',CartListCreateAPI.as_view(),name='cart'),
    path('removeitem/<int:pk>/',CartDetailsAPI.as_view(),name="remove item"),
    path('buy/<int:pk>/', CreateCheckoutSessionAPIView.as_view(), name='buy-now'),
    path('buy/buy-all/',CreateCheckoutSessionAPIView.as_view(),name="buy-all"),
    path('success/', SuccessView.as_view(), name='success'),
    path('cancel/', CancelView.as_view(), name='cancel'),

    # SimpleJWT built-in endpoints
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

