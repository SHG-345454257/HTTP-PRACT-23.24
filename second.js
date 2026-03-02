async function fetchWithTimeout(url, timeoutMs = 4000) {
    // fetch-запрос с установленным ограничением по времени
    const ctrl = new AbortController();
    const id = setTimeout(() => ctrl.abort(), timeoutMs);
// запускается таймер, который через 4000 миллисекунд вызовет аборт и тем самым прервет запрос 

    try {
        console.log(`Запрос: ${url} (таймаут ${timeoutMs}мс)`);
        const res = await fetch(url, { signal: ctrl.signal });
        clearTimeout(id);
// если запрос успел самостоятельно завершиться, таймер сбрасывается

        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        console.log('Успех:', data.products?.[0]?.title || data);
    } catch (err) {
        clearTimeout(id);
        if (err.name === 'AbortError') {
            console.error(`Таймаут ${timeoutMs}мс`);
        } else {
            console.error('Ошибка:', err.message);
        }
        // также при любой ошибке сброс. Если ошибка из-за истечения 4000 мс, то выводим сообщение об этом в консоль
    }
}

// ниже вызовы с указанными таймаутами для проверки
fetchWithTimeout('https://dummyjson.com/products?delay=2000&limit=2', 5000);
fetchWithTimeout('https://dummyjson.com/products?delay=6000&limit=2', 3000);
