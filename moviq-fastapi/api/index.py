import sys
from pathlib import Path

# Ensure the parent directory (moviq-fastapi/) is on the path so main.py is importable
sys.path.insert(0, str(Path(__file__).parent.parent))

from main import app  # noqa: F401  — Vercel picks up the `app` ASGI callable
