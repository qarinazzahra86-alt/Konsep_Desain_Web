// Script umum untuk navbar, menu, dan cart sidebar
function setActiveNavLink() {
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".nav-link");

  links.forEach(function(link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}

function openCart() {
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("pageOverlay").classList.add("show");
}

function closeCart() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("pageOverlay").classList.remove("show");
}

function toggleMobileMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

function closeMobileMenu() {
  document.getElementById("navLinks").classList.remove("open");
}

function setupMainEvents() {
  var cartButton = document.getElementById("cartButton");
  var closeCartButton = document.getElementById("closeCartButton");
  var overlay = document.getElementById("pageOverlay");
  var menuButton = document.getElementById("menuButton");
  var checkoutButton = document.getElementById("checkoutButton");

  if (cartButton) {
    cartButton.addEventListener("click", openCart);
  }

  if (closeCartButton) {
    closeCartButton.addEventListener("click", closeCart);
  }

  if (overlay) {
    overlay.addEventListener("click", function() {
      closeCart();
      closeMobileMenu();
    });
  }

  if (menuButton) {
    menuButton.addEventListener("click", toggleMobileMenu);
  }

  if (checkoutButton) {
    checkoutButton.addEventListener("click", goToCheckout);
  }
}

document.addEventListener("DOMContentLoaded", function() {
  setActiveNavLink();
  setupMainEvents();
});
