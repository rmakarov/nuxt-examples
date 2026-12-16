<template>
	<div>
		<h1>Админка (SPA)</h1>
		<p>Время в браузере: {{ clientTime }}</p>
		<p>Эта страница рендерится только в браузере (как обычное Vue SPA)</p>

		<button @click="clientTime = new Date().toLocaleString('ru-RU')">Обновить время</button>

		<NuxtLink to="/">← На главную</NuxtLink>
	</div>
</template>

<script setup>
// Это выполняется только в браузере
const clientTime = ref(new Date().toLocaleString("ru-RU"));
</script>
