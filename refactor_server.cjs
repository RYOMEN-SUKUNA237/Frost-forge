const fs = require('fs');

let serverCode = fs.readFileSync('server.ts', 'utf8');

// Remove the `async function startServer() {` and its closing brace
serverCode = serverCode.replace('async function startServer() {', '');
// Remove the `const PORT = 3006;`
serverCode = serverCode.replace('const PORT = 3006;', '');
// We'll replace the Vite/listen block at the bottom
const viteListenBlockRegex = /\/\/ ======================== VITE \/ STATIC ========================\s+if \(process\.env\.NODE_ENV !== "production"\) \{[\s\S]+startServer\(\);\s*$/m;

const newBottomBlock = `
  // ======================== VITE / STATIC / VERCEL ========================
  if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
    import("vite").then(({ createServer: createViteServer }) => {
      createViteServer({
        server: { 
          middlewareMode: true,
          hmr: { port: 24680 }
        },
        appType: "spa",
      }).then(vite => {
        app.use(vite.middlewares);
        app.listen(3006, "0.0.0.0", () => {
          console.log(\`🧊 Frost & Forge dev server running on http://0.0.0.0:3006\`);
        });
      });
    });
  } else if (!process.env.VERCEL) {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3006;
    app.listen(PORT, "0.0.0.0", () => {
      console.log(\`🧊 Frost & Forge server running on http://0.0.0.0:\${PORT}\`);
    });
  }

  export default app;
`;

serverCode = serverCode.replace(viteListenBlockRegex, newBottomBlock);

// Remove the import { createServer as createViteServer } from "vite"; since it's now dynamically imported
serverCode = serverCode.replace('import { createServer as createViteServer } from "vite";', '');

// Also we need to make sure `app` definition is there.
// It is there: const app = express();

fs.writeFileSync('server.ts', serverCode);
console.log("server.ts refactored");
