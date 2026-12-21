#!/usr/bin/env python3
"""Servidor local da Estante. Coloque este arquivo na mesma pasta do estante.html
e rode:  python servidor.py   (depois abra http://localhost:8000)
Tudo que você salvar no app vai direto para dados.json e capas/ nesta pasta."""
import http.server, os, sys, webbrowser
from urllib.parse import urlparse, parse_qs
import urllib.request, urllib.error, socket, ipaddress
import glob, shutil, time

def _ok(url):
    p = urlparse(url)
    if p.scheme not in ('http', 'https') or not p.hostname:
        return False
    try:
        for a in socket.getaddrinfo(p.hostname, None):
            ip = ipaddress.ip_address(a[4][0].split('%')[0])
            if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved or ip.is_multicast:
                return False
    except Exception:
        return False
    return True

class _R(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, hdrs, newurl):
        if not _ok(newurl):
            raise urllib.error.URLError('destino bloqueado')
        return super().redirect_request(req, fp, code, msg, hdrs, newurl)

_op = urllib.request.build_opener(_R)

def proxy(h, method, body=None):
    """Baixa uma URL externa pelo servidor (evita bloqueio de CORS no navegador)."""
    u = parse_qs(urlparse(h.path).query).get('u', [''])[0]
    if not _ok(u):
        return h.send_error(400)
    pu = urlparse(u)
    hd = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', 'Accept': '*/*'}
    if (pu.hostname or '').endswith('mangadex.org'):
        hd['User-Agent'] = 'AcervoCellos/1.0 (gerenciador pessoal de colecao)'   # o MangaDex recusa User-Agent de navegador vindo de fora do navegador
    if method == 'GET' and pu.path.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif')):
        hd['Accept'] = 'image/webp,image/*,*/*;q=0.8'
        hd['Referer'] = pu.scheme + '://' + pu.netloc + '/'   # alguns sites bloqueiam imagem sem referer
    if body is not None:
        hd['Content-Type'] = h.headers.get('Content-Type', 'application/json')
    try:
        with _op.open(urllib.request.Request(u, data=body, method=method, headers=hd), timeout=15) as r:
            data = r.read(8_000_001); code = r.status
            ct = r.headers.get('Content-Type', 'application/octet-stream')
    except urllib.error.HTTPError as e:
        data = e.read(100000); code = e.code; ct = e.headers.get('Content-Type', 'text/plain')
    except Exception as e:
        return h.send_error(502, 'falha ao baixar: ' + type(e).__name__)
    if len(data) > 8_000_000:
        return h.send_error(413)
    h.send_response(code); h.send_header('Content-Type', ct); h.send_header('Content-Length', str(len(data)))
    h.end_headers(); h.wfile.write(data)

def backup_diario():
    """Antes do primeiro salvamento de cada dia, guarda uma cópia do dados.json em backups/
    (o estado em que ele estava ao fim do dia anterior). Mantém só as 30 mais recentes."""
    try:
        if not os.path.isfile('dados.json'):
            return
        os.makedirs('backups', exist_ok=True)
        dst = 'backups/dados-' + time.strftime('%Y-%m-%d') + '.json'
        if not os.path.exists(dst):
            shutil.copy2('dados.json', dst)
            for f in sorted(glob.glob('backups/dados-*.json'))[:-30]:
                os.remove(f)
    except Exception:
        pass   # backup nunca pode impedir o salvamento

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)
_args = [a for a in sys.argv[1:] if not a.startswith('--')]
PORT = int(_args[0]) if _args else 8000
REDE = '--rede' in sys.argv   # python servidor.py --rede  -> deixa o celular (mesma rede) acessar

class H(http.server.SimpleHTTPRequestHandler):
    # tipos explícitos: no Windows o registro às vezes devolve text/plain para .css/.js, e o navegador recusa o CSS assim
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.webp': 'image/webp',
                      '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json'}

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def do_GET(self):
        if urlparse(self.path).path == '/api/proxy':
            return proxy(self, 'GET')
        if urlparse(self.path).path == '/api/ping':
            self.send_response(200); self.end_headers(); self.wfile.write(b'ok'); return
        if urlparse(self.path).path == '/':
            self.path = '/estante.html'
        super().do_GET()

    def do_POST(self):
        u = urlparse(self.path)
        body = self.rfile.read(int(self.headers.get('Content-Length', 0)))
        if u.path == '/api/proxy':
            return proxy(self, 'POST', body)
        if u.path == '/api/apagar':
            dest = parse_qs(u.query).get('f', [''])[0]
            if not dest.startswith('capas/') or '..' in dest or '\\' in dest:
                return self.send_error(400)
            if os.path.isfile(dest):
                os.remove(dest)
            self.send_response(204); self.end_headers(); return
        if u.path == '/api/dados':
            backup_diario()
            dest = 'dados.json'
        elif u.path == '/api/exportar':
            dest = 'estante-backup.json'
        elif u.path == '/api/capa':
            dest = parse_qs(u.query).get('f', [''])[0]
            if (not dest.startswith('capas/') or '..' in dest or '\\' in dest
                    or not dest.lower().endswith(('.webp', '.jpg', '.png'))):
                return self.send_error(400)
        else:
            return self.send_error(404)
        os.makedirs(os.path.dirname(dest) or '.', exist_ok=True)
        tmp = dest + '.tmp'
        with open(tmp, 'wb') as f:
            f.write(body)
        os.replace(tmp, dest)
        self.send_response(204); self.end_headers()

    def log_message(self, *a):
        pass

def _ip_local():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('10.255.255.255', 1))   # não envia nada; só descobre qual interface seria usada
        ip = s.getsockname()[0]; s.close(); return ip
    except Exception:
        return None

class S(http.server.ThreadingHTTPServer):
    def verify_request(self, request, client_address):
        # no modo --rede, só aceita aparelhos da rede local (nunca da internet)
        try:
            ip = ipaddress.ip_address(client_address[0].split('%')[0])
            return ip.is_loopback or ip.is_private or ip.is_link_local
        except Exception:
            return False

host = '0.0.0.0' if REDE else '127.0.0.1'
print(f'Estante rodando em http://localhost:{PORT}  (Ctrl+C para parar)')
if REDE:
    ip = _ip_local()
    print('No celular (mesma rede Wi-Fi), abra: ' + (f'http://{ip}:{PORT}' if ip else 'http://<IP-deste-computador>:' + str(PORT)))
webbrowser.open(f'http://localhost:{PORT}')
S((host, PORT), H).serve_forever()
