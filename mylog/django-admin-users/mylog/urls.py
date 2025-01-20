Sure, here's the contents for the file: /django-admin-users/django-admin-users/mylog/urls.py

from django.urls import path
from .views import UserListView, UserDetailView, UserUpdateView, UserDeleteView

app_name = 'mylog'

urlpatterns = [
    path('admin/users/', UserListView.as_view(), name='user_list'),
    path('admin/users/<int:pk>/', UserDetailView.as_view(), name='user_detail'),
    path('admin/users/<int:pk>/edit/', UserUpdateView.as_view(), name='user_edit'),
    path('admin/users/<int:pk>/delete/', UserDeleteView.as_view(), name='user_delete'),
]