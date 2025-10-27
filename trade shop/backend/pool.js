const { Pool } = require("pg")

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "galart",
  password: "1234",
  port: 5432
})

module.exports = pool
