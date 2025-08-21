// Slider
let index = 0;
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

function showSlide(n) {
  index = (n + slides.length) % slides.length;
  slides.forEach((s, i) => {
    s.style.transform = `translateX(${(i - index) * 100}%)`;
  });
}

prev.addEventListener("click", () => showSlide(index - 1));
next.addEventListener("click", () => showSlide(index + 1));

showSlide(index);

// Keranjang
let cartCount = 0;
document.getElementById("addCart").addEventListener("click", () => {
  cartCount++;
  document.getElementById("cartStatus").textContent = `Keranjang: ${cartCount} item`;
});

document.getElementById("checkout").addEventListener("click", () => {
  if (cartCount > 0) {
    alert("Terimakasih sudah checkout!");
    cartCount = 0;
    document.getElementById("cartStatus").textContent = "Keranjang kosong";
  } else {
    alert("Keranjang masih kosong!");
  }
});

// Testimoni
document.getElementById("testimoniForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const pesan = document.getElementById("pesan").value;
  const list = document.getElementById("testimoniList");

  const p = document.createElement("p");
  p.textContent = `"${pesan}" - ${nama}`;
  list.appendChild(p);

  e.target.reset();
});