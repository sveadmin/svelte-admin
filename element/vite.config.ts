import { svelteTesting } from "@testing-library/svelte/vite";
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import basicSsl from "@vitejs/plugin-basic-ssl"

export default defineConfig({
    plugins: [
        sveltekit({
            adapter: adapter(),
            // former top-level svelte.config.js options, forwarded to vite-plugin-svelte:
            preprocess: vitePreprocess()
        }),
        basicSsl()
    ],
	resolve: process.env.VITEST
		? {
            conditions: ['browser']
        }
		: undefined,
    server: {
        allowedHosts: ['fnt.local', 'ccr.kufferste.in'],
        host: '0.0.0.0',
        https: true,
        port: 8742,
    },
    test: {
        projects: [{
            extends: "./vite.config.ts",
            plugins: [svelteTesting()],

            test: {
                name: "client",
                environment: "jsdom",
                clearMocks: true,
                include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
                exclude: ['src/lib/server/**'],
                setupFiles: ['./vitest-setup-client.ts']
            }
        }, {
            extends: "./vite.config.ts",

            test: {
                name: "server",
                environment: "node",
                include: ['src/**/*.{test,spec}.{js,ts}'],
                exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
            }
        }]
    }
});
