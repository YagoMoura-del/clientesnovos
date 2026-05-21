require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT),
});

pool.connect((erro, client, release) => {
  if (erro) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', erro.message);
    console.error('💡 Verifique suas credenciais no arquivo .env');
  } else {
    console.log('✅ Conectado ao PostgreSQL!');
    console.log(`📌 Banco: ${process.env.DB_NAME}`);
    console.log(`📠 Host: ${process.env.DB_HOST}:${process.env.DB_PORT}`);
    release();
  }
});

const criarTabela = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS clientes (
      id        SERIAL PRIMARY KEY,
      nome      VARCHAR(255)   NOT NULL,
      email     VARCHAR(255)   NOT NULL UNIQUE,
      telefone  VARCHAR(50)    NOT NULL,
      cidade    VARCHAR(100)   NOT NULL,
      ativo     BOOLEAN        NOT NULL DEFAULT true
    )
  `;

  try {
    await pool.query(sql);
    await pool.query(`ALTER TABLE clientes ADD COLUMN IF NOT EXISTS cidade VARCHAR(100) NOT NULL DEFAULT ''`);
    console.log('✅ Tabela clientes verificada/criada');
  } catch (erro) {
    console.error('❌ Erro ao criar tabela:', erro.message);
  }
};

criarTabela();

module.exports = pool;

