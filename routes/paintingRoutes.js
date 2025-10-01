const express = require('express');
const router = express.Router();
// Импортируем методы контроллера
const {
    getPaintings,
    getPaintingById,
    getFeaturedPaintings,
    getByGenre,
    CountPaintings,

} = require('../controllers/paintingController');

const validateQueryParams = require('../middleware/validateQueryParams');

// GET /api/paintings — все картины, с опциональной фильтрацией по ?featured=true
router.get('/',validateQueryParams, getPaintings);

router.get('/featured', getFeaturedPaintings);

router.get('/info', CountPaintings);
router.get('/genre/:genre', getByGenre);

router.get('/:id', getPaintingById);


// GET /api/paintings/:id — получение картины по ID



// Экспортируем роутер для подключения в index.js
module.exports = router;
