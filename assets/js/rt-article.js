/* Progressive enhancements for _layouts/single.html. Never rewrite the Markdown as HTML. */
(function () {
  'use strict';
  const article = document.getElementById('rt-article');
  if (!article || article.dataset.ready) return;
  article.dataset.ready = 'true';
  const one = sel => article.querySelector(sel);
  const body = one('.ar-body');
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const wrap = (node, cls) => {
    const box = make('div',cls);
    node.before(box);
    box.append(node);
    return box;
  };
  const norm = s => s.trim().replace(/\s+/g,' ').toLowerCase();
  const small = window.matchMedia('(max-width: 880px)');
  const status = one('.ar-sr');
  const mast = document.querySelector('.masthead');
  if (article.dataset.archive) {
    const archive = new URL(article.dataset.archive, document.baseURI);
    document.querySelectorAll('.greedy-nav a[href]').forEach(a => {
      if (a.origin === archive.origin && a.pathname === archive.pathname) a.setAttribute('aria-current','location');
    });
  }

  // Keep the old in-page links. Fold only an exact, repeated title at the start.
  const first = body.firstElementChild;
  if (first && first.matches('h1,h2') && norm(first.textContent) === norm(one('#page-title').textContent)) {
    const alias = make('span','ar-sr');
    if (first.id) alias.id = first.id;
    first.replaceWith(alias);
    if (alias.nextElementSibling) alias.nextElementSibling.classList.add('ar-first');
  }
  const nodes = Array.from(body.querySelectorAll('h1,h2,h3,h4,h5,h6')).filter(h =>
    !h.closest('pre,blockquote,figure,details,nav,aside,[hidden],.no-toc') && h.textContent.trim());
  const base = nodes.some(h=>h.tagName==='H1') ? 1 : 2;
  const headings = nodes.map((orig,n) => {
    const level = Number(orig.tagName.slice(1));
    let h = orig;
    if (level === 1) {
      h = make('h2');
      for (const attr of orig.attributes) h.setAttribute(attr.name,attr.value);
      h.append(...orig.childNodes);
      orig.replaceWith(h);
    } else if (base === 1 && level === 2 && !h.classList.contains('ar-first')) {
      h.setAttribute('data-subhead','');
      h.setAttribute('role','heading');
      h.setAttribute('aria-level','3');
    }
    if (!h.id) {
      let value = 'rt-section-' + (n + 1);
      while (document.getElementById(value)) value += '-part';
      h.id = value;
    }
    const label = h.textContent.trim().replace(/\s+/g,' ');
    const href = '#' + encodeURIComponent(h.id);
    if (!h.querySelector('a.header-link,a.anchor,.ar-anchor')) {
      const anchor = make('a','ar-anchor','#');
      anchor.href = href;
      anchor.setAttribute('aria-label','Link to ' + label);
      h.append(anchor);
    }
    return { h, label, href, level, first: h.classList.contains('ar-first') };
  });
  const rail = one('.ar-rail'), toc = one('.ar-toc'), nav = toc.querySelector('nav');
  const outline = headings.filter(x => x.first || x.level <= 3);
  const show = outline.length > 1 && article.dataset.toc !== 'false';
  if (show) {
    one('.ar-shell').classList.add('has-outline');
    rail.hidden = false;
    const list = toc.querySelector('ol');
    let lastTop = false;
    for (const item of outline) {
      const a = make('a','',item.label);
      a.href = item.href;
      const depth = item.first || !lastTop ? 0 : Math.min(2, Math.max(0,item.level - base));
      if (!depth) lastTop = true;
      a.style.setProperty('--depth',depth);
      if (depth) a.setAttribute('data-child','');
      const li = make('li');
      li.append(a); list.append(li);
      item.a = a;
      a.addEventListener('click', e => {
        if (small.matches && !e.ctrlKey && !e.metaKey && !e.shiftKey) toc.open = false;
      });
    }
    const sizeOutline = () => { toc.open = !small.matches; };
    sizeOutline();
    if (small.addEventListener) small.addEventListener('change',sizeOutline);
    else small.addListener(sizeOutline);
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (_) {
      const node = make('textarea','ar-sr');
      node.value = text;
      node.readOnly = true;
      const old = document.activeElement;
      article.append(node);
      node.focus({preventScroll:true});
      node.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch (_) { /* manual fallback below */ }
      node.remove();
      if (old) old.focus({preventScroll:true});
      return copied;
    }
  }
  const feedback = new WeakMap();
  function connectCopy(button, label, text) {
    const original = label.textContent;
    button.hidden = false;
    button.addEventListener('click',async () => {
      const value = text();
      const ok = await copyText(value);
      label.textContent = ok ? 'Copied!' : 'Select text';
      status.textContent = ok ? 'Copied to clipboard' : 'Copy this text manually';
      if (!ok) window.prompt('Copy the selected text',value);
      clearTimeout(feedback.get(button));
      feedback.set(button,setTimeout(() => { label.textContent=original; status.textContent=''; },1900));
    });
  }
  article.querySelectorAll('[data-copy-link]').forEach(btn =>
    connectCopy(btn,btn.querySelector('span'),() => article.dataset.url || location.href.split('#')[0]));

  body.querySelectorAll('pre').forEach(pre => {
    if (pre.closest('.ar-code,.rouge-table,.mermaid,.no-copy') || pre.querySelector('.mermaid')) return;
    const block = pre.closest('div.highlighter-rouge,figure.highlight') || pre.closest('div.highlight') || pre;
    const code = pre.querySelector('code') || pre;
    const cls = [block,pre,code,pre.closest('[class*="language-"]')].map(el=>el ? el.className : '').join(' ');
    const match = cls.match(/(?:^|\s)language-([\w+#.-]+)/);
    const lang = code.getAttribute('data-lang') || (match && match[1]) || 'text';
    const title = {plaintext:'Text',text:'Text',console:'Console',shell:'Shell',sh:'Shell',bash:'Bash',powershell:'PowerShell',js:'JavaScript',python:'Python',ruby:'Ruby',html:'HTML',xml:'XML',json:'JSON',yaml:'YAML'}[lang] || lang;
    const box = wrap(block,'ar-code');
    const bar = make('div','ar-code-bar');
    const btn = make('button','ar-copy','Copy');
    btn.type = 'button';
    btn.setAttribute('aria-label','Copy code');
    bar.append(make('span','',title),btn);
    box.prepend(bar);
    pre.tabIndex=0;
    connectCopy(btn,btn,() => {
      const clone = code.cloneNode(true);
      clone.querySelectorAll('.gutter,.lineno,button,.copy-code-button,.clipboard-copy').forEach(n=>n.remove());
      return clone.textContent.replace(/\n$/,'');
    });
  });
  body.querySelectorAll('table').forEach(table => {
    if (table.closest('pre,.ar-table,.ar-code,.rouge-table')) return;
    const box = wrap(table,'ar-table');
    box.tabIndex=0;
    box.setAttribute('role','region');
    box.setAttribute('aria-label', table.caption ? table.caption.textContent : 'Scrollable table');
  });

  const viewer = one('.ar-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    const frame = viewer.querySelector('.ar-frame');
    const large = frame.querySelector('img');
    const zoom = viewer.querySelector('[data-zoom]');
    const resetZoom = () => {
      frame.classList.remove('is-actual');
      zoom.textContent='Actual size';
      frame.scrollTop=0; frame.scrollLeft=0;
    };
    const toggle = () => {
      if (frame.classList.contains('is-actual')) resetZoom();
      else { frame.classList.add('is-actual'); zoom.textContent='Fit image'; }
    };
    zoom.addEventListener('click',toggle);
    large.addEventListener('click',toggle);
    viewer.querySelector('[data-close]').addEventListener('click',()=>viewer.close());
    viewer.addEventListener('click',e=>{ if (e.target===viewer || e.target===frame) viewer.close(); });
    viewer.addEventListener('close',()=>{large.removeAttribute('src');resetZoom();});
    body.querySelectorAll('img').forEach((img,i) => {
      if (img.closest('a,button,pre,table,.no-zoom') || img.classList.contains('emoji')) return;
      if (!img.hasAttribute('loading') && i>0) img.loading='lazy';
      const enable = () => {
        if (img.naturalWidth < 120 || img.naturalHeight < 32 || img.hasAttribute('role')) return;
        const desc = img.getAttribute('alt') || 'Figure '+(i+1);
        img.tabIndex=0;
        img.setAttribute('role','button');
        img.setAttribute('aria-haspopup','dialog');
        img.setAttribute('aria-label','Enlarge '+desc);
        const open = () => {
          large.src=img.currentSrc || img.src; large.alt=desc;
          viewer.showModal(); resetZoom();
        };
        img.addEventListener('click',open);
        img.addEventListener('keydown',e=>{ if(e.key==='Enter' || e.key===' '){e.preventDefault();open();} });
      };
      if (img.complete) enable(); else img.addEventListener('load',enable,{once:true});
    });
  }
  const progress = one('.ar-progress'), meter = progress.firstElementChild;
  let active = -1, pending = false, offset=20;
  const track = () => {
    pending=false;
    const fixed = mast && ['fixed','sticky'].includes(getComputedStyle(mast).position);
    const gap = fixed ? Math.max(0,mast.getBoundingClientRect().bottom)+18 : 20;
    if (offset!==gap) { offset=gap;article.style.setProperty('--ar-offset',offset+'px'); }
    const area=body.getBoundingClientRect();
    const fraction=Math.min(1,Math.max(0,(innerHeight-area.top)/Math.max(area.height,1)));
    progress.hidden=window.scrollY<=4 || area.height<innerHeight*.6;
    meter.style.transform='scaleX('+fraction+')';
    if (!show) return;
    let now=0;
    for (let i=0;i<outline.length;i++) {
      if (outline[i].h.getBoundingClientRect().top<=offset+48) now=i; else break;
    }
    if (active===now) return;
    if (active>=0) outline[active].a.removeAttribute('aria-current');
    active=now;
    const a=outline[now].a;
    a.setAttribute('aria-current','location');
    if (toc.open && !small.matches && !nav.contains(document.activeElement)) {
      const bounds=nav.getBoundingClientRect(), link=a.getBoundingClientRect();
      if (link.top<bounds.top+4 || link.bottom>bounds.bottom-4)
        nav.scrollTop+=link.top-bounds.top-bounds.height*.4;
    }
  };
  const schedule = () => { if (!pending) {pending=true;requestAnimationFrame(track);} };
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('load',schedule);
  window.addEventListener('pageshow',schedule);
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(body);
  track();
})();
