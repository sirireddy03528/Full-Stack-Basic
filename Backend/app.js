const dummyUserData = {
  name: "YourName",
  referralCode: "yourname2025",
  totalDonations: 750,
  rewards: [
    { id: 1, title: "Welcome Badge", description: "For joining the program" },
    { id: 2, title: "Super Donor", description: "Donations over $500" }
  ]
};

const dummyLeaderboard = [
  { name: "Alice", donations: 1200 },
  { name: "Bob", donations: 900 },
  { name: "YourName", donations: 750 },
  { name: "Charlie", donations: 400 }
];

const loginDiv = document.getElementById('login');
const nav = document.getElementById('nav');
const dashboardDiv = document.getElementById('dashboard');
const leaderboardDiv = document.getElementById('leaderboard');

function login() {
  const username = document.getElementById('usernameInput').value.trim();
  if (!username) {
    alert('Please enter your name');
    return;
  }
  sessionStorage.setItem('username', username);
  dummyUserData.name = username;          
  dummyUserData.referralCode = username.toLowerCase() + "2025";
  dummyLeaderboard[2].name = username;      
  showSection('dashboard');
  loadDashboard();
  nav.style.display = 'block';
  loginDiv.style.display = 'none';
}

function logout() {
  sessionStorage.clear();
  nav.style.display = 'none';
  dashboardDiv.style.display = 'none';
  leaderboardDiv.style.display = 'none';
  loginDiv.style.display = 'block';
  document.getElementById('usernameInput').value = '';
}

function showSection(section) {
  dashboardDiv.style.display = 'none';
  leaderboardDiv.style.display = 'none';

  if (section === 'dashboard') {
    loadDashboard();
    dashboardDiv.style.display = 'block';
  } else if (section === 'leaderboard') {
    loadLeaderboard();
    leaderboardDiv.style.display = 'block';
  }
}

function loadDashboard() {
  document.getElementById('userName').textContent = dummyUserData.name;
  document.getElementById('referralCode').textContent = dummyUserData.referralCode;
  document.getElementById('totalDonations').textContent = dummyUserData.totalDonations;

  const rewardsList = document.getElementById('rewardsList');
  rewardsList.innerHTML = '';
  dummyUserData.rewards.forEach(r => {
    const li = document.createElement('li');
    li.textContent = `${r.title} — ${r.description}`;
    rewardsList.appendChild(li);
  });
}

function loadLeaderboard() {
  const tbody = document.getElementById('leaderboardBody');
  tbody.innerHTML = '';
  dummyLeaderboard.forEach(player => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${player.name}</td><td>$${player.donations}</td>`;
    tbody.appendChild(tr);
  });
}

window.onload = () => {
  const username = sessionStorage.getItem('username');
  if (username) {
    dummyUserData.name = username;
    dummyUserData.referralCode = username.toLowerCase() + "2025";
    dummyLeaderboard[2].name = username;
    nav.style.display = 'block';
    showSection('dashboard');
    loginDiv.style.display = 'none';
  } else {
    loginDiv.style.display = 'block';
    nav.style.display = 'none';
  }
};
