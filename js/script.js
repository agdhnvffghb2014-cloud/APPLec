// تحديد العناصر من الـ HTML
let productsContainer = document.querySelector("#products_container");
let navLinks = document.querySelector("#nav_links");
let userInfo = document.querySelector("#user_info_block");
let userDisplay = document.querySelector("#user_name_display");
let logoutBtn = document.querySelector("#logout_btn");
let badge = document.querySelector("#badge");

// 1. التحقق من تسجيل الدخول عند تحميل الصفحة
let currentUser = localStorage.getItem("user");
if (currentUser) {
    let userData = JSON.parse(currentUser);
    navLinks.style.display = "none"; // إخفاء Login/Register
    userInfo.style.display = "flex"; // إظهار اسم المستخدم والسلة
    userDisplay.innerHTML = userData.username;
}

// 2. دالة عرض المنتجات في الصفحة الرئيسية
function drawProductsUI() {
    let productsUI = products.map((item) => {
        return `
        <div class="product-card">
            <div class="fav-icon" onclick="addToFav(${item.id})">
                <i class="fas fa-heart"></i>
            </div>
            <img src="${item.imageUrl}" alt="${item.title}">
            <div class="product-info">
                <h3>${item.title}</h3>
                <p>${item.price} EGP</p>
                <button class="btn-add" onclick="addToCart(${item.id})">Add To Cart</button>
            </div>
        </div>`;
    });
    productsContainer.innerHTML = productsUI.join("");
}
drawProductsUI();

// 3. إضافة منتج للسلة
let addedItems = localStorage.getItem("productsInCart") 
    ? JSON.parse(localStorage.getItem("productsInCart")) 
    : [];

// تحديث عداد السلة (Badge)
if(addedItems) {
    badge.innerHTML = addedItems.length;
}

function addToCart(id) {
    if (localStorage.getItem("user")) {
        let product = products.find((item) => item.id === id);
        
        // التحقق لو المنتج موجود أصلاً نزود الكمية، لو مش موجود نضيفه
        let isProductInCart = addedItems.find((i) => i.id === product.id);
        if (isProductInCart) {
            isProductInCart.qty += 1;
        } else {
            addedItems.push(product);
        }

        localStorage.setItem("productsInCart", JSON.stringify(addedItems));
        badge.innerHTML = addedItems.length;
        
        // تأثير بسيط للتأكيد
        alert(`${product.title} added to cart!`);
    } else {
        window.location = "login.html";
    }
}

// 4. إضافة منتج للمفضلة
let favoriteItems = localStorage.getItem("productsInFav") 
    ? JSON.parse(localStorage.getItem("productsInFav")) 
    : [];

function addToFav(id) {
    if (localStorage.getItem("user")) {
        let product = products.find((item) => item.id === id);
        let isItemInFav = favoriteItems.find((i) => i.id === product.id);

        if (!isItemInFav) {
            favoriteItems.push(product);
            localStorage.setItem("productsInFav", JSON.stringify(favoriteItems));
            alert("Added to Favorites!");
        } else {
            alert("Already in Favorites!");
        }
    } else {
        window.location = "login.html";
    }
}

// 5. تسجيل الخروج
logoutBtn.addEventListener("click", function (e) {
    e.preventDefault();
    localStorage.removeItem("user");
    setTimeout(() => {
        window.location = "login.html";
    }, 1000);
});