// VARIÁVEIS GLOBAIS
const STORAGE_KEY = 'ong_voluntarios';
const conteudoPrincipal = document.getElementById('conteudo-principal');


function carregarVoluntarios() {
    const dadosSalvos = localStorage.getItem(STORAGE_KEY);
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
}

function salvarVoluntarios(voluntarios) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(voluntarios));
}

function adicionarVoluntario(dados) {
    const listaAtual = carregarVoluntarios();
    const novoVoluntario = {
        id: Date.now(),
        dataCadastro: new Date().toLocaleDateString('pt-BR'),
        ...dados
    };
    listaAtual.push(novoVoluntario);
    salvarVoluntarios(listaAtual);
    return novoVoluntario;
}

function limparVoluntarios() {
    if (confirm("Tem certeza que deseja limpar todos os dados de voluntários salvos localmente?")) {
        localStorage.removeItem(STORAGE_KEY);
        navegar('#lista-voluntarios');
    }
}


function templateHome() {
    return `
        <section>
            <h2>Conheça algum dos nossos gatinhos</h2>
            <div class="img-galeria">
                <img src="img/pexels-peng-louis-587527-1643456.jpg" alt="Gatinho 1 para adoção">
                <img src="img/pexels-pixabay-45170.jpg" alt="Gatinho 2 para adoção">
            </div>
            <p style="margin-top: 20px;">Use o menu para navegar entre Projetos, Cadastro e Contato.</p>
        </section>
    `;
}

function templateProjetos() {
    const tabelaHTML = `
        <table class="tabela-voluntariado">
            <thead>
                <tr>
                    <th>Área de Atuação</th>
                    <th>O que Você Fará</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td data-label="Área de Atuação">Cuidados Diretos</td>
                    <td data-label="O que Você Fará">Auxiliar na alimentação, higiene, medicação e carinho aos gatinhos.</td>
                </tr>
                <tr>
                    <td data-label="Área de Atuação">Lar Temporário (LT)</td>
                    <td data-label="O que Você Fará">Abrir sua casa para um gatinho em recuperação.</td>
                </tr>
                <tr>
                    <td data-label="Área de Atuação">Ações e Eventos</td>
                    <td data-label="O que Você Fará">Ajudar na organização de feiras de adoção e mutirões.</td>
                </tr>
            </tbody>
        </table>
    `;

    return `
        <section>
            <h2>Nossos Projetos e Voluntariado</h2>
            <h3>Projeto de Resgate</h3>
            <p>Este é o nosso projeto de resposta imediata. Consiste no resgate de gatinhos em situação de risco, vítimas de abandono, maus-tratos, acidentes ou doenças graves.</p>
            
            <section>
                <h3>Gatinhos Resgatados</h3>
                <div class="img-galeria">
                    <img src="img/pexels-ezz7-979503.jpg" alt="Gatinho resgatado 1">
                    <img src="img/pexels-ian-panelo-16278340.jpg" alt="Gatinho resgatado 2">
                </div>
            </section>
            
            <section class="secao-voluntariado">
                <h2>Voluntariado</h2>
                <p>Nossa ONG é movida a miados e, principalmente, por mãos e corações dedicados.</p>
                ${tabelaHTML}
                <a class="btn-voluntario" href="#cadastro">Seja um voluntário!</a>
            </section>
        </section>
    `;
}

function templateContato() {
    return `
        <section id="secao-contato">
            <h2>Fale Conosco</h2>
            <h3>Você se interessou pelo nosso projeto? Quer saber mais, mandar ideias ou contribuir de alguma forma?</h3>
            <h4>Nossos contatos:
                <p><i class="fa-brands fa-instagram"></i><a href="#">Instagram</a></p>
                <p><i class="fa-brands fa-whatsapp"></i><a href="#">WhatsApp</a></p>
                <p><i class="fa-brands fa-telegram"></i><a href="#">Telegram</a></p>
            </h4>
        </section>
    `;
}

function templateCadastro() {
    return `
        <section>
            <h2>Cadastre-se para se tornar um voluntário</h2>
            <p><a href="#lista-voluntarios">Ver lista de voluntários cadastrados</a></p>
            <form id="meu-formulario" class="form-voluntario">
                <fieldset>
                    <legend>Informações Pessoais</legend>
                    
                    <label for="nome">Nome Completo:</label>
                    <input type="text" id="nome" name="nome" required minlength="3">
                    <span class="erro-mensagem" id="erro-nome"></span>
                    
                    <label for="email">E-mail:</label>
                    <input type="email" id="email" name="email" required>
                    <span class="erro-mensagem" id="erro-email"></span>

                    <label for="senha">Crie uma Senha (mínimo 6 caracteres):</label>
                    <input type="password" id="senha" name="senha" required minlength="6">
                    <span class="erro-mensagem" id="erro-senha"></span>
                </fieldset>

                <fieldset>
                    <legend>Áreas de Interesse</legend>
                    
                    <label for="area">Área de Atuação:</label>
                    <select id="area" name="area" required>
                        <option value="">Selecione uma opção</option>
                        <option value="cuidados">Cuidados Diretos</option>
                        <option value="lt">Lar Temporário</option>
                        <option value="eventos">Ações e Eventos</option>
                        <option value="habilidades">Habilidades Profissionais</option>
                    </select>
                </fieldset>

                <button type="submit">Enviar Cadastro</button>
            </form>
        </section>
    `;
}

function templateListaVoluntarios() {
    const voluntarios = carregarVoluntarios();
    let listaHTML = '';

    if (voluntarios.length === 0) {
        listaHTML = '<p>Ainda não há voluntários cadastrados no seu navegador. Cadastre-se agora!</p>';
    } else {
        listaHTML = `
            <table class="tabela-lista-voluntarios">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Área</th>
                        <th>Cadastrado em</th>
                    </tr>
                </thead>
                <tbody>
        `;
        voluntarios.forEach(v => {
            listaHTML += `
                <tr>
                    <td>${v.nome}</td>
                    <td>${v.email}</td>
                    <td>${v.area}</td>
                    <td>${v.dataCadastro}</td>
                </tr>
            `;
        });
        listaHTML += '</tbody></table>';
    }

    return `
        <section>
            <h2>👥 Dashboard de Voluntários Cadastrados</h2>
            <p>Os ${voluntarios.length} cadastros abaixo foram carregados do Local Storage.</p>
            ${listaHTML}
            <button onclick="limparVoluntarios()" style="margin-top: 20px;">Limpar todos os dados locais</button>
        </section>
    `;
}


function validarCampo(inputElement, erroElement, regex, mensagemErro) {
    const valor = inputElement.value.trim();
    let valido = true;

    if (inputElement.required && valor === '') {
        erroElement.textContent = 'Este campo é obrigatório.';
        valido = false;
    } else if (regex && !regex.test(valor)) {
        erroElement.textContent = mensagemErro;
        valido = false;
    } else if (inputElement.minLength > 0 && valor.length < inputElement.minLength) {
        erroElement.textContent = `Mínimo de ${inputElement.minLength} caracteres.`;
        valido = false;
    } else {
        erroElement.textContent = '';
    }
    
    inputElement.classList.toggle('invalido', !valido);
    return valido;
}

function anexarValidadorFormulario() {
    const form = document.getElementById('meu-formulario');
    if (!form) return;

    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');

    const erroNome = document.getElementById('erro-nome');
    const erroEmail = document.getElementById('erro-email');
    const erroSenha = document.getElementById('erro-senha');

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexNome = /^[a-zA-Z\s]{3,}$/;

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const nomeValido = validarCampo(nomeInput, erroNome, regexNome, 'Nome inválido (apenas letras, min. 3).');
        const emailValido = validarCampo(emailInput, erroEmail, regexEmail, 'Formato de email inválido.');
        const senhaValida = validarCampo(senhaInput, erroSenha, null, 'A senha deve ter no mínimo 6 caracteres.');
        
        if (nomeValido && emailValido && senhaValida) {
            const dadosForm = {
                nome: nomeInput.value.trim(),
                email: emailInput.value.trim(),
                senha: senhaInput.value.trim(),
                area: document.getElementById('area').value
            };
            
            adicionarVoluntario(dadosForm);

            alert("✅ Sucesso! Cadastro salvo localmente. Você será redirecionado para a lista de voluntários.");
            form.reset();
            window.location.hash = '#lista-voluntarios'; 

        } else {
            alert("❌ Erro de Preenchimento: Corrija os campos em vermelho antes de enviar.");
        }
    });

    nomeInput.addEventListener('blur', () => validarCampo(nomeInput, erroNome, regexNome, 'Nome inválido (apenas letras, min. 3).'));
    emailInput.addEventListener('blur', () => validarCampo(emailInput, erroEmail, regexEmail, 'Formato de email inválido.'));
    senhaInput.addEventListener('blur', () => validarCampo(senhaInput, erroSenha, null, 'A senha deve ter no mínimo 6 caracteres.'));
}


function MenuAside() {
    const asideMenu = document.getElementById('menu-nav');
    const botaoAbrir = document.getElementById('botao-menu');

    if (asideMenu && botaoAbrir) {
        botaoAbrir.addEventListener('click', () => {
            asideMenu.classList.toggle('aberto');
        });
        const navLinks = asideMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                asideMenu.classList.remove('aberto');
            });
        });
    } else {
        console.warn("Aviso: Elementos do menu não encontrados.");
    }
}

const rotas = {
    '#home': templateHome,
    '#projetos': templateProjetos,
    '#contato': templateContato,
    '#cadastro': templateCadastro,
    '#lista-voluntarios': templateListaVoluntarios,
    '': templateHome
};

function navegar(hash) {
    const templateFuncao = rotas[hash] || rotas[''];
    
    if (conteudoPrincipal) {
        conteudoPrincipal.innerHTML = templateFuncao();
        
        if (hash === '#cadastro') {
            anexarValidadorFormulario();
        }
    }
}

window.addEventListener('hashchange', () => {
    navegar(window.location.hash);
});

document.addEventListener('DOMContentLoaded', () => {
    MenuAside(); 
    if (window.location.hash === '') {
        window.location.hash = '#home';
    } else {
        navegar(window.location.hash);
    }
});