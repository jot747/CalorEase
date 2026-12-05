let cart = [];
let calories = 0;
let totalCalories = 0;
let totalPrice = 0;

// Function to update the cart UI
function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');

    // Clear the cart container
    cartItemsContainer.innerHTML = '';

    // Populate the cart with items
    cart.forEach((item, index) => {
        const cartItem = document.createElement('li');
        cartItem.classList.add('cart-item');

        cartItem.innerHTML = `
            <div>
                <span>${item.name}</span>
                <br>
                <span>Calories: ${item.calories * item.quantity} cal</span>
                <br>
                <span>Price: $${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div class="quantity-controls">
                <button class="quan" onclick="updateQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quan" onclick="updateQuantity(${index}, 1)">+</button>
            </div>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    // Update total price
    totalPriceElement.textContent = totalPrice.toFixed(2);
}

// Function to add an item to the cart
function addToCart(index, category) {
    const item = menuItems[category][index];

    // Check if item is already in the cart
    const cartItemIndex = cart.findIndex(cartItem => cartItem.name === item.name);

    if (cartItemIndex > -1) {
        // If item exists, increase the quantity
        cart[cartItemIndex].quantity++;
    } else {
        // Add new item to cart
        cart.push({ ...item, quantity: 1 });
    }

    // Update total calories and price
    totalCalories += item.calories;
    calories+=item.calories;
    totalPrice += item.price;

    // Update cart UI
    updateCart();
    updateProgressBar();
}

// Function to update the quantity of an item in the cart
function updateQuantity(index, change) {
    const cartItem = cart[index];

    if (cartItem.quantity + change <= 0) {
        // Adjust the total before removing the item
        totalCalories -= cartItem.calories * cartItem.quantity;
        totalPrice -= cartItem.price * cartItem.quantity;

        // Remove the item from the cart
        cart.splice(index, 1);
    } else {
        // Adjust totals for the change in quantity
        totalCalories += cartItem.calories * change;
        totalPrice += cartItem.price * change;

        // Update the item's quantity
        cartItem.quantity += change;
    }

    // Ensure totals don't go below zero (optional safeguard)
    totalCalories = Math.max(0, totalCalories);
    totalPrice = Math.max(0, totalPrice);
    calories=totalCalories;

    // Update cart UI
    updateCart();
    updateProgressBar();
}

// Function to update the menu cards dynamically
function updateMenu(category) {
    const cardsContainer = document.getElementById('menuCards');
    cardsContainer.innerHTML = ''; // Clear existing menu cards

    menuItems[category].forEach((item, index) => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        card.innerHTML = `
            <div class="top">
                <h2 class="card-title">${item.name}</h2>
            </div>
            <img src="../assets/images/menu/${item.image}" alt="${item.name} Image" class="card-img">
            <div class="info">
                <div class="nutritional-info">
                    <p>Calories: ${item.calories}<br><br></p>
                    <p>Carbohydrates: ${item.carbs}g</p>
                    <p>Fats: ${item.fats}g</p>
                    <p>Proteins: ${item.proteins}g</p>
                </div>
                <div class="price"><br>$${item.price}</div>
            </div>
            <button class="add-to-cart" onclick="addToCart(${index}, '${category}')">Add to Cart</button>
        `;
        cardsContainer.appendChild(card);
    });
}

// Add event listeners to sub-menu options
document.getElementById('sandwiches').addEventListener('click', () => {
    updateMenu('sandwiches');
    setActiveOption('sandwiches');
});

document.getElementById('wraps').addEventListener('click', () => {
    updateMenu('wraps');
    setActiveOption('wraps');
});

document.getElementById('salads').addEventListener('click', () => {
    updateMenu('salads');
    setActiveOption('salads');
});

document.getElementById('drinks').addEventListener('click', () => {
    updateMenu('drinks');
    setActiveOption('drinks');
});

// Function to set the active class on the selected option
function setActiveOption(selected) {
    const options = document.querySelectorAll('.sub-menu-options');
    options.forEach(option => {
        if (option.id === selected) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

// Default category to show on page load
window.onload = () => {
    updateMenu('sandwiches');
    setActiveOption('sandwiches');
};

const caloriesText = document.getElementById("caloriesText");
const addBtn = document.getElementById("addBtn"); 
const subtractBtn = document.getElementById("subtractBtn");
const progressBar = document.getElementById("progressBar");
const progress = document.getElementById("progress");

// Update calories and progress bar
function updateProgressBar() {
    const targetCalories = parseInt(caloriesText.textContent.replace(" cal", ""));
    const progressPercentage = Math.min((calories / targetCalories) * 100, 100); // Ensure it's between 0-100
    progress.style.width = progressPercentage + "%";
}

addBtn.addEventListener('click', () => {
    targetCalories = parseInt(caloriesText.textContent.replace(" cal", ""))+20;
    caloriesText.textContent = targetCalories + " cal";
    updateProgressBar();
});

subtractBtn.addEventListener('click', () => {
    targetCalories = parseInt(caloriesText.textContent.replace(" cal", ""))-20;
    caloriesText.textContent = targetCalories + " cal";
    updateProgressBar();
});

// Initialize progress bar when page loads
updateProgressBar();

// Create preferences-popup modal dynamically
function createPreferencesPopup() {
    // Create modal container
    const modal = document.createElement('div');
    modal.id = 'preferences-popup';
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    modal.style.zIndex = '9999';
    modal.style.display = 'flex';
    modal.style.justifyContent = 'center';
    modal.style.alignItems = 'center';
    modal.style.color = 'white';
    modal.style.fontSize = '18px';

    // Create content
    const content = document.createElement('div');
    content.style.backgroundColor = '#333';
    content.style.padding = '20px';
    content.style.borderRadius = '8px';
    content.innerHTML = `
        <h3>Preferences</h3>
        <label for="food-type">Choose a food type:</label>
        <select id="food-type">
            <option value="vegetarian">Vegetarian</option>
            <option value="non-vegetarian">Non-Vegetarian</option>
        </select>
        <button onclick="closePreferencesPopup()">Close</button>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);
}

// Function to close the preferences popup
function closePreferencesPopup() {
    const modal = document.getElementById('preferences-popup');
    if (modal) {
        modal.remove();
    }
}

const searchBar = document.getElementById('searchBar');
const searchButton = document.getElementById('searchButton');

searchButton.addEventListener('click', function() {
    if (progressBar.style.display !== 'none') {
        // Hide the progress bar and show the search bar
        progressBar.style.display = 'none';
        searchBar.style.display = 'block';
    } else {
        // Hide the search bar and show the progress bar
        searchBar.style.display = 'none';
        progressBar.style.display = 'block';

    }
});
// Checkout: hand the cart to checkout.html
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    try {
        localStorage.setItem('calorease-cart', JSON.stringify(cart));
    } catch (e) { /* storage unavailable; checkout shows sample cart */ }
    window.location.href = 'checkout.html';
});

// Optionally trigger the preferences popup (you can call this as needed)
// createPreferencesPopup();
