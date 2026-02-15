const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

hamburger.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
});

document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    });
});

document.getElementById("btnCalcular").addEventListener("click", () => {

    const costo = parseFloat(document.getElementById("costo").value) || 0;
    const envio = parseFloat(document.getElementById("envio").value) || 0;
    const comision = parseFloat(document.getElementById("comision").value) || 0;
    const impuestos = parseFloat(document.getElementById("impuestos").value) || 0;
    const margen = parseFloat(document.getElementById("margen").value) || 0;

    const base = costo + envio;
    const comisionCalc = base * (comision / 100);
    const impuestoCalc = (base + comisionCalc) * (impuestos / 100);
    const margenCalc = (base + comisionCalc + impuestoCalc) * (margen / 100);

    const precioFinal = base + comisionCalc + impuestoCalc + margenCalc;

    const resultado = document.getElementById("resultado");
    resultado.classList.add("mostrar");

    resultado.innerHTML = `
        <h3>Resultado:</h3>
        <p>Precio sugerido: <strong>$${precioFinal.toFixed(2)}</strong></p>
    `;
});

/* Fade in al hacer scroll */

const sections = document.querySelectorAll(".section");

function mostrarSecciones() {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            sec.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", mostrarSecciones);
window.addEventListener("load", mostrarSecciones);
