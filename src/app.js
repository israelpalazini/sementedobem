// SementeDoBem · src/app.js
// Interface do frontend
import { fetchDoadores, fetchEspecies, fetchSementes, fetchDoacoes, createDoador } from "./api.js";

const app = document.querySelector("#app");

// Navegação entre telas
function renderMenu() {
  app.innerHTML = `
    <div class="container">
      <h1>🌱 SementeDoBem</h1>
      <nav class="menu">
        <button onclick="window.renderDoadores()">Doadores</button>
        <button onclick="window.renderEspecies()">Espécies</button>
        <button onclick="window.renderSementes()">Sementes</button>
        <button onclick="window.renderDoacoes()">Doações</button>
        <button onclick="window.renderNovoDoador()">Novo Doador</button>
      </nav>
      <div id="content"></div>
    </div>
  `;
}

// Tela: Lista de Doadores
async function renderDoadores() {
  const doadores = await fetchDoadores();
  const content = document.getElementById("content");
  content.innerHTML = `
    <h2>Doadores</h2>
    <table>
      <thead>
        <tr><th>ID</th><th>Nome</th><th>Email</th><th>Telefone</th></tr>
      </thead>
      <tbody>
        ${doadores
          .map(
            (d) => `
          <tr>
            <td>${d.id_doador}</td>
            <td>${d.nome}</td>
            <td>${d.email || "-"}</td>
            <td>${d.telefone || "-"}</td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
    <button onclick="window.renderMenu()">← Voltar</button>
  `;
}

// Tela: Lista de Espécies
async function renderEspecies() {
  const especies = await fetchEspecies();
  const content = document.getElementById("content");
  content.innerHTML = `
    <h2>Espécies de Sementes</h2>
    <ul>
      ${especies.map((e) => `<li>${e.nome}</li>`).join("")}
    </ul>
    <button onclick="window.renderMenu()">← Voltar</button>
  `;
}

// Tela: Lista de Sementes
async function renderSementes() {
  const sementes = await fetchSementes();
  const content = document.getElementById("content");
  content.innerHTML = `
    <h2>Sementes</h2>
    <table>
      <thead>
        <tr><th>ID</th><th>Nome</th><th>Espécie</th><th>Unidade</th></tr>
      </thead>
      <tbody>
        ${sementes
          .map(
            (s) => `
          <tr>
            <td>${s.id_semente}</td>
            <td>${s.nome}</td>
            <td>${s.especie}</td>
            <td>${s.unidade}</td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
    <button onclick="window.renderMenu()">← Voltar</button>
  `;
}

// Tela: Lista de Doações
async function renderDoacoes() {
  const doacoes = await fetchDoacoes();
  const content = document.getElementById("content");
  content.innerHTML = `
    <h2>Doações</h2>
    <table>
      <thead>
        <tr><th>ID</th><th>Doador</th><th>Data</th><th>Observação</th></tr>
      </thead>
      <tbody>
        ${doacoes
          .map(
            (d) => `
          <tr>
            <td>${d.id_doacao}</td>
            <td>${d.doador}</td>
            <td>${new Date(d.data_doacao).toLocaleDateString("pt-BR")}</td>
            <td>${d.observacao || "-"}</td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>
    <button onclick="window.renderMenu()">← Voltar</button>
  `;
}

// Tela: Novo Doador
function renderNovoDoador() {
  const content = document.getElementById("content");
  content.innerHTML = `
    <h2>Novo Doador</h2>
    <form id="formDoador">
      <label>Nome: <input type="text" name="nome" required></label>
      <label>Email: <input type="email" name="email"></label>
      <label>Telefone: <input type="text" name="telefone"></label>
      <button type="submit">Cadastrar</button>
    </form>
    <button onclick="window.renderMenu()">← Voltar</button>
  `;

  document.getElementById("formDoador").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const dados = {
      nome: form.nome.value,
      email: form.email.value,
      telefone: form.telefone.value,
    };
    await createDoador(dados);
    alert("Doador cadastrado!");
    window.renderDoadores();
  });
}

// Tornar funções acessíveis globalmente
window.renderMenu = renderMenu;
window.renderDoadores = renderDoadores;
window.renderEspecies = renderEspecies;
window.renderSementes = renderSementes;
window.renderDoacoes = renderDoacoes;
window.renderNovoDoador = renderNovoDoador;

// Iniciar com o menu
renderMenu();
