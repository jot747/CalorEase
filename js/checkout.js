let map, marker;
// Cart saved by restaurant.html; falls back to a sample cart if opened directly
const sampleCart = [
    { name: "Subway Club", price: 6.99, quantity: 1 },
    { name: "Tuna Sub", price: 7.49, quantity: 1 },
];
let cart = sampleCart;
try {
    const saved = JSON.parse(localStorage.getItem('calorease-cart'));
    if (Array.isArray(saved) && saved.length) cart = saved;
} catch (e) { /* use sample cart */ }
const totalPriceElement = document.getElementById("total-price");

// Initialize Leaflet map
function initMap() {
    map = L.map('map').setView([40.730610, -73.935242], 14);

    // Add OpenStreetMap tiles to the map
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    marker = L.marker([40.730610, -73.935242], {
        draggable: true
    }).addTo(map);

    // Listen for marker drag event
    marker.on('dragend', function() {
        const latLng = marker.getLatLng();
        geocodeLatLng(latLng);
    });

    // Listen for map click event
    map.on('click', function(e) {
        marker.setLatLng(e.latlng);
        geocodeLatLng(e.latlng);
    });
}

// Geocode the latitude and longitude to get the address
function geocodeLatLng(latLng) {
    const lat = latLng.lat;
    const lng = latLng.lng;
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const address = data.display_name;
            document.getElementById('address').value = address;
        })
        .catch(error => console.error('Error fetching address:', error));
}

// Function to update the cart display
function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = '';

    let total = 0;
    cart.forEach(item => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.classList.add('cart-item');
        const quantity = item.quantity || 1;
        const lineTotal = item.price * quantity;
        cartItemDiv.innerHTML = `
            <span>${quantity > 1 ? quantity + ' × ' : ''}${item.name}</span>
            <span>$${lineTotal.toFixed(2)}</span>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
        total += lineTotal;
    });

    totalPriceElement.textContent = `$${total.toFixed(2)}`;
}

window.onload = function() {
    updateCart();
    try {
        initMap();
    } catch (e) {
        console.error('Map could not be loaded:', e);
    }
};

const backButton = document.querySelector('.back-btn');
backButton.addEventListener('click', function() {
    window.history.back(); // Navigate to the previous page
});
