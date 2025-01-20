from django.contrib import admin
from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils.html import format_html
from .models import Product

User = get_user_model()

class UserAdmin(admin.ModelAdmin):
    list_display = ('username', 'email', 'name', 'last_name', 'view_products_link')
    search_fields = ('username',)

    def view_products_link(self, obj):
        url = reverse('mylog:user_products', args=[obj.username])
        return format_html('<a href="{}">View Products</a>', url)

    view_products_link.short_description = 'Products'

admin.site.register(User, UserAdmin)