"""Copia al sitio los PDF aprobados que se mantienen en portfolio/cv/."""
import shutil
from pathlib import Path

web = Path(__file__).resolve().parents[1]
for idioma in ("", "-en"):
    origen = web.parent / "cv" / f"CV{idioma}.pdf"
    destino = web / "public" / f"David-Perez-Velasco-CV{idioma}.pdf"
    shutil.copyfile(origen, destino)
    print(f"{destino.name}: {destino.stat().st_size} bytes")
