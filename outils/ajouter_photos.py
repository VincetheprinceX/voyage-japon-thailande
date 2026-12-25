"""
Ajoute des photos au carnet de voyage.

    python outils/ajouter_photos.py 2026-12-27 IMG_1234.jpg IMG_1235.heic ...

Pour chaque photo :
  - photos/<date>/NN.jpg       : 1600 px max, pour la visionneuse
  - photos/<date>/NN-mini.jpg  : miniature carrée de 480 px, pour la grille
Les métadonnées (position GPS, appareil, date...) sont retirées : le site est public.
Le script affiche ensuite les lignes à coller dans "journal" (data.js).
"""
import pathlib
import re
import sys

from PIL import Image, ImageOps

try:  # photos iPhone en .heic (pip install pillow-heif)
    import pillow_heif
    pillow_heif.register_heif_opener()
except ImportError:
    pass

RACINE = pathlib.Path(__file__).resolve().parent.parent


def main() -> None:
    if len(sys.argv) < 3 or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", sys.argv[1]):
        sys.exit(__doc__)
    date, fichiers = sys.argv[1], sys.argv[2:]
    dossier = RACINE / "photos" / date
    dossier.mkdir(parents=True, exist_ok=True)
    n = max((int(p.stem) for p in dossier.glob("[0-9][0-9].jpg")), default=0)

    for f in fichiers:
        n += 1
        with Image.open(f) as src:
            im = ImageOps.exif_transpose(src).convert("RGB")  # remet la photo à l'endroit
        grande = im.copy()
        grande.thumbnail((1600, 1600), Image.LANCZOS)
        # Sans paramètre exif=, Pillow n'écrit aucune métadonnée
        grande.save(dossier / f"{n:02d}.jpg", "JPEG", quality=82, optimize=True, progressive=True)
        # Portrait : on cadre plus haut que le centre, pour ne pas couper les visages
        haut = 0.2 if im.height > im.width else 0.5
        ImageOps.fit(im, (480, 480), Image.LANCZOS, centering=(0.5, haut)).save(
            dossier / f"{n:02d}-mini.jpg", "JPEG", quality=78, optimize=True)
        print(f'        {{ src: "photos/{date}/{n:02d}.jpg", legende: "" }},')


if __name__ == "__main__":
    main()
