// AWRS catalog search/filter — dependency-free, progressive enhancement
(function () {
  var data = window.CATALOG || [];
  var q = document.getElementById('cq'),
      cat = document.getElementById('ccat'),
      mat = document.getElementById('cmat'),
      grid = document.getElementById('catgrid'),
      results = document.getElementById('results'),
      none = document.getElementById('noresults');
  if (!q || !results) return;

  function esc(s){return (s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  function card(p){
    var img = p.img.indexOf('placeholder')>-1
      ? '<img src="/product-placeholder.svg" alt="'+esc(p.t)+'" loading="lazy" data-ph="1">'
      : '<picture><source srcset="'+p.img+'" type="image/webp"><img src="'+p.img.replace('.webp','.jpg')+'" alt="'+esc(p.t)+'" loading="lazy"></picture>';
    return '<a class="pcard" href="/products/'+p.s+'/"><div class="pcard-img">'+img+'</div>'+
      '<div class="pcard-body"><h3>'+esc(p.t)+'</h3><p class="pcard-spec">'+esc(p.spec)+'</p>'+
      '<span class="pcard-cta">Request a quote →</span></div></a>';
  }

  function apply(){
    var term = q.value.trim().toLowerCase(),
        c = cat.value, m = mat.value,
        active = term || c || m;
    if (!active){
      results.hidden = true; none.hidden = true; grid.hidden = false; return;
    }
    grid.hidden = true;
    var hits = data.filter(function(p){
      if (c && p.c !== c) return false;
      if (m && p.m !== m) return false;
      if (term){
        var hay = (p.t+' '+p.c+' '+p.m+' '+p.cap+' '+p.spec).toLowerCase();
        if (hay.indexOf(term) === -1) return false;
      }
      return true;
    });
    results.innerHTML = hits.map(card).join('');
    results.hidden = false;
    none.hidden = hits.length !== 0;
  }

  var t;
  function debounced(){ clearTimeout(t); t = setTimeout(apply, 120); }
  q.addEventListener('input', debounced);
  cat.addEventListener('change', apply);
  mat.addEventListener('change', apply);

  // deep-link: /catalog/?q=foo
  var usp = new URLSearchParams(location.search);
  if (usp.get('q')){ q.value = usp.get('q'); apply(); }
})();
