Sure, here's the contents for the file: /django-admin-users/django-admin-users/mylog/forms.py

from django import forms
from .models import User

class UserForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ['username', 'email', 'name', 'last_name', 'address', 'imgs', 'role']
        widgets = {
            'password': forms.PasswordInput(),
        }