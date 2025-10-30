from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import RegisterAPI, LoginAPI, LogoutAPI, HomeAPI,CreateCheckoutSessionAPIView,SuccessView,CancelView

urlpatterns = [
    path('', HomeAPI.as_view()),
    path('register/', RegisterAPI.as_view()),
    path('login/', LoginAPI.as_view()),
    path('logout/', LogoutAPI.as_view()),
    path('buy/<int:pk>/', CreateCheckoutSessionAPIView.as_view(), name='buy-now'),
    path('success/', SuccessView.as_view(), name='success'),
    path('cancel/', CancelView.as_view(), name='cancel'),

    # SimpleJWT built-in endpoints
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

