<template>
	<div>
		<h1>Главная страница (SSR)</h1>
		<p>Время на сервере: {{ serverTime }}</p>
		<p>Эта страница рендерится на сервере при каждом запросе</p>

		<nav>
			<NuxtLink to="/blog">Блог (SSG)</NuxtLink> | <NuxtLink to="/products">Товары (ISR)</NuxtLink> |
			<NuxtLink to="/admin">Админка (SPA)</NuxtLink>
		</nav>
	</div>
</template>

<script setup>
// Это выполняется на сервере при каждом запросе
const serverTime = new Date().toLocaleString("ru-RU");
</script>
