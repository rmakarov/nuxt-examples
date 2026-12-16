<template>
	<div>
		<h1>Блог (SSG)</h1>
		<p>Время генерации: {{ buildTime }}</p>
		<p>Эта страница будет сгенерирована статически при сборке.</p>

		<ul>
			<li v-for="post in posts" :key="post.id">
				<NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink>
			</li>
		</ul>

		<NuxtLink to="/">← На главную</NuxtLink>
	</div>
</template>

<script setup>

// Эти данные "замораживаются" при сборке
const buildTime = new Date().toLocaleString("ru-RU");

const posts = [
	{ id: 1, slug: "first-post", title: "Первый пост" },
	{ id: 2, slug: "second-post", title: "Второй пост" },
];
</script>
