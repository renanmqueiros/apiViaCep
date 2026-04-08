// ============================================================
// 📍 1. MAPEAMENTO: Conectando o JS com os campos do HTML
// ============================================================
const inputCep        = document.querySelector('#cep');
const inputLogradouro = document.querySelector('#logradouro');
const inputBairro     = document.querySelector('#bairro');
const inputCidade     = document.querySelector("#cidade");
const inputUf         = document.querySelector('#uf');
const message         = document.querySelector('#message');

// ============================================================
// 🚀 2. FUNÇÃO PRINCIPAL: Buscar o endereço na internet
// ============================================================
async function buscaEndereco(cep) {
    // Feedback visual imediato (importante para não perder o foco)
    message.textContent = "Buscando...🕵🏽‍♂️";
    message.className = "carregando";

    try {
        // Pega os dados do site ViaCEP (precisa do https://)
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
       
        // Se a conexão falhar, pula direto para o catch (erro)
        if (!response.ok) throw new Error();

        const data = await response.json();

        // Se o CEP tiver 8 números mas não existir no banco de dados
        if (data.erro) {
            exibirErro("CEP não encontrado ❌");
            limparFormulario();
            return;
        }

        // --- SUCESSO: Onde a "mágica" acontece (preenche os campos) ---
        inputLogradouro.value = data.logradouro;
        inputBairro.value     = data.bairro;
        inputCidade.value     = data.localidade;
        inputUf.value         = data.uf;

        message.textContent = "Endereço encontrado! ✅";
        message.className = "sucesso";

    } catch (error) {
        exibirErro('Erro de conexão. Verifique sua internet! 🌐');
    }
}

// ============================================================
// 🛠️ 3. FUNÇÕES DE APOIO: Organizam a casa
// ============================================================

// Mostra mensagem de erro em vermelho
function exibirErro(msg) {
    message.textContent = msg;
    message.className = "error";
}

// Limpa apenas os campos de endereço
function limparFormulario() {
    inputBairro.value = "";
    inputCidade.value = "";
    inputLogradouro.value = "";
    inputUf.value = "";
}

// Reseta tudo para o estado inicial
function limparTudo() {
    limparFormulario();
    inputCep.value = "";
    message.textContent = "";
    inputCep.focus(); // Volta o cursor para o começo
}

// ============================================================
// ⚡ 4. GATILHOS (EVENTOS): O que faz o código rodar?
// ============================================================

// Gatilho A: Quando o usuário sai do campo de texto (blur)
inputCep.addEventListener('blur', () => {
    const valorCep = inputCep.value.replace(/\D/g, ''); // Limpa pontos e traços
   
    if (valorCep.length === 8) {
        buscaEndereco(valorCep); // Executa se tiver 8 números
    } else if (valorCep.length > 0) {
        exibirErro("O CEP precisa ter 8 números! 🔢");
        limparFormulario();
    }
});

const btnBuscar = document.querySelector('#btnBuscar');
const btnLimpar = document.querySelector('#btnLimpar');

// Gatilho B: Quando clica no botão Buscar
if (btnBuscar) {
    btnBuscar.addEventListener('click', (e) => {
        e.preventDefault(); // Não deixa a página recarregar
        const valorCep = inputCep.value.replace(/\D/g, '');
       
        if (valorCep.length === 8) {
            buscaEndereco(valorCep);
        } else {
            exibirErro("Digite um CEP válido.");
        }
    });
}

// Gatilho C: Quando clica no botão Limpar
if (btnLimpar) {
    btnLimpar.addEventListener('click', (e) => {
        e.preventDefault();
        limparTudo();
    });
}