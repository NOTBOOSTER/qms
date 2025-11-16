import mysql from "mysql2/promise";
import Logger from "../logger.js";
import innitDb from "./innitDb.js";
  

const logger = new Logger("DB");

let connection;

const createConnection = async () => {
  if (!connection) {
      logger.info("Connecting to database");
      connection = mysql.createPool({
        host: process.env.DATABASE_HOST,
        user: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        port: process.env.DATABASE_PORT,
      });
      await innitDb(connection);
      logger.success(`Connected to database ${process.env.DATABASE_NAME}`);
  }
  await connection.query(`USE ${process.env.DATABASE_NAME}`)
  return connection;
};

export default createConnection;