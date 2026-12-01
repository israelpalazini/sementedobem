// SementeDoBem · src/api.js
// Funções para consumir a API

const API_BASE = "/api";

export async function fetchDoadores() {
  const res = await fetch(`${API_BASE}/doadores`);
  return res.json();
}

export async function fetchEspecies() {
  const res = await fetch(`${API_BASE}/especies`);
  return res.json();
}

export async function fetchSementes() {
  const res = await fetch(`${API_BASE}/sementes`);
  return res.json();
}

export async function fetchDoacoes() {
  const res = await fetch(`${API_BASE}/doacoes`);
  return res.json();
}

export async function createDoador(dados) {
  const res = await fetch(`${API_BASE}/doadores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  return res.json();
}

export async function createDoacao(dados) {
  const res = await fetch(`${API_BASE}/doacoes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  return res.json();
}
