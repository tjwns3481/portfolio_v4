import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // CSS/JS 미니피케이션
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // 프로덕션에서 console 제거
        drop_debugger: true,
      },
    },

    // CSS 코드 분할
    cssCodeSplit: true,

    // 청크 분할 전략
    rollupOptions: {
      output: {
        // JS 청크 분할
        manualChunks: {
          // GSAP을 별도 청크로 분리 (캐싱 최적화)
          'gsap': ['gsap'],
        },

        // 파일명 패턴
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          // 에셋 타입별 디렉토리 분리
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];

          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return 'assets/images/[name]-[hash][extname]';
          }
          if (/woff2?|ttf|otf|eot/i.test(ext)) {
            return 'assets/fonts/[name]-[hash][extname]';
          }
          if (/css/i.test(ext)) {
            return 'assets/css/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },

    // 에셋 인라인 임계값 (4KB 미만은 base64 인라인)
    assetsInlineLimit: 4096,

    // 소스맵 (프로덕션에서는 비활성화)
    sourcemap: false,

    // 청크 크기 경고 임계값 (KB)
    chunkSizeWarningLimit: 500,
  },

  // 서버 설정
  server: {
    port: 3000,
    open: true,
  },

  // 프리뷰 서버 설정
  preview: {
    port: 3000,
  },
});
