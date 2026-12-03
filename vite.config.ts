/// <reference types="vite-plus/test" />
import {defineConfig} from 'vite-plus';
import rules from '@oscarpalmer/atoms/eslint/rules';

export default defineConfig({
	base: './',
	fmt: {
		arrowParens: 'avoid',
		bracketSpacing: false,
		singleQuote: true,
		useTabs: true,
	},
	lint: {
		jsPlugins: ['@oscarpalmer/atoms/eslint'],
		rules: {
			...rules,
		},
	},
	logLevel: 'silent',
	pack: {
		deps: {
			resolveDepSubpath: true,
		},
		clean: false,
		dts: true,
		entry: ['./src/**/*.ts'],
		unbundle: true,
	},
	test: {
		coverage: {
			include: ['./src/**/*.ts'],
			provider: 'istanbul',
		},
		environment: 'jsdom',
		include: ['./test/**/*.test.ts'],
		watch: false,
	},
});
