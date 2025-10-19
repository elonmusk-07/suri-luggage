document.addEventListener('DOMContentLoaded', () => {
    // Sample Bag Data (you can replace with your actual 20 bags)
    const bags = [
        { id: 'bag1', name: 'Classic Leather Tote', price: 120.00, imageUrl:'./123.jpg'  },
        { id: 'bag2', name: 'Stylish Crossbody Bag', price: 85.50, imageUrl: './OIP (1).webp' },
        { id: 'bag3', name: 'Elegant Evening Clutch', price: 60.00, imageUrl: './OIP (2).webp' },
        { id: 'bag4', name: 'Travel Duffle Bag', price: 150.00, imageUrl: './OIP (3).webp' },
        { id: 'bag5', name: 'Minimalist Backpack', price: 95.00, imageUrl: './OIP (4).webp' },
        { id: 'bag6', name: 'Casual Canvas Shopper', price: 45.75, imageUrl: './OIP (5).webp' },
        { id: 'bag7', name: 'Vintage Shoulder Bag', price: 70.00, imageUrl: 'OIP (4).webp' },
        { id: 'bag8', name: 'Luxury Handbag', price: 250.00, imageUrl: 'https://via.placeholder.com/250x220/8B4513/FFFFFF?text=Luxury+Handbag' },
        { id: 'bag9', name: 'Compact Camera Bag', price: 55.00, imageUrl: 'https://via.placeholder.com/250x220/D4AF37/000000?text=Camera+Bag' },
        { id: 'bag10', name: 'Boho Fringe Bag', price: 80.00, imageUrl: 'https://via.placeholder.com/250x220/666666/FFFFFF?text=Fringe+Bag' },
        { id: 'bag11', name: 'Executive Briefcase', price: 180.00, imageUrl: 'https://via.placeholder.com/250x220/333333/FFFFFF?text=Briefcase' },
        { id: 'bag12', name: 'Sporty Gym Bag', price: 75.00, imageUrl: 'https://via.placeholder.com/250x220/F0F0F0/333333?text=Gym+Bag' },
        { id: 'bag13', name: 'Sling Bag', price: 65.00, imageUrl: 'https://via.placeholder.com/250x220/A0522D/FFFFFF?text=Sling+Bag' },
        { id: 'bag14', name: 'Quilted Chain Bag', price: 110.00, imageUrl: 'https://via.placeholder.com/250x220/8B4513/FFFFFF?text=Quilted+Bag' },
        { id: 'bag15', name: 'Convertible Backpack Tote', price: 130.00, imageUrl: 'https://via.placeholder.com/250x220/D4AF37/000000?text=Convertible+Bag' },
        { id: 'bag16', name: 'Straw Beach Bag', price: 50.00, imageUrl: 'https://via.placeholder.com/250x220/F0F0F0/333333?text=Beach+Bag' },
        { id: 'bag17', name: 'Messenger Bag', price: 100.00, imageUrl: 'https://via.placeholder.com/250x220/666666/FFFFFF?text=Messenger+Bag' },
        { id: 'bag18', name: 'Bucket Bag', price: 90.00, imageUrl: 'https://via.placeholder.com/250x220/A0522D/FFFFFF?text=Bucket+Bag' },
        { id: 'bag19', name: 'Wristlet Pouch', price: 30.00, imageUrl: 'https://via.placeholder.com/250x220/333333/FFFFFF?text=Wristlet+Pouch' },
        { id: 'bag20', name: 'Designer Satchel', price: 300.00, imageUrl: 'https://via.placeholder.com/250x220/8B4513/FFFFFF?text=Satchel' }
    ];

    const bagList = document.getElementById('bag-list');
    const likedItemsContainer = document.getElementById('liked-items');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalSpan = document.getElementById('cart-total');
    const likedCountSpan = document.getElementById('liked-count');
    const cartCountSpan = document.getElementById('cart-count');

    // Initialize cart and liked items from Local Storage
    let cart = JSON.parse(localStorage.getItem('sahibSuriCart')) || [];
    let liked = JSON.parse(localStorage.getItem('sahibSuriLiked')) || [];

    // --- Helper Functions ---
    const saveCart = () => localStorage.setItem('sahibSuriCart', JSON.stringify(cart));
    const saveLiked = () => localStorage.setItem('sahibSuriLiked', JSON.stringify(liked));

    const findBagById = (id) => bags.find(bag => bag.id === id);

    const updateCounts = () => {
        likedCountSpan.textContent = liked.length;
        cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    };

    const renderBags = () => {
        bagList.innerHTML = ''; // Clear previous listings
        bags.forEach(bag => {
            const isLiked = liked.some(item => item.id === bag.id);
            const likeBtnClass = isLiked ? 'btn like-btn liked' : 'btn like-btn secondary-btn';
            const likeBtnText = isLiked ? '<i class="fas fa-heart"></i> Liked' : '<i class="far fa-heart"></i> Like';

            const bagCard = `
                <div class="product-card" data-id="${bag.id}">
                    <img src="${bag.imageUrl}" alt="${bag.name}">
                    <h3>${bag.name}</h3>
                    <p class="price">$${bag.price.toFixed(2)}</p>
                    <div class="actions">
                        <button class="${likeBtnClass}" data-id="${bag.id}">${likeBtnText}</button>
                        <button class="btn primary-btn add-to-cart-btn" data-id="${bag.id}"><i class="fas fa-shopping-bag"></i> Add to Bag</button>
                    </div>
                </div>
            `;
            bagList.innerHTML += bagCard;
        });
    };

    const renderLikedItems = () => {
        likedItemsContainer.innerHTML = '';
        if (liked.length === 0) {
            likedItemsContainer.innerHTML = '<p class="empty-message">No items in your wishlist yet. Explore our collection!</p>';
            return;
        }
        liked.forEach(likedBag => {
            const bag = findBagById(likedBag.id);
            if (bag) {
                const likedItemCard = `
                    <div class="product-card" data-id="${bag.id}">
                        <img src="${bag.imageUrl}" alt="${bag.name}">
                        <h3>${bag.name}</h3>
                        <p class="price">$${bag.price.toFixed(2)}</p>
                        <div class="actions">
                            <button class="btn remove-btn unlike-btn" data-id="${bag.id}"><i class="fas fa-heart-broken"></i> Remove</button>
                        </div>
                    </div>
                `;
                likedItemsContainer.innerHTML += likedItemCard;
            }
        });
    };

    const renderCartItems = () => {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-message">Your shopping bag is empty.</p>';
        } else {
            cart.forEach(cartItem => {
                const bag = findBagById(cartItem.id);
                if (bag) {
                    const itemTotal = bag.price * cartItem.quantity;
                    total += itemTotal;
                    const cartItemHtml = `
                        <div class="cart-item" data-id="${bag.id}">
                            <img src="${bag.imageUrl}" alt="${bag.name}">
                            <div class="cart-item-details">
                                <h4>${bag.name}</h4>
                                <p>Price: $${bag.price.toFixed(2)}</p>
                                <p>Subtotal: $${itemTotal.toFixed(2)}</p>
                            </div>
                            <div class="cart-item-actions">
                                <button class="quantity-btn decrease-quantity-btn" data-id="${bag.id}"><i class="fas fa-minus"></i></button>
                                <input type="number" value="${cartItem.quantity}" min="1" class="item-quantity" data-id="${bag.id}">
                                <button class="quantity-btn increase-quantity-btn" data-id="${bag.id}"><i class="fas fa-plus"></i></button>
                                <button class="btn remove-btn remove-from-cart-btn" data-id="${bag.id}"><i class="fas fa-trash-alt"></i> Remove</button>
                            </div>
                        </div>
                    `;
                    cartItemsContainer.innerHTML += cartItemHtml;
                }
            });
        }
        cartTotalSpan.textContent = total.toFixed(2);
    };

    // --- Event Handlers ---

    // Add to Cart / Like from main product list
    bagList.addEventListener('click', (event) => {
        const id = event.target.closest('.btn')?.dataset.id; // Use closest to handle icon clicks
        if (!id) return;

        if (event.target.closest('.add-to-cart-btn')) {
            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ id, quantity: 1 });
            }
            saveCart();
            renderCartItems();
            updateCounts();
            // alert(`${findBagById(id).name} added to cart!`); // Removed for less intrusive UX
        } else if (event.target.closest('.like-btn')) {
            const isLiked = liked.some(item => item.id === id);
            if (isLiked) {
                liked = liked.filter(item => item.id !== id);
                // alert(`${findBagById(id).name} unliked.`);
            } else {
                liked.push({ id });
                // alert(`${findBagById(id).name} liked!`);
            }
            saveLiked();
            renderBags(); // Re-render to update 'Like' button state
            renderLikedItems();
            updateCounts();
        }
    });

    // Handle actions in the Liked Items section
    likedItemsContainer.addEventListener('click', (event) => {
        const id = event.target.closest('.btn')?.dataset.id;
        if (!id) return;

        if (event.target.closest('.unlike-btn')) {
            liked = liked.filter(item => item.id !== id);
            saveLiked();
            renderLikedItems();
            renderBags(); // Update main bags section
            updateCounts();
            // alert(`${findBagById(id).name} unliked.`);
        }
    });

    // Handle actions in the Cart section
    cartItemsContainer.addEventListener('click', (event) => {
        const id = event.target.closest('.btn, .item-quantity')?.dataset.id;
        if (!id) return;

        if (event.target.closest('.remove-from-cart-btn')) {
            cart = cart.filter(item => item.id !== id);
            saveCart();
            renderCartItems();
            updateCounts();
            // alert(`${findBagById(id).name} removed from cart.`);
        } else if (event.target.closest('.increase-quantity-btn')) {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity++;
                saveCart();
                renderCartItems();
                updateCounts();
            }
        } else if (event.target.closest('.decrease-quantity-btn')) {
            const item = cart.find(item => item.id === id);
            if (item && item.quantity > 1) {
                item.quantity--;
                saveCart();
                renderCartItems();
                updateCounts();
            } else if (item && item.quantity === 1) {
                // If quantity goes to 1 and user decreases, remove item
                cart = cart.filter(cartItem => cartItem.id !== id);
                saveCart();
                renderCartItems();
                updateCounts();
            }
        }
    });

    cartItemsContainer.addEventListener('change', (event) => {
        if (event.target.classList.contains('item-quantity')) {
            const id = event.target.dataset.id;
            const newQuantity = parseInt(event.target.value);
            const item = cart.find(item => item.id === id);

            if (item && !isNaN(newQuantity) && newQuantity >= 1) {
                item.quantity = newQuantity;
                saveCart();
                renderCartItems();
                updateCounts();
            } else if (item && newQuantity < 1) {
                // If user types 0 or less, remove item or set to 1
                cart = cart.filter(cartItem => cartItem.id !== id);
                saveCart();
                renderCartItems();
                updateCounts();
            }
        }
    });

    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length > 0) {
            alert('Proceeding to checkout! Your total is $' + cartTotalSpan.textContent + '. (This is a demo, no actual payment processed)');
            cart = []; // Clear cart after "checkout"
            saveCart();
            renderCartItems();
            updateCounts();
        } else {
            alert('Your shopping bag is empty. Please add some bags before checking out.');
        }
    });

    // Initial renders on page load
    renderBags();
    renderLikedItems();
    renderCartItems();
    updateCounts();
});