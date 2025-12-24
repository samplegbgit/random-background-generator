let currentColor = "";

function randomHex() {
    return Math.floor(Math.random() * 256);
}

function generateBg() {
    const r1 = randomHex();
    const g1 = randomHex();
    const b1 = randomHex();

    const r2 = randomHex();
    const g2 = randomHex();
    const b2 = randomHex();

    const color1 = `rgb(${r1}, ${g1}, ${b1})`;
    const color2 = `rgb(${r2}, ${g2}, ${b2})`;

    currentColor = `linear-gradient(135deg, ${color1}, ${color2})`;

    document.body.style.background = currentColor;
    document.getElementById("colorCode").innerText =
        `${color1} → ${color2}`;
}

function copyColor() {
    navigator.clipboard.writeText(currentColor);
    alert("Background CSS copied!");
}
