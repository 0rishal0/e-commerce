from django.db import models
from django.contrib.auth.models import User


class Product(models.Model):
    name=models.CharField(max_length=100)
    description=models.TextField(blank=True)
    image=models.ImageField(upload_to='products/')
    price=models.IntegerField(default=0)
    quantity=models.IntegerField(default=0)



    def __str__(self):
        return self.name
    

class Cart(models.Model):
       user=models.ForeignKey(User,on_delete=models.CASCADE)
       product=models.ForeignKey(Product,on_delete=models.CASCADE)
       quantity=models.IntegerField(default=1)

       def __str__(self):
            return f'{self.product.name} ({self.quantity})' 


# Create your models here.
