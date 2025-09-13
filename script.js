// ========== PRODUCT DATA ==========
const products = [
  { id: 1, name: "Laptop", category: "electronics", price: 600 },
  { id: 2, name: "Phone", category: "electronics", price: 300 },
  { id: 3, name: "Shirt", category: "clothing", price: 20 },
  { id: 4, name: "Jeans", category: "clothing", price: 40 }
];

// ========== DISPLAY PRODUCTS ==========
function displayProducts(list = products) {
  const container = document.getElementById("productList");
  if (!container) return;
  container.innerHTML = "";
  list.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <h4>${p.name}</h4>
        <p>Category: ${p.category}</p>
        <p>Price: $${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
  });
}

// ========== SEARCH & SORT ==========
function searchProducts() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  displayProducts(filtered);
}

function sortProducts() {
  const option = document.getElementById("sortProducts").value;
  const sorted = [...products].sort((a,b) => option === "asc" ? a.price - b.price : b.price - a.price);
  displayProducts(sorted);
}

// ========== CART ==========
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(item.name + " added to cart!");
}

function loadCart() {
  const container = document.getElementById("cartItems");
  if (!container) return;
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  container.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    container.innerHTML += `
      <div>
        ${item.name} - $${item.price}
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>`;
  });
  document.getElementById("totalPrice").textContent = "Total: $" + total;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function checkout() {
  localStorage.removeItem("cart");
  alert("✅ Checkout successful!");
  loadCart();
}

// ========== CONTACT FORM VALIDATION ==========
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("formMsg");

    if (!name || !email || !message) {
      msg.textContent = "⚠️ All fields are required!";
      msg.style.color = "red";
      return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      msg.textContent = "⚠️ Invalid email format!";
      msg.style.color = "red";
      return;
    }

    msg.textContent = "✅ Message sent successfully!";
    msg.style.color = "green";
    form.reset();
  });
}

// Load initial data
window.onload = () => {
  displayProducts();
  loadCart();
};
