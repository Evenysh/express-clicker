const express = require('express');
const path = require('path');

const clickerRoutes = require('./src/routes/clickerRoutes');
const requestLogger = require('./src/middleware/requestLogger');

const app = express();
const PORT = process.env.PORT || 3000;

// парсинг тела запросов
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// собственный middleware-логгер
app.use(requestLogger);

// раздаём статические файлы из корня проекта
app.use(express.static(__dirname));

// все API-роуты начинаются с /api
app.use('/api', clickerRoutes);

// обработка 404 для остальных маршрутов
app.use((req, res) => {
  res.status(404).json({ message: 'Ресурс не найден' });
});

app.listen(PORT, () => {
  console.log(`express-clicker server is running at http://localhost:${PORT}`);
});
