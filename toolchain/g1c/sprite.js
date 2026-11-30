export async function loadBenchmarkSprite(metadata, base) {
  const atlases = new Map(await Promise.all(Object.keys(metadata.clips).map(async name => {
    const image = new Image();
    image.src = new URL(name + '.webp', base);
    await image.decode();
    return [name, image];
  })));
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = metadata.size;
  const ctx = canvas.getContext('2d');
  return {
    canvas,
    draw(tracks, angle) {
      const direction = ((Math.round(angle * metadata.directions / (2 * Math.PI)) % metadata.directions)
        + metadata.directions) % metadata.directions;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = tracks.length > 1 ? 'lighter' : 'source-over';
      const cells = [];
      for (const track of tracks) {
        const {cell: [x, y, w, h], frames, endFrame} = metadata.clips[track.name];
        const frame = Math.max(0, frames.findLastIndex(sample => sample <= track.progress * endFrame));
        ctx.globalAlpha = track.weight;
        ctx.drawImage(atlases.get(track.name), frame * w, direction * h, w, h, x, y, w, h);
        cells.push({name: track.name, direction, frame: frames[frame]});
      }
      return cells;
    }
  };
}
