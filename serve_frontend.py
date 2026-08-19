import http.server
import socketserver
import os

PORT = 5173
DIRECTORY = os.path.join(os.path.dirname(__file__), "frontend", "dist")

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        # If request path doesn't point to a real file, fallback to index.html for React Router SPAs
        req_file = self.translate_path(self.path)
        if not os.path.exists(req_file) or (os.path.isdir(req_file) and self.path != "/"):
            self.path = "/index.html"
        return super().do_GET()

if __name__ == "__main__":
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("0.0.0.0", PORT), SPAHandler) as httpd:
        print(f"🌾 AI Farmer Assistant SPA Server running on http://0.0.0.0:{PORT}")
        httpd.serve_forever()
