"""Pack eight directions of each baked clip with one shared image origin."""
import argparse
import json
from pathlib import Path
import shutil

from PIL import Image, ImageChops


def pack(source: Path, output: Path):
    metadata = json.loads((source / 'bake.json').read_text())
    output.mkdir(parents=True, exist_ok=True)
    size, directions = metadata['size'], metadata['directions']
    full = (size, size)
    body_height = None
    for name, clip in metadata['clips'].items():
        frames = clip['frames']
        images = [Image.open(source / f'{name}-{direction}-{frame:03d}.png').convert('RGBA')
                  for direction in range(directions) for frame in frames]
        union = Image.new('L', full)
        for image in images:
            alpha = image.getchannel('A')
            bounds = alpha.getbbox()
            if not bounds or image.size != full or min(bounds[:2]) < 2 or max(bounds[2:]) > size - 2:
                raise ValueError(f'Khung {name} rỗng hoặc chạm mép {bounds}')
            union = ImageChops.lighter(union, alpha.point(lambda a: 255 if a > 16 else 0))
        left, top, right, bottom = union.getbbox()
        x, y = max(0, left - 2), max(0, top - 2)
        width, height = min(size, right + 2) - x, min(size, bottom + 2) - y
        atlas = Image.new('RGBA', (width * len(frames), height * directions))
        for index, image in enumerate(images):
            atlas.paste(image.crop((x, y, x + width, y + height)),
                        (index % len(frames) * width, index // len(frames) * height))
        destination = output / f'{name}.webp'
        atlas.save(destination, format='WEBP', quality=87, method=5, exact=True)
        clip['cell'] = [x, y, width, height]
        clip['atlas'] = {'width': atlas.width, 'height': atlas.height, 'bytes': destination.stat().st_size}
        if name == 'idle':
            # Use the front-ready frame at unified dimensions. Reach will vary by heading and pose.
            body_height = images[0].getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
    metadata['referencePixels'] = body_height[3] - body_height[1]
    shutil.copyfile(source / 'samurai.glb', output / 'samurai.glb')
    metadata['glbBytes'] = (output / 'samurai.glb').stat().st_size
    (output / 'motion.json').write_text(json.dumps(metadata, indent=2) + '\n')
    print(json.dumps({'referencePixels': metadata['referencePixels'], 'glbBytes': metadata['glbBytes'],
                      'atlases': {name: clip['atlas'] for name, clip in metadata['clips'].items()}}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('bake', type=Path)
    parser.add_argument('private_output', type=Path)
    args = parser.parse_args()
    pack(args.bake, args.private_output)
