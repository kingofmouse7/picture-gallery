// Middleware-функция для логирования запросов 
const logger = (req, res, next) => { 
  const time = new Date().toLocaleString(); 
  console.log(`${time} - ${req.method} request to ${req.originalUrl}`); 
  next(); // Передаем управление следующему middleware/роуту 
}; 

// Middleware для валидации числовых параметров запроса 
const validateQueryParams = (req, res, next) => { 
    const { page, limit } = req.query; 

    // Проверка page 
    if (page && isNaN(parseInt(page))) { 
        return res.status(400).json({ 
            success: false, 
            message: 'Параметр page должен быть числом' 
        }); 
    } 

    // Проверка limit 
    if (limit && isNaN(parseInt(limit))) { 
        return res.status(400).json({ 
            success: false, 
            message: 'Параметр limit должен быть числом' 
        }); 
    } 
    next(); // Передаём управление следующему middleware или контроллеру 
}; 
module.exports = validateQueryParams;