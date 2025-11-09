const botao = document.getElementById("mostrar");
const favoritar = document.getElementById("favoritar");
const verFavoritos = document.getElementById("verFavoritos");
const info = document.getElementById("info");
const img = document.getElementById("imagem");
const favoritosDiv = document.getElementById("listaFavoritos");
const favoritosSection = document.getElementById("favoritos");

let imagemAtual = "";
let nomeRaca = "";

// Mostrar cachorro
botao.addEventListener("click", async () => {
    botao.textContent = "Carregando...";
    img.style.opacity = "0";
    info.textContent = "";

    try {
        const resposta = await fetch("https://dog.ceo/api/breeds/image/random");
        const dados = await resposta.json();

        img.src = dados.message;
        imagemAtual = dados.message;

        // Formata o nome da raça
        const partes = dados.message.split("/");
        let raca = partes[4];
        if (raca.includes("-")) raca = raca.split("-").reverse().join(" ");
        const palavras = raca.split(" ");
        nomeRaca = palavras.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
        info.textContent = `Raça: ${nomeRaca}`;

        img.onload = () => (img.style.opacity = "1");
        botao.textContent = "Mostrar outro cachorro!";
    } catch (erro) {
        console.error(erro);
        botao.textContent = "Erro! Tente novamente";
        info.textContent = "Não foi possível carregar o nome da raça 😢";
    }
});

// Favoritar cachorro
favoritar.addEventListener("click", () => {
    if (!imagemAtual) return;
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    if (!favoritos.includes(imagemAtual)) {
        favoritos.push(imagemAtual);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
        alert("🐾 Cachorro adicionado aos favoritos!");
    } else {
        alert("⚠️ Esse cachorro já está nos favoritos!");
    }
});

// Ver/ocultar favoritos
verFavoritos.addEventListener("click", () => {
    if (favoritosSection.style.display === "none") {
        carregarFavoritos();
        favoritosSection.style.display = "block";
        verFavoritos.textContent = "❌ Ocultar Favoritos";
    } else {
        favoritosSection.style.display = "none";
        verFavoritos.textContent = "⭐ Ver Favoritos";
    }
});

// Carregar favoritos
function carregarFavoritos() {
    favoritosDiv.innerHTML = "";
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    if (favoritos.length === 0) {
        favoritosDiv.innerHTML = "<p>Nenhum favorito ainda 🐕</p>";
        return;
    }

    favoritos.forEach(url => {
        const mini = document.createElement("img");
        mini.src = url;
        mini.title = "Clique para remover dos favoritos";

        // Remover ao clicar
        mini.addEventListener("click", () => {
            if (confirm("Remover este cachorro dos favoritos?")) {
                removerFavorito(url);
                carregarFavoritos(); // atualiza a lista
            }
        });

        favoritosDiv.appendChild(mini);
    });
}

// Remover favorito do localStorage
function removerFavorito(url) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    favoritos = favoritos.filter(fav => fav !== url);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
}