// === DOM ELEMENTS ===
const inputField = document.getElementById('inputNumber');
const checkBtn = document.getElementById('checkBtn');
const resultDiv = document.getElementById('result');
const card = document.getElementById('mainCard'); // Element untuk animasi 3D

// === REGEX FOR SCIENTIFIC NOTATION ===
const scientificRegex = /^[+-]?[1-9](\.\d+)?\s*(e|x\s*10\^|×\s*10\^|\*\s*10\^)\s*[+-]?\d+$/i;

// === VALIDATION FUNCTION ===
function validateInput() {
    const value = inputField.value.trim();
    
    if (value === "") {
        resultDiv.classList.remove('show');
        return;
    }

    const isValid = scientificRegex.test(value);

    resultDiv.classList.remove('show', 'valid', 'invalid');

    setTimeout(() => {
        if (isValid) {
            resultDiv.innerHTML = `<span class="icon">✔</span> Valid Format`;
            resultDiv.classList.add('valid', 'show');
        } else {
            resultDiv.innerHTML = `<span class="icon">✖</span> Invalid Format`;
            resultDiv.classList.add('invalid', 'show');
        }
    }, 50); // Sedikit jeda agar animasi reset terlihat
}

// === EVENT LISTENERS ===
checkBtn.addEventListener('click', validateInput);

inputField.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        validateInput();
    }
});

// === INTERACTIVE 3D TILT EFFECT ===
// Membuat kartu miring mengikuti pergerakan mouse
document.addEventListener('mousemove', (e) => {
    // Menghitung posisi mouse relatif terhadap tengah layar
    let xAxis = (window.innerWidth / 2 - e.pageX) / 40;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 40;
    
    // Menerapkan rotasi 3D ke kartu
    card.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Mengembalikan posisi kartu ke semula jika mouse keluar dari layar
document.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.5s ease';
    card.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
});

// Menghapus transisi saat mouse bergerak agar responsif
document.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease-out';
});