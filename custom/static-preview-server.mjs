/*
文件说明：该文件用于本地预览 Next.js 静态导出目录。
功能说明：启动一个轻量 HTTP 静态服务器，默认服务 out 目录，避免 dev server 在当前环境中偶发卡死。

结构概览：
  第一部分：导入依赖与基础配置
  第二部分：静态资源类型映射
  第三部分：路径解析与安全检查
  第四部分：HTTP 服务启动
*/

// ========== 第一部分：导入依赖与基础配置 ==========
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const staticRoot = path.join(projectRoot, "out");
const host = "0.0.0.0";
const port = Number.parseInt(process.env.PORT || "3100", 10);

// ========== 第二部分：静态资源类型映射 ==========
const mimeTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".xml", "application/xml; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
]);

// ========== 第三部分：路径解析与安全检查 ==========
function resolveRequestPath(url) {
  const requestUrl = new URL(url, `http://${host}:${port}`);
  const decodedPath = decodeURIComponent(requestUrl.pathname);
  const normalizedPath = decodedPath === "/" ? "/index.html" : decodedPath;
  const targetPath = path.resolve(staticRoot, `.${normalizedPath}`);

  // 为什么要做根目录检查：避免通过 ../ 访问 out 目录之外的本地文件。
  if (!targetPath.startsWith(staticRoot)) {
    return null;
  }

  return targetPath;
}

async function findFile(targetPath) {
  try {
    const fileStat = await stat(targetPath);
    if (fileStat.isDirectory()) {
      const indexPath = path.join(targetPath, "index.html");

      try {
        await stat(indexPath);
        return indexPath;
      } catch {
        const directoryHtmlFallbackPath = `${targetPath.replace(/[\\/]+$/, "")}.html`;
        await stat(directoryHtmlFallbackPath);
        return directoryHtmlFallbackPath;
      }
    }
    return targetPath;
  } catch {
    const htmlFallbackPath = `${targetPath.replace(/[\\/]+$/, "")}.html`;

    // 为什么要补 .html 回退：Next 静态导出的动态路由会生成 articles/slug.html，
    // 本地访问 /articles/slug/ 时需要映射到该文件，才能模拟真实静态托管行为。
    try {
      await stat(htmlFallbackPath);
      return htmlFallbackPath;
    } catch {
      return path.join(staticRoot, "404.html");
    }
  }
}

// ========== 第四部分：HTTP 服务启动 ==========
const server = createServer(async (request, response) => {
  const targetPath = resolveRequestPath(request.url || "/");

  if (!targetPath) {
    response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Forbidden");
    return;
  }

  const filePath = await findFile(targetPath);
  const ext = path.extname(filePath);
  const contentType = mimeTypes.get(ext) || "application/octet-stream";

  response.writeHead(filePath.endsWith("404.html") ? 404 : 200, {
    "Content-Type": contentType,
    "Cache-Control": "no-store",
  });

  createReadStream(filePath).pipe(response);
});

server.listen(port, host);
