let controller = null;
// создаётся переменная controller для хранения объекта AbortController

// функция на поиск продуктов по введённому запросу
async function searchProducts(query) {
  if (controller) controller.abort();
  controller = new AbortController();
// при каждом новом вызове функции предыдущий запрос отменяем

  try {
    console.log(`Поиск: "${query}"`);
    const res = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=5`, {
      signal: controller.signal
    });
// выполняется http-запрос с переданным поисковым запросом и лимитом 5 товаров

    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    console.log(`Результат "${query}":`, data.products.map(p => p.title));
    //  если запрос успешнен, выводим массив названий найденных продуктов
  } catch (err) {
    if (err.name !== 'AbortError') console.error(`Ошибка "${query}":`, err.message);
  }
//   если нет выводим сообщение об ошибке;
}

// версия функции с задержкой 700 мс
function debounce(fn, ms = 600) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const debounced = debounce(searchProducts, 700);
// этот запрос запланируется через 700 мс

debounced("phone");
setTimeout(() => debounced("smart"), 200);
// через 200 мс таймер сбрасывается, новый запрос будет снова через 700 мс
setTimeout(() => debounced("laptop"), 400);
// через 400 мс снова сброс
setTimeout(() => debounced("headphones"), 1200);
// через 1200 мс тоже самое
