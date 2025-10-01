const { ERROR_TYPES, sendError } = require('../utils/errors');
// Middleware для валидации числовых параметров запроса
const validateQueryParams = (req, res, next) => {
    const {
        page,
        limit,
        yearFrom,
        yearTo,
        priceFrom,
        priceTo
    } = req.query;

    // Проверка page
    if (page && isNaN(parseInt(page))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр '${page}' должен быть числом`);
    }

    // Проверка limit
    if (limit && isNaN(parseInt(limit))){
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр '${limit}' должен быть числом`);
    }

    // Проверка yearFrom
    if (yearFrom && isNaN(parseInt(yearFrom))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр '${yearFrom}' должен быть числом`);
    }

    // Проверка yearTo
    if (yearTo && isNaN(parseInt(yearTo))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр '${yearTo}' должен быть числом`);
    }

    // Проверка priceFrom
    if (priceFrom && isNaN(parseInt(priceFrom))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр '${priceFrom}' должен быть числом`);
    }

    // Проверка priceTo
    if (priceTo && isNaN(parseInt(priceTo))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр '${priceTo}' должен быть числом`);
    }
    
    // Валидация диапазонов
    if (yearFrom && yearTo && parseInt(yearFrom) > parseInt(yearTo)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `'${yearFrom}'не может быть больше '${yearTo}'`);
    }

    if (priceFrom && priceTo && parseInt(priceFrom) > parseInt(priceTo)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `'${priceFrom}'не может быть больше '${priceTo}'`);
    }

    next();
};

module.exports = validateQueryParams;
