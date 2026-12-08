/* AÏA sign up popup for every page except the homepage (which has its own copy).
   Shows once, 10 seconds after arriving. Remembers the visitor so it never nags. */
(function(){
  var KEY='aia_popup_seen', DELAY=10000;
  try{ if(localStorage.getItem(KEY)) return; }catch(e){}
  if(document.getElementById('aia-popup-overlay')) return;
  function remember(){ try{ localStorage.setItem(KEY, Date.now().toString()); }catch(e){} }
  function build(){
    var o=document.createElement('div');
    o.id='aia-popup-overlay'; o.className='aia-popup-overlay'; o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true');
    o.innerHTML='<div class="aia-popup"><button class="aia-popup-close" aria-label="Close newsletter signup">&times;</button><div class="aia-popup-content"><img src="/images/aia-popup-logo.webp" alt="AÏA. Your wellness ecosystem." class="aia-popup-logo" width="1100" height="476"><h2 class="aia-popup-title">Stay connected.</h2><p class="aia-popup-subtitle">Your safe place to be curious.</p><div class="aia-fd aia-fd-popup" id="fd-form-popup"></div><p class="aia-popup-note">I only send these when there is something worth reading.</p></div></div>';
    document.body.appendChild(o);
    (function(w, d, t, h, s, n) {
    w.FlodeskObject = n;
    var fn = function() { (w[n].q = w[n].q || []).push(arguments); };
    w[n] = w[n] || fn;
    var f = d.getElementsByTagName(t)[0];
    var v = '?v=' + Math.floor(new Date().getTime() / (120 * 1000)) * 60;
    var sm = d.createElement(t); sm.async = true; sm.type = 'module'; sm.src = h + s + '.mjs' + v; f.parentNode.insertBefore(sm, f);
    var sn = d.createElement(t); sn.async = true; sn.noModule = true; sn.src = h + s + '.js' + v; f.parentNode.insertBefore(sn, f);
    })(window, document, 'script', 'https://assets.flodesk.com', '/universal', 'fd');
    window.fd('form', { formId: '6b14a09e449406d3d4566398', containerEl: '#fd-form-popup' });
    function close(){ o.classList.remove('is-open'); document.body.style.overflow=''; remember(); }
    o.querySelector('.aia-popup-close').addEventListener('click', close);
    o.addEventListener('click', function(e){ if(e.target===o) close(); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape' && o.classList.contains('is-open')) close(); });
    var box=o.querySelector('#fd-form-popup'), done=false;
    new MutationObserver(function(){
      var root=box.querySelector('[data-ff-el="root"]');
      if(done || !root || root.getAttribute('data-ff-stage')!=='success') return;
      done=true; remember();
      ['.aia-popup-note','.aia-popup-subtitle','.aia-popup-title'].forEach(function(q){ var el=o.querySelector(q); if(el) el.style.display='none'; });
      setTimeout(function(){ o.classList.remove('is-open'); document.body.style.overflow=''; }, 4500);
    }).observe(box,{subtree:true,childList:true,attributes:true,attributeFilter:['data-ff-stage']});
    return o;
  }
  setTimeout(function(){
    try{ if(localStorage.getItem(KEY)) return; }catch(e){}
    var o=build(); requestAnimationFrame(function(){ o.classList.add('is-open'); document.body.style.overflow='hidden'; });
  }, DELAY);
})();
