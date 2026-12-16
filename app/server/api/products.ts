export default defineEventHandler(() => {
	return {
		// Это время СЕРВЕРА в момент обработки запроса
		serverTime: new Date().toLocaleString("ru-RU"),
		generatedAt: Date.now(),
		products: [
			{ id: 1, name: "Товар A", price: 1000 },
			{ id: 2, name: "Товар B", price: 2000 },
			{ id: 3, name: "Товар C", price: 3000 },
		],
	};
});
