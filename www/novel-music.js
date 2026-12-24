'use strict';

const uwMusic = (() => {
  const tracks = {
    village: '92e60c4456ddfe1e',
    gate: '92e60c4456ddfe1e',
    road: 'c5585cb43f987097',
    valley: 'c5585cb43f987097',
    lake: '127956722094fa09',
    marsh: '127956722094fa09',
    mine: 'f9965912db2e0913',
    snow: 'f9965912db2e0913'
  };
  const button = document.getElementById('music-toggle');
  let enabled = false;
  let track = tracks.village;
  let player;
  let request = 0;

  function updateLabel(label = enabled ? '音楽 ON' : '音楽 OFF') {
    if (!button) return;
    button.textContent = label;
    button.setAttribute('aria-pressed', String(enabled));
  }

  function stop() {
    enabled = false;
    request++;
    player?.pause();
    updateLabel();
  }

  async function play() {
    const current = ++request;
    try {
      player ??= new Audio();
      player.loop = true;
      player.volume = 0.35;
      const source = 'assets/music/' + track + '.mp3';
      if (player.getAttribute('src') !== source) player.src = source;
      await player.play();
      if (current === request) updateLabel();
    } catch {
      if (current === request) {
        stop();
        updateLabel('音楽を再試行');
      }
    }
  }

  function cue(location) {
    const next = tracks[location] || tracks.village;
    if (next === track) return;
    track = next;
    if (enabled) void play();
  }

  button?.addEventListener('click', () => {
    if (enabled) return stop();
    enabled = true;
    updateLabel();
    void play();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  window.addEventListener('pagehide', stop);
  return {cue};
})();
