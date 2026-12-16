<template>
	<div>
		<h1>Пост: {{ $route.params.slug }}</h1>
		<p>Это динамическая страница для поста "{{ $route.params.slug }}"</p>
		<NuxtLink to="/blog">← К списку</NuxtLink>
	</div>
</template>
