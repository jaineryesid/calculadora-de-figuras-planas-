// Captura el select donde se elige la figura
const figura = document.getElementById("figura");

// Contenedor donde se crean los inputs dinámicos
const inputs = document.getElementById("inputs");

// Párrafo donde se muestran los resultados
const resultado = document.getElementById("resultado");

// Párrafo donde se muestran las fórmulas
const formulasTexto = document.getElementById("formulasTexto");

// Contenedor del asistente
const asistenteTexto = document.getElementById("asistenteTexto");

// Botón de calcular
const boton = document.getElementById("calcular");

// Evento que detecta cuando el usuario cambia la figura
figura.addEventListener("change", function () {
    const fig = figura.value; // Obtiene la figura seleccionada

    mostrarInputs(fig);       // Muestra los campos necesarios
    mostrarFormula(fig);      // Muestra la fórmula correspondiente
    mostrarInfoAsistente(fig);// Muestra explicación en el asistente
});

// Función que genera los inputs según la figura
function mostrarInputs(fig) {
    let html = ""; // Variable para construir los inputs

    if (fig === "cuadrado") {
        html = `
            <label>Lado:</label>
            <input type="number" id="lado">
        `;
    }

    if (fig === "rectangulo") {
        html = `
            <label>Base:</label>
            <input type="number" id="base">
            <label>Altura:</label>
            <input type="number" id="altura">
        `;
    }

    if (fig === "triangulo") {
        html = `
            <label>Base:</label>
            <input type="number" id="base">
            <label>Altura:</label>
            <input type="number" id="altura">
        `;
    }

    if (fig === "circulo") {
        html = `
            <label>Radio:</label>
            <input type="number" id="radio">
        `;
    }

    // Inserta los inputs en el HTML
    inputs.innerHTML = html;
}

// Función que muestra la fórmula según la figura
function mostrarFormula(fig) {
    const formulas = {
        cuadrado: "Área = lado² — Perímetro = 4 × lado",
        rectangulo: "Área = base × altura — Perímetro = 2(base + altura)",
        triangulo: "Área = (base × altura) / 2 — Perímetro = suma de lados",
        circulo: "Área = π × radio² — Perímetro = 2 × π × radio"
    };

    // Muestra la fórmula correspondiente o un mensaje por defecto
    formulasTexto.innerText = formulas[fig] || "Selecciona una figura.";
}

// Función que muestra información explicativa
function mostrarInfoAsistente(fig) {
    const info = {
        cuadrado: "<p>El cuadrado tiene cuatro lados iguales.</p>",
        rectangulo: "<p>El rectángulo tiene lados opuestos iguales.</p>",
        triangulo: "<p>El triángulo tiene tres lados.</p>",
        circulo: "<p>El círculo no tiene lados rectos.</p>"
    };

    asistenteTexto.innerHTML = info[fig] || "<p>Selecciona una figura.</p>";
}

// Evento que se ejecuta al presionar el botón calcular
boton.addEventListener("click", function () {

    const fig = figura.value; // Figura seleccionada

    // Validación: debe elegir una figura
    if (!fig) {
        alert("Seleccione una figura");
        return;
    }

    let area = 0;       // Variable para el área
    let perimetro = 0; // Variable para el perímetro

    if (fig === "cuadrado") {
        let lado = Number(document.getElementById("lado").value);
        if (!lado) return alert("Ingrese el lado");
        area = lado * lado;
        perimetro = 4 * lado;
    }

    if (fig === "rectangulo") {
        let base = Number(document.getElementById("base").value);
        let altura = Number(document.getElementById("altura").value);
        if (!base || !altura) return alert("Ingrese base y altura");
        area = base * altura;
        perimetro = 2 * (base + altura);
    }

    if (fig === "triangulo") {
        let base = Number(document.getElementById("base").value);
        let altura = Number(document.getElementById("altura").value);
        if (!base || !altura) return alert("Ingrese base y altura");
        area = (base * altura) / 2;
        perimetro = "No se puede calcular sin los 3 lados";
    }

    if (fig === "circulo") {
        let radio = Number(document.getElementById("radio").value);
        if (!radio) return alert("Ingrese el radio");
        area = Math.PI * radio * radio;
        perimetro = 2 * Math.PI * radio;
    }

    // Muestra el resultado final
    resultado.innerHTML = `
        <b>Área:</b> ${area.toFixed(2)} <br>
        <b>Perímetro:</b> ${perimetro}
    `;
});
