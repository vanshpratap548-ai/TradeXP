import os
import sys

try:
    from fastapi import FastAPI
    from fastapi.staticfiles import StaticFiles
    from fastapi.middleware.cors import CORSMiddleware
    import uvicorn

    app = FastAPI(title="TradeXP Frontend Server")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health")
    @app.get("/health/")
    def health():
        return {"status": "ok", "app": "TradeXP"}

    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    app.mount("/", StaticFiles(directory=base_dir, html=True), name="static")

    if __name__ == "__main__":
        port = int(os.environ.get("PORT", 3000))
        uvicorn.run(app, host="0.0.0.0", port=port, log_level="info")

except ImportError:
    # Fallback to standard library http.server if fastapi/uvicorn is not in current interpreter
    import http.server
    import socketserver

    class TradeXPServer(http.server.SimpleHTTPRequestHandler):
        def do_GET(self):
            if self.path in ('/health', '/health/'):
                data = b'{"status":"ok","app":"TradeXP"}'
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Content-Length', str(len(data)))
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(data)
                return
            return super().do_GET()

        def end_headers(self):
            self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
            self.send_header('Access-Control-Allow-Origin', '*')
            super().end_headers()

    if __name__ == '__main__':
        port = int(os.environ.get('PORT', 3000))
        socketserver.ThreadingTCPServer.allow_reuse_address = True
        socketserver.ThreadingTCPServer.daemon_threads = True
        with socketserver.ThreadingTCPServer(("", port), TradeXPServer) as httpd:
            print(f"TradeXP Frontend Server running on port {port} with /health check support")
            try:
                httpd.serve_forever()
            except KeyboardInterrupt:
                print("\nShutting down TradeXP Frontend Server...")
