import { createProxyMiddleware } from 'http-proxy-middleware';

const studentProxy = createProxyMiddleware({
  target: process.env.STUDENT_SERVICE_URL,
  changeOrigin: true
});

export default studentProxy;

