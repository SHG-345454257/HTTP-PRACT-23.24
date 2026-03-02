async function fetchWithRetry(url, retries = 3, delay = 800) {
    // fetch-запрос с автоматическим повторением 3х попыток каждые 800 мс
  for (let i = 1; i <= retries; i++) {
    try {
        // цикл с выводом текущей попытки
      console.log(`Попытка ${i}/${retries}`);
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status >= 500 && i < retries) {
          console.warn(`Сервер ${res.status}, ждём ${delay * i}мс`);
          await new Promise(r => setTimeout(r, delay * i));
          continue;
        }
        // если ошибка на стороне сервера(и это не последняя ошибка) то интервал увеличивается
        throw new Error(res.status);
        // если просто ошибка то выводим ее
      }
      const data = await res.json();
      console.log('Успех на попытке', i);
      return data;
    //   при успехе парсим данные и возвращаем их из функции
    } catch (err) {
      if (i === retries) {
        console.error('Все попытки провалились:', err.message);
        throw err;
        // если попытки закончились пишем об этом и идем дальше
      }
      console.warn(`Попытка ${i} ошибка:`, err.message, '→ retry'); 
      await new Promise(r => setTimeout(r, delay * i));
    //   при ошибке увеличивается интервал
    }
  }
}

// функция вернет 3 продуктата с задержкой 1500 мс
fetchWithRetry('https://dummyjson.com/products?delay=1500&limit=3')
  .then(d => console.log('Получено продуктов:', d.products.length))
//   при успехе кол-во продуктов
  .catch(e => console.error('Финал:', e));
//   при ошибке заканчиваем
