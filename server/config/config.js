require("dotenv").config();

module.exports = {
  development: {
    username: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DATABASE_HOST,
    port: Number(process.env.DATABASE_PORT || 5432),
    dialect: "postgres",

    dialectOptions:
      process.env.DATABASE_SSL === "true"
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: true,
            },
          }
        : {},
  },
};