import { createProxyMiddleware } from "http-proxy-middleware";

const courseProxy = createProxyMiddleware({
  target: process.env.COURSE_SERVICE_URL,
  changeOrigin: true,
});

export default courseProxy;

