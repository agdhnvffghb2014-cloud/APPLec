let cartWrapper = document.getElementById("cart_items_wrapper");
let totalDom = document.getElementById("total_price_all");

function drawCartItems() {
    let items = JSON.parse(localStorage.getItem("productsInCart")) || [];
    
    if (items.length === 0) {
        cartWrapper.innerHTML = "<h3 style='text-align:center;'>Your cart is empty!</h3>";
        if(totalDom) totalDom.innerHTML = "Total Price: 0 EGP";
        return;
    }

    let ui = items.map((item) => {
        return `
        <div class="cart-item">
            <img src="${item.imageUrl}" alt="product">
            <div class="cart-info">
                <h3>${item.title}</h3>
                <p>${item.price} EGP</p>
                <div class="qty-control">
                    <button onclick="changeQty(${item.id}, 'minus')">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${item.id}, 'plus')">+</button>
                </div>
                <button onclick="deleteItem(${item.id})" style="color:red; background:none; border:none; cursor:pointer; margin-top:10px; font-weight:bold;">Remove</button>
            </div>
            <div style="text-align: right;">
                <p style="font-weight:bold; color:#555;">Subtotal</p>
                <p style="font-size:20px; color:#27ae60;">${item.price * item.qty} EGP</p>
            </div>
        </div>`;
    });

    cartWrapper.innerHTML = ui.join("");
    updateGrandTotal();
}

function updateGrandTotal() {
    let items = JSON.parse(localStorage.getItem("productsInCart")) || [];
    let total = 0;
    
    items.forEach(item => {
        // بنضرب السعر في الكمية وبنحولهم لأرقام حقيقية
        total += Number(item.price) * Number(item.qty);
    });

    if (totalDom) {
        totalDom.innerHTML = "Total Price: " + total + " EGP";
    }
}

window.changeQty = function(id, action) {
    let items = JSON.parse(localStorage.getItem("productsInCart"));
    let product = items.find(p => p.id === id);
    
    if (action === 'plus') product.qty++;
    else if (action === 'minus' && product.qty > 1) product.qty--;
    
    localStorage.setItem("productsInCart", JSON.stringify(items));
    drawCartItems();
}

window.deleteItem = function(id) {
    let items = JSON.parse(localStorage.getItem("productsInCart"));
    let filtered = items.filter(p => p.id !== id);
    localStorage.setItem("productsInCart", JSON.stringify(filtered));
    drawCartItems();
}

// تشغيل الدالة
drawCartItems();