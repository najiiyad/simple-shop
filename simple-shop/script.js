// Products data
const products = [
    { id: 1, name: "Headphones", price: 30, img: "images/download.jpg" },
    { id: 2, name: "Smart Watch", price: 55, img: "images/s.jpg" },
    { id: 3, name: "Keyboard", price: 25, img: "images/download.jpg" }
];

let cart = [];

// Render products
const productList = document.getElementById("productList");

products.forEach(p => {
    productList.innerHTML += `
        <div class="col-md-4">
            <div class="card mb-4">
                <img src="${p.img}" class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${p.name}</h5>
                    <p class="card-text">Price: $${p.price}</p>
                    <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
});

// Add to cart
function addToCart(id) {
    cart.push(products.find(p => p.id === id));
    document.getElementById("cartCount").innerText = cart.length;
    alert("Added to cart!");
}

// Show cart modal
document.getElementById("cartBtn").onclick = () => {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML =
        cart.length === 0
            ? "Cart is empty"
            : cart.map(item => `<p>${item.name} - $${item.price}</p>`).join("");

    new bootstrap.Modal(document.getElementById("cartModal")).show();
};
