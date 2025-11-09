// Поиск по тексту в полях title, artist, description
const applySearch = (paintings, searchTerm) => {
  if (!searchTerm) return paintings;

  return paintings.filter(painting =>
    painting.title.toLowerCase().includes(searchTerm) ||
    painting.artist.toLowerCase().includes(searchTerm) ||
    painting.description.toLowerCase().includes(searchTerm)
  );
};

// Применение фильтров
const applyFilters = (paintings, filters) => {
  let filtered = [...paintings];

  // Фильтрация по жанру
  if (filters.genre) {
    const genreTerm = filters.genre.toLowerCase();
    filtered = filtered.filter(painting =>
      painting.genre.some(g => g.toLowerCase().includes(genreTerm))
    );
  }

  // Фильтрация по художнику
  if (filters.artist) {
    const artistTerm = filters.artist.toLowerCase();
    filtered = filtered.filter(painting =>
      painting.artist.toLowerCase().includes(artistTerm)
    );
  }

  // Фильтрация по минимальному году
  if (filters.minYear) {
    const minYear = parseInt(filters.minYear);
    filtered = filtered.filter(painting => painting.year >= minYear);
  }

  // Фильтрация по максимальному году
  if (filters.maxYear) {
    const maxYear = parseInt(filters.maxYear);
    filtered = filtered.filter(painting => painting.year <= maxYear);
  }

  // Фильтрация по минимальной цене
  if (filters.minPrice) {
    const minPrice = parseInt(filters.minPrice);
    filtered = filtered.filter(painting => painting.price >= minPrice);
  }

  // Фильтрация по максимальной цене
  if (filters.maxPrice) {
    const maxPrice = parseInt(filters.maxPrice);
    filtered = filtered.filter(painting => painting.price <= maxPrice);
  }

  // Фильтрация по статусу featured
  if (filters.featured !== undefined) {
    const isFeatured = filters.featured === 'true';
    filtered = filtered.filter(painting => painting.isFeatured === isFeatured);
  }

  return filtered;
};

// Применение сортировки
const applySorting = (paintings, sortBy, sortOrder) => {
  const sorted = [...paintings];
  
  const order = sortOrder.toLowerCase() === 'desc' ? -1 : 1;

  sorted.sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    // Обработка вложенных полей (например, dimensions.width)
    if (sortBy.includes('.')) {
      const keys = sortBy.split('.');
      aValue = a;
      bValue = b;
      for (const key of keys) {
        aValue = aValue?.[key];
        bValue = bValue?.[key];
      }
    }

    // Сравнение значений
    if (aValue < bValue) return -1 * order;
    if (aValue > bValue) return 1 * order;
    return 0;
  });

  return sorted;
};

// Применение пагинации
const applyPagination = (paintings, page, limit) => {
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
  applySorting,
  applyPagination
};