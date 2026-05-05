// Product Data
const products = [
  { id: 1, name: "Phone", price: 15000, category: "electronics" },
  { id: 2, name: "Laptop", price: 50000, category: "electronics" },
  { id: 3, name: "Shirt", price: 1000, category: "fashion" },
  { id: 4, name: "Shoes", price: 2000, category: "fashion" }
];

let cart = [];

// Display Products
function displayProducts(data) {
  const container = document.getElementById("products");

  container.innerHTML = data.map(product => `
    <div class="card">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join("");
}

// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  displayCart();
}

// Display Cart
function displayCart() {
  const cartDiv = document.getElementById("cart");

  cartDiv.innerHTML = cart.map(item => `
    <p>${item.name} - ₹${item.price}</p>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("total").innerText = "Total: ₹" + total;
}

// Search Function
document.getElementById("search").addEventListener("input", function(e) {
  const value = e.target.value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  displayProducts(filtered);
});

// Category Filter
document.getElementById("categoryFilter").addEventListener("change", function(e) {
  const category = e.target.value;

  const filtered = category === "all"
    ? products
    : products.filter(p => p.category === category);

  displayProducts(filtered);
});

// Initial Load
displayProducts(products);