import path from 'node:path';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';

export default ({ command }) => ({
  base: command === 'serve' ? '/' : '/landing-bose/',
  build: {
    assetsInlineLimit: 0,
  },
  plugins: [
    {
      name: 'dev-redirect',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (
            req.url &&
            (req.url === '/landing-bose' ||
              req.url === '/landing-bose/' ||
              req.url.startsWith('/landing-bose/'))
          ) {
            const redirectUrl = req.url.replace('/landing-bose', '') || '/';
            res.writeHead(302, { Location: redirectUrl });
            res.end();
            return;
          }
          next();
        });
      },
    },
    vituum({
      imports: {
        filenamePattern: {
          '+.css': [],
          '+.scss': [],
        },
      },
    }),
    pug({ root: './src' }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets'),
    },
  },
});
