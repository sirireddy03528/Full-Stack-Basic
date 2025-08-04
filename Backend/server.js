const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); 

const userData = {
  name: "InternUser",
  referralCode: "internuser2025",
  totalDonations: 850
};

const leaderboardData = [
  { name: "Alice", donations: 1200 },
  { name: "Bob", donations: 1000 },
  { name: "InternUser", donations: 850 },
  { name: "Charlie", donations: 600 }
];

app.get('/api/user', (req, res) => {
  res.json(userData);
});

app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboardData);
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
