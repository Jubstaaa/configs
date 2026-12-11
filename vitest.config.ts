import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        include: ['test/**/*.test.ts'],
        // The lint tests load whole ESLint presets, which takes seconds cold.
        testTimeout: 60_000,
    },
})
