(function(){
  var hover=window.matchMedia('(hover:hover)');
  var dds=document.querySelectorAll('.dd');
  function closeAll(except){dds.forEach(function(x){if(x!==except){x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')}})}
  dds.forEach(function(d){
    var b=d.firstElementChild;
    b.addEventListener('click',function(e){e.stopPropagation();var o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))});
    d.addEventListener('mouseenter',function(){if(hover.matches){closeAll(d);d.classList.add('open');b.setAttribute('aria-expanded','true')}});
    d.addEventListener('mouseleave',function(){if(hover.matches){d.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  });
  document.addEventListener('click',function(){closeAll(null)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll(null)});
  var nav=document.getElementById('nav'),bg=document.querySelector('.burger');
  if(bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',String(o))})}
  document.querySelectorAll('.mgroup>button').forEach(function(b){b.addEventListener('click',function(){b.parentElement.classList.toggle('open')})});
  document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');closeAll(null)})});
  var tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(function(b){b.addEventListener('click',function(){
    tabs.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',String(on))});
    ['ios','and'].forEach(function(id){var el=document.getElementById(id);if(el)el.classList.toggle('hide',b.dataset.t!==id)});
  })});
  if(/Android/i.test(navigator.userAgent)){var a=document.querySelector('[data-t=and]');if(a)a.click()}
})();

/* Header quick search: guides + wallet/token address routing */
(function(){
  var f=document.querySelector('.qs');if(!f)return;
  var inp=f.querySelector('input'),pop=f.querySelector('.qs-pop'),APP='https://app.solportalwallet.com';
  var items=[];document.querySelectorAll('.panel .item').forEach(function(a){var b=a.querySelector('b'),s=a.querySelector('span');if(b)items.push({h:a.getAttribute('href'),t:b.textContent,d:s?s.textContent:''})});
  var extra=[['Wallet X-ray','Free wallet safety scan',APP+'/xray'],['Token Check','Check a token before you swap',APP+'/token-check'],['Liquid staking','Stake SOL into JitoSOL or mSOL','/solana-liquid-staking/'],['Open SolPortal','Launch the wallet',APP]];
  extra.forEach(function(e){if(!items.some(function(i){return i.t===e[0]}))items.push({h:e[2],t:e[0],d:e[1]})});
  var KW={'Swap':'trade convert usdc usdt jupiter buy sell','Incinerator':'burn rent reclaim close empty spam dust','Wallet X-ray':'scan check safe safety audit','Token Check':'scam rug token honeypot','Liquid staking':'stake staking jitosol msol yield earn','Market':'price chart news','Explore':'dapps apps browse','Open SolPortal':'app launch wallet login'};
  var seen={};items=items.filter(function(i){var k=i.t;if(seen[k])return false;seen[k]=1;return true});
  var mq=window.matchMedia('(max-width:520px)'),ph=function(){inp.placeholder=mq.matches?'Search or paste':'Search or paste an address'};ph();mq.addEventListener&&mq.addEventListener('change',ph);
  var isAddr=function(v){return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(v)};
  var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var links=[],sel=0;
  function render(){
    var v=inp.value.trim(),html='';links=[];
    if(!v){pop.hidden=true;return}
    if(isAddr(v)){var e=encodeURIComponent(v);
      links=[[APP+'/xray?address='+e,'Scan as a wallet','Scam tokens and reclaimable SOL'],[APP+'/token-check?address='+e,'Check as a token','Liquidity, authorities, holders']];
      html='<div class="qs-h">Solana address</div>';
    }else{
      if(v.length<2){pop.hidden=true;links=[];return}
      var q=v.toLowerCase().split(/\s+/).filter(Boolean),ranked=[];
      items.forEach(function(i){
        var tw=i.t.toLowerCase().split(/[^a-z0-9]+/),ow=(i.d+' '+(KW[i.t]||'')).toLowerCase().split(/[^a-z0-9]+/),score=0;
        var ok=q.every(function(w){
          if(tw.some(function(x){return x.indexOf(w)===0})){score+=10;return true}
          if(ow.some(function(x){return x.indexOf(w)===0})){score+=3;return true}
          return false});
        if(ok){if(i.t.toLowerCase().indexOf(q.join(' '))===0)score+=20;ranked.push([score,i])}
      });
      ranked.sort(function(a,b){return b[0]-a[0]});
      links=ranked.slice(0,4).map(function(r){return [r[1].h,r[1].t,r[1].d]});
      html=links.length?'':'<div class="qs-none">No match. Try "rent", "swap" or paste an address.</div>';
    }
    sel=0;
    html+=links.map(function(l,n){return '<a href="'+esc(l[0])+'" class="'+(n===0?'on':'')+'" role="option"><b>'+esc(l[1])+'</b><span>'+esc(l[2])+'</span></a>'}).join('');
    pop.innerHTML=html;pop.hidden=false;
  }
  inp.addEventListener('input',render);inp.addEventListener('focus',render);
  inp.addEventListener('keydown',function(e){
    var as=pop.querySelectorAll('a');
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!as.length)return;e.preventDefault();as[sel].classList.remove('on');sel=(sel+(e.key==='ArrowDown'?1:as.length-1))%as.length;as[sel].classList.add('on')}
    else if(e.key==='Escape'){pop.hidden=true;inp.blur()}
  });
  f.addEventListener('submit',function(e){e.preventDefault();if(links[sel])window.location.href=links[sel][0]});
  document.addEventListener('click',function(e){if(!f.contains(e.target))pop.hidden=true});
})();

/* Honest homepage batch: local-only CTA, example tabs, light reveal. No tracking, storage or network. */
(function(){
  /* smart-cta-start */
  function pickSmartCta(ua,touchPoints){
    ua=String(ua||'');
    var APP='https://app.solportalwallet.com',CHROME='https://chromewebstore.google.com/detail/solportal/ecolbgkaipjfnpoecelagapcodnmkcmi',TG='https://t.me/SolPortalWalletbot';
    if(/Telegram/i.test(ua))return{label:'Open SolPortal in Telegram',href:TG,note:'Detected on this device only.'};
    var ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&touchPoints>1);
    if(ios){
      if(/CriOS|FxiOS|EdgiOS/i.test(ua))return{label:'Open the web wallet',href:APP,note:'For the Home Screen install, open it in Safari.'};
      return{label:'Add to iPhone Home Screen',href:'#install',note:'Safari steps, no app store needed.'};
    }
    if(/Android/i.test(ua)){
      if(/Firefox/i.test(ua))return{label:'Open the web wallet',href:APP,note:'The Firefox extension is in review.'};
      return{label:'Install on Android',href:'#install',note:'Home Screen steps, no app store needed.'};
    }
    if(/Firefox\//i.test(ua))return{label:'Open the web wallet',href:APP,note:'The Firefox extension is in review.'};
    if(/(Chrome|Chromium)\//i.test(ua)&&!/Edg\//i.test(ua))return{label:'Install the Chrome extension',href:CHROME,note:'Or keep using the web wallet.'};
    return{label:'Open the web wallet',href:APP,note:''};
  }
  /* smart-cta-end */
  window.SolPortalSmartCta=pickSmartCta;
  var slot=document.querySelector('[data-smart-cta]');
  if(slot){
    var c=pickSmartCta(navigator.userAgent,navigator.maxTouchPoints||0);
    var a=document.createElement('a');a.href=c.href;a.textContent=c.label;
    if(/^https:/.test(c.href)&&c.href.indexOf('app.solportalwallet.com')<0){a.target='_blank';a.rel='noopener'}
    slot.appendChild(a);
    if(c.note){var n=document.createElement('span');n.textContent=c.note;slot.appendChild(n)}
    slot.hidden=false;
  }

  var tablist=document.querySelector('.threat-tabs');
  if(tablist){
    var tabs=[].slice.call(tablist.querySelectorAll('[data-threat]'));
    var cases=tabs.map(function(t){return document.getElementById(t.getAttribute('data-threat'))}).filter(Boolean);
    function reserveThreatHeight(){
      var current=cases.filter(function(c){return !c.hidden})[0]||cases[0],max=0;
      cases.forEach(function(c){c.style.minHeight=''});
      cases.forEach(function(c){cases.forEach(function(x){x.hidden=x!==c});max=Math.max(max,Math.ceil(c.getBoundingClientRect().height))});
      cases.forEach(function(c){c.style.minHeight=max+'px';c.hidden=c!==current});
    }
    function select(tab,focus){
      tabs.forEach(function(t){
        var on=t===tab,p=document.getElementById(t.getAttribute('data-threat'));
        t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;
        if(p)p.hidden=!on;
      });
      if(focus)tab.focus();
    }
    tabs.forEach(function(tab,i){
      tab.addEventListener('click',function(){select(tab,false)});
      tab.addEventListener('keydown',function(e){
        var j=null;
        if(e.key==='ArrowRight')j=(i+1)%tabs.length;
        else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;
        else if(e.key==='Home')j=0;
        else if(e.key==='End')j=tabs.length-1;
        if(j!==null){e.preventDefault();select(tabs[j],true)}
      });
    });
    tablist.hidden=false;select(tabs[0],false);reserveThreatHeight();
    var reserveQueued=false;
    window.addEventListener('resize',function(){
      if(reserveQueued)return;reserveQueued=true;
      requestAnimationFrame(function(){reserveQueued=false;reserveThreatHeight()});
    });
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(reserveThreatHeight);
  }

  if(document.querySelector('.hero-clean')&&'IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var els=[].slice.call(document.querySelectorAll('.feature,.honest-panel,.bento .spb,.install .steps'));
    if(els.length){
      document.documentElement.classList.add('reveal-ready');
      els.forEach(function(el){el.classList.add('reveal')});
      var io=new IntersectionObserver(function(entries){
        entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('reveal-in');io.unobserve(e.target)}});
      },{rootMargin:'0px 0px -8% 0px',threshold:.08});
      els.forEach(function(el){io.observe(el)});
    }
  }
})();
