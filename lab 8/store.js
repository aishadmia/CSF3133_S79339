document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cartBadge");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  const clearBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const contactForm = document.getElementById("contactForm");

  const toastInstance = toastEl && window.bootstrap
    ? new window.bootstrap.Toast(toastEl, { delay: 2500 })
    : null;

  function showToast(message) {
    if (toastInstance && toastBodyEl) {
      toastBodyEl.textContent = message;
      toastInstance.show();
    }
  }

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }

    if (!listEl || !totalEl) {
      return;
    }

    if (cart.length === 0) {
      listEl.innerHTML = '<li class="list-group-item text-muted">Your cart is currently empty.</li>';
      totalEl.textContent = "0.00";
      return;
    }

    let total = 0;
    listEl.innerHTML = "";

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><strong>RM ${item.price.toFixed(2)}</strong>`;
      listEl.appendChild(li);
    });

    totalEl.textContent = total.toFixed(2);
  }

  const addButtons = document.querySelectorAll(".add-to-cart-btn");
  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name") || "Item";
      const price = parseFloat(btn.getAttribute("data-price") || "0");
      cart.push({ name, price });
      renderCart();
      showToast(`Added "${name}" to cart (RM ${price.toFixed(2)}).`);
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
      showToast("Cart cleared.");
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      showToast("Message sent to TechZone support!");
      contactForm.reset();
    });
  }
});
