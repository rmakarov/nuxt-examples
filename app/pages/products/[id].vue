<template>
	<div>
		<h1>Товар #{{ route.params.id }}</h1>
		<p>
			<strong>Время генерации (сервер):</strong>
			{{ data?.serverTime }}
		</p>
		<p>Эта страница тоже ISR — она пере-генерируется раз в 10 секунд.</p>

		<NuxtLink to="/products">← К списку товаров</NuxtLink>
	</div>
</template>

<script setup>
const route = useRoute();
const { data } = await useFetch(`/api/products/${route.params.id}`);
</script>
