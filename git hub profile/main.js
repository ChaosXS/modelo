document.addEventListener('DOMContentLoaded', function() {
    // Substitua 'oseuusuario' pelo seu login do GitHub
    const endpoint = 'https://api.github.com/users/chaosxs';
    
    const nameElement = document.querySelector('#name');
    const usernameElement = document.querySelector('#username');
    const avatarElement = document.querySelector('#avatar');
    const reposElement = document.querySelector('#repos');
    const followersElement = document.querySelector('#followers');
    const followingElement = document.querySelector('#following');
    const linkElement = document.querySelector('#profile-link');

    async function buscarDados() {
        // [1] Uso do bloco try...catch conforme exigido
        try {
            const resposta = await fetch(endpoint);
            
            if (!resposta.ok) {
                throw new Error("Erro ao buscar dados da API");
            }

            // [1] Preenchimento dos dados via requisição Ajax
            const json = await resposta.json();

            nameElement.innerText = json.name;
            usernameElement.innerText = `@${json.login}`;
            avatarElement.src = json.avatar_url;
            reposElement.innerText = json.public_repos;
            followersElement.innerText = json.followers;
            followingElement.innerText = json.following;
            linkElement.href = json.html_url;

        } catch (erro) {
            // Tratamento de erro caso a requisição falhe
            console.error("Ocorreu um erro:", erro);
            alert("Não foi possível carregar os dados do perfil.");
        }
    }

    buscarDados();
});