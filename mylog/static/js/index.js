// Smooth scroll para el botón explorar
document.getElementById('exploreBtn').addEventListener('click', function() {
    const productSection = document.getElementById('productContainer');
    productSection.scrollIntoView({ behavior: 'smooth' });
});

// Búsqueda de productos
document.getElementById('productSearch').addEventListener('input', function(e) {
    const searchText = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        const title = card.querySelector('.title').textContent.toLowerCase();
        if (title.includes(searchText)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
});