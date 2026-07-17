const CART_KEY = "bookHavenCart";
const ORDER_KEY = "bookHavenCustomOrder";

function readCart() {
  return JSON.parse(sessionStorage.getItem(CART_KEY) || "[]");
}

function saveCart(items) {
  sessionStorage.setItem(CART_KEY, JSON.stringify(items));
}

function renderCart() {
  const list = document.querySelector("#cart-items");
  const emptyMessage = document.querySelector("#empty-cart-message");
  if (!list || !emptyMessage) return;
  const items = readCart();
  list.replaceChildren();
  items.forEach((item) => {
    const entry = document.createElement("li");
    entry.textContent = item;
    list.appendChild(entry);
  });
  emptyMessage.hidden = items.length > 0;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("footer form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you for subscribing.");
      form.reset();
    });
  });

  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const items = readCart();
      items.push(button.dataset.product);
      saveCart(items);
      alert("Item added to the cart.");
    });
  });

  const modal = document.querySelector("#cart-modal");
  const viewCartButton = document.querySelector("#view-cart");
  const closeCartButton = document.querySelector("#close-cart");
  const clearCartButton = document.querySelector("#clear-cart");
  const processOrderButton = document.querySelector("#process-order");

  if (viewCartButton && modal) {
    viewCartButton.addEventListener("click", () => {
      renderCart();
      modal.hidden = false;
    });
  }

  if (closeCartButton && modal) {
    closeCartButton.addEventListener("click", () => {
      modal.hidden = true;
    });
  }

  if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
      sessionStorage.removeItem(CART_KEY);
      renderCart();
      alert("Cart cleared.");
    });
  }

  if (processOrderButton) {
    processOrderButton.addEventListener("click", () => {
      sessionStorage.removeItem(CART_KEY);
      renderCart();
      alert("Thank you for your order.");
    });
  }

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const order = {
        name: contactForm.elements.name.value.trim(),
        email: contactForm.elements.email.value.trim(),
        phone: contactForm.elements.phone.value.trim(),
        address: contactForm.elements.address.value.trim(),
        message: contactForm.elements.message.value.trim(),
        customOrder: contactForm.elements["custom-order"].checked,
        submittedAt: new Date().toISOString()
      };
      localStorage.setItem(ORDER_KEY, JSON.stringify(order));
      alert("Thank you for your message.");
      contactForm.reset();
    });
  }
});
