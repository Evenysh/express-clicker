// глобальный счёт кликера
let globalScore = 0;

// счёт по пользователям (userId -> score)
const userScores = {};

// лог действий
let logs = [];

// GET /api/score
function getGlobalScore(req, res) {
  res.json({ score: globalScore });
}

// POST /api/click
// body: { value?: number }
function clickGlobal(req, res) {
  const value = Number(req.body.value) || 1;

  globalScore += value;

  logs.push({
    type: 'global',
    value,
    ts: Date.now()
  });

  res.json({ score: globalScore });
}

// POST /api/reset
function resetGlobal(req, res) {
  globalScore = 0;

  logs.push({
    type: 'reset',
    ts: Date.now()
  });

  res.json({ message: 'Глобальный счёт сброшен', score: globalScore });
}

// GET /api/score/:userId
function getUserScore(req, res) {
  const { userId } = req.params; // req.params использование
  const score = userScores[userId] || 0;

  res.json({ userId, score });
}

// POST /api/click/:userId
// body: { value?: number }
function clickUser(req, res) {
  const { userId } = req.params;
  const value = Number(req.body.value) || 1; // req.body использование

  if (!userScores[userId]) {
    userScores[userId] = 0;
  }

  userScores[userId] += value;

  logs.push({
    type: 'user',
    userId,
    value,
    ts: Date.now()
  });

  res.json({ userId, score: userScores[userId] });
}

// GET /api/logs?type=global|user|reset
function getLogs(req, res) {
  const { type } = req.query; // req.query использование

  let result = logs;

  if (type) {
    result = result.filter((item) => item.type === type);
  }

  res.json(result);
}

module.exports = {
  getGlobalScore,
  clickGlobal,
  resetGlobal,
  getUserScore,
  clickUser,
  getLogs
};
