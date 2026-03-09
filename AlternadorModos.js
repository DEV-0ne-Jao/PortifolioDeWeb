/* Soli Deo Gloria */

let boto = document.getElementById("btnMudarModo");

let Href;

function TipoHref(num) {
    Href = num
}

boto.addEventListener("click", mudarModo);

function mudarModo() {
    let estilo = document.getElementById("EstiloPagina");

    if (estilo.href.includes("CSS/ModoClaro.css") && Href === 3 ) {
        estilo.href = "../../CSS/ModoEscuro.css"

    } else if (estilo.href.includes("CSS/ModoClaro.css") && Href === 2 ) {
        estilo.href = "../CSS/ModoEscuro.css"

    } else if (estilo.href.includes("CSS/ModoClaro.css")  && Href === 1 ) {
        estilo.href = "CSS/ModoEscuro.css"

    }

    else if (estilo.href.includes("CSS/ModoEscuro.css") && Href === 3 ) {
        estilo.href = "../../CSS/ModoClaro.css"

    } else if (estilo.href.includes("CSS/ModoEscuro.css") && Href === 2 ) {
        estilo.href = "../CSS/ModoClaro.css"

    } else if (estilo.href.includes("CSS/ModoEscuro.css") && Href === 1 ) {
        estilo.href = "CSS/ModoClaro.css"
    }
}