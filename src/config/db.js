const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});


(async () => {
  try {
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