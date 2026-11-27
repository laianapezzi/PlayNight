
const eventos = [
    {
        nome: "Noite de Música",
        categoria: "Festas",
        descricao: "Uma noite para curtir com os amigos.",
        local: "Porto Alegre",
        data: "15/12/2026",
        horario: "21h",
        preco: 35,
        imagem: "imagens/festa.jpg"
    },
    {
        nome: "Festival de Música",
        categoria: "Shows",
        descricao: "Uma experiência musical cheia de energia.",
        local: "Porto Alegre",
        data: "18/12/2026",
        horario: "19h",
        preco: 60,
        imagem: "imagens/show.jpg"
    },
    {
        nome: "Encontro Esportivo",
        categoria: "Esportes",
        descricao: "Atividade para movimentar o dia.",
        local: "Canoas",
        data: "20/12/2026",
        horario: "10h",
        preco: 20,
        imagem: "imagens/esporte.jpg"
    },
    {
        nome: "Mostra Cultural",
        categoria: "Cultura",
        descricao: "Arte, cultura e novas experiências.",
        local: "Porto Alegre",
        data: "22/12/2026",
        horario: "16h",
        preco: 15,
        imagem: "imagens/cultura.jpg"
    },
    {
        nome: "Aula de Dança",
        categoria: "Dança",
        descricao: "Uma atividade para aprender e se divertir.",
        local: "Canoas",
        data: "23/12/2026",
        horario: "18h",
        preco: 25,
        imagem: "imagens/esporte.jpg"
    },
    {
        nome: "Encontro Musical",
        categoria: "Música",
        descricao: "Uma programação para quem ama música.",
        local: "Porto Alegre",
        data: "26/12/2026",
        horario: "17h",
        preco: 30,
        imagem: "imagens/show.jpg"
    }
];

// BUSCA DE EVENTOS

const formulario = document.getElementById("formBusca");

if (formulario) {
    const parametros = new URLSearchParams(window.location.search);
    const categoriaInicial = parametros.get("categoria");

    if (categoriaInicial) {
        const checkbox = document.querySelector(
            `input[name="categoria"][value="${categoriaInicial}"]`
        );

        if (checkbox) checkbox.checked = true;
    }

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const categorias = Array.from(
            document.querySelectorAll('input[name="categoria"]:checked')
        ).map(item => item.value);

        const local = document.getElementById("localizacao").value.trim();
        const preco = document.getElementById("preco").value;

        localStorage.setItem("categorias", JSON.stringify(categorias));
        localStorage.setItem("local", local);
        localStorage.setItem("preco", preco);

        window.location.href = "playnight2.html";
    });
}

// LOCALIZAÇÃO

function buscarLocalizacao() {
    const campo = document.getElementById("localizacao");

    if (!navigator.geolocation) {
        alert("Teu navegador não suporta localização.");
        return;
    }

    campo.placeholder = "Buscando localização...";

    navigator.geolocation.getCurrentPosition(
        function() {
            campo.placeholder = "Localização identificada! Digita tua cidade.";
            alert("Localização identificada. Digita tua cidade para filtrar os eventos.");
        },
        function() {
            campo.placeholder = "Não foi possível acessar. Digita tua cidade.";
            alert("Não conseguimos acessar tua localização. Tu pode digitar tua cidade.");
        }
    );
}

// MOSTRAR RESULTADOS

function mostrarEventos() {
    const lista = document.getElementById("listaEventos");

    if (!lista) return;

    const categorias = JSON.parse(
        localStorage.getItem("categorias") || "[]"
    );

    const local = (localStorage.getItem("local") || "").toLowerCase();
    const preco = localStorage.getItem("preco");

    let filtrados = eventos.filter(evento => {
        const combinaCategoria =
            categorias.length === 0 || categorias.includes(evento.categoria);

        const combinaLocal =
            !local || evento.local.toLowerCase().includes(local);

        const combinaPreco =
            preco === "" || preco === null || evento.preco <= Number(preco);

        return combinaCategoria && combinaLocal && combinaPreco;
    });

    const resumo = document.getElementById("resumoBusca");

    if (resumo) {
        resumo.textContent = `${filtrados.length} evento(s) encontrado(s).`;
    }

    if (filtrados.length === 0) {
        lista.innerHTML = `
            <p class="mensagem-vazia">
                Não encontramos eventos com esses filtros.
                Tenta alterar tua busca!
            </p>
        `;
        return;
    }

    lista.innerHTML = filtrados.map(evento => `
        <article class="evento-card">
            <img src="${evento.imagem}" alt="${evento.nome}">
            <div class="evento-info">
                <span class="evento-categoria">${evento.categoria}</span>
                <h3>${evento.nome}</h3>
                <p>${evento.descricao}</p>
                <p>⌖ ${evento.local}</p>
                <p>▣ ${evento.data}</p>
                <p>◷ ${evento.horario}</p>
                <span class="evento-preco">
                    R$ ${evento.preco.toFixed(2).replace(".", ",")}
                </span>
            </div>
        </article>
    `).join("");
}

document.addEventListener("DOMContentLoaded", mostrarEventos);
