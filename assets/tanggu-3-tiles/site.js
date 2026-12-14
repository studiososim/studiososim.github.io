'use strict';
(() => {
  const root = document.documentElement;
  const language = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ko';
  const en = language === 'en';
  root.lang = language;
  root.classList.add('js');
  document.addEventListener('DOMContentLoaded', () => {
    const swap = document.querySelector('.language');
    if (en) {
      swap.lang = swap.hreflang = 'ko';
      swap.textContent = '한국어';
      document.title = document.body.classList.contains('policy') ? 'Tanggu 3 Tiles Privacy Policy | Studio Sosim' : 'Tanggu 3 Tiles | Studio Sosim';
      for (const a of document.querySelectorAll('a[href^="tanggu-3-tiles"]')) {
        const url = new URL(a.href);
        url.searchParams.set('lang', 'en');
        a.href = url.href;
      }
    }
    function syncLink() {
      swap.href = (en ? '?lang=ko' : '?lang=en') + location.hash;
    }
    syncLink();
    window.addEventListener('hashchange', syncLink);

    const demo = document.querySelector('.example');
    if (!demo) return;
    const picks = demo.querySelector('.picks');
    const tray = demo.querySelector('.tray');
    const live = demo.querySelector('#message');
    const reset = demo.querySelector('#again');
    const names = en ? ['Cherries','Mango'] : ['체리','망고'];
    const images = ['cherries','mango'];
    const order = [0,1,1,0,1,0];
    let chosen = [], pairs = 0;
    function picture(i) {
      const img = document.createElement('img');
      img.src = 'assets/tanggu-3-tiles/' + images[i] + '.svg';
      img.alt = '';
      return img;
    }
    function draw() {
      tray.replaceChildren();
      for (let i=0; i<7; i++) {
        const cell=document.createElement('span');
        cell.setAttribute('role','listitem');
        const occupied=i<chosen.length;
        cell.setAttribute('aria-label', (i+1)+' '+(occupied ? names[chosen[i]] : (en?'Empty':'빈칸')));
        if (occupied) cell.append(picture(chosen[i]));
        tray.append(cell);
      }
    }
    for (const [index,kind] of order.entries()) {
      const b = document.createElement('button');
      b.type='button';
      b.setAttribute('aria-label', names[kind]+' '+(index+1));
      b.append(picture(kind));
      b.addEventListener('click', event => {
        if (b.disabled) return;
        const moveFocus = event.detail === 0;
        b.disabled=true;
        chosen.push(kind);
        let message;
        if (chosen.filter(v=>v===kind).length === 3) {
          chosen=chosen.filter(v=>v!==kind);
          pairs++;
          message=en?'Three matched! Try the remaining tiles.':'세 장이 사라졌어요! 남은 타일도 맞춰 보세요.';
        } else {
          const count=chosen.filter(v=>v===kind).length;
          message=en?names[kind]+' · '+count+' of 3. '+(7-chosen.length)+' slots left.':names[kind]+' '+count+'장 · 빈칸 '+(7-chosen.length)+'개';
        }
        draw();
        if (pairs===2) {
          message=en?'You cleared the board!':'성공! 여섯 장을 모두 맞췄어요.';
          demo.classList.add('complete');
        }
        live.textContent=message;
        if(moveFocus) (picks.querySelector('button:enabled')||reset).focus({preventScroll:true});
      });
      picks.append(b);
    }
    function start() {
      pairs=0;
      chosen=[];
      demo.classList.remove('complete');
      for (const b of picks.children) b.disabled=false;
      live.textContent=en?'Tap three matching tiles.':'같은 그림을 세 장 골라 보세요.';
      draw();
    }
    reset.addEventListener('click',start);
    demo.hidden=false;
    start();
  });
})();
