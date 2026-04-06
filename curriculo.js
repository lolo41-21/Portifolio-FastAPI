async function carregarDados() {
    try {
        const response = await fetch('http://127.0.0.1:8000/perfil');
        
        if (!response.ok) throw new Error('Falha ao conectar na API');

        const data = await response.json();

        // Aqui os dados da API substituem o "Carregando..."
        document.getElementById('nome').innerText = data.nome;
        document.getElementById('descricao').innerText = data.descricao;
        document.getElementById('formacao').innerText = `${data.formacao} - ${data.instituicao}`;

        // Atualiza a lista de projetos dinamicamente
        const listaProjetos = document.querySelector('.info ul');
        if (listaProjetos) {
            listaProjetos.innerHTML = ""; 
            data.projetos.forEach(projeto => {
                const li = document.createElement('li');
                li.innerText = projeto;
                listaProjetos.appendChild(li);
            });
        }

    } catch (error) {
        console.error('Erro detalhado:', error);
        document.getElementById('nome').innerText = "Erro na API";
        document.getElementById('descricao').innerText = "Certifique-se que o FastAPI está rodando na porta 8000.";
    }
}

carregarDados();