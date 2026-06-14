#!/usr/bin/env python3
"""
Simple read-only image server.

Usage: edit the configuration variables below (PREFIX, IMAGE_DIR, HOST, PORT)
       then run the script. Only requests whose path begins with PREFIX will
       be served from IMAGE_DIR.
"""

import os
import mimetypes
import http.server
import socketserver
from urllib.parse import unquote

# ===================== CONFIGURATION =====================
# URL prefix that must appear at the start of every request to serve an image
PREFIX = "/uploads/"

# Local directory where images are stored (must exist and be readable)
IMAGE_DIR = "dermaclinic-back/src/DermaClinic.Web/uploads"

# Server binding
HOST = "localhost"
PORT = 8000
# =========================================================


class ImageHandler(http.server.SimpleHTTPRequestHandler):
    """Custom handler that serves images only under a specific URL prefix."""

    def do_GET(self):
        self._serve_image()

    def do_HEAD(self):
        self._serve_image(head_only=True)

    def _serve_image(self, head_only=False):
        """Serve the requested image if the path matches the prefix."""
        # Decode URL-encoded path and remove query string
        request_path = unquote(self.path.split('?', 1)[0])

        # Check if the path starts with the required prefix
        if not request_path.startswith(PREFIX):
            self.send_error(404, "Not Found")
            return

        # Strip the prefix to get the relative path inside IMAGE_DIR
        relative_path = request_path[len(PREFIX):].lstrip('/')

        # Prevent empty path (directory listing) - we serve only files
        if not relative_path:
            self.send_error(404, "Not Found")
            return

        # Normalise and resolve the full filesystem path
        # Join with base directory and resolve any '..' or symlinks
        base_dir = os.path.realpath(IMAGE_DIR)
        requested_file = os.path.normpath(os.path.join(base_dir, relative_path))
        real_file = os.path.realpath(requested_file)

        # Security: ensure the resolved path is still inside the base directory
        if not real_file.startswith(base_dir):
            self.send_error(403, "Forbidden")
            return

        # Check if the path exists and is a regular file
        if not os.path.isfile(real_file):
            self.send_error(404, "File not found")
            return

        # Guess content type (defaults to application/octet-stream)
        content_type, _ = mimetypes.guess_type(real_file)
        if content_type is None:
            content_type = "application/octet-stream"

        # Send response headers
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(os.path.getsize(real_file)))
        self.end_headers()

        # For HEAD requests we stop here (no body)
        if head_only:
            return

        # Stream the file to the client
        try:
            with open(real_file, "rb") as f:
                self.copyfile(f, self.wfile)
        except OSError:
            # If file becomes unreadable after headers were sent,
            # we cannot send an error response (headers already sent)
            pass


def main():
    # Verify that IMAGE_DIR exists and is readable
    if not os.path.isdir(IMAGE_DIR):
        print(f"Error: IMAGE_DIR '{IMAGE_DIR}' does not exist or is not a directory.")
        return

    # Set up and start the server
    with socketserver.TCPServer((HOST, PORT), ImageHandler) as httpd:
        print(f"Serving images from '{IMAGE_DIR}'")
        print(f"URL prefix: {PREFIX}")
        print(f"Server running at http://{HOST}:{PORT}")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped by user.")


if __name__ == "__main__":
    main()