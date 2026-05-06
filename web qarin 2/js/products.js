// Data produk dan tampilan katalog
var products = [
  {
    id: 1,
    name: "Velvet Matte Lipstick",
    category: "Lip",
    price: 111150,
    image: "https://events.rumah123.com/wp-content/uploads/sites/41/2023/06/09171908/lipstik-make-over-warna-natural.jpg",
    badge: "Best Seller",
    description: "Lipstick matte ringan dengan warna natural dan tahan lama."
  },
  {
    id: 2,
    name: "Ultra Cover Foundation",
    category: "Face",
    price: 146000,
    image: "https://cdn.grid.id/crop/0x0:0x0/smart/filters:format(webp):quality(100)/photo/2023/03/13/makeover-new-powerstay-24h-weigh-20230313071343.jpg",
    badge: "Popular",
    description: "Foundation halus dengan coverage rapi untuk tampilan flawless."
  },
  {
    id: 3,
    name: "Perfect Powder Foundation",
    category: "Face",
    price: 160000,
    image: "https://medias.watsons.co.id/publishing/WTCID-61175-side-zoom.jpg?version=1758641432",
    badge: "New",
    description: "Powder foundation dengan coverage halus untuk hasil wajah matte, rata, dan tampak flawless sepanjang hari."
  },
  {
    id: 4,
    name: "Glow Cushion SPF",
    category: "Face",
    price: 152000,
    image: "https://images.soco.id/82160f05-98fb-4687-8252-f099189de507-image-0-1744168880039",
    badge: "Best Seller",
    description: "Cushion praktis dengan hasil glowing dan ringan dipakai."
  },
  {
    id: 5,
    name: "Soft Loose Powder",
    category: "Face",
    price: 137000,
    image: "https://images.tokopedia.net/img/JFrBQq/2024/6/28/591cbba1-899f-47d5-ad65-0a1af48ae1f3.jpg",
    badge: "Popular",
    description: "Bedak tabur lembut untuk mengunci makeup tanpa terasa berat."
  },
  {
    id: 6,
    name: "Natural Eyeshadow Palette",
    category: "Eye",
    price: 97000,
    image: "https://akcdn.detik.net.id/community/media/visual/2020/03/18/b5b2bcaa-f1f9-4742-b91d-d24c97736f66.jpeg?q=90&w=480",
    badge: "New",
    description: "Palet warna natural untuk makeup harian sampai acara spesial."
  },
  {
    id: 7,
    name: "Lash Volume Mascara",
    category: "Eye",
    price: 123000,
    image: "https://lh6.googleusercontent.com/J8yaNMBAFwUnl3fxw0_8zVbtkcoxcTVZf3Is9pWExirfu-2-dyfmvJNuG-2M7k3N7VTSHmWGd6vlp40Xm7WfpKchXrKtdSEcaM_NvcH6FeYn2p8MvWdxeVkjxZbBls_iWN11ZwzfKMC2TmtwcGwkvuM",
    badge: "Popular",
    description: "Mascara untuk bulu mata tampak lentik dan lebih bervolume."
  },
  {
    id: 8,
    name: "Precision Brow Pencil",
    category: "Eye",
    price: 118000,
    image: "https://medias.watsons.co.id/publishing/WTCID-64719-front-zoom.jpg?version=1735744661",
    badge: "New",
    description: "Pensil alis presisi untuk bentuk alis rapi dan natural."
  },
  {
    id: 9,
    name: "Creamy Concealer",
    category: "Face",
    price: 120000,
    image: "https://cf.shopee.co.id/file/f13b7ffdb9dec2905f439ff93d41fbae",
    badge: "Best Seller",
    description: "Concealer creamy untuk menyamarkan noda dan area gelap."
  },
  {
    id: 10,
    name: "Color Stick Matte Crayon",
    category: "Lip",
    price: 117000,
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgD5kZgXzp4FSUsEuxP6KuzrBgcQPWC39sWh85aqY0dduje4LQ6-hM6alxqVJkNcAiDb37NaFA2U5XYlzcsXrGl0PvUH6SinvQlJVNXLvLNrWPO4YkRlTbdgEdRZSqkgqTlV6h-PSygD_M3otOq8RzLRm6fqaYCpHamwXIivIf4bEoPsa3q_wSmUVqwyw/w1200-h630-p-k-no-nu/Make-Over-Color-Stick-Matte-Crayon-105-Skye-2-removebg-preview.png",
    badge: "New",
    description: "Stick Matte berwarna lembut untuk bibir tampak lebih halus."
  },
  {
    id: 11,
    name: "blush on single",
    category: "Tools",
    price: 185000,
    image: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/71f2872165c4471fa751230c803337f0~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=6ce186a1&shcp=607f11de&idc=my&from=1826719393",
    badge: "Popular",
    description: "Blush lembut untuk pipi segar natural sepanjang hari."
  },
  {
    id: 12,
    name: "Highlighter",
    category: "Tools",
    price: 65000,
    image: "https://akcdn.detik.net.id/community/media/visual/2023/01/10/make-over-riche-glow-face-highlighterfoto-makeoverforallcom.jpeg?w=620&q=90",
    badge: "Best Value",
    description: "Highlighter dengan kilau lembut untuk memberikan efek glowing alami pada wajah."
  },
];

var selectedCategory = "All";

function getProductById(productId) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === productId) {
      return products[i];
    }
  }
  return null;
}

function createProductCard(product) {
  return "" +
    "<article class='product-card'>" +
      "<div class='product-image-wrap'>" +
        "<img src='" + product.image + "' alt='" + product.name + "'>" +
        "<span class='badge'>" + product.badge + "</span>" +
      "</div>" +
      "<div class='product-info'>" +
        "<p class='product-category'>" + product.category + "</p>" +
        "<h3>" + product.name + "</h3>" +
        "<p>" + product.description + "</p>" +
        "<div class='product-bottom'>" +
          "<strong>" + formatRupiah(product.price) + "</strong>" +
          "<button class='btn btn-small add-cart-button' data-id='" + product.id + "'>Tambah</button>" +
        "</div>" +
      "</div>" +
    "</article>";
}

function renderProducts(productList) {
  var grid = document.getElementById("productGrid");
  var empty = document.getElementById("productEmpty");

  if (!grid) {
    return;
  }

  if (productList.length === 0) {
    grid.innerHTML = "";
    empty.classList.add("show");
    return;
  }

  empty.classList.remove("show");
  grid.innerHTML = productList.map(createProductCard).join("");
  attachAddCartButtons();
}

function sortProducts(productList, sortValue) {
  var sortedProducts = productList.slice();

  if (sortValue === "lowest") {
    sortedProducts.sort(function(a, b) { return a.price - b.price; });
  } else if (sortValue === "highest") {
    sortedProducts.sort(function(a, b) { return b.price - a.price; });
  } else if (sortValue === "name") {
    sortedProducts.sort(function(a, b) { return a.name.localeCompare(b.name); });
  }

  return sortedProducts;
}

function filterProducts() {
  var searchInput = document.getElementById("productSearch");
  var sortInput = document.getElementById("productSort");
  var keyword = searchInput ? searchInput.value.toLowerCase() : "";
  var sortValue = sortInput ? sortInput.value : "default";

  var filteredProducts = products.filter(function(product) {
    var matchCategory = selectedCategory === "All" || product.category === selectedCategory;
    var matchSearch = product.name.toLowerCase().indexOf(keyword) !== -1 || product.description.toLowerCase().indexOf(keyword) !== -1;
    return matchCategory && matchSearch;
  });

  renderProducts(sortProducts(filteredProducts, sortValue));
}

function attachFilterButtons() {
  var buttons = document.querySelectorAll("[data-category]");

  buttons.forEach(function(button) {
    button.addEventListener("click", function() {
      buttons.forEach(function(item) {
        item.classList.remove("active");
      });
      button.classList.add("active");
      selectedCategory = button.getAttribute("data-category");
      filterProducts();
    });
  });
}

function attachAddCartButtons() {
  var buttons = document.querySelectorAll(".add-cart-button");

  buttons.forEach(function(button) {
    button.addEventListener("click", function() {
      addToCart(Number(button.getAttribute("data-id")));
    });
  });
}

function renderFeaturedProducts() {
  var featured = document.getElementById("featuredProducts");

  if (!featured) {
    return;
  }

  featured.innerHTML = products.slice(0, 4).map(createProductCard).join("");
  attachAddCartButtons();
}

document.addEventListener("DOMContentLoaded", function() {
  var searchInput = document.getElementById("productSearch");
  var sortInput = document.getElementById("productSort");

  renderFeaturedProducts();

  if (document.getElementById("productGrid")) {
    renderProducts(products);
    attachFilterButtons();
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
  }

  if (sortInput) {
    sortInput.addEventListener("change", filterProducts);
  }
});
