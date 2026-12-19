const NOT_FOUND_REDIRECT_URL = "https://alan.xx.kg/404.html";
const STATIC_EXT_RE =
  /\.(?:css|js|mjs|map|json|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|eot|mp4|webm|pdf|zip|txt|xml)$/i;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const accept = request.headers.get("Accept") || "";
    const target = new URL(NOT_FOUND_REDIRECT_URL);

    // 1. 正常请求：优先读取绑定的静态资源目录
    const assetResponse = await env.ASSETS.fetch(request);
    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    // 2. 防死循环：若当前就在目标 404 页上，直接返回原 404
    const isAlreadyTarget =
      url.hostname === target.hostname && url.pathname === target.pathname;
    if (isAlreadyTarget) {
      return assetResponse;
    }

    // 3. 仅对 HTML 页面请求做 302 重定向，避免静态资源 404 跳成网页
    const isHtmlRequest =
      accept.includes("text/html") && !STATIC_EXT_RE.test(url.pathname);

    if (isHtmlRequest) {
      return Response.redirect(NOT_FOUND_REDIRECT_URL, 302);
    }

    return assetResponse;
  },
};
