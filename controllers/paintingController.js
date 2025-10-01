const paintings = require('../data/paintingsData');
const { ERROR_TYPES, sendError } = require('../utils/errors');
const {
    applySearch,
    applyFilters,
    Sorting,
    Pagination,
    
} = require('../utils/paintingUtils');

const CountPaintings = (req, res) => {
    try {
        res.json({
            success: true,
            data: {
                totalPaintings: paintings.length,
                featuredCount: paintings.filter(p => p.isFeatured).length,
                message: `В галерее ${paintings.length} картин`
            }
        });
    } catch (error) {
        console.error('Ошибка в CountPaintings:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось получить информацию о галерее');
    }
};

// Получить все картины с поддержкой фильтрации, поиска, сортировки и пагинации
const getPaintings = (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            search,
            genre,
            artist,
            yearFrom,
            yearTo,
            priceFrom,
            priceTo,
            featured,
            sortBy = 'title', 
            sortOrder = 'asc' 
        } = req.query;

        let result = applySearch(paintings, search?.toLowerCase());
        result = applyFilters(result, {genre, artist, yearFrom, yearTo, priceFrom, priceTo, featured});
        result = Sorting(result, sortBy, sortOrder);
        const {data, pagination} = Pagination(result, page, limit);

        const availableFilters = {
            genres: [...new Set(paintings.flatMap(p => p.genre))],
            artists: [...new Set(paintings.map(p => p.artist))],
            years: {
                min: Math.min(...paintings.map(p => p.year)),
                max: Math.max(...paintings.map(p => p.year))
            },
            prices: {
                min: Math.min(...paintings.map(p => p.price).filter(p => p > 0)),
                max: Math.max(...paintings.map(p => p.price))
            }
        };

        const response = {
            success: true,
            pagination,
            filters: {
                applied: Object.keys(req.query).length > 0 ? req.query : null,
                available: availableFilters
            },
            data
        };
    res.json(response);
    // Новая система ошибок
    } catch (error) {
        console.error('Ошибка в getPaintings:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось получить список картин');
    }
};

// Переработка системы ошибок для Получения картины по id, для получения картины по жанру и для получения избранных картин
const getPaintingById = (req, res) => {
    try {
        const paintingId = parseInt(req.params.id);
        const painting = paintings.find(p => p.id === paintingId);
        if (!painting) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, `Картина с ID ${paintingId} не найдена`);
        }
        res.json({
            success: true,
            data: painting
        });
    } catch (error) {
        console.error('Ошибка в getPaintingById:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось получить данные картины');
    }
};

const getByGenre = async (req, res) => {
    try {
        const { genre } = req.params;
        const searchGenre = genre.toLowerCase();

        const genrePaintings = paintings
            .map(painting => ({
                ...painting,
                matched: painting.genre.some(g => 
                    g.toLowerCase().includes(searchGenre)
                )
            }))
            .filter(painting => painting.matched)
            .map(({ matched, ...painting }) => painting); 

        if (genrePaintings.length === 0) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, 
                `Картины в жанре "${genre}" не найдены. Попробуйте другой жанр.`);
        }

        res.json({
            status: 'success',
            genre: searchGenre,
            count: genrePaintings.length,
            data: genrePaintings,
            message: `Найдено ${genrePaintings.length} картин в жанре ${genre}`
        });

    } catch (error) {
        console.error(`Ошибка при поиске по жанру ${req.params.genre}:`, error);
        sendError(res, ERROR_TYPES.SERVER_ERROR,
            'Не удалось обработать запрос. Попробуйте позже.');
    }
};

const getFeaturedPaintings = (req, res) => {
    try {
        const featuredPaintings = paintings.filter(painting => painting.isFeatured);
        if (featuredPaintings.length === 0) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, 'Нет featured картин в галерее');
        }
        res.json({
            success: true,
            count: featuredPaintings.length,
            data: featuredPaintings
        });
        } catch (error) {
            console.error('Ошибка в getFeaturedPaintings:', error);
            sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось получить featured картины');
        }
};

module.exports = {
    getPaintings,
    getPaintingById,
    getByGenre,
    getFeaturedPaintings,
    CountPaintings
};
