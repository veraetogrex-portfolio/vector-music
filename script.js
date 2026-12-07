// VECTOR Music · weekly listening stats: the week by day, one day by hour, a track preview and the On Repeat playlist.
// Zero dependencies. Every block is scoped to .vm; the whole script sits in one closure.
;(() => {
  'use strict';
  let A = 'assets/';
  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    week: '<path d="M5 20v-8M10 20V5M15 20v-6M20 20v-10"/>',
    explore: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    library: '<path d="M5 4v16M9.5 4v16M14 5l5 15"/>',
    radio: '<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 16.2a6 6 0 0 0 0-8.4M5 5a10 10 0 0 0 0 14M19 19a10 10 0 0 0 0-14"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    bell: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    chev: '<path d="m7 10 5 5 5-5"/>',
    back: '<path d="m14 6-6 6 6 6"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M7.5 5h3.2v14H7.5zM13.3 5h3.2v14h-3.2z" fill="currentColor" stroke="none"/>',
    prev: '<path d="M18 6v12l-8.5-6z" fill="currentColor" stroke="none"/><path d="M6.5 6v12"/>',
    next: '<path d="M6 6v12l8.5-6z" fill="currentColor" stroke="none"/><path d="M17.5 6v12"/>',
    shuffle: '<path d="M4 7h3.5l9 10H20M4 17h3.5l2.5-2.8M14 9.8 16.5 7H20M17.5 4.5 20 7l-2.5 2.5M17.5 14.5 20 17l-2.5 2.5"/>',
    repeat: '<path d="M5 11V9a2 2 0 0 1 2-2h11M15 4l3 3-3 3M19 13v2a2 2 0 0 1-2 2H6M9 20l-3-3 3-3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    heart: '<path d="M12 19.5s-7-4.3-7-9.6A4 4 0 0 1 12 7.6a4 4 0 0 1 7 2.3c0 5.3-7 9.6-7 9.6z"/>',
    vol: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    device: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20h8"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
    speaker: '<rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="14" r="3"/><path d="M12 7.5h.01"/>',
    queue: '<path d="M4 6h12M4 11h12M4 16h7M16 14v6l5-3z" />',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
    note: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  };

  // tracks: title, artist, cover, length in seconds, album
  const TR = {
    lbs: ['Light Between Stations', 'Aster Lane', 'tram.jpg', 228, 'Platform Songs'],
    lth: ['Last Train Home', 'Aster Lane', 'tram.jpg', 192, 'Platform Songs'],
    hl: ['Harbor Lights', 'Kite Harbor', 'boat.jpg', 200, 'Low Water'],
    nf: ['Night Ferry', 'Ferro Club', 'ferry.jpg', 250, 'Night Ferry'],
    sp: ['Snow on the Porch', 'Juno Vale', 'snow.jpg', 216, 'Northern Rooms'],
    ss: ['Salt & Signal', 'The Low Tides', 'wave.jpg', 178, 'Salt & Signal'],
    lr: ['Lighthouse Run', 'Neon Pier', 'nightreel.jpg', 185, 'Lighthouse Run'],
    pl: ['Paper Lanterns', 'Mara Kessel', 'dawn.jpg', 221, 'Low Tide Hours'],
    sw: ['Still Water', 'Hollis & Wren', 'lake.jpg', 207, 'Still Water'],
    ps: ['Pine Static', 'Ola Brenn', 'forest.jpg', 233, 'Pine Static'],
    cf: ['Coast FM', 'Dune Theory', 'beach.jpg', 196, 'Coast FM'],
    vl: ['Via Lume', 'Sola Verde', 'village.jpg', 211, 'Via Lume'],
    mg: ['Midnight Grid', 'Ray Okafor', 'city.jpg', 189, 'Midnight Grid'],
  };
  // the week, Monday to Sunday: minutes, tracks, artists, first and last play, what played and how often
  const DAYS = [
    { id: 'mon', s: 'Mon', l: 'Monday', d: 'Nov 23', m: 100, tracks: 24, artists: 11, span: '7:40 AM – 10:05 PM', played: [['hl', 5], ['sw', 4], ['pl', 3], ['lbs', 3], ['cf', 2], ['ps', 2]] },
    { id: 'tue', s: 'Tue', l: 'Tuesday', d: 'Nov 24', m: 105, tracks: 26, artists: 12, span: '7:15 AM – 11:20 PM', played: [['sp', 5], ['lbs', 4], ['hl', 3], ['mg', 3], ['ss', 2], ['vl', 2]] },
    { id: 'wed', s: 'Wed', l: 'Wednesday', d: 'Nov 25', m: 95, tracks: 22, artists: 10, span: '8:02 AM – 9:48 PM', played: [['ps', 4], ['nf', 3], ['lbs', 3], ['sw', 3], ['pl', 2], ['hl', 2]] },
    { id: 'thu', s: 'Thu', l: 'Thursday', d: 'Nov 26', m: 120, tracks: 29, artists: 13, span: '7:30 AM – 11:02 PM', played: [['lbs', 5], ['lth', 4], ['ss', 3], ['hl', 3], ['mg', 2], ['cf', 2]] },
    { id: 'fri', s: 'Fri', l: 'Friday', d: 'Nov 27', m: 190, tracks: 41, artists: 17, span: '7:12 AM – 11:48 PM', played: [['lbs', 9], ['hl', 6], ['nf', 5], ['sp', 4], ['ss', 4], ['lr', 3], ['pl', 3]],
      hours: [0, 12, 18, 8, 0, 6, 10, 4, 0, 8, 12, 14, 10, 16, 22, 28, 16, 6] },
    { id: 'sat', s: 'Sat', l: 'Saturday', d: 'Nov 28', m: 150, tracks: 33, artists: 15, span: '9:20 AM – 12:40 AM', played: [['nf', 6], ['lr', 5], ['lbs', 4], ['vl', 3], ['cf', 3], ['mg', 2]] },
    { id: 'sun', s: 'Sun', l: 'Sunday', d: 'Nov 29', m: 100, tracks: 23, artists: 11, span: '10:05 AM – 9:30 PM', played: [['sw', 5], ['pl', 4], ['sp', 3], ['hl', 3], ['ps', 2], ['lbs', 2]] },
  ];
  const WEEK = DAYS.reduce((s, d) => s + d.m, 0);   // 860 min
  const AVG = Math.round(WEEK / 7);
  const HOURS = Array.from({ length: 18 }, (_, i) => i + 6);   // 6 AM … 11 PM
  // a day without its own split: the Friday shape bent toward that day, rounded so the hours add up to the day
  const hoursOf = (d) => {
    if (d.hours) return d.hours;
    const base = DAYS[4].hours, shift = { mon: -2, tue: -1, wed: 1, thu: 0, sat: 3, sun: 4 }[d.id];
    const w = base.map((v, i) => Math.max(0, base[Math.min(17, Math.max(0, i - shift))] + (i % 3 === 1 ? 3 : 0)));
    const sw = w.reduce((s, v) => s + v, 0), h = w.map(v => Math.round(v / sw * d.m));
    h[h.indexOf(Math.max(...h))] += d.m - h.reduce((s, v) => s + v, 0);
    return h;
  };
  const ARTISTS = [['Aster Lane', 'tram.jpg', 160], ['Kite Harbor', 'boat.jpg', 115], ['Juno Vale', 'snow.jpg', 90], ['The Low Tides', 'wave.jpg', 70], ['Mara Kessel', 'dawn.jpg', 55]];
  const GENRES = [['Indie pop', 32, '#F5B451'], ['Electronic', 24, '#F08A5D'], ['Lo-fi', 18, '#E9D3A6'], ['Jazz', 14, '#9DB8A0'], ['Ambient', 12, '#8FA7C4']];
  const RECENT = [['hl', '8:41 PM'], ['sw', '8:37 PM'], ['pl', '8:33 PM'], ['nf', '7:58 PM'], ['lth', '7:54 PM']];
  const REPEAT0 = ['hl', 'sp', 'nf', 'ss', 'sw'];   // On Repeat before the save, 24 songs in all
  const REPEAT_N = 24;
  const REST = ['hl', 72];   // the mini player at rest: Harbor Lights paused at 1:12
  const PREVIEW = 30;        // a preview is 30 s of the track

  // the preview's sound: a short synth phrase of our own for each track (Web Audio, no files, no samples), 102 BPM like the series;
  // a browser starts it only after a real click, so an autoplaying page stays silent
  const sound = (() => {
    let ctx = null, bus = null, voices = [];
    const halt = () => { voices.forEach(o => { try { o.stop(); } catch (e) { /* already stopped */ } }); voices = []; if (bus) { bus.disconnect(); bus = null; } };
    const start = (id, from) => {
      halt();
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        ctx = ctx || new AC();
        if (ctx.state === 'suspended') ctx.resume();
        bus = ctx.createGain(); bus.gain.value = 0.16; bus.connect(ctx.destination);
        const key = 57 + [...id].reduce((n, c) => n + c.charCodeAt(0), 0) % 5;   // each track in its own key
        const chords = [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]];          // i–VI–III–VII, four bars each
        const step = 60 / 102 / 2, now = ctx.currentTime, hz = n => 440 * Math.pow(2, (n - 69) / 12);
        const note = (n, t, len, type, vol) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = type; o.frequency.value = hz(n);
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + len);
          o.connect(g); g.connect(bus); o.start(t); o.stop(t + len + 0.05); voices.push(o);
        };
        for (let k = Math.ceil(from / step); k * step < PREVIEW; k++) {
          const t = now + k * step - from, c = chords[Math.floor(k / 16) % 4];
          note(key + c[k % 3] + (k % 6 > 2 ? 12 : 0), t, step * 1.6, 'triangle', 0.5);
          if (k % 8 === 0) c.forEach(i => note(key - 12 + i, t, step * 8, 'sine', 0.22));
        }
      } catch (e) { halt(); }
    };
    return { start, halt };
  })();

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hm = m => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')} min` : ''}` : `${m} min`);
  const hmShort = m => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}` : `${m}m`);
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const hour = h => (h % 12 || 12) + (h < 12 || h === 24 ? ' AM' : ' PM');
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(A + f)}" alt="${esc(alt)}" draggable="false">`;
  const cover = (id, cls = 'vm-cov') => img(cls, TR[id][2], `${TR[id][4]} cover`);
  const day = id => DAYS.find(d => d.id === id);

  // ——— shell ———
  const side = () => `<aside class="vm-side">
    <div class="vm-brand"><span class="vm-mark">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Music</i></span></div>
    <nav class="vm-nav" aria-label="Sections">
      <button class="vm-nav-b is-quiet">${svg(P.home, { s: 19 })}<span>Home</span></button>
      <button class="vm-nav-b" data-go="week">${svg(P.week, { s: 19 })}<span>Your week</span></button>
      <button class="vm-nav-b is-quiet">${svg(P.explore, { s: 19 })}<span>Explore</span></button>
      <button class="vm-nav-b is-quiet">${svg(P.radio, { s: 19 })}<span>Radio</span></button>
      <button class="vm-nav-b is-quiet">${svg(P.library, { s: 19 })}<span>Library</span></button>
    </nav>
    <div class="vm-side-sec">
      <p class="vm-side-h">Playlists</p>
      <button class="vm-pl" data-repeat-side>${img('vm-pl-c is-repeat', 'tram.jpg', 'On Repeat')}<span><b>On Repeat</b><i>Playlist · Ana</i></span></button>
      <button class="vm-pl">${img('vm-pl-c', 'nightreel.jpg', 'Night Drive')}<span><b>Night Drive</b><i>Playlist · Ana</i></span></button>
      <button class="vm-pl">${img('vm-pl-c', 'dawn.jpg', 'Slow Mornings')}<span><b>Slow Mornings</b><i>Playlist · VECTOR</i></span></button>
      <button class="vm-pl">${img('vm-pl-c', 'wave.jpg', 'Sea Air')}<span><b>Sea Air</b><i>Playlist · Leo</i></span></button>
    </div>
    <div class="vm-side-foot">
      <div class="vm-plan">${svg(P.note, { s: 16 })}<span><b>Premium</b><i>Lossless · offline</i></span></div>
      <button class="vm-quiet">${svg(P.settings, { s: 16 })}<span>Settings</span></button>
    </div>
  </aside>`;

  const top = () => `<header class="vm-top">
    <div class="vm-hello"><b>Good evening, Ana</b><i>Sunday, Nov 29 · your week in music is ready</i></div>
    <button class="vm-period">${svg(P.cal, { s: 16 })}<span>Nov 23 – 29</span>${svg(P.chev, { s: 14 })}</button>
    <label class="vm-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search songs, artists" aria-label="Search songs and artists"></label>
    <button class="vm-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vm-me">${img('vm-ava', 'ana.jpg', 'Ana Marlow')}<span><b>Ana Marlow</b><i>Premium · since 2021</i></span></span>
  </header>`;

  const mini = () => `<footer class="vm-mini" aria-label="Player">
    <div class="vm-mini-now">${img('vm-mini-c', TR[REST[0]][2], '')}<span><b data-mini-t></b><i data-mini-a></i></span><em class="vm-mini-tag" data-mini-tag>Preview</em><button class="vm-icon" aria-label="Like">${svg(P.heart, { s: 17 })}</button></div>
    <div class="vm-mini-mid">
      <div class="vm-mini-ctl">
        <button class="vm-icon is-dim" aria-label="Shuffle">${svg(P.shuffle, { s: 16 })}</button>
        <button class="vm-icon" aria-label="Previous">${svg(P.prev, { s: 17 })}</button>
        <button class="vm-mini-pp" data-mini-pp aria-label="Play">${svg(P.play, { s: 16 })}</button>
        <button class="vm-icon" aria-label="Next">${svg(P.next, { s: 17 })}</button>
        <button class="vm-icon is-dim" aria-label="Repeat">${svg(P.repeat, { s: 16 })}</button>
      </div>
      <div class="vm-mini-bar"><span data-mini-at></span><i><b data-mini-fill></b></i><span data-mini-len></span></div>
    </div>
    <div class="vm-mini-end"><span class="vm-dev">${svg(P.device, { s: 15 })}Ana's MacBook</span><button class="vm-icon" aria-label="Queue">${svg(P.queue, { s: 17 })}</button>${svg(P.vol, { s: 17 })}<i class="vm-vol"><b></b></i></div>
  </footer>`;

  // ——— Your week ———
  const week = () => {
    const max = Math.max(...DAYS.map(d => d.m)), top = 200;   // chart scale: 200 min at the top line
    return `<section class="vm-view" data-v="week" aria-label="Your week">
    <div class="vm-card vm-total">
      <div class="vm-ch"><div><h2>Listening time</h2><p>Nov 23 – 29 · all devices</p></div><span class="vm-pill">${svg('<path d="M7 17 17 7M9 7h8v8"/>', { s: 13 })}+1 h 50 min</span></div>
      <p class="vm-big">14<small>h</small> 20<small>min</small></p>
      <dl class="vm-stats"><div><dt>Tracks</dt><dd>214</dd></div><div><dt>Artists</dt><dd>63</dd></div><div><dt>Daily average</dt><dd>${hm(AVG)}</dd></div></dl>
    </div>
    <div class="vm-card vm-genres">
      <div class="vm-ch"><div><h2>Top genres</h2><p>Share of listening time</p></div></div>
      <div class="vm-gbar">${GENRES.map(([, v, c]) => `<i style="width:${v}%;background:${c}"></i>`).join('')}</div>
      <ul class="vm-glist">${GENRES.map(([n, v, c]) => `<li><i style="background:${c}"></i><span>${n}</span><b>${v}%</b></li>`).join('')}</ul>
    </div>
    <div class="vm-card vm-chart">
      <div class="vm-ch"><div><h2>Minutes by day</h2><p>Pick a day to see what you played</p></div><span class="vm-ghost">${svg(P.week, { s: 14 })}This week</span></div>
      <div class="vm-days" style="--avg:${(AVG / top).toFixed(4)}">
        <span class="vm-avg"><i>avg ${hmShort(AVG)}</i></span>
        ${DAYS.map(d => `<button class="vm-day${d.m === max ? ' is-peak' : ''}" data-day="${d.id}" style="--h:${(d.m / top).toFixed(4)}" aria-label="${d.l} · ${hm(d.m)}"><b class="vm-day-v">${hmShort(d.m)}</b><span class="vm-day-col"></span><span class="vm-day-n">${d.s}</span></button>`).join('')}
        <div class="vm-tip" role="tooltip" data-tip><b data-tip-t></b><i data-tip-s></i></div>
      </div>
    </div>
    <div class="vm-col">
      <div class="vm-card vm-artists">
        <div class="vm-ch"><div><h2>Top artists</h2><p>By listening time</p></div><span class="vm-ghost">See all</span></div>
        <ol>${ARTISTS.map(([n, c, m], i) => `<li><em>${i + 1}</em>${img('vm-cov', c, n)}<span><b>${n}</b><i>${hm(m)}</i></span><span class="vm-amt"><i style="width:${(m / ARTISTS[0][2] * 100).toFixed(0)}%"></i></span></li>`).join('')}</ol>
      </div>
      <div class="vm-card vm-recent">
        <div class="vm-ch"><div><h2>Recently played</h2><p>Tonight</p></div></div>
        <ul>${RECENT.map(([id, t]) => `<li>${cover(id)}<span><b>${esc(TR[id][0])}</b><i>${esc(TR[id][1])}</i></span><em>${t}</em></li>`).join('')}</ul>
      </div>
    </div>
  </section>`;
  };

  // ——— one day ———
  const dayView = () => `<section class="vm-view" data-v="day" aria-label="Day">
    <div class="vm-card vm-sum">
      <div class="vm-sum-l">
        <button class="vm-backl" data-go="week">${svg(P.back, { s: 14 })}Your week</button>
        <h1 data-d-title></h1>
        <p class="vm-sum-d" data-d-date></p>
        <p class="vm-big" data-d-total></p>
        <p class="vm-sum-vs" data-d-vs></p>
      </div>
      <div class="vm-hours">
        <div class="vm-ch"><div><h2>Listening by hour</h2><p data-d-span></p></div></div>
        <div class="vm-hgrid" data-d-hours></div>
      </div>
    </div>
    <div class="vm-card vm-most" data-d-most></div>
    <div class="vm-col">
      <div class="vm-card vm-dlist">
        <div class="vm-ch"><div><h2 data-d-lh></h2><p data-d-ls></p></div><span class="vm-ghost">Plays</span></div>
        <ol data-d-list></ol>
      </div>
      <div class="vm-card vm-tod">
        <div class="vm-ch"><div><h2>Time of day</h2><p>Morning, afternoon, evening</p></div></div>
        <ul data-d-tod></ul>
      </div>
    </div>
  </section>`;

  // ——— Now playing ———
  const player = () => `<section class="vm-view" data-v="player" aria-label="Now playing">
    <div class="vm-card vm-np">
      <div class="vm-art" data-np-art></div>
      <div class="vm-np-r">
        <div class="vm-np-head">
          <span class="vm-pill" data-np-from></span><h1 data-np-title></h1>
          <div class="vm-np-by"><p data-np-by></p><button class="vm-save" data-save aria-pressed="false"><span class="vm-save-a">${svg(P.plus, { s: 16, w: 2 })}Add to On Repeat</span><span class="vm-save-b">Added to On Repeat ${svg(P.check, { s: 16, w: 2.4 })}</span></button></div>
        </div>
        <div class="vm-wave" aria-hidden="true">${Array.from({ length: 64 }, (_, i) => `<i style="--a:${(0.28 + 0.72 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23))).toFixed(3)}"></i>`).join('')}</div>
        <div class="vm-prog"><span data-np-at>0:00</span><i><b data-np-fill></b><s data-np-knob></s></i><span>0:30</span></div>
        <p class="vm-prog-n" data-np-len></p>
        <div class="vm-ctl">
          <button class="vm-icon is-dim" aria-label="Shuffle">${svg(P.shuffle, { s: 20 })}</button>
          <button class="vm-icon" aria-label="Previous">${svg(P.prev, { s: 22 })}</button>
          <button class="vm-pp" data-pp aria-label="Pause">${svg(P.pause, { s: 24 })}</button>
          <button class="vm-icon" aria-label="Next">${svg(P.next, { s: 22 })}</button>
          <button class="vm-icon is-dim" aria-label="Repeat">${svg(P.repeat, { s: 20 })}</button>
        </div>
      </div>
    </div>
    <div class="vm-card vm-about" data-np-about></div>
    <div class="vm-card vm-mine" data-np-mine></div>
    <div class="vm-col">
      <div class="vm-card vm-next">
        <div class="vm-ch"><div><h2>Up next</h2><p data-np-next-s></p></div><span class="vm-ghost">${svg(P.queue, { s: 14 })}Queue</span></div>
        <ul data-np-next></ul>
      </div>
      <div class="vm-card vm-rep">
        <div class="vm-ch"><div><h2>On Repeat</h2><p data-rep-n></p></div>${img('vm-rep-c', 'tram.jpg', '')}</div>
        <ul data-rep-list></ul>
      </div>
    </div>
  </section>`;

  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vm-bg', 'music-bg.jpg')}<div class="vm-tint"></div><div class="vm-shell">${side()}<main class="vm-main">${top()}<div class="vm-views">${week()}${dayView()}${player()}</div></main>${mini()}</div>`;
    const $ = s => root.querySelector(s);
    const st = { view: 'week', day: 'fri', track: null, at: 0, playing: false, saved: [] };
    let timers = [], raf = 0, t0 = 0;
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    const instant = () => root.classList.contains('is-instant');

    // ——— hover tip on the week chart: the value sits beside its own column ———
    const hover = (id) => {
      root.querySelectorAll('.vm-day').forEach(b => b.classList.toggle('is-hover', b.dataset.day === id));
      const tip = $('[data-tip]');
      if (!id) { tip.classList.remove('is-on'); return; }
      const d = day(id), b = root.querySelector(`.vm-day[data-day="${id}"]`), i = DAYS.indexOf(d);
      $('[data-tip-t]').textContent = `${d.l} · ${hm(d.m)}`;
      $('[data-tip-s]').textContent = `${d.d} · ${d.tracks} tracks`;
      tip.classList.toggle('is-left', i >= 4);   // Friday and later: the tip opens to the left, over the lower columns
      tip.style.setProperty('--x', `${b.offsetLeft + (i >= 4 ? 0 : b.offsetWidth)}px`);
      tip.style.setProperty('--y', `${(1 - +b.style.getPropertyValue('--h'))}`);
      tip.classList.add('is-on');
    };

    // ——— a day: summary, hours, the most played track, time of day, devices, the day's list ———
    const fillDay = (id) => {
      const d = day(id), h = hoursOf(d), hmax = Math.max(...h), peak = h.indexOf(hmax);
      st.day = id;
      $('[data-d-title]').textContent = d.l;
      $('[data-d-date]').textContent = `${d.d}, 2026 · ${d.tracks} tracks · ${d.artists} artists`;
      $('[data-d-total]').innerHTML = d.m >= 60 ? `${Math.floor(d.m / 60)}<small>h</small> ${String(d.m % 60).padStart(2, '0')}<small>min</small>` : `${d.m}<small>min</small>`;
      const diff = d.m - AVG;
      $('[data-d-vs]').innerHTML = `<span class="vm-pill${diff < 0 ? ' is-low' : ''}">${diff >= 0 ? '+' : '−'}${Math.abs(diff)} min</span> vs your daily average ${hm(AVG)}`;
      $('[data-d-span]').textContent = `${d.span} · peak at ${hour(HOURS[peak])}`;
      $('[data-d-hours]').innerHTML = h.map((v, i) => `<span class="vm-hr${i === peak ? ' is-peak' : ''}" style="--h:${(v / 30).toFixed(4)}">${i === peak ? `<b>${v} min</b>` : ''}<i></i>${i % 3 === 0 ? `<em>${hour(HOURS[i]).replace(' ', '')}</em>` : ''}</span>`).join('');
      const tod = [['Morning', '6 AM – 12 PM', h.slice(0, 6)], ['Afternoon', '12 – 6 PM', h.slice(6, 12)], ['Evening', '6 PM – 12 AM', h.slice(12)]].map(([n, r, a]) => [n, r, a.reduce((s, v) => s + v, 0)]);
      $('[data-d-tod]').innerHTML = tod.map(([n, r, v]) => `<li><span><b>${n}</b><i>${r}</i></span><span class="vm-amt"><i style="width:${(v / d.m * 100).toFixed(1)}%"></i></span><em>${hm(v)}</em></li>`).join('');
      const desk = Math.round(d.m * 0.58), ph = Math.round(d.m * 0.34), sp = d.m - desk - ph;
      const [mid, plays] = d.played[0], t = TR[mid];
      $('[data-d-most]').innerHTML = `${img('vm-most-c', t[2], `${t[4]} cover`)}
        <div class="vm-most-r">
          <span class="vm-pill is-solid">${svg('<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.7l5.4-.8z"/>', { s: 13 })}Most played</span>
          <h2>${esc(t[0])}</h2>
          <p>${esc(t[1])} · ${esc(t[4])}</p>
          <dl><div><dt>Plays</dt><dd>${plays}</dd></div><div><dt>Time</dt><dd>${Math.round(plays * t[3] / 60)} min</dd></div><div><dt>Length</dt><dd>${clock(t[3])}</dd></div><div><dt>Share of the day</dt><dd>${Math.round(plays * t[3] / 60 / d.m * 100)}%</dd></div></dl>
          <ul class="vm-where">${[[P.device, 'MacBook', desk], [P.phone, 'iPhone', ph], [P.speaker, 'Speaker', sp]].map(([ic, n, v]) => `<li>${svg(ic, { s: 15 })}<span>${n}</span><em>${hm(v)}</em></li>`).join('')}</ul>
          <div class="vm-most-acts"><button class="vm-btn" data-preview>${svg(P.play, { s: 15 })}Play preview</button><button class="vm-ghost">${svg(P.plus, { s: 14 })}Queue</button></div>
        </div>`;
      $('[data-d-lh]').textContent = `Played on ${d.l}`;
      $('[data-d-ls]').textContent = `${d.played.length} of ${d.tracks} tracks`;
      $('[data-d-list]').innerHTML = d.played.map(([id, n], i) => `<li class="${i === 0 ? 'is-top' : ''}"><em>${i + 1}</em>${cover(id)}<span><b>${esc(TR[id][0])}</b><i>${esc(TR[id][1])}</i></span><b class="vm-plays">${n}×</b></li>`).join('');
    };

    // ——— the On Repeat playlist: the side count and the list on Now playing ———
    const repeat = () => {
      const n = REPEAT_N + st.saved.length, list = [...st.saved.slice().reverse(), ...REPEAT0].slice(0, 5);
      $('[data-rep-n]').textContent = `${n} songs · updated ${st.saved.length ? 'just now' : 'Nov 26'}`;
      $('[data-rep-list]').innerHTML = list.map(id => `<li class="${st.saved.includes(id) ? 'is-new' : ''}">${cover(id)}<span><b>${esc(TR[id][0])}</b><i>${esc(TR[id][1])}</i></span>${st.saved.includes(id) ? '<em>New</em>' : `<em class="is-q">${clock(TR[id][3])}</em>`}</li>`).join('');
      const s = $('[data-save]'), on = st.saved.includes(st.track);
      s.setAttribute('aria-pressed', String(on)); s.classList.toggle('is-on', on);
    };

    // ——— the mini player: at rest it holds Harbor Lights paused; a preview shows there while it plays ———
    const miniSet = () => {
      const pv = st.view === 'player' && st.track, id = pv ? st.track : REST[0], at = pv ? st.at : REST[1], len = pv ? PREVIEW : TR[id][3];
      $('[data-mini-t]').textContent = TR[id][0]; $('[data-mini-a]').textContent = TR[id][1];
      $('.vm-mini-c').src = A + TR[id][2];
      $('[data-mini-tag]').classList.toggle('is-on', !!pv);
      $('[data-mini-at]').textContent = clock(at); $('[data-mini-len]').textContent = clock(len);
      $('[data-mini-fill]').style.width = `${(at / len * 100).toFixed(2)}%`;
      $('[data-mini-pp]').innerHTML = svg(pv && st.playing ? P.pause : P.play, { s: 16 });
      $('[data-mini-pp]').setAttribute('aria-label', pv && st.playing ? 'Pause' : 'Play');
    };
    const progress = () => {
      const k = st.at / PREVIEW;
      $('[data-np-at]').textContent = clock(st.at);
      $('[data-np-fill]').style.width = `${(k * 100).toFixed(2)}%`;
      $('[data-np-knob]').style.left = `${(k * 100).toFixed(2)}%`;
      root.querySelectorAll('.vm-wave i').forEach((w, i) => w.classList.toggle('is-past', i / 64 < k));
      $('[data-pp]').innerHTML = svg(st.playing ? P.pause : P.play, { s: 24 });
      $('[data-pp]').setAttribute('aria-label', st.playing ? 'Pause' : 'Play');
      root.classList.toggle('is-playing', st.playing);
      miniSet();
    };
    const stop = () => { cancelAnimationFrame(raf); sound.halt(); st.playing = false; root.classList.remove('is-playing'); };
    const tick = () => {
      st.at = Math.min(PREVIEW, (performance.now() - t0) / 1000);
      if (st.at >= PREVIEW) { st.playing = false; sound.halt(); }
      progress();
      if (st.playing) raf = requestAnimationFrame(tick);
    };
    const playPause = (on = !st.playing) => {
      cancelAnimationFrame(raf);
      st.playing = on;
      if (on) { if (st.at >= PREVIEW) st.at = 0; t0 = performance.now() - st.at * 1000; if (!instant()) { raf = requestAnimationFrame(tick); sound.start(st.track, st.at); } }
      else sound.halt();
      progress();
    };
    // opening the preview: the same track from the day, played from 0:00
    const preview = (at = 0) => {
      const id = day(st.day).played[0][0], t = TR[id];
      stop(); st.track = id; st.at = at;
      $('[data-np-art]').innerHTML = `${img('vm-art-i', t[2], `${t[4]} cover`)}<span class="vm-art-t"><b>${esc(t[4])}</b><i>${esc(t[1])}</i></span>`;
      $('[data-np-from]').innerHTML = `${svg(P.play, { s: 11 })}Preview · most played on ${day(st.day).l}`;
      $('[data-np-title]').textContent = t[0];
      $('[data-np-by]').innerHTML = `<b>${esc(t[1])}</b> · ${esc(t[4])}`;
      $('[data-np-len]').textContent = `Preview · first 30 s of ${clock(t[3])}`;
      const d = day(st.day), plays = d.played[0][1], wk = DAYS.reduce((s, x) => s + (x.played.find(p => p[0] === id) || [, 0])[1], 0);
      $('[data-np-about]').innerHTML = `${img('vm-about-i', 'city.jpg', '')}<div><span class="vm-ch-k">Artist</span><h2>${esc(t[1])}</h2><p>184K monthly listeners · indie pop</p></div><button class="vm-ghost">Follow</button>`;
      $('[data-np-mine]').innerHTML = `<div class="vm-ch"><div><h2>Your plays</h2><p>${esc(t[0])}</p></div></div><dl class="vm-stats"><div><dt>${d.s}</dt><dd>${plays}</dd></div><div><dt>This week</dt><dd>${wk}</dd></div><div><dt>Rank</dt><dd>#1</dd></div></dl>`;
      const nx = d.played.slice(1, 5).map(p => p[0]);
      $('[data-np-next-s]').textContent = `From ${d.l} · ${d.played.length - 1} songs`;
      $('[data-np-next]').innerHTML = nx.map(n => `<li>${cover(n)}<span><b>${esc(TR[n][0])}</b><i>${esc(TR[n][1])}</i></span><em>${clock(TR[n][3])}</em></li>`).join('');
      go('player');
      repeat();
      playPause(true);
    };
    const save = (on = !st.saved.includes(st.track)) => {
      if (!st.track) return;
      st.saved = st.saved.filter(x => x !== st.track);
      if (on) st.saved.push(st.track);
      const s = $('[data-save]');
      if (on && !instant()) { s.classList.remove('is-pop'); void s.offsetWidth; s.classList.add('is-pop'); later(() => s.classList.remove('is-pop'), 700); }
      repeat();
    };

    // a new section: the old one fades out in 0.14 s, the new one's blocks rise one after another
    const go = (v, enter = true) => {
      const prev = root.querySelector('.vm-view.is-on'), next = root.querySelector(`.vm-view[data-v="${v}"]`);
      if (v !== 'player') { stop(); if (v === 'week') { hover(null); tipClear(); } }
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vm-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next && !instant()) {
        prev.classList.add('is-out'); later(() => prev.classList.remove('is-out'), 160);
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1500);
      }
      root.querySelectorAll('.vm-nav-b[data-go]').forEach(b => b.setAttribute('aria-current', b.dataset.go === v || (v === 'day' && b.dataset.go === 'week') ? 'page' : 'false'));
      miniSet();
    };
    const tipClear = () => { const t = $('[data-tip]'); t.removeAttribute('style'); t.classList.remove('is-left'); $('[data-tip-t]').textContent = ''; $('[data-tip-s]').textContent = ''; };
    const open = (id) => { hover(null); fillDay(id); go('day'); };
    // back to the start: Your week, no tip, the preview closed, the starting On Repeat
    const reset = () => {
      timers.forEach(clearTimeout); timers = []; stop();
      root.querySelectorAll('.is-out, .is-enter, .is-pop').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-pop'));
      st.track = null; st.at = 0; st.saved = [];
      fillDay('fri'); hover(null); go('week', false); repeat();
    };

    root.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
      const d = e.target.closest('[data-day]'); if (d) return open(d.dataset.day);
      if (e.target.closest('[data-preview]')) return preview();
      if (e.target.closest('[data-save]')) return save();
      if (e.target.closest('[data-pp]')) return playPause();
      if (e.target.closest('[data-mini-pp]') && st.view === 'player') return playPause();
    });
    // pointer events: a mouse, a pen and the reel's runner all send them
    root.addEventListener('pointerover', e => { const d = e.target.closest('[data-day]'); if (d) hover(d.dataset.day); });
    root.addEventListener('pointerout', e => { const d = e.target.closest('[data-day]'); if (d && !d.contains(e.relatedTarget)) hover(null); });
    root.addEventListener('focusin', e => { const d = e.target.closest('[data-day]'); if (d) hover(d.dataset.day); });

    root.querySelectorAll('.vm-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    // seek(s) holds the preview at a moment: artboards and the reel set the position without the clock
    const seek = (s) => { cancelAnimationFrame(raf); st.at = s; t0 = performance.now() - s * 1000; if (st.playing && !instant()) { raf = requestAnimationFrame(tick); sound.start(st.track, s); } progress(); };
    root.vm = { go, open, hover, preview, save, playPause, seek, reset, state: st };
  };

  document.querySelectorAll('.vm').forEach(mount);
})();
