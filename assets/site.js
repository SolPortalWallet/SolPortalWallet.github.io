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

/* Header quick search: local static index, no network/tracking/storage. */
(function(){
  var f=document.querySelector('.qs');if(!f)return;
  var inp=f.querySelector('input'),pop=f.querySelector('.qs-pop'),APP='https://app.solportalwallet.com';
  /* [group,title,description,href,keywords] — every route/anchor exists on this site or in its existing app links. */
  var I=[
  ['Free tools','Wallet X-ray','Read-only wallet safety scan',APP+'/xray','scan check safe safety audit address approvals scam cleanup'],
  ['Free tools','Token Check','Check a token before you swap',APP+'/token-check','rug scam honeypot mint freeze liquidity holders coin'],
  ['Free tools','Survival Radar','How many new Solana pools survive',APP+'/survival-radar','radar pools dead alive data coingecko'],
  ['Free tools','Wallet Wrapped','Your Solana wallet, wrapped up',APP+'/wrapped','wrapped history recap year'],
  ['Free tools','Jetton Check','Check a TON coin first',APP+'/jetton-check','ton gram telegram jetton rug scam coin'],
  ['Free tools','TON X-ray','Read-only TON wallet check',APP+'/ton-xray','ton gram telegram scan wallet safety'],
  ['Wallet','Swap','Best-route quotes from Jupiter','#swap','trade convert usdc usdt jupiter buy sell fees'],
  ['Wallet','Market','Live prices, charts and news','#market','price chart news coins'],
  ['Wallet','Incinerator','Burn dead coins, get SOL back','#burn','burn rent reclaim close empty spam dust cleanup fees'],
  ['Wallet','Cross-chain swaps','SOL to GRAM and other chains','#cross-chain','bridge gram ton telegram eth btc base convert'],
  ['Wallet','Telegram wallet','TON-first inside Telegram','#telegram','telegram gram ton mini app bot'],
  ['Wallet','Explore','Open Solana apps safely','#explore','dapps apps browse'],
  ['Wallet','Safety','How your keys stay yours','#safety','security keys password passkey face id caps audit'],
  ['Wallet','Install','Add it to your Home Screen','#install','iphone android safari app download pwa'],
  ['Wallet','FAQ','Fees, caps, keys and recovery','/faq/','fees caps limits cost beta audit help password recovery phrase chrome privacy support'],
  ['Guides','Is my wallet safe?','Free safety check with X-ray','/is-my-solana-wallet-safe/','scam drained approvals security scan'],
  ['Guides','Free wallet checker','Scan any address with Wallet X-ray','/solana-wallet-checker/','xray address scan safety'],
  ['Guides','Spot scam tokens','Red flags and how to check','/solana-scam-token-check/','rug honeypot token check fake'],
  ['Guides','Check a token before buying','Liquidity, authorities and holders','/check-solana-token-before-buying/','rug scam mint freeze token check'],
  ['Guides','Reclaim rent SOL','Get SOL back from empty token accounts','/reclaim-sol-rent/','burn cleanup close empty accounts money back'],
  ['Guides','Remove spam tokens','Burn scam airdrops and dead coins','/burn-spam-tokens-solana/','burn cleanup dust junk incinerator'],
  ['Guides','What is Solana rent?','The refundable account deposit','/what-is-solana-rent/','rent deposit lamports accounts'],
  ['Guides','Best wallet for spam tokens','Clean up spam and dead tokens','/best-solana-wallet-for-spam-tokens/','burn cleanup compare junk'],
  ['Guides','Swap SOL to USDC','Step by step with Jupiter quotes','/swap-sol-to-usdc/','trade convert sell stablecoin fees'],
  ['Guides','Swap SOL to GRAM','Solana to TON, in the wallet','/swap-sol-to-gram/','telegram ton gram bridge cross chain'],
  ['Guides','Liquid staking','JitoSOL and mSOL explained','/solana-liquid-staking/','stake staking jitosol msol yield earn'],
  ['Guides','Telegram GRAM wallet','TON-first inside Telegram','/telegram-gram-wallet/','telegram gram ton mini app bot market'],
  ['Guides','Jetton Check guide','Check a TON coin first','/ton-jetton-check/','ton gram telegram rug scam'],
  ['Guides','TON wallet checker','Read-only TON X-ray','/ton-wallet-checker/','ton gram telegram scan safety'],
  ['Guides','List a game coin','For Telegram game builders','/list-telegram-game-coin/','telegram game coin partner listing ton'],
  ['Guides','Solana wallet for iPhone','Install from Safari','/solana-wallet-iphone/','iphone ios safari install app'],
  ['Guides','Solana wallet for Android','Install from Chrome','/solana-wallet-android/','android chrome install app'],
  ['Guides','SolPortal vs Phantom','An honest comparison','/solportal-vs-phantom/','phantom compare alternative'],
  ['More','Security','Self-review, caps and limits','/security/','security audit caps keys beta'],
  ['More','Contest','#SolPortalCard contest','/contest/','contest card wrapped'],
  ['More','Privacy','What SolPortal does not collect','/privacy/','privacy data tracking'],
  ['More','Terms','Beta terms and fees','/terms/','terms fees caps legal'],
  ['Platforms','Open the web wallet','Launch SolPortal',APP,'app wallet login web'],
  ['Platforms','Chrome extension','SolPortal in Chrome','https://chromewebstore.google.com/detail/solportal/ecolbgkaipjfnpoecelagapcodnmkcmi','chrome extension browser install'],
  ['Platforms','Open in Telegram','@SolPortalWalletbot','https://t.me/SolPortalWalletbot','telegram bot gram ton mini app'],
  ['Wallet','Fees and limits','Fees and beta caps, dated','/fees/','fees caps limits cost price 0.85 incinerator ston dedust beta maximum']
  ];
  var QUICK=[0,1,2,19,17,26,38,39];
  var mq=window.matchMedia('(max-width:520px)'),ph=function(){inp.placeholder=mq.matches?'Search or paste':'Search or paste an address'};ph();mq.addEventListener&&mq.addEventListener('change',ph);
  var isAddr=function(v){return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(v)};
  function looksSecret(v){
    if(v.trim().split(/\s+/).length>=12)return true;
    if(/^[0-9a-fA-F]{64,}$/.test(v))return true;
    if(/^[1-9A-HJ-NP-Za-km-z]{64,}$/.test(v))return true;
    if(/^[A-Za-z0-9+/=_-]{80,}$/.test(v))return true;
    return false;
  }
  var links=[],sel=0;
  function close(){pop.hidden=true;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant')}
  function paint(rows,note){
    pop.textContent='';links=rows.map(function(x){return x[3]});sel=0;
    if(note){var n=document.createElement('div');n.className='qs-none';n.textContent=note;pop.appendChild(n)}
    var group=null;
    rows.forEach(function(x,n){
      if(x[0]!==group){group=x[0];var h=document.createElement('div');h.className='qs-h';h.textContent=group;h.setAttribute('aria-hidden','true');pop.appendChild(h)}
      var a=document.createElement('a');a.href=x[3];a.id='qs-opt-'+n;a.setAttribute('role','option');a.setAttribute('aria-selected',String(n===0));
      if(n===0)a.className='on';
      var b=document.createElement('b');b.textContent=x[1];
      var s=document.createElement('span');s.textContent=x[2];
      a.appendChild(b);a.appendChild(s);
      a.addEventListener('mouseenter',function(){select(n)});
      pop.appendChild(a);
    });
    pop.hidden=false;inp.setAttribute('aria-expanded','true');
    if(rows.length)inp.setAttribute('aria-activedescendant','qs-opt-0');else inp.removeAttribute('aria-activedescendant');
  }
  function select(n){
    var as=pop.querySelectorAll('a');if(!as.length)return;
    sel=((n%as.length)+as.length)%as.length;
    as.forEach(function(a,i){a.classList.toggle('on',i===sel);a.setAttribute('aria-selected',String(i===sel))});
    inp.setAttribute('aria-activedescendant',as[sel].id);
    as[sel].scrollIntoView({block:'nearest'});
  }
  function render(){
    var v=inp.value.trim();
    if(!v){paint(QUICK.map(function(n){return I[n]}));return}
    if(looksSecret(v)){paint([],'That looks like a secret. Never paste a recovery phrase, private key or raw transaction here.');return}
    if(isAddr(v)){var e=encodeURIComponent(v);
      paint([['Solana address','Scan as a wallet','Scam tokens and reclaimable SOL',APP+'/xray?address='+e],
             ['Solana address','Check as a token','Liquidity, authorities, holders',APP+'/token-check?address='+e]]);
      return;
    }
    var q=v.toLowerCase().split(/[^a-z0-9#]+/).filter(Boolean),ranked=[];
    if(!q.length){paint([],'No match. Try "rent", "rug" or paste a Solana address.');return}
    I.forEach(function(i,idx){
      var tw=i[1].toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      var ow=(i[0]+' '+i[2]+' '+i[4]).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean),score=0;
      var ok=q.every(function(w){
        if(tw.some(function(x){return x.indexOf(w)===0})){score+=10;return true}
        if(ow.some(function(x){return x.indexOf(w)===0})){score+=4;return true}
        if(w.length>2&&(i[1]+' '+i[2]+' '+i[4]).toLowerCase().indexOf(w)>=0){score+=1;return true}
        return false});
      if(ok){if(i[1].toLowerCase().indexOf(q.join(' '))===0)score+=20;ranked.push([score,idx,i])}
    });
    ranked.sort(function(a,b){return b[0]-a[0]||a[1]-b[1]});
    var rows=ranked.slice(0,8).map(function(x){return x[2]});
    paint(rows,rows.length?'':'No match. Try "rent", "rug", "telegram" or paste a Solana address.');
  }
  inp.addEventListener('input',render);inp.addEventListener('focus',render);
  inp.addEventListener('keydown',function(e){
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(pop.hidden)render();if(!links.length)return;e.preventDefault();select(sel+(e.key==='ArrowDown'?1:-1))}
    else if(e.key==='Escape'){close()}
  });
  f.addEventListener('submit',function(e){e.preventDefault();if(!pop.hidden&&links[sel])window.location.href=links[sel]});
  document.addEventListener('click',function(e){if(!f.contains(e.target))close()});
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
