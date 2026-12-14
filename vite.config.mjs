import { execSync } from 'node:child_process';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';

// Vue CLI 時代の `process.env.VUE_APP_*` をそのまま使えるようにする。
// VUE_APP_ で始まる変数（.env と Netlify のビルド環境変数）だけを埋め込み、
// IPINFO_API_TOKEN など関数側の秘密はフロントに出さない。
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VUE_APP_');
  const gitCommitHash = execSync('git rev-parse --short HEAD').toString().trim();

  const define = {
    'process.env.BASE_URL': JSON.stringify('/'),
    'process.env.VUE_APP_GIT_COMMIT_HASH': JSON.stringify(gitCommitHash),
  };
  for (const [key, value] of Object.entries(env)) {
    define[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    plugins: [vue()],
    define,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    worker: {
      format: 'es',
    },
    server: {
      port: 8080,
    },
  };
});
