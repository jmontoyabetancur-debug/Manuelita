const colores = [
    "#FFFFFF",
    "#E3F2FD",
    "#D6C6FF"
];
const musica = document.getElementById("musica");
const mensaje = document.getElementById("mensaje");
const inicio = document.getElementById("inicio");
const frases = [
"Podría pasar horas mirándote y aun así sentir que no fue suficiente.",
"Me encanta la tranquilidad que siento cuando estoy contigo.",
"Eres la persona más hermosa que han visto mis ojos.",
"Cada día encuentro una razón nueva para enamorarme de ti.",
"Gracias por hacer que mi vida sea mucho más bonita.",
"Tu sonrisa tiene la extraña capacidad de mejorar cualquiera de mis días.",
"Si pudiera volver a empezar, volvería a escogerte.",
"No necesito días perfectos mientras pueda compartirlos contigo.",
"Eres esa persona con la que quiero contar cada historia de mi vida.",
"Me haces sentir querido de una forma que nunca imaginé.",
"A tu lado hasta los momentos más simples se convierten en recuerdos especiales.",
"Eres increíble, incluso en los días en los que tú no lo ves.",
"Admiro la persona que eres y todo el esfuerzo que haces cada día.",
"No hay nadie en el mundo que se compare contigo.",
"Eres mucho más fuerte de lo que crees.",
"Tu forma de ver el mundo es una de las cosas que más amo de ti.",
"Contigo aprendí que amar también significa sentir paz.",
"Me haces feliz simplemente por existir.",
"Ojalá pudieras verte con los mismos ojos con los que yo te veo.",
"Gracias por dejarme formar parte de tu vida.",
"No dejes que un mal día te haga olvidar lo increíble que eres.",
"Estoy muy orgulloso de la mujer en la que te has convertido.",
"Aunque a veces dudes de ti, yo nunca dudo de todo lo que eres capaz de hacer.",
"Tu talento es enorme, incluso cuando otros no saben apreciarlo.",
"Siempre voy a estar de tu lado.",
"Nunca olvides lo valiosa que eres para mí.",
"Espero que nunca dejes de creer en ti, porque yo creo en ti todos los días.",
"Verte luchar por tus sueños me hace admirarte todavía más.",
"Eres suficiente, exactamente como eres.",
"Te amo en tus mejores días y también en los difíciles."
];
let frasesDisponibles = [...frases];
let mensajeFinalMostrado = false;

const contenedor = document.getElementById("estrellas");

for(let i=0; i<200; i++){

    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    estrella.style.left = Math.random()*100 + "%";

    estrella.style.top = Math.random()*100 + "%";

    const tamaño = Math.random()*4 + 1;
    estrella.style.animation = `titilar ${2 + Math.random() * 4}s infinite`;
    estrella.style.width = tamaño + "px";
    estrella.style.height = tamaño + "px";

    estrella.style.background =
    colores[Math.floor(Math.random()*colores.length)];
    
    estrella.addEventListener("click", () => {

        if (mensajeFinalMostrado) return;

        if (frasesDisponibles.length > 0) {

            const indice = Math.floor(Math.random() * frasesDisponibles.length);

            mensaje.textContent = frasesDisponibles[indice];

            mensaje.style.opacity = "1";

            frasesDisponibles.splice(indice, 1);

        } else {

            mensaje.textContent = "TE AMO CON TODO MI CORAZÓN❤️";

            mensaje.style.opacity = "1";

            mensajeFinalMostrado = true;

        }

    });
    contenedor.appendChild(estrella);

}

let musicaIniciada = false;

document.addEventListener("click", () => {

    if (!musicaIniciada) {

        musica.play();

        musicaIniciada = true;

    }

});

let iniciado = false;

inicio.addEventListener("click", () => {

    if(iniciado) return;

    iniciado = true;

    musica.play();

    inicio.style.opacity = "0";

    setTimeout(() => {

        inicio.style.display = "none";

    },1000);

});
