<template>
	<div>
		<h1>Products (ISR — Incremental Static Regeneration)</h1>

		<!-- Это СЕРВЕРНОЕ время, оно "заморожено" в HTML -->
		<p>
			<strong>Время генерации страницы (сервер):</strong>
			{{ data?.serverTime }}
		</p>

		<p>Эта страница была сгенерирована на сервере и отдается из кэша. Она автоматически пере-генерируется раз в 10 секунд при следующем запросе.</p>

		<h2>Список товаров:</h2>
		<ul>
			<li v-for="product in data?.products" :key="product.id">
				{{ product.name }} — {{ product.price }} ₽
				<NuxtLink :to="`/products/${product.id}`">→ Подробнее</NuxtLink>
			</li>
		</ul>

		<p>
			<em> 💡 Попробуйте: откройте эту страницу, подождите 10+ секунд, обновите страницу (F5) — время генерации изменится! </em>
		</p>

		<NuxtLink to="/">← На главную</NuxtLink>
	</div>
</template>

<script setup>
// useFetch автоматически кэширует ответ на клиенте
// Но при ISR сам HTML приходит уже с данными внутри
const { data } = await useFetch("/api/products");
</script>
