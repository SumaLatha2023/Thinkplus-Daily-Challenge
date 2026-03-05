const express = require("express");
const router = express.Router();
const db = require("../db");

// NEW ROUTE: Get all practice questions for the dashboard
router.get("/practice", (req, res) => {
  db.all("SELECT * FROM practice_questions", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    // Format the database rows to match what the React frontend expects
    const formattedQuestions = rows.map(q => ({
      id: q.id,
      title: q.title,
      exam: q.exam,
      section: q.section,
      difficulty: q.difficulty,
      type: q.type,
      status: q.status,
      accuracy: q.accuracy,
      timeSpent: q.time_spent
    }));

    res.json({ questions: formattedQuestions });
  });
});
// Get today's challenge
router.get("/today", (req, res) => {
  const today = new Date().toISOString().slice(0, 10);

  db.get(
    "SELECT * FROM daily_challenge WHERE date = ?",
    [today],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (!row) {
        db.run(
          "INSERT INTO daily_challenge (date, difficulty) VALUES (?, ?)",
          [today, "Easy"]
        );

        db.run(
          `INSERT INTO daily_challenge_questions 
           (challenge_date, question, correct_answer) 
           VALUES (?, ?, ?)`,
          [today, "5 + 5 = ?", "10"]
        );
      }

      db.all(
        "SELECT id, question FROM daily_challenge_questions WHERE challenge_date = ?",
        [today],
        (err, questions) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }

          res.json({ date: today, questions });
        }
      );
    }
  );
});

// Submit challenge
router.post("/submit", (req, res) => {
  const userId = 1; // temporary
  const today = new Date().toISOString().slice(0, 10);
  const { answer } = req.body;

  db.get(
    "SELECT correct_answer FROM daily_challenge_questions WHERE challenge_date = ?",
    [today],
    (err, row) => {
      if (err || !row) {
        return res.status(500).json({ error: "Question not found" });
      }

      const correct = answer === row.correct_answer;

      if (!correct) {
        return res.json({ correct, streak: 0 });
      }

      db.get(
        "SELECT * FROM user_streak WHERE user_id = ?",
        [userId],
        (err, streakRow) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }

          let streak = 1;

          if (
            streakRow &&
            streakRow.last_completed_date === yesterday(today)
          ) {
            streak = streakRow.current_streak + 1;
          }

          db.run(
            "INSERT OR REPLACE INTO user_streak (user_id, current_streak, last_completed_date) VALUES (?, ?, ?)",
            [userId, streak, today]
          );

          res.json({ correct, streak });
        }
      );
    }
  );
});

function yesterday(date) {
  const d = new Date(date);
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

module.exports = router;