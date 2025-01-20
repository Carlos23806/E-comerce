# Django Admin Users

This project provides a Django admin section for managing registered users. It includes features for displaying user information, modifying or deleting users, and viewing their associated products.

## Features

- **User Management**: Admins can view a list of registered users with basic information.
- **Search Functionality**: Filter users by their username for easy management.
- **User Details**: View detailed information about a specific user, including their products.
- **Product Management**: If a user has no products, a message will indicate this.

## Project Structure

```
django-admin-users
├── mylog
│   ├── admin
│   │   ├── __init__.py
│   │   └── admin.py
│   ├── templates
│   │   └── admin
│   │       ├── user_list.html
│   │       └── user_detail.html
│   ├── static
│   │   └── admin
│   │       ├── css
│   │       │   └── custom_admin.css
│   │       └── js
│   │           └── admin.js
│   ├── forms.py
│   ├── models.py
│   ├── urls.py
│   └── views.py
├── manage.py
└── README.md
```

## Setup Instructions

1. Clone the repository.
2. Navigate to the project directory.
3. Install the required dependencies using `pip install -r requirements.txt`.
4. Run the migrations with `python manage.py migrate`.
5. Create a superuser with `python manage.py createsuperuser`.
6. Start the development server using `python manage.py runserver`.
7. Access the admin section at `http://127.0.0.1:8000/admin`.

## License

This project is licensed under the MIT License.