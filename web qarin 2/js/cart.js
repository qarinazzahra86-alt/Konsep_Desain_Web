// Mengatur keranjang belanja dengan localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("glowupCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("glowupCart", JSON.stringify(cart));
}

function formatRupiah(number) {
  return "Rp " + number.toLocaleString("id-ID");
}

function calculateTotal(cart) {
  var total = 0;

  cart.forEach(function(item) {
    total += item.price * item.quantity;
  });

  return total;
}

function addToCart(productId) {
  var product = getProductById(productId);
  var cart = getCart();
  var existingItem = null;

  if (!product) {
    return;
  }

  cart.forEach(function(item) {
    if (item.id === productId) {
      existingItem = item;
    }
  });

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart(cart);
  renderCart();
  showCartMessage(product.name + " ditambahkan ke keranjang.");
}

function removeFromCart(productId) {
  var cart = getCart().filter(function(item) {
    return item.id !== productId;
  });

  saveCart(cart);
  renderCart();

  if (typeof renderCheckout === "function") {
    renderCheckout();
  }
}

function updateQuantity(productId, action) {
  var cart = getCart();

  cart.forEach(function(item) {
    if (item.id === productId) {
      if (action === "plus") {
        item.quantity += 1;
      } else if (action === "minus") {
        item.quantity -= 1;
      }
    }
  });

  cart = cart.filter(function(item) {
    return item.quantity > 0;
  });

  saveCart(cart);
  renderCart();

  if (typeof renderCheckout === "function") {
    renderCheckout();
  }
}

function updateCartCount() {
  var count = document.getElementById("cartCount");
  var cart = getCart();
  var totalItems = 0;

  cart.forEach(function(item) {
    totalItems += item.quantity;
  });

  if (count) {
    count.textContent = totalItems;
  }
}

function renderCart() {
  var cartItems = document.getElementById("cartItems");
  var cartTotal = document.getElementById("cartTotal");
  var cart = getCart();

  updateCartCount();

  if (!cartItems || !cartTotal) {
    return;
  }

  if (cart.length === 0) {
    cartItems.innerHTML = "" +
      "<div class='empty-state small'>" +
        "<i class='fa-solid fa-bag-shopping'></i>" +
        "<h3>Keranjang kosong</h3>" +
        "<p>Pilih produk favoritmu dulu.</p>" +
        "<a class='btn btn-small' href='products.html'>Lihat Produk</a>" +
      "</div>";
    cartTotal.textContent = formatRupiah(0);
    return;
  }

  cartItems.innerHTML = cart.map(function(item) {
    return "" +
      "<div class='cart-item'>" +
        "<img src='" + item.image + "' alt='" + item.name + "'>" +
        "<div class='cart-item-info'>" +
          "<h4>" + item.name + "</h4>" +
          "<p>" + formatRupiah(item.price) + "</p>" +
          "<div class='quantity-control'>" +
            "<button aria-label='Kurangi jumlah' onclick='updateQuantity(" + item.id + ", \"minus\")'>−</button>" +
            "<span>" + item.quantity + "</span>" +
            "<button aria-label='Tambah jumlah' onclick='updateQuantity(" + item.id + ", \"plus\")'>+</button>" +
          "</div>" +
        "</div>" +
        "<button class='icon-button danger' aria-label='Hapus produk' onclick='removeFromCart(" + item.id + ")'>" +
          "<i class='fa-solid fa-trash'></i>" +
        "</button>" +
      "</div>";
  }).join("");

  cartTotal.textContent = formatRupiah(calculateTotal(cart));
}

function goToCheckout() {
  if (getCart().length === 0) {
    showCartMessage("Keranjang masih kosong.");
    return;
  }

  window.location.href = "checkout.html";
}

function showCartMessage(message) {
  var messageBox = document.getElementById("cartMessage");

  if (!messageBox) {
    return;
  }

  messageBox.textContent = message;
  messageBox.classList.add("show");

  setTimeout(function() {
    messageBox.classList.remove("show");
  }, 1800);
}

document.addEventListener("DOMContentLoaded", renderCart);
