<<<<<<< HEAD
// === DOM ELEMENTS ===
const inputField = document.getElementById('inputNumber');
const checkBtn = document.getElementById('checkBtn');
const resultDiv = document.getElementById('result');
const card = document.getElementById('mainCard'); // Element untuk animasi 3D

const convertInput = document.getElementById('convertInput');
const convertBtn = document.getElementById('convertBtn');
const convertResultDiv = document.getElementById('convertResult');

// Tab elements
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// === TAB SWITCHING ===
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all tabs
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(`${tabId}-mode`).classList.add('active');
    });
});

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

// === CONVERSION FUNCTION ===
function convertToScientific() {
    const value = convertInput.value.trim();
    
    if (value === "") {
        convertResultDiv.classList.remove('show');
        return;
    }

    // Validate if input is a valid number
    const num = parseFloat(value);
    
    if (isNaN(num)) {
        convertResultDiv.innerHTML = `<span class="icon">✖</span> Invalid number`;
        convertResultDiv.classList.add('invalid', 'show');
        return;
    }

    // Handle special case of zero
    if (num === 0) {
        const output = `
            <div class="conversion-output">
                <div class="format-item">
                    <p class="format-label">E-Notation:</p>
                    <p class="format-value">0e0</p>
                </div>
                <div class="format-item">
                    <p class="format-label">Mathematical:</p>
                    <p class="format-value">0 × 10^0</p>
                </div>
            </div>
        `;
        convertResultDiv.innerHTML = output;
        convertResultDiv.classList.remove('invalid');
        convertResultDiv.classList.add('show');
        document.querySelector('.conversion-output').style.display = 'block';
        return;
    }

    // Convert to scientific notation
    const exponent = Math.floor(Math.log10(Math.abs(num)));
    const mantissa = (num / Math.pow(10, exponent)).toFixed(4).replace(/\.?0+$/, '');
    
    // Create E-notation
    const eNotation = `${mantissa}e${exponent >= 0 ? '+' : ''}${exponent}`;
    
    // Create Mathematical notation
    const mathNotation = `${mantissa} × 10^${exponent}`;
    
    // Display results
    const output = `
        <div class="conversion-output">
            <div class="format-item">
                <p class="format-label">E-Notation:</p>
                <p class="format-value">${eNotation}</p>
            </div>
            <div class="format-item">
                <p class="format-label">Mathematical:</p>
                <p class="format-value">${mathNotation}</p>
            </div>
        </div>
    `;
    
    convertResultDiv.innerHTML = output;
    convertResultDiv.classList.remove('invalid');
    convertResultDiv.classList.add('show');
    document.querySelector('.conversion-output').style.display = 'block';
}

// === EVENT LISTENERS ===
checkBtn.addEventListener('click', validateInput);

inputField.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        validateInput();
    }
});

convertBtn.addEventListener('click', convertToScientific);

convertInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        convertToScientific();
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
=======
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
>>>>>>> 0d0c5a4ca69e47dff03475c92fe9957092ae4268
});