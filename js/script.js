
document.addEventListener("DOMContentLoaded", function () {

    // MENU PARA CELULAR

    const menuBotao = document.getElementById("menuBotao");
    const menu = document.querySelector(".menu");

    if (menuBotao && menu) {

        menuBotao.addEventListener("click", function () {
            menu.classList.toggle("aberto");

            const aberto = menu.classList.contains("aberto");
            menuBotao.setAttribute("aria-expanded", aberto);
        });

        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                menu.classList.remove("aberto");
                menuBotao.setAttribute("aria-expanded", "false");
            });
        });
    }


    // FILTRO DE EVENTOS

    const formFiltro = document.getElementById("formFiltro");

    const modal = document.getElementById("modalResultado");
    const fecharModal = document.getElementById("fecharModal");

    const tituloResultado = document.getElementById("tituloResultado");
    const descricaoResultado = document.getElementById("descricaoResultado");
    const linkResultado = document.getElementById("linkResultado");


    if (formFiltro && modal) {

        formFiltro.addEventListener("submit", function (event) {

            event.preventDefault();

            const gosto = document.getElementById("gosto").value;
            const localizacao = document.getElementById("localizacao").value;
            const experiencia = document.getElementById("experiencia").value;

            if (!gosto || !localizacao || !experiencia) {
                alert("Preencha todas as perguntas antes de continuar.");
                return;
            }

            // PONTUAÇÃO DOS EVENTOS

            let planeta = 0;
            let pinkvenom = 0;

            if (gosto === "shows") {
                planeta++;
            }

            if (gosto === "festas") {
                pinkvenom++;
            }

            if (localizacao === "xangri-la") {
                planeta++;
            }

            if (localizacao === "porto-alegre") {
                pinkvenom++;
            }

            if (experiencia === "musica") {
                planeta++;
            }

            if (experiencia === "celebracao") {
                pinkvenom++;
            }


            // ESCOLHA DO EVENTO

            let eventoEscolhido;

            if (planeta > pinkvenom) {
                eventoEscolhido = "planeta";
            }

            else if (pinkvenom > planeta) {
                eventoEscolhido = "pinkvenom";
            }

            else if (gosto === "shows") {
                eventoEscolhido = "planeta";
            }

            else {
                eventoEscolhido = "pinkvenom";
            }


            // MOSTRAR RESULTADO

            if (eventoEscolhido === "planeta") {

                tituloResultado.textContent = "Planeta Atlântida 2027";

                descricaoResultado.textContent =
                    "Pelas suas escolhas, um festival de música em Xangri-Lá pode ser uma ótima opção para você!";

                linkResultado.href = "playnight2.html?evento=planeta";

            }

            else {

                tituloResultado.textContent = "Pink Venom em Porto Alegre";

                descricaoResultado.textContent =
                    "Pelas suas escolhas, uma experiência musical em Porto Alegre pode combinar com você!";

                linkResultado.href = "playnight2.html?evento=pinkvenom";
            }

            modal.classList.add("ativo");
            modal.setAttribute("aria-hidden", "false");

        });


        // FECHAR MODAL PELO BOTÃO

        if (fecharModal) {
            fecharModal.addEventListener("click", function () {
                modal.classList.remove("ativo");
                modal.setAttribute("aria-hidden", "true");
            });
        }


        // FECHAR MODAL CLICANDO FORA

        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.classList.remove("ativo");
                modal.setAttribute("aria-hidden", "true");
            }
        });


        // FECHAR MODAL COM ESC

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                modal.classList.remove("ativo");
                modal.setAttribute("aria-hidden", "true");
            }
        });

    }


    // MOSTRAR O EVENTO ESCOLHIDO NA PLAYNIGHT2.HTML

    const resultadoPlaneta = document.getElementById("resultado-planeta");
    const resultadoPinkVenom = document.getElementById("resultado-pinkvenom");
    const resultadoVazio = document.getElementById("resultado-vazio");

    if (resultadoPlaneta && resultadoPinkVenom && resultadoVazio) {

        const parametros = new URLSearchParams(window.location.search);
        const evento = parametros.get("evento");

        if (evento === "planeta") {

            resultadoPlaneta.hidden = false;

        }

        else if (evento === "pinkvenom") {

            resultadoPinkVenom.hidden = false;

        }

        else {

            resultadoVazio.hidden = false;

        }
    }

});
