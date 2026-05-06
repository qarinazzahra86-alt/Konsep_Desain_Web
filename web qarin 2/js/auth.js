// Purpose: Login profil lokal GlowUp Beauty. Callers: login.html, reviews.html, main.js. Deps: localStorage, FileReader. API: getGlowupProfile(), requireGlowupLogin(). Side effects: menyimpan, login, logout, dan menampilkan profil pengguna.
function getGlowupUsers() {
  return JSON.parse(localStorage.getItem("glowupUsers")) || [];
}

function saveGlowupUsers(users) {
  localStorage.setItem("glowupUsers", JSON.stringify(users));
}

function getGlowupProfile() {
  var email = localStorage.getItem("glowupActiveEmail");
  return getGlowupUsers().find(function(user) { return user.email === email; }) || null;
}

function saveGlowupProfile(profile) {
  var users = getGlowupUsers();
  var index = users.findIndex(function(user) { return user.email === profile.email; });

  if (index === -1) {
    users.push(profile);
  } else {
    users[index] = profile;
  }

  saveGlowupUsers(users);
  localStorage.setItem("glowupActiveEmail", profile.email);
}

function requireGlowupLogin() {
  return Boolean(getGlowupProfile());
}

function setAuthMode(mode) {
  var forms = document.querySelectorAll("[data-auth-panel]");
  var tabs = document.querySelectorAll("[data-auth-mode]");

  forms.forEach(function(form) {
    form.classList.toggle("show", form.getAttribute("data-auth-panel") === mode);
  });

  tabs.forEach(function(tab) {
    tab.classList.toggle("active", tab.getAttribute("data-auth-mode") === mode);
  });
}

function renderProfileBadge() {
  var badge = document.getElementById("profileBadge");
  var profile = getGlowupProfile();

  if (!badge) {
    return;
  }

  badge.innerHTML = profile ?
    "<img src='" + (profile.photo || "") + "' alt='Foto " + profile.name + "'><span>" + profile.name + "</span>" :
    "<i class='fa-solid fa-user'></i><span>Login</span>";
}

function previewLoginPhoto(event) {
  var file = event.target.files[0];
  var preview = document.getElementById("profilePhotoPreview");

  if (!file || !preview) {
    return;
  }

  var reader = new FileReader();
  reader.onload = function(loadEvent) {
    preview.src = loadEvent.target.result;
    preview.classList.add("show");
  };
  reader.readAsDataURL(file);
}

function fillEditForm() {
  var profile = getGlowupProfile();
  var preview = document.getElementById("profilePhotoPreview");

  if (!profile) {
    return;
  }

  document.getElementById("editName").value = profile.name || "";
  document.getElementById("editEmail").value = profile.email || "";
  document.getElementById("editInstagram").value = profile.instagram || "";

  if (profile.photo && preview) {
    preview.src = profile.photo;
    preview.classList.add("show");
  }
}

function readProfileFrom(prefix) {
  var preview = document.getElementById("profilePhotoPreview");
  return {
    name: document.getElementById(prefix + "Name").value.trim(),
    email: document.getElementById(prefix + "Email").value.trim(),
    instagram: document.getElementById(prefix + "Instagram").value.trim(),
    photo: preview && preview.src ? preview.src : ""
  };
}

function showAuthMessage(text, type) {
  var message = document.getElementById("loginMessage");
  message.textContent = text;
  message.className = "form-message " + type;
}

function handleRegisterSubmit(event) {
  event.preventDefault();

  var profile = readProfileFrom("register");

  if (!profile.name || !profile.email) {
    showAuthMessage("Nama dan Gmail wajib diisi.", "error");
    return;
  }

  saveGlowupProfile(profile);
  fillEditForm();
  renderProfileBadge();
  setAuthMode("edit");
  showAuthMessage("Register berhasil. Kamu sudah login.", "success");
}

function handleLoginSubmit(event) {
  event.preventDefault();

  var email = document.getElementById("loginEmail").value.trim();
  var user = getGlowupUsers().find(function(item) { return item.email === email; });

  if (!user) {
    showAuthMessage("Gmail belum terdaftar. Register dulu.", "error");
    return;
  }

  localStorage.setItem("glowupActiveEmail", email);
  fillEditForm();
  renderProfileBadge();
  setAuthMode("edit");
  showAuthMessage("Login berhasil.", "success");
}

function handleEditSubmit(event) {
  event.preventDefault();

  var profile = readProfileFrom("edit");

  if (!profile.name || !profile.email) {
    showAuthMessage("Nama dan Gmail wajib diisi.", "error");
    return;
  }

  saveGlowupProfile(profile);
  renderProfileBadge();
  showAuthMessage("Profil berhasil diperbarui.", "success");
}

function handleLogout() {
  localStorage.removeItem("glowupActiveEmail");
  renderProfileBadge();
  setAuthMode("login");
  showAuthMessage("Kamu sudah logout.", "success");
}

document.addEventListener("DOMContentLoaded", function() {
  var registerForm = document.getElementById("registerForm");
  var loginForm = document.getElementById("loginForm");
  var editForm = document.getElementById("editProfileForm");
  var logoutButton = document.getElementById("logoutButton");
  var photoInput = document.getElementById("profilePhoto");
  var editPhotoInput = document.getElementById("editPhoto");

  renderProfileBadge();

  document.querySelectorAll("[data-auth-mode]").forEach(function(tab) {
    tab.addEventListener("click", function() { setAuthMode(tab.getAttribute("data-auth-mode")); });
  });

  if (registerForm) {
    registerForm.addEventListener("submit", handleRegisterSubmit);
  }

  if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
  }

  if (editForm) {
    fillEditForm();
    editForm.addEventListener("submit", handleEditSubmit);
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", handleLogout);
  }

  if (photoInput) {
    photoInput.addEventListener("change", previewLoginPhoto);
  }

  if (editPhotoInput) {
    editPhotoInput.addEventListener("change", previewLoginPhoto);
  }

  setAuthMode(getGlowupProfile() ? "edit" : "register");
});
