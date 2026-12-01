// SementeDoBem · src/api.js
const API_BASE = "/api";

function getToken() {
  return localStorage.getItem("token");
}

function getHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: "Bearer " + getToken(),
  };
}

export async function login(login, senha) {
  const res = await fetch(API_BASE + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ login: login, senha: senha }),
  });
  const data = await res.json();
  if (res.ok) {
    localStorage.setItem("token", data.token);
  }
  return data;
}

export function logout() {
  localStorage.removeItem("token");
}

export async function fetchDoadores() {
  const res = await fetch(API_BASE + "/doadores", { headers: getHeaders() });
  return res.json();
}

export async function fetchEspecies() {
  const res = await fetch(API_BASE + "/especies", { headers: getHeaders() });
  return res.json();
}

export async function fetchSementes() {
  const res = await fetch(API_BASE + "/sementes", { headers: getHeaders() });
  return res.json();
}

export async function fetchDoacoes() {
  const res = await fetch(API_BASE + "/doacoes", { headers: getHeaders() });
  return res.json();
}

export async function createDoador(dados) {
  const res = await fetch(API_BASE + "/doadores", {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(dados),
  });
  return res.json();
}

export async function createDoacao(dados) {
  const res = await fetch(API_BASE + "/doacoes", {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(dados),
  });
  return res.json();
}
