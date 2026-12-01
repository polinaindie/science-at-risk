#!/usr/bin/env python3
"""Local preview of the static pages: serves public/ and falls back to dist/ for what public/ does not have.

Why: public/ has no index.html (the home page is the React app), so a plain `http.server` on public/ shows a directory
listing at "/" and the logo, which links to the site root, lands there. With dist/ as the fallback, "/" opens the built
home page and its /assets/*. Edits to public/ (CSS, static pages) show at once; the home is as fresh as the last `npm run build`.

Usage: python3 scripts/serve-public.py PORT
"""
import http.server
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
PUBLIC, DIST = os.path.join(ROOT, 'public'), os.path.join(ROOT, 'dist')


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        public_path = super().translate_path(path)  # resolved against the cwd (= public/)
        rel = os.path.relpath(public_path, PUBLIC)
        wants_dir = os.path.isdir(public_path)
        if wants_dir and os.path.exists(os.path.join(public_path, 'index.html')):
            return public_path
        if not wants_dir and os.path.exists(public_path):
            return public_path
        fallback = os.path.join(DIST, rel)
        if os.path.isdir(fallback) and os.path.exists(os.path.join(fallback, 'index.html')):
            return fallback
        if not wants_dir and os.path.exists(fallback):
            return fallback
        return public_path


if __name__ == '__main__':
    os.chdir(PUBLIC)
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8125
    http.server.ThreadingHTTPServer(('', port), Handler).serve_forever()
