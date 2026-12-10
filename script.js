
// ======================================
// 1. MODO OSCURO Y MODO CLARO
// ======================================

const btnTema = document.getElementById("btn-tema");

btnTema.addEventListener("click", () => {

    document.body.classList.toggle("modo-oscuro");

    if (document.body.classList.contains("modo-oscuro")) {

        btnTema.textContent = "☀️ claro";

    } else {

        btnTema.textContent = "🌙 oscuro";

    }

});


// ======================================
// 2. CALCULADORA DE PROMEDIO
// ======================================

const btnCalcular = document.getElementById("btn-calcular");

btnCalcular.addEventListener("click", () => {

    const nota1 = document.getElementById("nota1").value;
    const nota2 = document.getElementById("nota2").value;
    const nota3 = document.getElementById("nota3").value;

    const resultado = document.getElementById("resultado-promedio");

    // Validar notas vacías

    if (nota1 === "" || nota2 === "" || nota3 === "") {

        resultado.textContent = "Por favor, ingrese las tres notas.";
        resultado.className = "error";

        return;

    }

    const n1 = Number(nota1);
    const n2 = Number(nota2);
    const n3 = Number(nota3);

    // Validar rango de notas

    if (
        !Number.isFinite(n1) || !Number.isFinite(n2) ||
        !Number.isFinite(n3) ||
        n1 < 0 || n1 > 100 ||
        n2 < 0 || n2 > 100 ||
        n3 < 0 || n3 > 100
    ) {

        resultado.textContent = "Las notas deben estar entre 0 y 100.";
        resultado.className = "error";

        return;

    }

    // Calcular promedio

    const promedio = (n1 + n2 + n3) / 3;

    // Determinar estado

    let estado;

    if (promedio >= 51) {

        estado = "Aprobado ✅";
        resultado.className = "exito";

    } else {

        estado = "Reprobado ❌";
        resultado.className = "error";

    }

    // Mostrar resultado

    resultado.textContent =
        "Tu promedio es: " + promedio.toFixed(2) + " - " + estado;

});


// ======================================
// 3. VALIDACIÓN DE FORMULARIO
// ======================================

const form = document.getElementById("form-contacto");

form.addEventListener("submit", (e) => {

    // Evitar envío automático

    e.preventDefault();

    // Obtener datos

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    // Obtener mensajes

    const error = document.getElementById("mensaje-error");
    const exito = document.getElementById("mensaje-exito");

    // Limpiar mensajes anteriores

    error.textContent = "";
    exito.textContent = "";

    // Validar nombre

    if (nombre === "") {

        error.textContent = "Nombre obligatorio.";

        return;

    }

    // Validar correo

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {

        error.textContent = "Ingrese un correo electrónico válido.";

        return;

    }

    // Validar mensaje

    if (mensaje.length < 10) {

        error.textContent = "El mensaje debe tener mínimo 10 caracteres.";

        return;

    }

    // Mostrar confirmación

    exito.textContent = "¡Formulario enviado correctamente! ✅";

    // Limpiar formulario

    form.reset();

});
