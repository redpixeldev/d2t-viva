import tailwind from 'eslint-plugin-tailwindcss';
import eslintPluginAstro from 'eslint-plugin-astro';

export default [
	{
		ignores: ['dist/**', '.astro/**', 'node_modules/**'],
	},
	tailwind.configs.recommended, // v4: a single flat-config object (push, don't spread)
	...eslintPluginAstro.configs.recommended,
	{
		settings: {
			tailwindcss: {
				// v4 default is src/style.css; point it at this project's entry:
				cssConfigPath: 'src/styles/main.css',
			},
		},
	},
];
