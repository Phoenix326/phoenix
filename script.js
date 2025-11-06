
const cardValues = {
  '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
  'J': 10, 'Q': 10, 'K': 10, 'A': 11
};

const countMap = {
  '2': 1, '3': 1, '4': 1, '5': 1, '6': 1,
  '7': 0, '8': 0, '9': 0,
  '10': -1, 'J': -1, 'Q': -1, 'K': -1, 'A': -1
};

const cards = Object.keys(cardValues);
const dealer = document.getElementById('dealerCard');
const player1 = document.getElementById('playerCard1');
const player2 = document.getElementById('playerCard2');

cards.forEach(c => {
  [dealer, player1, player2].forEach(sel => {
    let opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    sel.appendChild(opt);
  });
});

let runningCount = 0;

function analyze() {
  const dealerCard = dealer.value;
  const playerCard1 = player1.value;
  const playerCard2 = player2.value;
  const bankroll = parseFloat(document.getElementById('bankroll').value);
  
  // Simplified basic strategy logic
  const total = cardValues[playerCard1] + cardValues[playerCard2];
  const dealerVal = cardValues[dealerCard];

  runningCount += countMap[dealerCard] + countMap[playerCard1] + countMap[playerCard2];
  const trueCount = runningCount / 1; // assume 1 deck for now

  let advice = "";
  if (total >= 17) advice = "Stand";
  else if (total <= 11) advice = "Hit";
  else if (total === 12 && dealerVal >= 4 && dealerVal <= 6) advice = "Stand";
  else advice = "Hit";

  // Bet sizing based on true count
  let baseBet = bankroll * 0.02;
  let bet = baseBet * Math.max(1, trueCount);
  if (bet < 100) bet = 100;

  document.getElementById('advice').textContent = `Best Move: ${advice}`;
  document.getElementById('count').textContent = `True Count: ${trueCount.toFixed(2)}`;
  document.getElementById('bet').textContent = `Recommended Bet: ₹${bet.toFixed(0)}`;
}

