// ====================================================================
// script.js
// Autor: Issufo Gulamo
// Este arquivo contém todo o código JavaScript para a página
// que lida com a interatividade, manipulação de eventos e validação
// de formulário.
// ====================================================================

// 🎉 Parte 1: Manipulação de Eventos em JavaScript
// Esta seção demonstra como usar ouvintes de eventos para reagir a ações do usuário.

// Seleciona o botão e o parágrafo de mensagem
const meuBotao = document.getElementById('meuBotao');
const mensagem = document.getElementById('mensagem');

// Adiciona um ouvinte de evento para o clique no botão
meuBotao.addEventListener('click', () => {
    mensagem.textContent = 'Você clicou no botão! A interatividade é incrível, não é?';
    mensagem.style.color = '#007bff';
});

// ====================================================================

// 🎮 Parte 2: Construindo Elementos Interativos
// Aqui, criamos dois recursos interativos: um alternador de modo e um FAQ recolhível.

// Recurso 1: Alternador de Modo Claro/Escuro
const toggleModoBtn = document.getElementById('toggleModo');
const body = document.body;

// Ouve o clique no botão de alternância
toggleModoBtn.addEventListener('click', () => {
    // Alterna a classe 'escuro' no corpo do documento
    body.classList.toggle('escuro');

    // Mudar o texto do botão com base no modo atual
    if (body.classList.contains('escuro')) {
        toggleModoBtn.textContent = 'Alternar para Modo Claro';
    } else {
        toggleModoBtn.textContent = 'Alternar para Modo Escuro';
    }
});

// Recurso 2: FAQ Recolhível
// Seleciona todas as perguntas do FAQ
const perguntasFaq = document.querySelectorAll('.faq-pergunta');

// Itera sobre cada pergunta para adicionar um ouvinte de evento
perguntasFaq.forEach(pergunta => {
    pergunta.addEventListener('click', () => {
        // Encontra o elemento irmão (irmão adjacente) que é a resposta
        const resposta = pergunta.nextElementSibling;
        
        // Alterna a classe 'mostrar' para exibir ou ocultar a resposta
        resposta.classList.toggle('mostrar');
    });
});

// ====================================================================

// 📋✅ Parte 3: Validação de Formulário com JavaScript
// Esta seção valida um formulário de cadastro, impedindo o envio de dados incorretos.

const form = document.getElementById('cadastroForm');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');

const erroNome = document.getElementById('erroNome');
const erroEmail = document.getElementById('erroEmail');
const erroSenha = document.getElementById('erroSenha');
const sucessoMsg = document.getElementById('sucesso');

// Ouve o evento de 'submit' do formulário
form.addEventListener('submit', (e) => {
    // Impede o envio padrão do formulário, permitindo a validação via JavaScript
    e.preventDefault();

    // Limpa todas as mensagens de erro e sucesso anteriores
    erroNome.textContent = '';
    erroEmail.textContent = '';
    erroSenha.textContent = '';
    sucessoMsg.textContent = '';
    
    let formValido = true;

    // Lógica de validação para o campo Nome
    if (nomeInput.value.length < 3) {
        erroNome.textContent = 'O nome deve ter no mínimo 3 caracteres.';
        formValido = false;
    }

    // Lógica de validação para o campo E-mail usando uma expressão regular (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        erroEmail.textContent = 'Por favor, insira um e-mail válido.';
        formValido = false;
    }

    // Lógica de validação para o campo Senha
    // A senha deve ter no mínimo 8 caracteres, pelo menos um número e um caractere especial.
    const senhaRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
    if (!senhaRegex.test(senhaInput.value)) {
        erroSenha.textContent = 'A senha deve ter 8+ caracteres, com pelo menos um número e um caractere especial.';
        formValido = false;
    }

    // Se todas as validações passarem, o formulário é considerado válido
    if (formValido) {
        sucessoMsg.textContent = '✅ Formulário enviado com sucesso!';
        // Aqui você pode adicionar a lógica para enviar os dados, como uma chamada de API.
    }
});