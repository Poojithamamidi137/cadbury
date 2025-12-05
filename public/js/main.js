// Cadbury Brand Website - Main JavaScript File

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add active class to navbar links based on current page
document.addEventListener('DOMContentLoaded', function() {
    // Add to Cart functionality with localStorage and quantity controls
    function getCart() {
        return JSON.parse(localStorage.getItem('cadburyCart') || '[]');
    }

    function saveCart(cart) {
        localStorage.setItem('cadburyCart', JSON.stringify(cart));
    }

    function updateCartCountUI() {
        const cartItems = getCart();
        const total = cartItems.reduce((sum, it) => sum + (it.quantity || 0), 0);
        document.querySelectorAll('#cartCount').forEach(c => c.textContent = total > 0 ? total : '');
    }

    function updateCartQuantity(id, qty) {
        let cart = getCart();
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity = qty;
            if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
            saveCart(cart);
            updateCartCountUI();
            // If we're on the cart page, refresh it
            if (typeof cart !== 'undefined' && window.location.pathname.includes('cart.html')) {
                try { window.cart && window.cart.render(); } catch (e) {}
            }
        }
    }

    function removeFromCart(id) {
        let cart = getCart().filter(i => i.id !== id);
        saveCart(cart);
        updateCartCountUI();
        try { window.cart && window.cart.render(); } catch (e) {}
    }

    function createAddButton(name) {
        const btn = document.createElement('button');
        btn.className = 'btn btn-sm btn-primary';
        btn.textContent = 'Add to Cart';
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const card = btn.closest('.product-card');
            const pname = card.querySelector('.product-name').textContent;
            const price = parseInt(card.querySelector('.product-price').getAttribute('data-price'));
            const id = pname.toLowerCase().replace(/\s+/g, '-');
            const cart = getCart();
            const existing = cart.find(i => i.id === id);
            if (existing) existing.quantity += 1; else cart.push({ id, name: pname, price: price, quantity: 1 });
            saveCart(cart);
            updateCartCountUI();
            // replace button with controls
            replaceWithControls(btn, id, pname, price, existing ? existing.quantity : 1);
        });
        return btn;
    }

    function replaceWithControls(addBtn, id, name, price, quantity) {
        const container = document.createElement('div');
        container.className = 'quantity-control';
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.gap = '8px';
        container.innerHTML = `
            <button class="btn btn-sm btn-outline-secondary qty-decrease">-</button>
            <input type="number" class="qty-input form-control" value="${quantity}" min="1" style="width:60px;">
            <button class="btn btn-sm btn-outline-secondary qty-increase">+</button>
        `;
        addBtn.replaceWith(container);

        const input = container.querySelector('.qty-input');
        const inc = container.querySelector('.qty-increase');
        const dec = container.querySelector('.qty-decrease');

        inc.addEventListener('click', () => {
            const val = Number(input.value) + 1;
            input.value = val;
            updateCartQuantity(id, val);
            try { window.cart && window.cart.render(); } catch (e) {}
        });

        dec.addEventListener('click', () => {
            const val = Number(input.value) - 1;
            if (val <= 0) {
                removeFromCart(id);
                const newBtn = createAddButton(name);
                container.replaceWith(newBtn);
            } else {
                input.value = val;
                updateCartQuantity(id, val);
                try { window.cart && window.cart.render(); } catch (e) {}
            }
        });

        input.addEventListener('change', () => {
            const val = Math.max(1, Number(input.value) || 1);
            input.value = val;
            updateCartQuantity(id, val);
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        // Initialize cart count
        updateCartCountUI();

        // Replace any product buttons with controls if product already in cart
        document.querySelectorAll('.product-card').forEach(card => {
            const name = card.querySelector('.product-name')?.textContent;
            const priceEl = card.querySelector('.product-price');
            const price = priceEl ? parseInt(priceEl.getAttribute('data-price')) : null;
            const addBtn = card.querySelector('button');
            if (!name || !price) return;
            const id = name.toLowerCase().replace(/\s+/g, '-');
            const existing = getCart().find(i => i.id === id);
            if (existing && addBtn) {
                replaceWithControls(addBtn, id, name, price, existing.quantity);
            } else if (addBtn && addBtn.textContent.includes('Add to Cart')) {
                const original = addBtn;
                const bound = function(e) {
                    e.preventDefault();
                    const id = name.toLowerCase().replace(/\s+/g, '-');
                    const cart = getCart();
                    const existing = cart.find(i => i.id === id);
                    if (existing) existing.quantity += 1; else cart.push({ id, name: name, price: price, quantity: 1 });
                    saveCart(cart);
                    updateCartCountUI();
                    replaceWithControls(original, id, name, price, existing ? existing.quantity : 1);
                };
                original.addEventListener('click', bound);
            }
        });
    });

});

// Mobile menu close on link click
document.querySelectorAll('.navbar-collapse a').forEach(link => {
    link.addEventListener('click', function() {
        const navbarToggle = document.querySelector('.navbar-toggler');
        if (navbarToggle.offsetParent !== null) { // Check if visible
            navbarToggle.click();
        }
    });
});

// Initialize tooltips and popovers (if using Bootstrap 5)
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips if any
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Log when page loads
console.log('🍫 Welcome to Cadbury - Making moments sweeter since 1824!');