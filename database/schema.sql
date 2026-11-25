-- SementeDoBem · schema.sql
-- Recria o banco do zero. Atenção: apaga os dados que já existirem.

SET NAMES utf8mb4;
DROP DATABASE IF EXISTS sementedobem;
CREATE DATABASE sementedobem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sementedobem;

-- Tabela de doadores (quem doa as sementes)
CREATE TABLE doador (
  id_doador     INT AUTO_INCREMENT PRIMARY KEY,
  nome          VARCHAR(150) NOT NULL,
  email         VARCHAR(100) UNIQUE,
  telefone      VARCHAR(20),
  data_cadastro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de espécies (categorias das sementes: Hortaliças, Frutíferas, etc.)
CREATE TABLE especie (
  id_especie INT AUTO_INCREMENT PRIMARY KEY,
  nome       VARCHAR(60) NOT NULL UNIQUE
);

-- Tabela de sementes (o catálogo do que a ONG recebe)
CREATE TABLE semente (
  id_semente  INT AUTO_INCREMENT PRIMARY KEY,
  id_especie  INT NOT NULL,
  nome        VARCHAR(150) NOT NULL,
  unidade     VARCHAR(20) NOT NULL DEFAULT 'grama', -- ex: grama, sachê, pacote
  FOREIGN KEY (id_especie) REFERENCES especie (id_especie)
);

-- Tabela de doações (registro da entrada das sementes)
CREATE TABLE doacao (
  id_doacao   INT AUTO_INCREMENT PRIMARY KEY,
  id_doador   INT NOT NULL,
  data_doacao DATE NOT NULL,
  observacao  VARCHAR(255),
  criado_em   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_doador) REFERENCES doador (id_doador)
);

-- Tabela associativa (N:N): quais sementes e quantidades estão em cada doação
CREATE TABLE doacao_semente (
  id_doacao  INT NOT NULL,
  id_semente INT NOT NULL,
  quantidade INT NOT NULL CHECK (quantidade > 0),
  PRIMARY KEY (id_doacao, id_semente),
  FOREIGN KEY (id_doacao)  REFERENCES doacao (id_doacao) ON DELETE CASCADE,
  FOREIGN KEY (id_semente) REFERENCES semente (id_semente)
);