"use strict";

let cart = [];
let total = 0;

document.getElementById("shop-btn").onclick = function (e) {
  e.preventDefault();
  document
    .querySelector("section:last-of-type")
    .scrollIntoView({ behavior: "smooth" });
};
function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  showStatus(`${name} added to cart`);
}
function cancelLastItem() {
  if (cart.length === 0) {
    alert("Your cart is already empty");
    return;
  }
  const removed = cart.pop();
  total -= removed.price;

  showStatus(`${removed.name} removed from cart`);
}
function clearCart() {
  cart = [];
  total = 0;
}
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty 😅");
    return;
  }
  alert(
    `Thank you for your order 🪑\n\n` +
      `Items: ${cart.length}\n` +
      `Total: EGP ${total}\n\n` +
      `Your order is being prepared and will be shipped soon 🚚`,
  );
  clearCart();
}
function showStatus(message) {
  alert(`${message}\nItems: ${cart.length}\nTotal: EGP ${total}`);
}
document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("add-to-cart")) return;
  e.preventDefault();
  const { name, price } = e.target.dataset;
  addToCart(name, Number(price));
});
document.getElementById("cancel-btn").onclick = cancelLastItem;
document.getElementById("checkout-btn").onclick = checkout;
