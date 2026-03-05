const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "daily_challenge.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

/* --------- CREATE TABLES --------- */

db.serialize(() => {
  // Existing Tables (keeping them intact so your old code doesn't break)
  db.run(`CREATE TABLE IF NOT EXISTS daily_challenge (date TEXT PRIMARY KEY, difficulty TEXT)`);
  db.run(`CREATE TABLE IF NOT EXISTS daily_challenge_questions (id INTEGER PRIMARY KEY AUTOINCREMENT, challenge_date TEXT, question TEXT, correct_answer TEXT)`);
  db.run(`CREATE TABLE IF NOT EXISTS user_streak (user_id INTEGER PRIMARY KEY, current_streak INTEGER, last_completed_date TEXT)`);

  // NEW TABLE: For the Practice Dashboard
  db.run(`
    CREATE TABLE IF NOT EXISTS practice_questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      exam TEXT,
      section TEXT,
      difficulty TEXT,
      type TEXT,
      status TEXT,
      accuracy TEXT,
      time_spent TEXT
    )
  `);

  // SEED DATA: Insert sample data if the table is empty
  db.get("SELECT COUNT(*) as count FROM practice_questions", (err, row) => {
    if (row && row.count === 0) {
      console.log("Inserting sample practice questions...");
      const insert = db.prepare(`INSERT INTO practice_questions (title, exam, section, difficulty, type, status, accuracy, time_spent) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
      
      insert.run("Unsold Fruits", "CAT", "Quant", "Easy", "Integer", "Unsolved", "47.48%", "200.22s");
      insert.run("Maximum Possible Value", "CAT", "DILR", "Medium", "MCQ", "Unsolved", "26.64%", "149.89s");
      insert.run("Matrix Algebra", "IPMAT", "Quant (MCQ)", "Hard", "MCQ", "Unsolved", "15.51%", "186.94s");
      insert.run("Constitutional Law", "CLAT", "Legal Reasoning", "Medium", "MCQ", "Unsolved", "59.62%", "143.94s");
      insert.run("Grammar Basics", "IPMAT", "Verbal", "Easy", "MCQ", "Unsolved", "88.33%", "36.17s");
      
      insert.finalize();
    }
  });
});

module.exports = db;