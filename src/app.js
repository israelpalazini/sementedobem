// SementeDoBem · src/app.js
import {
  login,
  logout,
  fetchDoadores,
  fetchEspecies,
  fetchSementes,
  fetchDoacoes,
  createDoador,
  createDoacao,
} from "./api.js";

const app = document.querySelector("#app");

function iniciar() {
  if (localStorage.getItem("token")) {
    renderMenu();
  } else {
    renderLogin();
  }
}

function renderLogin() {
  app.innerHTML = `
    <div class="container login-container">
      <h1>🌱 SementeDoBem</h1>
      <h2>Acesso Restrito</h2>
      <form id="formLogin">
        <label>Usuário: <input type="text" id="inputLogin" required></label>
        <label>Senha: <input type="password" id="inputSenha" required></label>
        <button type="submit">Entrar</button>
      </form>
      <p id="msgErro" style="color: red; display: none;">Usuário ou senha inválidos!</p>
    </div>
  `;

  document.getElementById("formLogin").addEventListener("submit", async (e) => {
    e.preventDefault();
    const l = document.getElementById("inputLogin").value;
    const s = document.getElementById("inputSenha").value;
    const data = await login(l, s);
    if (data.token) {
      renderMenu();
    } else {
      document.getElementById("msgErro").style.display = "block";
    }
  });
}

function renderMenu() {
  app.innerHTML = `
    <div class="container">
      <div class="header-top">
        <h1>🌱 SementeDoBem</h1>
        <button class="btn-logout" onclick="window.fazerLogout()">Sair</button>
      </div>
      <nav class="menu">
        <button onclick="window.renderDoadores()">Doadores</button>
        <button onclick="window.renderEspecies()">Espécies</button>
        <button onclick="window.renderSementes()">Sementes</button>
        <button onclick="window.renderDoacoes()">Doações</button>
        <button onclick="window.renderNovoDoador()">Novo Doador</button>
        <button onclick="window.renderNovaDoacao()">Nova Doação</button>
      </nav>
      <div id="content"></div>
    </div>
  `;
  document.getElementById("content").innerHTML =
    "<p>Bem-vindo ao sistema! Escolha uma opção no menu.</p>";
}

async function renderNovaDoacao() {
  const doadores = await fetchDoadores();
  const sementes = await fetchSementes();

  document.getElementById("content").innerHTML = `
    <h2>Registrar Nova Doação</h2>
    <form id="formDoacao">
      <label>Doador:
        <select name="id_doador" required>
          <option value="">Selecione o doador...</option>
          ${doadores.map((d) => `<option value="${d.id_doador}">${d.nome}</option>`).join("")}
        </select>
      </label>
      <label>Data da Doação: <input type="date" name="data_doacao" required></label>
      <label>Observação: <input type="text" name="observacao" placeholder="Ex: Para a horta comunitária"></label>
      <h3>Itens da Doação</h3>
      <p style="font-size: 0.9rem; color: #666; margin-bottom: 1rem;">Preencha a quantidade apenas das sementes que estão sendo doadas.</p>
      <div class="itens-lista">
        ${sementes
          .map(
            (s) => `
          <div class="item-row">
            <span>${s.nome} <small>(${s.especie})</small></span>
            <input type="number" name="qtd_${s.id_semente}" min="0" placeholder="0" style="width: 80px;">
            <span style="font-size: 0.9rem; color: #666;">${s.unidade}</span>
          </div>
        `,
          )
          .join("")}
      </div>
      <button type="submit">Registrar Doação</button>
    </form>
  `;

  document.getElementById("formDoacao").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const itens = [];
    sementes.forEach((s) => {
      const qtd = parseInt(form[`qtd_${s.id_semente}`].value);
      if (qtd > 0) {
        itens.push({ id_semente: s.id_semente, quantidade: qtd });
      }
    });

    if (itens.length === 0) {
      alert("Adicione pelo menos um item com quantidade maior que zero!");
      return;
    }

    const dados = {
      id_doador: parseInt(form.id_doador.value),
      data_doacao: form.data_doacao.value,
      observacao: form.observacao.value,
      itens: itens,
    };

    const res = await createDoacao(dados);
    if (res.id) {
      alert("Doação registrada com sucesso!");
      window.renderDoacoes();
    } else {
      alert("Erro ao registrar doação: " + (res.erro || "Desconhecido"));
    }
  });
}

function fazerLogout() {
  logout();
  renderLogin();
}

async function renderDoadores() {
  const doadores = await fetchDoadores();
  document.getElementById("content").innerHTML = `
    <h2>Doadores</h2>
    <table>
      <thead><tr><th>ID</th><th>Nome</th><th>Email</th><th>Telefone</th></tr></thead>
      <tbody>${doadores.map((d) => `<tr><td>${d.id_doador}</td><td>${d.nome}</td><td>${d.email || "-"}</td><td>${d.telefone || "-"}</td></tr>`).join("")}</tbody>
    </table>
  `;
}

async function renderEspecies() {
  const especies = await fetchEspecies();
  document.getElementById("content").innerHTML = `
    <h2>Espécies de Sementes</h2>
    <ul>${especies.map((e) => `<li>${e.nome}</li>`).join("")}</ul>
  `;
}

async function renderSementes() {
  const sementes = await fetchSementes();
  document.getElementById("content").innerHTML = `
    <h2>Sementes</h2>
    <table>
      <thead><tr><th>ID</th><th>Nome</th><th>Espécie</th><th>Unidade</th></tr></thead>
      <tbody>${sementes.map((s) => `<tr><td>${s.id_semente}</td><td>${s.nome}</td><td>${s.especie}</td><td>${s.unidade}</td></tr>`).join("")}</tbody>
    </table>
  `;
}

async function renderDoacoes() {
  const doacoes = await fetchDoacoes();
  document.getElementById("content").innerHTML = `
    <h2>Doações</h2>
    <table>
      <thead><tr><th>ID</th><th>Doador</th><th>Data</th><th>Observação</th></tr></thead>
      <tbody>${doacoes.map((d) => `<tr><td>${d.id_doacao}</td><td>${d.doador}</td><td>${new Date(d.data_doacao).toLocaleDateString("pt-BR")}</td><td>${d.observacao || "-"}</td></tr>`).join("")}</tbody>
    </table>
  `;
}

function renderNovoDoador() {
  document.getElementById("content").innerHTML = `
    <h2>Novo Doador</h2>
    <form id="formDoador">
      <label>Nome: <input type="text" name="nome" required></label>
      <label>Email: <input type="email" name="email"></label>
      <label>Telefone: <input type="text" name="telefone"></label>
      <button type="submit">Cadastrar</button>
    </form>
  `;

  document.getElementById("formDoador").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    await createDoador({
      nome: form.nome.value,
      email: form.email.value,
      telefone: form.telefone.value,
    });
    alert("Doador cadastrado com sucesso!");
    window.renderDoadores();
  });
}

window.renderMenu = renderMenu;
window.renderDoadores = renderDoadores;
window.renderEspecies = renderEspecies;
window.renderSementes = renderSementes;
window.renderDoacoes = renderDoacoes;
window.renderNovoDoador = renderNovoDoador;
window.fazerLogout = fazerLogout;
window.renderNovaDoacao = renderNovaDoacao;

iniciar();
