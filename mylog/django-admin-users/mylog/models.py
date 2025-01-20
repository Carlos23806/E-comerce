from django.db import models
from django.contrib.auth.models import AbstractUser
import os

class User(AbstractUser):
    name = models.CharField(max_length=100, default="Sin nombre")
    last_name = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    imgs = models.ImageField(upload_to='uploads/UserProfile/', blank=True, default='uploads/UserProfile/default_profile_picture.jpg')
    address = models.CharField(max_length=255, blank=True, null=True)

    def __str__(self):
        return self.username

    def products_count(self):
        return self.products.count()

class Product(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='products')
    name = models.CharField(max_length=150)
    description = models.TextField(max_length=2000)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.IntegerField()
    imgs = models.ImageField(upload_to='uploads/', blank=True, default="uploads/DProduct.webp")

    def __str__(self):
        return f"{self.name} - {self.user.username}"

    def delete(self, *args, **kwargs):
        if self.imgs:
            if os.path.isfile(self.imgs.path):
                os.remove(self.imgs.path)
        super().delete(*args, **kwargs)