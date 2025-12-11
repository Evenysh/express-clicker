const express = require('express');
const router = express.Router();

const {
  getGlobalScore,
  clickGlobal,
  resetGlobal,
  getUserScore,
  clickUser,
  getLogs
} = require('../controllers/clickerController');

// глобальный счёт
router.get('/score', getGlobalScore);      // GET /api/score
router.post('/click', clickGlobal);        // POST /api/click
router.post('/reset', resetGlobal);        // POST /api/reset

// пользовательский счёт
router.get('/score/:userId', getUserScore);    // GET /api/score/:userId
router.post('/click/:userId', clickUser);      // POST /api/click/:userId

// история
router.get('/logs', getLogs);              // GET /api/logs?type=user

module.exports = router;
