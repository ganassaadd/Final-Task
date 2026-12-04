const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeBtn.addEventListener("click", function () {
    const messageText = "أهلاً ومرحباً بك في صفحة البحث حول منصات التعلم الإلكتروني! نتمنى لك قراءة مفيدة وممتعة.";
    alert(messageText);
    welcomeMessage.textContent = messageText;
    welcomeMessage.style.display = "block";
});

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

const toggleRefsBtn = document.getElementById("toggleRefsBtn");
const referencesSection = document.getElementById("referencesSection");

toggleRefsBtn.addEventListener("click", function () {
    referencesSection.classList.toggle("hidden");
});