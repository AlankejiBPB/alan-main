export default {
  async fetch(request, env, ctx) {
    // 1. 正常请求源站页面
    const response = await fetch(request);

    // 2. 如果源站返回 404（页面不存在）
    if (response.status === 404) {
      // 【做法 A：直接重定向到你的 404 页面 URL（地址栏会变）】
      return Response.redirect("https://alan.xx.kg/404.html", 302);

      // 【做法 B：内部获取并渲染 404.html（地址栏不变，状态码保持 404，更推荐）】
      /*
      const notFoundRes = await fetch("https://alan.xx.kg/404.html");
      const html = await notFoundRes.text();
      return new Response(html, {
        status: 404,
        headers: { "content-type": "text/html;charset=UTF-8" },
      });
      */
    }

    // 3. 正常存在的页面原样返回
    return response;
  },
};
