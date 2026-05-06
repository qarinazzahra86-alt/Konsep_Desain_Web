// Mengatur checkout, QRIS, dan struk transaksi
var currentReceipt = null;

function renderCheckout() {
  var empty = document.getElementById("checkoutEmpty");
  var content = document.getElementById("checkoutContent");
  var items = document.getElementById("checkoutItems");
  var total = document.getElementById("checkoutTotal");
  var cart = getCart();

  if (!empty || !content || !items || !total) {
    return;
  }

  if (cart.length === 0) {
    empty.classList.add("show");
    content.classList.add("hide");
    return;
  }

  empty.classList.remove("show");
  content.classList.remove("hide");

  items.innerHTML = cart.map(function(item) {
    return "" +
      "<div class='checkout-item'>" +
        "<img src='" + item.image + "' alt='" + item.name + "'>" +
        "<div>" +
          "<h4>" + item.name + "</h4>" +
          "<p>" + item.quantity + " x " + formatRupiah(item.price) + "</p>" +
        "</div>" +
        "<strong>" + formatRupiah(item.price * item.quantity) + "</strong>" +
      "</div>";
  }).join("");

  total.textContent = formatRupiah(calculateTotal(cart));
}

function showCheckoutMessage(text, type) {
  var message = document.getElementById("checkoutMessage");

  if (!message) {
    return;
  }

  message.textContent = text;
  message.className = "form-message " + type;
}

function createTransactionNumber() {
  return "GUB-" + Date.now().toString().slice(-6) + "-" + Math.floor(Math.random() * 90 + 10);
}

function getBuyerData() {
  return {
    name: document.getElementById("buyerName").value.trim(),
    phone: document.getElementById("buyerPhone").value.trim(),
    address: document.getElementById("buyerAddress").value.trim(),
    payment: document.getElementById("paymentMethod").value
  };
}

function validateCheckout(data) {
  if (getCart().length === 0) {
    return "Keranjang masih kosong.";
  }

  if (!data.name) {
    return "Nama penerima wajib diisi.";
  }

  if (!data.phone) {
    return "Nomor HP wajib diisi.";
  }

  if (!data.address) {
    return "Alamat lengkap wajib diisi.";
  }

  return "";
}

function buildReceipt(data) {
  var cart = getCart();
  var total = calculateTotal(cart);

  return {
    number: createTransactionNumber(),
    date: new Date().toLocaleString("id-ID"),
    buyer: data,
    items: cart,
    total: total
  };
}

function showReceipt(receipt) {
  var modal = document.getElementById("receiptModal");
  var receiptContent = document.getElementById("receiptContent");

  currentReceipt = receipt;
  localStorage.removeItem("glowupCart");
  renderCart();
  renderCheckout();

  receiptContent.innerHTML = "" +
    "<div class='receipt-paper'>" +
      "<div class='receipt-header'>" +
        "<div class='receipt-logo'>G</div>" +
        "<div>" +
          "<h2>GlowUp Beauty</h2>" +
          "<p>Beauty Receipt</p>" +
        "</div>" +
      "</div>" +
      "<div class='receipt-status'>Transaksi Berhasil</div>" +
      "<div class='receipt-meta'>" +
        "<p><span>No. Transaksi</span><strong>" + receipt.number + "</strong></p>" +
        "<p><span>Tanggal</span><strong>" + receipt.date + "</strong></p>" +
        "<p><span>Nama</span><strong>" + receipt.buyer.name + "</strong></p>" +
        "<p><span>No. HP</span><strong>" + receipt.buyer.phone + "</strong></p>" +
        "<p><span>Alamat</span><strong>" + receipt.buyer.address + "</strong></p>" +
        "<p><span>Pembayaran</span><strong>" + receipt.buyer.payment + "</strong></p>" +
      "</div>" +
      "<div class='receipt-label'>Detail Produk</div>" +
      "<div class='receipt-items'>" + receipt.items.map(function(item) {
        return "" +
          "<div class='receipt-item'>" +
            "<span>" + item.quantity + "x " + item.name + "</span>" +
            "<strong>" + formatRupiah(item.price * item.quantity) + "</strong>" +
          "</div>";
      }).join("") + "</div>" +
      "<div class='receipt-total'>" +
        "<span>Total Akhir</span>" +
        "<strong>" + formatRupiah(receipt.total) + "</strong>" +
      "</div>" +
      "<p class='receipt-thanks'>Terima kasih telah mempercayakan kecantikanmu kepada GlowUp Beauty.</p>" +
    "</div>";

  modal.classList.add("show");
}

function handleCheckoutSubmit(event) {
  event.preventDefault();

  var data = getBuyerData();
  var error = validateCheckout(data);

  if (error) {
    showCheckoutMessage(error, "error");
    return;
  }

  showCheckoutMessage("", "");

  if (data.payment === "QRIS") {
    document.getElementById("qrisTotal").textContent = formatRupiah(calculateTotal(getCart()));
    document.getElementById("qrisModal").classList.add("show");
    currentReceipt = buildReceipt(data);
  } else {
    showReceipt(buildReceipt(data));
  }
}

function finishQrisPayment() {
  document.getElementById("qrisModal").classList.remove("show");
  showReceipt(currentReceipt);
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("show");
}

function finishOrder() {
  closeModal("receiptModal");
  window.location.href = "products.html";
}

function cloneReceiptForPrint() {
  var receiptContent = document.getElementById("receiptContent");
  var printArea = document.getElementById("printReceiptArea");

  if (!printArea) {
    printArea = document.createElement("div");
    printArea.id = "printReceiptArea";
    document.body.appendChild(printArea);
  }

  printArea.innerHTML = receiptContent.innerHTML;
}

function printReceipt() {
  cloneReceiptForPrint();
  window.print();
}


document.addEventListener("DOMContentLoaded", function() {
  var form = document.getElementById("checkoutForm");
  var qrisDone = document.getElementById("qrisDoneButton");
  var qrisClose = document.getElementById("qrisCloseButton");
  var receiptClose = document.getElementById("receiptCloseButton");
  var finishButton = document.getElementById("finishOrderButton");
  var printButton = document.getElementById("printReceiptButton");

  renderCheckout();

  if (form) {
    form.addEventListener("submit", handleCheckoutSubmit);
  }

  if (qrisDone) {
    qrisDone.addEventListener("click", finishQrisPayment);
  }

  if (qrisClose) {
    qrisClose.addEventListener("click", function() { closeModal("qrisModal"); });
  }

  if (receiptClose) {
    receiptClose.addEventListener("click", function() { closeModal("receiptModal"); });
  }

  if (finishButton) {
    finishButton.addEventListener("click", finishOrder);
  }

  if (printButton) {
    printButton.addEventListener("click", printReceipt);
  }

});
