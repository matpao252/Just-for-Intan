// Efek ketik otomatis
const text = "Aku punya sesuatu yang ingin aku sampaikan...\nAku suka kamu. Aku nyaman setiap ngobrol sama kamu, dan aku pengen kita lebih dari sekadar teman 😌❤️";
let i = 0;
const speed = 40;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
typeWriter();

// Tombol hindar
function hindariTombol() {
  const btn = document.getElementById("noBtn");
  const x = Math.floor(Math.random() * 300);
  const y = Math.floor(Math.random() * 300);
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
}

// Jawaban "Ya"
function jawabanYa() {
  document.querySelector(".container").innerHTML = `
    <h1>Yeeey!! ❤️</h1>
    <p>Aku seneng banget! Makasih udah mau jadi pacarku 😭❤️</p>
    <p>Tadinya aku mau nembak kamu di hari rabu tanggal 8 agustus 2025 di jam 8 pagi.</p>
    <p>tapi kayanya kamu udah ga sabar nunggunya, jadi aku kasih tau sekarang aja yaa.</p>
    <p>Ini jawaban tebak-tebakan aku yang kemarin, cluenya angka gacor</p>
    <p>888</p>
    <p>8 pertama (jam) 8 kedua (tanggal) 8 ketiga (bulan)</p>
    <p>Kalo kamu beneran mau jadi pacar aku, aku mau ngejadiin tanggal itu sebagai tanggal jadian kita.</p>
    <p>Note: Kamu Screenshot truss kirim ke aku jawabannya.</p>
  `;
}

// Efek animasi hati
function buatHati() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  document.querySelector(".heart-bg").appendChild(heart);
  setTimeout(() => {
    heart.remove();
  }, 6000);
}
setInterval(buatHati, 300);
