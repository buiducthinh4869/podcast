// Con mèo đi cùng người nghe: chào khi mở app, đi tới chỗ của từng tập, đeo tai nghe khi đang phát, nghe lâu thì ngủ.
// Chỉ nhìn vào trang (địa chỉ, thẻ audio, vạch tiến độ), không đụng tới phần phát tiếng.
{
const L = '#e3a364', S = '#b9713a', K = '#fbf1de', D = '#2b1b1e', H = '#f0a79c', T = '#e2c387', X = '#3d5cae';
// g: tiền tố mã màu chuyển, để ba con mèo trên trang không dùng chung mã.
const tainghe = `<g class="tainghe"><path d="M-40 0C-42-50 42-50 40 0" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M-34-22C-26-40 26-40 34-22" fill="none" stroke="${T}" stroke-width="2"/>${[-1, 1].map(k => `<g transform="scale(${k} 1)"><rect x="33" y="-9" width="9" height="25" rx="4.500" fill="${K}"/><rect x="38" y="-12" width="13" height="31" rx="6.500" fill="${X}"/><path d="M41.500-6v12" stroke="#6f8de0" stroke-width="2.200" stroke-linecap="round"/><path d="M46.500 5Q47 8.500 50 9Q47 9.500 46.500 13Q46 9.500 43 9Q46 8.500 46.500 5z" fill="${T}"/></g>`).join('')}</g>`;
const dau = g => `${[-1, 1].map(k => `<g transform="scale(${k} 1)"><g class="vanhtai"><path d="M-37-10C-42-32-40-49-34-52C-27-52-13-41-6-30Z" fill="url(#${g}l)"/><path d="M-32-20C-35-33-34-42-32-44C-27-43-19-37-14-31Z" fill="${H}"/><path d="M-31-19q2-9 6-12M-25-22q3-7 7-9" stroke="${K}" stroke-width="2.600" stroke-linecap="round" fill="none"/></g></g>`).join('')}
<path d="M-40 4C-42-20-24-33 0-33S42-20 40 4L46 9L39 13L42 20L33 21C24 31 12 33 0 33S-24 31-33 21L-42 20L-39 13L-46 9Z" fill="url(#${g}l)" stroke="url(#${g}l)" stroke-width="2" stroke-linejoin="round"/>
<path d="M-10 33C-30 31-33 17-22 12Q-8 6-3-8Q0-14 3-8Q8 6 22 12C33 17 30 31 10 33Z" fill="${K}"/>
<path d="M0-32v11M-9-31q0 6 2 9M9-31q0 6-2 9M-39-4l8 2M-41 4l8 1M39-4l-8 2M41 4l-8 1" stroke="${S}" stroke-width="3.400" stroke-linecap="round" fill="none"/>
<ellipse cx="-27" cy="16" rx="6.500" ry="4" fill="#f58f86" opacity=".5"/><ellipse cx="27" cy="16" rx="6.500" ry="4" fill="#f58f86" opacity=".5"/>
<path d="M-31 11l-17-3M-31 16l-17 2M31 11l17-3M31 16l17 2" stroke="${K}" stroke-width="1.300" stroke-linecap="round" opacity=".85"/>
<g class="matmo">${[-17, 17].map(x => `<ellipse cx="${x}" cy="2" rx="8.600" ry="10" fill="${D}"/><path d="M${x - 6.800} 5a7 7 0 0 0 13.600 0q-6.800 4-13.600 0z" fill="#8a5a2c"/><circle cx="${x - 2.600}" cy="-2.400" r="3.300" fill="#fff"/><circle cx="${x + 3.200}" cy="4" r="1.600" fill="#fff"/>`).join('')}</g>
<path class="matnham" d="M-25 2q8 8 16 0M9 2q8 8 16 0M-26 3l-3-2M26 3l3-2" fill="none" stroke="${D}" stroke-width="2.800" stroke-linecap="round"/>
<path d="M-4 12.500Q0 10.500 4 12.500Q3 17 0 17.500Q-3 17-4 12.500z" fill="#d96f74"/><path d="M0 17.500v2q-3.500 5-8 1.500M0 19.500q3.500 5 8 1.500" fill="none" stroke="${D}" stroke-width="2" stroke-linecap="round"/><g class="ngap"><ellipse cy="23" rx="6.500" ry="8" fill="#7d2f3a"/><ellipse cy="27" rx="4.200" ry="3.500" fill="#f08a8a"/></g>${tainghe}`;
const vong = (d, x, y) => `<path d="${d}" fill="none" stroke="${X}" stroke-width="6" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="6.500" fill="${T}"/><path d="M${x + 1.500} ${y - 3.800}a4 4 0 1 0 2.300 5.600a3.300 3.300 0 0 1-2.300-5.600z" fill="#fffaf0"/>`;
const ban = (x, y, r = 11) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="6" fill="${K}"/><path d="M${x - 3.500} ${y + 1}v3.500M${x + 3.500} ${y + 1}v3.500" stroke="#dcb893" stroke-width="1.600" stroke-linecap="round"/>`;
const chan = (c, x, mau) => `<g class="${c}"><path d="M${x} 90V108" stroke="${mau}" stroke-width="12" stroke-linecap="round"/><ellipse cx="${x + 2}" cy="111" rx="8.500" ry="5.500" fill="${K}"/></g>`;
const ve = g => `<svg viewBox="0 0 144 120" aria-hidden="true"><defs><linearGradient id="${g}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0b878"/><stop offset="1" stop-color="#dc9552"/></linearGradient></defs>
<g class="ngoi"><g class="duoi"><path d="M84 108C116 114 126 96 117 80S120 58 128 56" fill="none" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M112 105.500l-3-9M121 90l-9 1M116.500 74l-7-4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M120 60.500Q123 57 128 56" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/></g>
<path d="M31 112C24 84 40 66 62 66S100 84 93 112Q92 117 86 117H38Q32 117 31 112Z" fill="url(#${g}l)"/><path d="M33 90l9 1M32 98l8 0M91 90l-9 1M92 98l-8 0" stroke="${S}" stroke-width="3.600" stroke-linecap="round"/>
<path d="M44 70Q62 64 80 70Q82 82 76 88L74 95L68 92L62 100L56 92L50 95L48 88Q42 82 44 70Z" fill="${K}"/><path d="M62 100v13" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity=".55"/>${ban(50, 112)}${ban(74, 112)}
${vong('M42 73Q62 86 82 73', 62, 84)}
<g transform="translate(113 2) scale(-1 1)"><g class="tay"><path d="M85 84Q98 78 105 62" stroke="${L}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M92 84l6 6M99 76l7 4" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="107" cy="55" r="10.500" fill="${K}"/><path d="M102 58.500q5-6 10 0q0 4-5 3.500q-5 .5-5-3.500z" fill="${H}"/><path d="M101 51.500v.1M105 48.500v.1M109.500 48.500v.1M113 51.500v.1" stroke="${H}" stroke-width="3.600" stroke-linecap="round"/></g></g>
<g transform="translate(62 45)"><g class="dau">${dau(g)}</g></g>
<g class="tim" fill="#f58f86"><path d="M112 40c-4-7-12-1-6 5l6 6 6-6c6-6-2-12-6-5z"/><path d="M12 34c-3-5-9-1-4.500 4l4.500 4.500 4.500-4.500c4.500-5-1.500-9-4.500-4z"/><path d="M124 18c-2.500-4-7.500-1-3.500 3l3.500 3.500 3.500-3.500c4-4-1-7-3.500-3z"/></g></g>
<g class="di"><g class="duoi2"><path d="M30 80C8 76 6 54 16 40" fill="none" stroke="${L}" stroke-width="12" stroke-linecap="round"/><path d="M19 80l4-9M8 64l9-2" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M13.500 45L16 40" stroke="${K}" stroke-width="12" stroke-linecap="round"/></g>${chan('c1', 42, S)}${chan('c2', 84, S)}
<path d="M24 82C22 64 38 60 60 61S102 60 102 80C102 96 90 99 64 99S26 97 24 82Z" fill="url(#${g}l)"/><path d="M42 62v11M54 61v12M66 61v11" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M38 96Q62 103 88 95" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/>${chan('c2', 34, L)}${chan('c1', 93, L)}
${vong('M78 73Q92 86 108 74', 94, 84)}<g transform="translate(94 47) scale(.88)"><g class="dau">${dau(g)}</g></g></g>
<g class="ngu"><g class="tho"><path d="M12 112C2 80 34 66 68 68C108 68 126 88 122 112Q121 117 114 117H20Q14 117 12 112Z" fill="url(#${g}l)"/><path d="M34 74l4 12M48 70l3 12M62 69l1 12" stroke="${S}" stroke-width="4" stroke-linecap="round"/></g><path d="M18 106Q24 116 58 112" fill="none" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M26 107l-2 9M36 107.500l0 10" stroke="${S}" stroke-width="3.600" stroke-linecap="round"/><path d="M50 113l8-1" stroke="${K}" stroke-width="13" stroke-linecap="round"/><g transform="translate(88 84) scale(.92)">${dau(g)}</g>${ban(76, 113, 10)}${ban(100, 113, 10)}
<g class="zz" fill="none" stroke="${T}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M116 26h9l-9 10h9"/><path d="M127 6h11l-11 12h11"/></g></g></svg>`;
const css = document.createElement('style');
css.textContent = `
.meo{animation:none}.meo svg{width:100%;height:auto;overflow:visible}.meo .tay,.meo .duoi2,.meo .matmo,.meo .dau,.meo .tho,.meo .vanhtai,.meo .tim path,.meo .zz path{transform-box:fill-box}
.meo .ngoi,.meo .di,.meo .ngu,.meo .tay,.meo .tainghe,.meo .matnham,.meo .tim,.meo .ngap{display:none}
.meo[data-the=ngoi] .ngoi,.meo[data-the=chao] .ngoi,.meo[data-the=nghe] .ngoi,.meo[data-the=vuot] .ngoi,.meo[data-the=ngap] .ngoi,.meo[data-the=ngap] .ngap,.meo[data-the=di] .di,.meo[data-the=ngu] .ngu{display:inline}
.meo[data-the=chao] .tay{display:inline}.meo.phat .tainghe,.meo .ngu .matnham,.meo[data-the=vuot] .tim{display:inline}.meo .ngu .matmo{display:none}
.meo[data-the=nghe] .matnham,.meo[data-the=vuot] .matnham,.meo[data-the=ngap] .matnham{display:inline}.meo[data-the=nghe] .matmo,.meo[data-the=vuot] .matmo,.meo[data-the=ngap] .matmo{display:none}
.meo .tay{transform-origin:10% 90%;animation:meovay .5s ease-in-out infinite alternate}
.meo .duoi{transform-box:view-box;transform-origin:86px 108px;animation:meoduoi 2.6s ease-in-out infinite alternate}
.meo .duoi2{transform-origin:80% 100%;animation:meoduoi .7s ease-in-out infinite alternate}
.meo .matmo{transform-origin:50% 50%;animation:meochop 4.6s infinite}
.meo[data-the=nghe] .ngoi .dau{transform-origin:50% 90%;animation:meolac 2.4s ease-in-out infinite alternate}
.meo .c1,.meo .c2{transform-box:fill-box;transform-origin:50% 0;animation:meochan .26s ease-in-out infinite alternate}.meo .c2{animation-direction:alternate-reverse}
.meo .tho{transform-origin:50% 100%;animation:meotho 3.6s ease-in-out infinite alternate}
.meo .zz path{animation:meoz 3.6s ease-in-out infinite}.meo .zz path+path{animation-delay:.7s}
.meo .vanhtai{transform-origin:50% 100%;animation:meotai 5.2s infinite}.meo .tim path{animation:meotim 1.3s ease-out infinite}.meo .tim path+path{animation-delay:.25s}.meo .tim path:last-child{animation-delay:.5s}
.meo .matmo{transition:translate .15s}.meo .ngap{transform-box:fill-box;transform-origin:50% 0;animation:meongap 1.8s ease-in-out both}.meo[data-the=ngap] .ngoi .dau{transform-origin:50% 90%;animation:meongua 1.8s ease-in-out both}
.meo .than{transform-origin:50% 100%}#meo[data-the=di] .than{animation:meonhun .26s ease-in-out infinite alternate}#meo[data-the=vuot] .than{animation:meonhay .55s cubic-bezier(.3,.7,.4,1) 2}#meo[data-the=chao] .than{animation:meonhay .6s cubic-bezier(.3,.7,.4,1) 1}
@keyframes meongap{0%,100%{transform:scale(.2)}35%,75%{transform:none}}@keyframes meongua{0%,100%{transform:none}35%,75%{transform:rotate(-7deg) translateY(-2px)}}
@keyframes meonhun{to{transform:translateY(-3px)}}@keyframes meonhay{0%,100%{transform:none}18%{transform:scale(1.08,.9)}55%{transform:translateY(-16px) scale(.96,1.05)}85%{transform:scale(1.05,.95)}}
@keyframes meotai{0%,90%,100%{transform:none}93%{transform:rotate(-9deg)}96%{transform:rotate(4deg)}}@keyframes meotim{0%{opacity:0;transform:translateY(8px) scale(.6)}35%{opacity:1}100%{opacity:0;transform:translateY(-10px) scale(1.1)}}
@keyframes meovay{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}@keyframes meoduoi{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}
@keyframes meochop{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}@keyframes meolac{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
@keyframes meochan{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}@keyframes meotho{to{transform:scaleY(1.05)}}@keyframes meoz{0%,100%{opacity:0;transform:translateY(5px)}50%{opacity:1;transform:none}}
#meo{position:fixed;z-index:5;left:0;bottom:calc(117px + env(safe-area-inset-bottom));width:84px;min-height:0;padding:0;line-height:0;-webkit-tap-highlight-color:transparent;transition:transform 0s linear}
#meo .than{display:block}#meo.trai .di{transform-box:view-box;transform-origin:72px 60px;transform:scaleX(-1)}
#meo .loi{position:absolute;bottom:calc(100% + 6px);left:50%;transform:translateX(calc(-50% + var(--ne,0px)));width:max-content;max-width:min(230px,70vw);background:${K};color:#0a1128;border-radius:8px;padding:8px 13px;font:600 14px/1.45 BVP,system-ui,sans-serif;text-align:left;opacity:0;transition:opacity .25s;pointer-events:none}
#meo .loi.hien{opacity:1}#meo .loi::after{content:'';position:absolute;left:calc(50% - var(--ne,0px));bottom:-6px;width:12px;height:12px;background:inherit;transform:translateX(-50%) rotate(45deg)}
#to .meo{float:right;width:82px;margin:-2px 0 0 12px}#to .keo{clear:both}#dem .meo{width:140px;opacity:.38;margin:auto}
main::after{content:'';display:block;height:66px}
@media(min-width:900px){#meo{bottom:86px;width:108px}}
@media print{#meo{display:none}}`;
document.head.append(css);

let dem0 = 0;
const moi = (the, id) => { const e = document.createElement(the); e.className = 'meo'; e.innerHTML = ve(the === 'button' ? 'ma' : 'mb' + dem0++); if (id) e.id = id; return e };
const m = moi('button', 'meo'), a = document.getElementById('a'), to = document.getElementById('to'), dem = document.getElementById('dem');
m.type = 'button'; m.setAttribute('aria-label', 'Vuốt con mèo'); m.innerHTML = `<span class="than">${ve('ma')}</span><span class="loi" aria-hidden="true"></span>`;
document.body.append(m);
const mTo = moi('div'), mDem = moi('div'); to.querySelector('h2').before(mTo); dem.prepend(mDem);
const loi = m.querySelector('.loi');
let x = -100, dangDi = 0, hetLoi = 0, tamThe = 0, phatTu = 0, daChao = false;

const NGU = 180000; // nghe liền ba phút thì mèo ngủ
const nghi = () => a.paused ? 'ngoi' : Date.now() - phatTu > NGU ? 'ngu' : 'nghe';
function dat(t) { m.dataset.the = t; mTo.dataset.the = t === 'di' ? nghi() : t; mDem.dataset.the = 'ngu'; for (const e of [m, mTo, mDem]) e.classList.toggle('phat', !a.paused) }
function noi(c, ms = 3600) { clearTimeout(hetLoi); loi.textContent = c; const w = loi.offsetWidth / 2 + 8, g = x + m.offsetWidth / 2; loi.style.setProperty('--ne', Math.max(0, w - g) + Math.min(0, innerWidth - w - g) + 'px'); loi.classList.add('hien'); hetLoi = setTimeout(() => loi.classList.remove('hien'), ms) }
const tapDangXem = () => { const [, k, i] = location.hash.split('/'); return (k === 'tap' || k === 'chu') ? TAP.findIndex(t => t.id === i) : -1 };
// Chỗ đứng: đang phát thì theo tiến độ của tập, không thì mỗi tập một chỗ riêng.
function cho() {
  const s = getComputedStyle(document.body), t = parseFloat(s.paddingLeft) || 0, p = innerWidth - (parseFloat(s.paddingRight) || 0), r = m.offsetWidth;
  const i = tapDangXem(), v = parseFloat(document.getElementById('vach').style.getPropertyValue('--p')) || 0;
  const q = !a.paused ? v / 100 : i >= 0 ? .1 + .8 * ((i * 7) % 11) / 10 : .86;
  return t + 12 + Math.max(0, p - t - r - 24) * Math.min(1, q);
}
function toi(dich, xong) {
  clearTimeout(dangDi); clearTimeout(tamThe);
  const xa = Math.abs(dich - x), gi = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : Math.min(3.6, Math.max(.7, xa / 130));
  if (xa < 6) { dat(nghi()); xong?.(); return }
  m.classList.toggle('trai', dich < x); dat('di'); x = dich; m.style.transitionDuration = gi + 's'; m.style.transform = `translateX(${x}px)`;
  dangDi = setTimeout(() => { dangDi = 0; dat(nghi()); xong?.() }, gi * 1000);
}
function chao() {
  const g = new Date().getHours();
  toi(cho(), () => { dat('chao'); noi(g >= 22 || g < 4 ? 'Khuya rồi, nghe một tập rồi ngủ nhé.' : g >= 18 ? 'Chào buổi tối. Tối nay mình nghe gì?' : 'Chào bạn. Mình nghe gì đây?', 4200); tamThe = setTimeout(() => { daChao = true; dat(nghi()); if (!a.paused) toi(cho()) }, 4400) });
}
m.style.transform = `translateX(${x}px)`; dat('di');
setTimeout(chao, 500);
setTimeout(() => daChao = true, 9000);

addEventListener('hashchange', () => { if (daChao || tapDangXem() >= 0) toi(cho()) });
a.addEventListener('play', () => { phatTu = Date.now(); toi(cho(), () => noi('Mình nghe cùng bạn.', 2400)) });
a.addEventListener('pause', () => { if (!dangDi) dat('ngoi') });
let kich = 0; addEventListener('resize', () => { clearTimeout(kich); kich = setTimeout(() => toi(cho()), 300) });
// Lúc rảnh: ngáp, vẫy tay hoặc đi dạo vài bước rồi về chỗ.
function ranh() {
  setTimeout(ranh, 7000 + Math.random() * 7000);
  if (!daChao || !a.paused || dangDi || document.hidden || m.dataset.the !== 'ngoi') return;
  const k = Math.random(), xongRanh = t => tamThe = setTimeout(() => dat(nghi()), t);
  if (k < .35) { dat('ngap'); xongRanh(1800) } else if (k < .5) { dat('chao'); xongRanh(1800) }
  else toi(Math.min(innerWidth - m.offsetWidth - 8, Math.max(8, x + (Math.random() < .5 ? -1 : 1) * (70 + Math.random() * 60))), () => tamThe = setTimeout(() => { if (a.paused) toi(cho()) }, 2500));
}
ranh();
// Mắt nhìn theo ngón tay hoặc con trỏ.
let nhin = 0; addEventListener('pointermove', e => { if (nhin) return; nhin = requestAnimationFrame(() => { nhin = 0; const b = m.getBoundingClientRect(), u = e.clientX - b.x - b.width / 2, v = e.clientY - b.y - 30, d = Math.hypot(u, v) || 1; for (const g of m.querySelectorAll('.matmo')) g.style.translate = `${(m.classList.contains('trai') && m.dataset.the === 'di' ? -u : u) / d * 2.6}px ${v / d * 2.2}px` }) }, { passive: true });
setInterval(() => { if (a.paused || dangDi || document.hidden || ['chao', 'vuot'].includes(m.dataset.the)) return; const d = cho(); Math.abs(d - x) > 40 ? toi(d) : dat(nghi()) }, 5000);
const CAU = ['Meo.', 'Gừ gừ.', 'Meo, gãi thêm chút nữa.', 'Gừ gừ, dễ chịu quá.']; let lan = 0;
m.onclick = () => { if (dangDi) return; clearTimeout(tamThe); if (m.dataset.the === 'ngu') phatTu = Date.now(); dat('vuot'); noi(CAU[lan++ % CAU.length], 2200); tamThe = setTimeout(() => dat(nghi()), 2400) };
}
