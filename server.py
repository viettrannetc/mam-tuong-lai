"""Mầm local website. No login, external service, or learner database."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import threading
import sys

ROOT = Path(__file__).resolve().parent
HOST, PORT = '127.0.0.1', 8092

class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/__mam_health':
            body = json.dumps({'app': 'mam-local', 'root': str(ROOT)}).encode()
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def do_POST(self):
        # Explicit launcher shutdown only. Cross-origin websites cannot stop it.
        if self.path == '/__mam_feedback':
            origin = self.headers.get('Origin', '')
            if origin and not (origin.startswith('http://127.0.0.1:') or origin.startswith('http://localhost:')):
                self.send_error(403)
                return
            try:
                length = int(self.headers.get('Content-Length', '0'))
                if length <= 0 or length > 32768:
                    self.send_error(400)
                    return
                raw = self.rfile.read(length).decode('utf-8')
                data = json.loads(raw)
                if not isinstance(data, dict):
                    self.send_error(400)
                    return
                record = {
                    'at': str(data.get('at', ''))[:40],
                    'profile': str(data.get('profile', ''))[:60],
                    'grade': data.get('grade'),
                    'route': str(data.get('route', ''))[:160],
                    'tag': str(data.get('tag', ''))[:60],
                    'message': str(data.get('message', ''))[:2000],
                    'viewport': str(data.get('viewport', ''))[:40],
                }
                fb_dir = ROOT / 'feedback'
                fb_dir.mkdir(exist_ok=True)
                with (fb_dir / 'pilot-feedback.jsonl').open('a', encoding='utf-8') as f:
                    f.write(json.dumps(record, ensure_ascii=False) + '\n')
                body = json.dumps({'saved': True, 'file': 'feedback/pilot-feedback.jsonl'}).encode()
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Content-Length', str(len(body)))
                self.end_headers()
                self.wfile.write(body)
            except Exception:
                self.send_error(400)
            return
        if self.path != '/__mam_stop' or self.headers.get('X-Mam-Launcher') != 'stop':
            self.send_error(403)
            return
        self.send_response(204)
        self.end_headers()
        threading.Thread(target=self.server.shutdown, daemon=True).start()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        super().end_headers()

    def log_message(self, *_args):
        pass

if __name__ == '__main__':
    server = ThreadingHTTPServer((HOST, PORT), partial(Handler, directory=str(ROOT / 'dist')))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
