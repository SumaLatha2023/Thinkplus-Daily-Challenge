export async function getTodayChallenge() {
  const res = await fetch("http://localhost:5000/api/daily-challenge/today");
  return res.json();
}

export async function submitAnswer(answer) {
  const res = await fetch("http://localhost:5000/api/daily-challenge/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answer })
  });
  return res.json();
}