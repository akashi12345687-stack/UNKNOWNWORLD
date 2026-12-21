// Session-only navigation. Keep the existing step, discovery and save handlers.
(() => {
  const size = 7;
  const tile = ([x,y]) => y * size + x;
  const xy = n => [n % size, Math.floor(n / size)];
  const center = n => xy(n).map(v => v * 50 + 25);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const field = () => document.querySelector('#view .field44');
  const actors = () => Array.from(field()?.querySelectorAll('.traveler,.follower') || [],
    circle => circle.parentNode);
  let walk = null;

  // Breadth-first search gives both the reachable cells and shortest routes.
  function routes(id, origin) {
    const paths = new Map([[origin, []]]);
    for (const [n, path] of paths) {
      const [x,y] = xy(n);
      for (const [a,b] of [[x,y-1],[x+1,y],[x,y+1],[x-1,y]]) {
        const next = tile([a,b]);
        if (a < 0 || a >= size || b < 0 || b >= size ||
            paths.has(next) || blocked32(id,a,b)) continue;
        paths.set(next, [...path,next]);
      }
    }
    return paths;
  }

  function stop() {
    if (!walk) return false;
    clearTimeout(walk.timer);
    walk = null;
    render();
    return true;
  }

  const singleStep = step31;
  function advance(job) {
    if (job !== walk) return;
    if (!job.path.length || page !== 'explore31' || job.id !== regionId31() ||
        document.hidden || job.from !== tile(pos31)) return stop();
    const next = job.path.shift();
    const [x,y] = xy(next);
    if (blocked32(job.id,x,y)) return stop();
    const before = actors().map(g => g.getAttribute('transform'));
    singleStep(x-pos31[0],y-pos31[1]);
    if (tile(pos31) !== next) return stop();
    job.from = next;
    if (!reduced.matches) actors().forEach((g,i) => {
      if (!before[i]) return;
      const transform = value => value.replace(/(-?\d+) (-?\d+)/, '$1px,$2px');
      g.animate([before[i], g.getAttribute('transform')].map(v => ({transform:transform(v)})),
        {duration:155,easing:'ease-in-out'});
    });
    job.timer = setTimeout(() => advance(job), 185);
  }

  function go(n, paths) {
    if (walk || page !== 'explore31') return;
    const path = paths.get(n);
    if (!path) {
      message31 = terrainName32[region31] + 'は通れない。別のマスを選ぼう。';
      cue34('blocked');
      render();
    } else if (path.length) {
      walk = {id:region31, from:tile(pos31), path:[...path]};
      advance(walk);
    }
  }

  step31 = (dx,dy) => {
    if (walk || page !== 'explore31' || !Number.isInteger(dx) ||
        !Number.isInteger(dy) || Math.abs(dx)+Math.abs(dy)!==1) return;
    const x = pos31[0]+dx, y = pos31[1]+dy;
    if (x>=0 && x<size && y>=0 && y<size) go(tile([x,y]), routes(region31,tile(pos31)));
  };

  function decorate(svg) {
    const paths = routes(region31,tile(pos31));
    const first = svg.querySelector('[data-point]').parentNode;
    const cells = Array.from(paths.keys(), n => {
      const [x,y] = center(n);
      return '<rect x="'+(x-23)+'" y="'+(y-23)+'" width="46" height="46" rx="7"/>';
    });
    first.insertAdjacentHTML('beforebegin','<g class="range57">'+cells.join('')+'</g>');
    svg.querySelectorAll('[data-point]').forEach(c => {
      const i = +c.dataset.point;
      const group = c.parentNode;
      const label = group.querySelector('text');
      if (i===3 && region31==='wind') {
        label.textContent='入';
        c.setAttribute('fill','#ffd3ae');
        c.setAttribute('stroke','#773c22');
        group.insertAdjacentHTML('beforeend','<path d="M-17 -9 L0 -21 L17 -9" fill="none" stroke="#843d24" stroke-width="5"/>');
      } else if (i<3 && label.textContent==='?') {
        c.setAttribute('fill','#ffe8a0');
        c.setAttribute('stroke','#634017');
        label.setAttribute('font-weight','bold');
      }
      if (tile(points31[i])===tile(pos31)) group.setAttribute('transform',
        group.getAttribute('transform')+' translate(15 -15) scale(.58)');
    });
    if (walk?.path.length) {
      const line = [tile(pos31),...walk.path].map(n=>center(n).join(',')).join(' ');
      const [x,y] = center(walk.path.at(-1));
      first.insertAdjacentHTML('beforebegin','<g fill="none" stroke-linecap="round"><polyline points="'+line+'" stroke="#173d36" stroke-width="8"/><polyline points="'+line+'" stroke="#ffe4a0" stroke-width="4" stroke-dasharray="3 9"/><circle cx="'+x+'" cy="'+y+'" r="22" stroke="#fff5d6" stroke-width="4"/></g>');
    }
    svg.addEventListener('click', e => {
      const matrix = svg.getScreenCTM();
      if (!matrix || walk) return;
      const p = new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      if (p.x>=0 && p.x<350 && p.y>=0 && p.y<350)
        go(tile([Math.floor(p.x/50),Math.floor(p.y/50)]),paths);
    });
    const legend = document.createElement('div');
    legend.className = 'legend57';
    legend.innerHTML = '<span>白枠 移動可　<b>？</b> 発見　済 記録済<br>人 話す'+
      (region31==='wind'?'　<strong>入</strong> 風織りの工房':'')+'</span>';
    if (walk) {
      const button = document.createElement('button');
      button.textContent = '停止';
      button.onclick = stop;
      legend.append(button);
      document.querySelectorAll('#view button[onclick]').forEach(b => {
        if (/^(step31|interact31|scan37|enter54|select33)\(/.test(b.getAttribute('onclick'))) b.disabled=true;
      });
    }
    svg.after(legend);
  }

  const previousRender = render;
  render = function() {
    previousRender();
    if (page==='explore31' && field()) decorate(field());
    if (page==='settings') document.getElementById('view').insertAdjacentHTML('afterbegin',
      '<div class="panel"><b>UNKNOWN WORLD · Ver.'+release13+'</b></div>');
  };

  const navigate = show;
  const history = [];
  show = function(next) {
    stop();
    if (next==='home') history.length=0;
    else if (history.at(-1)===next) history.pop();
    else if (next!==page) {
      history.push(page);
      if (history.length>32) history.shift();
    }
    navigate(next);
    if (next==='explore31') field()?.closest('.panel').scrollIntoView({block:'start'});
  };
  const app = window.Capacitor?.Plugins?.App;
  function back() {
    if (stop()) return;
    if (page==='home' || !document.getElementById('titleScreen').classList.contains('hidden')) {
      app?.minimizeApp();
      return;
    }
    const prev = history.pop() || 'home';
    navigate(prev);
    if (prev==='explore31') field()?.closest('.panel').scrollIntoView({block:'start'});
  }
  app?.addListener('backButton',back);
  document.addEventListener('keydown', e => {
    if (e.key==='Escape' && !e.repeat && !e.defaultPrevented) back();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('pagehide',stop);
})();
