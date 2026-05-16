import { createProxyMiddleware } from 'http-proxy-middleware';

const enrollmentProxy = createProxyMiddleware({
  target: process.env.ENROLLMENT_SERVICE_URL,
  changeOrigin: true,
  
});

export default enrollmentProxy;


