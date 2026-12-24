// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	// Глобально включаем SSR (по умолчанию true)
	ssr: true,

	// Настраиваем правила для разных маршрутов
	routeRules: {
		// SSG - статическая генерация (для блога)
		"/blog/**": { prerender: true },

		// ISR - Incremental Static Regeneration (обновляется раз в час)
		"/products/**": { swr: 3600 },

		// SPA - рендеринг только на клиенте (для админки)
		"/admin/**": { ssr: false },

		// CORS для API
		"/api/**": { cors: true },

		// Кэширование на CDN
		"/": { swr: 60 },
	},
	modules: ["@nuxt/eslint", "@nuxt/a11y"],
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	css: ["@vue-flow/core/dist/style.css", "@vue-flow/core/dist/theme-default.css", "@vue-flow/controls/dist/style.css"],
});
