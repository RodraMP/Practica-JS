function verificarRespuesta(respuestaUsuario, respuestaCorrecta) {
    return respuestaUsuario.toLowerCase().trim() === respuestaCorrecta.toLowerCase()
}

const preguntas = [
    { pregunta: "Cual es la capital de Argentina?", respuesta: "Buenos Aires" },
    { pregunta: "Cual es la capital de Uruguay?", respuesta: "Montevideo" },
    { pregunta: "Cual es la capital de Canada?", respuesta: "Otawwa" },
    { pregunta: "Cual es la capital de Panama?", respuesta: "Panama" },
    { pregunta: "Cual es la capital de Bolivia?", respuesta: "Sucre" },
];


let puntaje = 0;

const puntajeAct = document.getElementById("puntajeActual");
const puntajeGuardado = document.getElementById("puntajeGuardado");
const ultimoPuntaje = localStorage.getItem("puntaje");
if (ultimoPuntaje) {
    puntajeGuardado.textContent = `Último puntaje guardado: ${ultimoPuntaje} puntos.`;
}
puntajeAct.textContent = `Puntaje actual: ${puntaje}`;



function mostrarPreguntas() {
    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    preguntas.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "pregunta";

        const titulo = document.createElement("h3");
        titulo.textContent = item.pregunta;

        const input = document.createElement("input");
        input.type = "text";
        input.id = `respuesta-${index}`;

        const boton = document.createElement("button");
        boton.textContent = "Responder";

        const feedback = document.createElement("p");
        feedback.className = "feedback";

        boton.addEventListener("click", () => {
            const respuestaUsuario = input.value;

            if (verificarRespuesta(respuestaUsuario, item.respuesta)) {
                feedback.textContent = "¡Respuesta correcta!";
                feedback.classList.add("correcto");
                feedback.classList.remove("incorrecto");
                puntaje++;
            } else {
                feedback.textContent = `¡Incorrecto! La respuesta era: ${item.respuesta}`;
                feedback.classList.add("incorrecto");
                feedback.classList.remove("correcto");
            }

            puntajeAct.textContent = `Puntaje actual: ${puntaje}`;
            localStorage.setItem("puntaje", puntaje);


            input.disabled = true;
            boton.disabled = true;
        });

        div.appendChild(titulo);
        div.appendChild(input);
        div.appendChild(boton);
        div.appendChild(feedback);
        contenedor.appendChild(div);
    });
}

mostrarPreguntas();