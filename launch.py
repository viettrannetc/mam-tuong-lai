"""Start/open or stop Mầm, matching the existing local planner workflow."""
from pathlib import Path
import json
import subprocess
import sys
import time
import urllib.request
import webbrowser

ROOT = Path(__file__).resolve().parent
URL = 'http://127.0.0.1:8092'

def info():
    try:
        with urllib.request.urlopen(URL + '/__mam_health', timeout=1) as response:
            value = json.load(response)
            return value if value.get('app') == 'mam-local' else None
    except (OSError, ValueError):
        return None

def main():
    current = info()
    if current and Path(current['root']).resolve() != ROOT:
        raise RuntimeError('Another copy of Mam is running. Stop that copy first.')
    if '--stop' in sys.argv:
        if current:
            request = urllib.request.Request(URL + '/__mam_stop', data=b'', headers={'X-Mam-Launcher': 'stop'})
            urllib.request.urlopen(request, timeout=3).close()
        return
    if not current:
        process = subprocess.Popen([sys.executable, str(ROOT / 'server.py')], cwd=ROOT,
            creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0),
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(50):
            if info():
                break
            if process.poll() is not None:
                raise RuntimeError('Cannot start Mam: port 8092 may be occupied.')
            time.sleep(.1)
        else:
            raise RuntimeError('Mam did not start. Please try again.')
    if '--no-browser' not in sys.argv:
        webbrowser.open(URL)

if __name__ == '__main__':
    try:
        main()
    except Exception as error:
        print(str(error))
        sys.exit(1)
