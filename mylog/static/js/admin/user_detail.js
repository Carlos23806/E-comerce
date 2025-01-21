document.addEventListener('DOMContentLoaded', function() {
    // Formulario de edición de usuario
    const userForm = document.querySelector('form[method="POST"]');
    if (userForm) {
        userForm.addEventListener('submit', function(e) {
            const password = document.querySelector('input[name="password"]');
            const username = document.querySelector('input[name="username"]');
            
            if (username && username.value.trim() === '') {
                e.preventDefault();
                alert('El nombre de usuario no puede estar vacío');
                return;
            }
            
            // Si hay contraseña, verificar que tenga al menos 8 caracteres
            if (password && password.value !== '' && password.value.length < 8) {
                e.preventDefault();
                alert('La contraseña debe tener al menos 8 caracteres');
                return;
            }
        });
    }

    // Preview de imagen
    const imgInput = document.querySelector('input[type="file"]');
    const previewImg = document.querySelector('.user-form img');
    
    if (imgInput && previewImg) {
        imgInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewImg.src = e.target.result;
                }
                reader.readAsDataURL(file);
            }
        });
    }
});