// Menampilkan dan menyimpan review pelanggan
var defaultReviews = [
  { name: "Melati Putri", email: "", rating: 5, text: "Lipstick-nya ringan banget di bibir, nggak bikin kering!", image: "" },
  { name: "Shinta Dewi", email: "", rating: 5, text: "Foundation-nya halus dan hasilnya glowing natural.", image: "" },
  { name: "Anita Rahayu", email: "", rating: 4, text: "Packaging elegan, warna blush-nya cocok untuk makeup harian.", image: "" },
];

function getSavedReviews() {
  return JSON.parse(localStorage.getItem("glowupReviews")) || [];
}

function saveReviews(reviews) {
  localStorage.setItem("glowupReviews", JSON.stringify(reviews));
}

function createStars(rating) {
  var stars = "";

  for (var i = 1; i <= 5; i++) {
    stars += i <= rating ? "★" : "☆";
  }

  return stars;
}

function createReviewCard(review, index) {
  var profile = typeof getGlowupProfile === "function" ? getGlowupProfile() : null;
  var canDelete = profile && review.email === profile.email && review.saved;
  var initial = review.name.charAt(0).toUpperCase();
  var imageContent = review.image ? "<img src='" + review.image + "' alt='Foto " + review.name + "'>" : "<span>" + initial + "</span>";

  return "" +
    "<article class='review-card'>" +
      "<div class='review-top'>" +
        "<div class='review-avatar'>" + imageContent + "</div>" +
        "<div>" +
          "<h3>" + review.name + "</h3>" +
          (review.instagram ? "<p class='review-handle'>" + review.instagram + "</p>" : "") +
          "<p class='stars'>" + createStars(Number(review.rating)) + "</p>" +
        "</div>" +
      "</div>" +
      "<p>\"" + review.text + "\"</p>" +
      (canDelete ? "<button class='btn btn-outline btn-small delete-review-button' data-index='" + index + "'>Hapus Review</button>" : "") +
    "</article>";
}

function renderReviews() {
  var reviewList = document.getElementById("reviewList");
  var savedReviews = getSavedReviews().map(function(review) {
    review.saved = true;
    return review;
  });
  var reviews = savedReviews.concat(defaultReviews);

  if (!reviewList) {
    return;
  }

  reviewList.innerHTML = reviews.map(createReviewCard).join("");
  attachDeleteReviewButtons();
}

function attachDeleteReviewButtons() {
  document.querySelectorAll(".delete-review-button").forEach(function(button) {
    button.addEventListener("click", function() {
      var savedReviews = getSavedReviews();
      savedReviews.splice(Number(button.getAttribute("data-index")), 1);
      saveReviews(savedReviews);
      renderReviews();
    });
  });
}

function handleReviewSubmit(event) {
  event.preventDefault();

  var profile = typeof getGlowupProfile === "function" ? getGlowupProfile() : null;
  var rating = document.getElementById("reviewRating").value;
  var text = document.getElementById("reviewText").value.trim();
  var message = document.getElementById("reviewMessage");

  if (!profile) {
    message.innerHTML = "Login dulu sebelum menulis review. <a href='login.html'>Buka halaman login</a>";
    message.className = "form-message error";
    return;
  }

  if (!text) {
    message.textContent = "Isi review wajib diisi.";
    message.className = "form-message error";
    return;
  }

  var savedReviews = getSavedReviews();
  savedReviews.unshift({
    name: profile.name,
    email: profile.email,
    instagram: profile.instagram,
    rating: Number(rating),
    text: text,
    image: profile.photo
  });

  saveReviews(savedReviews);
  event.target.reset();
  message.textContent = "Review kamu sudah ditambahkan.";
  message.className = "form-message success";
  renderReviews();
}

document.addEventListener("DOMContentLoaded", function() {
  var form = document.getElementById("reviewForm");

  renderReviews();

  if (form) {
    form.addEventListener("submit", handleReviewSubmit);
  }
});
