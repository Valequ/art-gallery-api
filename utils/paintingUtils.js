// Поиск по тексту в полях title, artist, description
const applySearch = (paintings, searchTerm) => {
    if (!searchTerm) return paintings;
    return paintings.filter(painting =>
    painting.title.toLowerCase().includes(searchTerm) ||
    painting.artist.toLowerCase().includes(searchTerm) || 
    painting.description.toLowerCase().includes(searchTerm));
};

// Применение фильтров
const applyFilters = (paintings, filters) => {
    let filtered = [...paintings];
    
    // Фильтрация по жанру
    if (filters.genre) {
        const genreTerm = filters.genre.toLowerCase();
        filtered = filtered.filter(painting => 
            painting.genre.some(g => g.toLowerCase().includes(genreTerm)));
    }
    if (filters.artist) {
        const artistTerm = filters.artist.toLowerCase();
        filtered = filtered.filter(painting => 
            painting.artist.toLowerCase().includes(artistTerm));
    }
    if (filters.yearFrom) {
        const yearFrom = parseInt(filters.yearFrom);
        filtered = filtered.filter(painting => 
            painting.year >= yearFrom);
    }
    if (filters.yearTo) {
        const yearTo = parseInt(filters.yearTo);
        filtered = filtered.filter(painting => 
            painting.year <= yearTo);
    }
    if (filters.priceFrom) {
        const priceFrom = parseInt(filters.priceFrom);
        filtered = filtered.filter(painting => 
            painting.price >= priceFrom);
    }
    if (filters.priceTo) {
        const priceTo = parseInt(filters.priceTo);
        filtered = filtered.filter(painting => 
            painting.price <= priceTo);
    }
    if (filters.featured !== undefined) {
        const isFeatured = filters.featured === 'true';
        filtered = filtered.filter(painting => 
            painting.isFeatured === isFeatured);
    }
    return filtered;
};

// Функция сортировки
const Sorting = (paintings, sortBy, sortOrder = 'asc') => {
    if (!sortBy) return paintings;
    
    const sorted = [...paintings];
    
    sorted.sort((a, b) => {
        let aValue, bValue;
        
        // Поддержка вложенных полей (например, 'dimensions.width')
        if (sortBy.includes('.')) {
            const keys = sortBy.split('.');
            aValue = keys.reduce((obj, key) => obj[key], a);
            bValue = keys.reduce((obj, key) => obj[key], b);
        } else {
            aValue = a[sortBy];
            bValue = b[sortBy];
        }
        
        // Для строк
        if (typeof aValue === 'string' && typeof bValue === 'string') {
            return sortOrder === 'asc' 
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }
        
        // Для чисел
        if (sortOrder === 'asc') {
            return (aValue || 0) - (bValue || 0);
        } else {
            return (bValue || 0) - (aValue || 0);
        }
    });
    
    return sorted;
};


// Применение пагинации
const Pagination = (paintings, page, limit) => {
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
  
    return {
        data: paintings.slice(startIndex, endIndex), // Выборка данных для текущей страницы
        pagination: {
            currentPage: pageNum,
            totalPages: Math.ceil(paintings.length / limitNum),
            itemsPerPage: limitNum,
            totalItems: paintings.length,
            hasNextPage: pageNum < Math.ceil(paintings.length / limitNum),
            hasPrevPage: pageNum > 1
        }
    };
};



module.exports = {
    applySearch,
    applyFilters,
    Pagination,
    Sorting,
};
