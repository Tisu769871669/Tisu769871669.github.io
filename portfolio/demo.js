// “强杀进程”演示。步骤和回退规则照仓库的 move_journal.rs：先记意图再改名，没提交就按相反顺序挪回去。
(() => {
  const box = document.querySelector('.demo'); if (!box) return;
  const el = (k) => box.querySelector(`[data-el=${k}]`), log = el('log'), say = el('say'), main = el('main'), again = el('again'), proc = el('proc');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEPS = [
    ['记下计划：还原存档', '先把整件事记下来，还没动任何文件。', () => add('计划：还原存档', 'plan')],
    ['解包备份', '备份解到暂存处，核对完整，写进硬盘。', () => pos('bak', 'tmp2')],
    ['记意图 1', '要挪原来的存档了，先记一笔。', () => add('① 存档位置 → 暂存处')],
    ['挪开原存档', '最危险的时候：存档位置现在是空的。', () => pos('old', 'tmp1')],
    ['记意图 2', '再记一笔，准备让备份就位。', () => add('② 暂存处 → 存档位置')],
    ['备份就位', '看起来好了，但还没有提交。', () => pos('bak', 'save')],
    ['提交', '业务记录和“已提交”在同一个事务里写下。', () => { log.querySelector('.plan')?.classList.add('done'); add('已提交', 'ok'); }],
  ];
  let n = 0, state = 'idle', timer = 0, touched = false;
  const pos = (who, where) => { box.querySelector('.save.' + who).dataset.at = where; box.dataset.empty = box.querySelector('.save[data-at=save]') ? '' : '1'; };
  const add = (s, cls = '') => { const li = document.createElement('li'); li.textContent = s; li.className = cls; log.append(li); };
  const set = (s, p, btn) => { state = s; box.dataset.state = s; proc.textContent = p; main.textContent = btn; again.hidden = s !== 'back'; };
  const later = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };
  function reset() { clearTimeout(timer); n = 0; log.replaceChildren(); pos('old', 'save'); pos('bak', 'zip'); }
  function start() { reset(); set('run', '管家正在运行', '结束进程'); later(step, 500); }
  function step() {
    if (n >= STEPS.length) { set('back', '管家正在运行', '再还原一次'); again.hidden = true; say.textContent = '做完了，存档换成了三天前那份。再来一次，这回在半路杀掉它。'; if (!touched) later(start, 4200); return; }
    const [, text, act] = STEPS[n++]; act(); say.textContent = text; later(step, 1250);
  }
  function kill() { touched = true; clearTimeout(timer); set('dead', '进程没了', '重开管家'); say.textContent = !n ? '还没开始就没了，什么都没动。' : `停在“${STEPS[n - 1][0]}”。${box.dataset.empty ? '存档位置是空的。' : n === 6 ? '备份已经在存档位置，但没有提交。' : ''}`; }
  function reopen() {
    set('fix', '重开，先看日志', '正在恢复'); main.disabled = true;
    const end = (s) => { main.disabled = false; set('back', '管家正在运行', '再还原一次'); say.textContent = s; };
    if (n >= STEPS.length) { say.textContent = '日志写着已提交。'; return later(() => { log.replaceChildren(); end('不用动，存档就是备份那份。'); }, 1100); }
    if (!n) return later(() => end('日志是空的，存档还是原来那份。'), 800);
    say.textContent = '日志里没有“已提交”，按相反的顺序挪回去。';
    const undo = []; if (n >= 5) undo.push(() => pos('bak', 'tmp2')); if (n >= 3) undo.push(() => pos('old', 'save'));
    const run = () => { const f = undo.shift(); if (!f) return later(() => { log.replaceChildren(); end(`存档还是原来那份。${n > 1 ? '解出来的备份留在暂存处，等人核对。' : ''}`); }, 700); f(); log.lastElementChild?.classList.contains('plan') || log.lastElementChild?.remove(); later(run, 900); };
    later(run, 1000);
  }
  main.addEventListener('click', () => { if (state === 'run') kill(); else if (state === 'dead') reopen(); else { touched = true; start(); } });
  again.addEventListener('click', () => { touched = true; reset(); set('idle', '还没开始', '开始'); say.textContent = '点“开始”，还原一份三天前的备份。'; });
  reset(); set('idle', '还没开始', '开始');
  if (!calm && 'IntersectionObserver' in window) { const io = new IntersectionObserver((e) => { if (e[0].isIntersecting && state === 'idle' && !touched) { io.disconnect(); start(); } }, { threshold: .6 }); io.observe(box); }
})();
