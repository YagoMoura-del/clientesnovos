const pool = require('../config/database');

async function listarTodos() {
  const result = await pool.query(
    'SELECT * FROM clientes ORDER BY id'
  );

  return result.rows;
}

async function buscarPorId(id) {
  const result = await pool.query(
    'SELECT * FROM clientes WHERE id = $1',
    [id]
  );

  return result.rows[0];
}

async function criar(dados) {
  const { nome, email, telefone, cidade } = dados;

  const sql = `
    INSERT INTO clientes (nome, email, telefone, cidade)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  const result = await pool.query(
    sql,
    [nome, email, telefone, cidade]
  );

  return result.rows[0];
}

async function atualizar(id, dados) {
  const { nome, email, telefone, cidade } = dados;

  const sql = `
    UPDATE clientes
    SET nome = $1, email = $2, telefone = $3, cidade = $4
    WHERE id = $5
    RETURNING *
  `;

  const result = await pool.query(
    sql,
    [nome, email, telefone, cidade, id]
  );

  return result.rows[0] || null;
}

async function deletar(id) {
  const result = await pool.query(
    'DELETE FROM clientes WHERE id = $1',
    [id]
  );

  return result.rowCount > 0;
}

async function buscarPorNome(nome) {
  const sql = 'SELECT * FROM clientes WHERE nome ILIKE $1';

  const result = await pool.query(
    sql,
    [`%${nome}%`]
  );

  return result.rows;
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorNome
};

