/* =====================================
   TROCAR DE TELA
===================================== */

function irPara(id) {

    const telas =
        document.querySelectorAll(".tela");


    telas.forEach(tela => {

        tela.classList.remove("ativa");

    });


    const destino =
        document.getElementById(id);


    if (destino) {

        destino.classList.add("ativa");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* =====================================
   CONTADOR

   12/11/2025 às 20:30
===================================== */

const dataInicio =
    new Date(
        2025,
        10,
        12,
        20,
        30,
        0
    );


function atualizarContador() {

    const agora =
        new Date();


    let diferenca =
        agora - dataInicio;


    if (diferenca < 0) {
        diferenca = 0;
    }


    const segundo = 1000;

    const minuto =
        segundo * 60;

    const hora =
        minuto * 60;

    const dia =
        hora * 24;


    const dias =
        Math.floor(
            diferenca / dia
        );


    const horas =
        Math.floor(
            (diferenca % dia) / hora
        );


    const minutos =
        Math.floor(
            (diferenca % hora) / minuto
        );


    const segundos =
        Math.floor(
            (diferenca % minuto) / segundo
        );


    document.getElementById(
        "dias"
    ).textContent = dias;


    document.getElementById(
        "horas"
    ).textContent =
        String(horas).padStart(
            2,
            "0"
        );


    document.getElementById(
        "minutos"
    ).textContent =
        String(minutos).padStart(
            2,
            "0"
        );


    document.getElementById(
        "segundos"
    ).textContent =
        String(segundos).padStart(
            2,
            "0"
        );

}


atualizarContador();


setInterval(
    atualizarContador,
    1000
);


/* =====================================
   CORAÇÕES FLUTUANDO
===================================== */

function criarCoracao() {

    const coracao =
        document.createElement(
            "div"
        );


    coracao.innerHTML = "❤️";


    coracao.style.position =
        "fixed";


    coracao.style.left =
        Math.random() * 100 + "vw";


    coracao.style.bottom =
        "-30px";


    coracao.style.fontSize =
        (
            Math.random() * 15 + 10
        ) + "px";


    coracao.style.opacity =
        Math.random() * 0.5 + 0.2;


    coracao.style.pointerEvents =
        "none";


    coracao.style.zIndex =
        "1";


    const duracao =
        Math.random() * 5 + 5;


    coracao.style.transition =
        `
        transform ${duracao}s linear,
        opacity ${duracao}s linear
        `;


    document.body.appendChild(
        coracao
    );


    setTimeout(() => {

        coracao.style.transform =
            `
            translateY(-110vh)
            rotate(${Math.random() * 360}deg)
            `;

        coracao.style.opacity = "0";

    }, 100);


    setTimeout(() => {

        coracao.remove();

    }, duracao * 1000 + 500);

}


setInterval(
    criarCoracao,
    900
);