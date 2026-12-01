-- SementeDoBem · seed.sql
-- Popula o banco com dados de exemplo. Pode ser reexecutado sem erro.

SET NAMES utf8mb4;
USE sementedobem;

-- Limpa os dados na ordem inversa das chaves estrangeiras
DELETE FROM doacao_semente;
DELETE FROM doacao;
DELETE FROM semente;
DELETE FROM especie;
DELETE FROM doador;

-- Resetar os contadores de AUTO_INCREMENT
ALTER TABLE doador         AUTO_INCREMENT = 1;
ALTER TABLE especie        AUTO_INCREMENT = 1;
ALTER TABLE semente        AUTO_INCREMENT = 1;
ALTER TABLE doacao         AUTO_INCREMENT = 1;

-- ==================== ESPÉCIES ====================
INSERT INTO especie (id_especie, nome) VALUES
  (1, 'Hortaliças'),
  (2, 'Frutíferas'),
  (3, 'Flores'),
  (4, 'Temperos');

-- ==================== SEMENTES ====================
INSERT INTO semente (id_semente, id_especie, nome, unidade) VALUES
  (1, 1, 'Tomate Italiano',        'grama'),
  (2, 1, 'Alface Crespa',          'grama'),
  (3, 1, 'Abobrinha Italiana',     'grama'),
  (4, 2, 'Morango',                'grama'),
  (5, 2, 'Manga Palmer',           'unidade'),
  (6, 3, 'Girassol',               'grama'),
  (7, 3, 'Marigold (Cravo-de-defunto)', 'grama'),
  (8, 4, 'Manjericão',             'grama');

-- ==================== DOADORES ====================
INSERT INTO doador (id_doador, nome, email, telefone) VALUES
  (1, 'Maria Silva',    'maria.silva@gmail.com',   '(18) 98765-4321'),
  (2, 'João Pereira',   'joao.pereira@gmail.com',  '(18) 97654-3210'),
  (3, 'Sitio boa vista','contato@boavista.com.br', '(18) 96543-2109');

-- ==================== DOAÇÕES ====================
INSERT INTO doacao (id_doacao, id_doador, data_doacao, observacao) VALUES
  (1, 1, '2026-10-15', 'Sementes para horta comunitária do bairro'),
  (2, 2, '2026-10-22', 'Doação individual para projeto escolar'),
  (3, 3, '2026-11-03', 'Doação em parceria com a ONG'),
  (4, 1, '2026-11-18', 'Reposição de sementes de hortaliças');

-- ==================== ITENS DE DOAÇÃO (N:N) ====================
INSERT INTO doacao_semente (id_doacao, id_semente, quantidade) VALUES
  (1, 1, 500),
  (1, 2, 300),
  (2, 6, 100),
  (2, 7, 150),
  (3, 4, 800),
  (3, 5, 20),
  (3, 8, 250),
  (4, 3, 400);