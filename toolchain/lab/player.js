export const labels = {idle: 'Đứng', walk: 'Đi bộ', run: 'Chạy', slash: 'Chém', dodge: 'Né'};
export const transitionDuration = .16;

export function createTimeline(metadata, duration = transitionDuration) {
  let active = {name: 'idle', time: 0};
  let prior = null;
  let fading = 0;

  const clipDuration = track => metadata.clips[track.name].endFrame / metadata.sourceFps;
  function choose(name) {
    if (!Object.hasOwn(metadata.clips, name) || (name === active.name && metadata.clips[name].loop)) return;
    prior = name === active.name || !duration ? null : { ...active };
    active = {name, time: 0};
    fading = 0;
  }
  function progress(track) {
    const limit = clipDuration(track);
    return metadata.clips[track.name].loop ? (track.time % limit) / limit : Math.min(1, track.time / limit);
  }
  function advance(delta, resting = 'idle') {
    if (prior) {
      prior.time += delta;
      fading += delta;
      if (fading >= duration) prior = null;
    }
    active.time += delta;
    if (!metadata.clips[active.name].loop && active.time >= clipDuration(active)) choose(resting);
  }
  function sample() {
    const weight = prior ? Math.min(1, fading / duration) : 1;
    const current = {...active, progress: progress(active), weight};
    return prior ? [{...prior, progress: progress(prior), weight: 1 - weight}, current] : [current];
  }
  return {choose, advance, sample};
}

export function createSprite(canvas, atlas, metadata) {
  const context = canvas.getContext('2d');
  const {size, clips} = metadata;
  function draw(tracks) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    const cells = [];
    context.globalCompositeOperation = tracks.length > 1 ? 'lighter' : 'source-over';
    for (const track of tracks) {
      const {firstCell, frames} = clips[track.name];
      const frameTime = track.progress * clips[track.name].endFrame;
      const offset = frames.findLastIndex(frame => frame <= frameTime);
      const cell = firstCell + Math.max(0, offset);
      context.globalAlpha = track.weight;
      context.drawImage(atlas, cell % metadata.atlas.columns * size,
        Math.floor(cell / metadata.atlas.columns) * size, size, size, 0, 0, canvas.width, canvas.height);
      cells.push(cell);
    }
    context.globalAlpha = 1;
    return cells;
  }
  return {draw};
}
