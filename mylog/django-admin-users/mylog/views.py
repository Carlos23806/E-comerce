Sure, here's the contents for the file: /django-admin-users/django-admin-users/mylog/views.py

from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import get_user_model
from django.contrib import messages
from .models import Product

User = get_user_model()

def user_list(request):
    users = User.objects.all()
    search_query = request.GET.get('search', '')
    if search_query:
        users = users.filter(username__icontains=search_query)
    return render(request, 'admin/user_list.html', {'users': users, 'search_query': search_query})

def user_detail(request, user_id):
    user = get_object_or_404(User, id=user_id)
    products = Product.objects.filter(user=user)
    return render(request, 'admin/user_detail.html', {'user': user, 'products': products})

def user_edit(request, user_id):
    user = get_object_or_404(User, id=user_id)
    if request.method == 'POST':
        user.username = request.POST.get('username')
        user.email = request.POST.get('email')
        user.first_name = request.POST.get('first_name')
        user.last_name = request.POST.get('last_name')
        user.save()
        messages.success(request, 'User updated successfully.')
        return redirect('user_detail', user_id=user.id)
    return render(request, 'admin/user_edit.html', {'user': user})

def user_delete(request, user_id):
    user = get_object_or_404(User, id=user_id)
    if request.method == 'POST':
        user.delete()
        messages.success(request, 'User deleted successfully.')
        return redirect('user_list')
    return render(request, 'admin/user_delete.html', {'user': user})