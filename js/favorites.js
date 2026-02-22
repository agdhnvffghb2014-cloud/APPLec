let favContainer = document.getElementById("fav_products_container");

function drawFavProducts() {
    let items = JSON.parse(localStorage.getItem("productsInFav")) || [];
    
    if(items.length === 0) {
        favContainer.innerHTML = "<h3 style='grid-column: 1/-1; text-align:center; margin-top:50px;'>No favorite items yet!</h3>";
        return;
    }

    let ui = items.map(item => {
        return `
        <div class="fav-item">
            <img src="${item.imageUrl}" alt="product">
            <div class="fav-info">
                <h3>${item.title}</h3>
                <p>${item.price} EGP</p>
                <button onclick="removeFromFav(${item.id})" class="btn-add" style="background: #e74c3c; width: 90%; font-size: 12px;">Remove</button>
            </div>
        </div>`;
  });
    favContainer.innerHTML = ui.join("");
}

window.removeFromFav = function(id) {
    let items = JSON.parse(localStorage.getItem("productsInFav"));
    let filtered = items.filter(i => i.id !== id);
    localStorage.setItem("productsInFav", JSON.stringify(filtered));
    drawFavProducts();
}

drawFavProducts();