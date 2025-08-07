function verificarRespuesta(respuestaUsuario, respuestaCorrecta) {
    return respuestaUsuario.toLowerCase().trim() === respuestaCorrecta.toLowerCase()
}

function mostrarResultado(puntaje, totalPreguntas) {
    alert(`Tu puntaje final fue ${puntaje} de ${totalPreguntas}`);

    if (puntaje === totalPreguntas) {
        alert ("Puntaje PERFECTO!");
    } else if (puntaje >= totalPreguntas / 2) {
        alert ("Nada mal, se puede mejorar.");
    } else {
        alert ("Hay que estudiar un poco mas!");
    }
}

const preguntas = [
    { pregunta: "Cual es la capital de Argentina?", respuesta: "Buenos Aires"},
    { pregunta: "Cual es la capital de Uruguay?", respuesta: "Montevideo"},
    { pregunta: "Cual es la capital de Canada?", respuesta: "Otawwa"},
    { pregunta: "Cual es la capital de Panama?", respuesta: "Panama"},
    { pregunta: "Cual es la capital de Bolivia?", respuesta: "Sucre"},
];

let puntaje = 0;

alert ("Bienvenido al Cuestionario 'Capitales de America'");

for (let i=0; i < preguntas.length; i++) {
    const respuestaUsuario = prompt (preguntas[i].pregunta);

    if (verificarRespuesta (respuestaUsuario, preguntas[i].respuesta)) {
        alert ("Respuesta correcta!");
        puntaje ++;
    } else {
        alert (`Incorrecto. La respuesta correcta es: ${preguntas[i].respuesta}`);
    }
}

mostrarResultado (puntaje, preguntas.length);

console.log(`El usuario obtuvo ${puntaje} de ${preguntas.length} puntos.`);