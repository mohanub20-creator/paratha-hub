let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cart-items');
    cartItemsDiv.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');
        itemDiv.innerHTML = `
            <span>${item.name} - ₹${item.price} x ${item.quantity}</span>
            <div class="quantity">
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
            </div>
            <button onclick="removeItem(${index})">Remove</button>
        `;
        cartItemsDiv.appendChild(itemDiv);
        total += item.price * item.quantity;
    });
    document.getElementById('total-price').innerText = total;
    document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(id, name, price) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({id, name, price: parseInt(price), quantity: 1});
    }
    saveCart();
    updateCartDisplay();
}

function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity < 1) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartDisplay();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartDisplay();
}

document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        const name = btn.dataset.name;
        const price = btn.dataset.price;
        addToCart(id, name, price);
    });
});

updateCartDisplay();

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Cart is empty');
        return;
    }
    document.getElementById('menu').style.display = 'none';
    document.getElementById('cart-section').style.display = 'none';
    document.getElementById('checkout-section').style.display = 'block';
    const summaryDiv = document.getElementById('checkout-summary');
    summaryDiv.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const p = document.createElement('p');
        p.innerText = `${item.name} x ${item.quantity} - ₹${item.price * item.quantity}`;
        summaryDiv.appendChild(p);
        total += item.price * item.quantity;
    });
    document.getElementById('checkout-total').innerText = total;
});

document.getElementById('order-whatsapp-btn').addEventListener('click', () => {
    let message = 'Order Details:\n';
    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} - ₹${item.price * item.quantity}\n`;
    });
    message += `Total: ₹${document.getElementById('checkout-total').innerText}\n`;
    message += 'Please confirm my order.';
    const phone = '919876543210';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
});

document.getElementById('confirm-btn').addEventListener('click', () => {
    document.getElementById('checkout-section').style.display = 'none';
    document.getElementById('confirmation-section').style.display = 'block';
    cart = [];
    saveCart();
    updateCartDisplay();
});

document.getElementById('back-to-menu').addEventListener('click', () => {
    document.getElementById('confirmation-section').style.display = 'none';
    document.getElementById('menu').style.display = 'block';
    document.getElementById('cart-section').style.display = 'block';
});