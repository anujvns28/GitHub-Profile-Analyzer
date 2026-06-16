const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.MYSQLHOST,
  port: process.env.MYSQLPORT,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
  waitForConnections: true,
  connectionLimit: 10,
});

console.log("MYSQLHOST =", process.env.MYSQLHOST);
console.log("MYSQLPORT =", process.env.MYSQLPORT);
console.log("MYSQLDATABASE =", process.env.MYSQLDATABASE);


(async () => {
  try {
    await pool.query("DROP TABLE IF EXISTS profiles");
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        github_id BIGINT UNIQUE,
        username VARCHAR(100) UNIQUE,
        name VARCHAR(255),
        bio TEXT,
        followers INT,
        following INT,
        public_repos INT,
        total_stars INT,
        total_forks INT,
        account_age_days INT,
        profile_score INT,
        popular_repo VARCHAR(255),
        top_languages JSON,
        avatar_url TEXT,
        profile_url TEXT,
        analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("Profiles table ready");
  } catch (error) {
    console.error("Table creation failed:", error);
  }
})();

module.exports = pool;