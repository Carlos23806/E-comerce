// Función para obtener el token CSRF
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// Función para actualizar un item del carrito
function updateCartItem(input) {
    const itemId = input.name.split('-')[1];
    const quantity = input.value;
    const csrfToken = getCookie('csrftoken');
    
    input.parentElement.classList.add('updating');
    
    fetch('/cart/update/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken,
        },
        body: JSON.stringify({
            item_id: itemId,
            quantity: quantity
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            const itemTotal = input.closest('.item-details').querySelector('.total');
            const cartTotal = document.querySelector('.cart-total h3');
            itemTotal.textContent = `Total: $${data.item_total}`; 
            cartTotal.textContent = `Total: $${data.cart_total}`; 
            const formattedItemTotal = new Intl.NumberFormat('es-CO').format(data.item_total);
            const formattedCartTotal = new Intl.NumberFormat('es-CO').format(data.cart_total);
            itemTotal.textContent = `Total: $${formattedItemTotal} COP`;
            cartTotal.textContent = `Total: $${formattedCartTotal} COP`;
        }
    })
    .finally(() => {
        input.parentElement.classList.remove('updating');
    });
}

// Función para mostrar mensajes en el modal
function showModalMessage(message, type) {
    const modalMessage = document.getElementById('modalMessage');
    modalMessage.textContent = message;
    modalMessage.className = type;
    modalMessage.style.display = 'block';
}

// Función para procesar el checkout
async function processCheckout() {
    const confirmButton = document.getElementById('confirmCheckout');
    const cancelButton = document.getElementById('cancelCheckout');
    
    try {
        confirmButton.disabled = true;
        cancelButton.disabled = true;
        showModalMessage('Procesando tu compra...', 'info');

        const csrfToken = getCookie('csrftoken');
        const response = await fetch('/cart/checkout/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrfToken,
            },
        });

        const data = await response.json();
        
        if (data.success) {
            showModalMessage('¡Compra realizada con éxito!', 'success');
            setTimeout(() => {
                window.location.href = '/';  
            }, 2000);
        } else {
            showModalMessage(data.message || 'Error al procesar la compra', 'error');
            confirmButton.disabled = false;
            cancelButton.disabled = false;
        }
    } catch (error) {
        console.error('Error:', error);
        showModalMessage('Ha ocurrido un error al procesar la compra', 'error');
        confirmButton.disabled = false;
        cancelButton.disabled = false;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const quantityInputs = document.querySelectorAll('.quantity-control input');
    quantityInputs.forEach(input => {
        input.addEventListener('change', () => updateCartItem(input));
    });

    // Elementos del modal
    const checkoutBtn = document.querySelector('.checkout-btn');
    const modal = document.getElementById('confirmationModal');
    const closeModalBtn = document.querySelector('.close');
    const confirmCheckoutBtn = document.getElementById('confirmCheckout');
    const cancelCheckoutBtn = document.getElementById('cancelCheckout');

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            modal.style.display = 'block';
            document.getElementById('modalMessage').style.display = 'none';
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if (cancelCheckoutBtn) {
        cancelCheckoutBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if (confirmCheckoutBtn) {
        confirmCheckoutBtn.addEventListener('click', processCheckout);
    }

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });


    quantityInputs.forEach(input => {
        input.addEventListener('input', function() {
            const max = parseInt(this.getAttribute('max'));
            const value = parseInt(this.value);
            
            if (value > max) {
                this.value = max;
                alert(`Solo hay ${max} unidades disponibles`);  
            } else if (value < 1) {
                this.value = 1;
            }
        });
    });
});
