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
  function syncChat(){var api=window.Tawk_API;if(!api||!nav)return;try{if(nav.classList.contains('open')){if(api.hideWidget)api.hideWidget()}else if(document.querySelector('.xr-form')){window.dispatchEvent(new Event('resize'))}else if(api.showWidget)api.showWidget()}catch(e){}}
  window.Tawk_API=window.Tawk_API||{};if(!window.Tawk_API.onLoad)window.Tawk_API.onLoad=syncChat;
  if(bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',String(o));syncChat()})}
  document.querySelectorAll('.mgroup>button').forEach(function(b){b.addEventListener('click',function(){b.parentElement.classList.toggle('open')})});
  document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');closeAll(null);syncChat()})});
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
  ['Wallet','Explore','Open Solana apps with a check first','#explore','dapps apps browse'],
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
  var phShort='Search or paste',phLong='Search or paste an address';
  var msgSecret='That looks like a secret. Never paste a recovery phrase, private key or raw transaction here.';
  var msgNoneShort='No match. Try "rent", "rug" or paste a Solana address.';
  var msgNoneLong='No match. Try "rent", "rug", "telegram" or paste a Solana address.';
  var gAddr='Solana address',tWallet='Scan as a wallet',dWallet='Scam tokens and reclaimable SOL',tToken='Check as a token',dToken='Liquidity, authorities, holders';
  if(document.documentElement.lang==='ru'){
    var RU_PAGE={
      'Free wallet checker':'/ru/solana-wallet-checker/',
      'Check a token before buying':'/ru/check-solana-token-before-buying/',
      'Telegram GRAM wallet':'/ru/telegram-gram-wallet/'
    };
    I.forEach(function(row){if(RU_PAGE[row[1]])row[3]=RU_PAGE[row[1]]});
    var RU={
      'Wallet X-ray':['Бесплатные инструменты','Рентген кошелька','Проверка кошелька только для чтения','рентген скан адрес проверка'],
      'Token Check':['Бесплатные инструменты','Проверка токена','Проверить токен до обмена','токен ликвидность права'],
      'Survival Radar':['Бесплатные инструменты','Радар выживания','Как держатся новые пулы Solana','радар пулы'],
      'Wallet Wrapped':['Бесплатные инструменты','Итоги кошелька','Год кошелька Solana','итоги год'],
      'Jetton Check':['Бесплатные инструменты','Проверка Jetton','Сначала проверить монету TON','jetton тон'],
      'TON X-ray':['Бесплатные инструменты','Рентген TON','Проверка кошелька TON только для чтения','тон рентген'],
      'Swap':['Кошелёк','Обмен','Котировки лучшего маршрута от Jupiter','обмен jupiter комиссия'],
      'Market':['Кошелёк','Рынок','Живые цены, графики и новости','рынок цена'],
      'Incinerator':['Кошелёк','Сжигание','Сжечь мёртвые монеты и вернуть SOL','сжигание рента мусор'],
      'Cross-chain swaps':['Кошелёк','Кросс-чейн обмены','SOL в GRAM и другие сети','кросс gram ton'],
      'Telegram wallet':['Кошелёк','Кошелёк Telegram','В Telegram сначала TON','телеграм gram ton'],
      'Explore':['Кошелёк','Обзор','Приложения Solana: смотреть запрос до подписи','обзор приложения'],
      'Safety':['Кошелёк','Ключи','Как ключи остаются у вас','ключи пароль'],
      'Install':['Кошелёк','Установка','Добавить на экран «Домой»','установка iphone android'],
      'FAQ':['Кошелёк','Вопросы','Комиссии, лимиты, ключи и восстановление','комиссии лимиты бета'],
      'Is my wallet safe?':['Гайды','В порядке ли мой кошелёк?','Бесплатная проверка рентгеном','проверка кошелёк'],
      'Free wallet checker':['Гайды','Бесплатная проверка кошелька','Проверка любого адреса рентгеном','рентген адрес'],
      'Spot scam tokens':['Гайды','Распознать обманные токены','Тревожные признаки и как проверить','обман токен'],
      'Check a token before buying':['Гайды','Проверить токен до покупки','Ликвидность, права и держатели','токен покупка'],
      'Reclaim rent SOL':['Гайды','Вернуть ренту SOL','Вернуть SOL с пустых счетов токенов','рента вернуть'],
      'Remove spam tokens':['Гайды','Убрать мусорные токены','Сжечь обманные раздачи и мёртвые монеты','мусор сжечь'],
      'What is Solana rent?':['Гайды','Что такое рента Solana?','Возвратный депозит за счёт','рента депозит'],
      'Best wallet for spam tokens':['Гайды','Кошелёк для мусорных токенов','Убрать мусор и мёртвые токены','мусор кошелёк'],
      'Swap SOL to USDC':['Гайды','Обмен SOL на USDC','По шагам с котировками Jupiter','обмен usdc'],
      'Swap SOL to GRAM':['Гайды','Обмен SOL на GRAM','Из Solana в TON, внутри кошелька','gram ton'],
      'Liquid staking':['Гайды','Ликвидный стейкинг','Что такое JitoSOL и mSOL','стейкинг jitosol'],
      'Telegram GRAM wallet':['Гайды','Кошелёк GRAM в Telegram','В Telegram сначала TON','грам телеграм'],
      'Jetton Check guide':['Гайды','Гайд: проверка Jetton','Сначала проверить монету TON','jetton'],
      'TON wallet checker':['Гайды','Проверка кошелька TON','Рентген TON только для чтения','тон рентген'],
      'List a game coin':['Гайды','Добавить игровую монету','Для авторов игр в Telegram','игра монета'],
      'Solana wallet for iPhone':['Гайды','Кошелёк Solana для iPhone','Установка из Safari','iphone safari'],
      'Solana wallet for Android':['Гайды','Кошелёк Solana для Android','Установка из Chrome','android chrome'],
      'SolPortal vs Phantom':['Гайды','SolPortal и Phantom','Честное сравнение','phantom сравнение'],
      'Security':['Ещё','Безопасность','Внутренняя проверка, лимиты','защита лимиты'],
      'Contest':['Ещё','Конкурс','Конкурс макетов карт','конкурс'],
      'Privacy':['Ещё','Конфиденциальность','Чего SolPortal не собирает','конфиденциальность'],
      'Terms':['Ещё','Условия','Условия беты и комиссии','условия комиссии'],
      'Open the web wallet':['Площадки','Открыть веб-кошелёк','Запустить SolPortal','кошелёк веб'],
      'Chrome extension':['Площадки','Расширение Chrome','SolPortal в Chrome','chrome расширение'],
      'Open in Telegram':['Площадки','Открыть в Telegram','@SolPortalWalletbot','телеграм бот'],
      'Fees and limits':['Кошелёк','Комиссии и лимиты','Комиссии и лимиты беты','комиссии 0.85 лимиты']
    };
    I.forEach(function(row){var t=RU[row[1]];if(t){row[0]=t[0];row[1]=t[1];row[2]=t[2];row[4]=row[4]+' '+t[3]}});
    phShort='Поиск или адрес';
    phLong='Поиск или вставьте адрес';
    msgSecret='Похоже на секрет. Не вставляйте сюда фразу восстановления, закрытый ключ или сырую транзакцию.';
    msgNoneShort='Ничего не нашлось. Попробуйте «рента», «скам» или вставьте адрес Solana.';
    msgNoneLong='Ничего не нашлось. Попробуйте «рента», «скам», «телеграм» или вставьте адрес Solana.';
    gAddr='Адрес Solana';tWallet='Проверить как кошелёк';dWallet='Мусорные токены и SOL, который можно вернуть';tToken='Проверить как токен';dToken='Ликвидность, права, держатели';
  }
  var mq=window.matchMedia('(max-width:520px)'),ph=function(){inp.placeholder=mq.matches?phShort:phLong};ph();mq.addEventListener&&mq.addEventListener('change',ph);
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
    if(looksSecret(v)){paint([],msgSecret);return}
    if(isAddr(v)){var e=encodeURIComponent(v);
      paint([[gAddr,tWallet,dWallet,APP+'/xray?address='+e],
             [gAddr,tToken,dToken,APP+'/token-check?address='+e]]);
      return;
    }
    var q=v.toLowerCase().split(/[^a-z0-9#\u0400-\u04FF]+/).filter(Boolean),ranked=[];
    if(!q.length){paint([],msgNoneShort);return}
    I.forEach(function(i,idx){
      var tw=i[1].toLowerCase().split(/[^a-z0-9\u0400-\u04FF]+/).filter(Boolean);
      var ow=(i[0]+' '+i[2]+' '+i[4]).toLowerCase().split(/[^a-z0-9\u0400-\u04FF]+/).filter(Boolean),score=0;
      var ok=q.every(function(w){
        if(tw.some(function(x){return x.indexOf(w)===0})){score+=10;return true}
        if(ow.some(function(x){return x.indexOf(w)===0})){score+=4;return true}
        if(w.length>2&&(i[1]+' '+i[2]+' '+i[4]).toLowerCase().indexOf(w)>=0){score+=1;return true}
        return false});
      if(ok){if(i[1].toLowerCase().indexOf(q.join(' '))===0)score+=20;ranked.push([score,idx,i])}
    });
    ranked.sort(function(a,b){return b[0]-a[0]||a[1]-b[1]});
    var rows=ranked.slice(0,8).map(function(x){return x[2]});
    paint(rows,rows.length?'':msgNoneLong);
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
      if(/Firefox/i.test(ua))return{label:'Open the web wallet',href:APP,note:''};
      return{label:'Install on Android',href:'#install',note:'Home Screen steps, no app store needed.'};
    }
    if(/Firefox\//i.test(ua))return{label:'Open the web wallet',href:APP,note:''};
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

/* Language: first browser language only. Saved choice wins. No redirect, no IP, no network. */
(function(){
  var KEY='solportal-lang';
  function read(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function write(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  document.querySelectorAll('[data-set-lang]').forEach(function(el){
    el.addEventListener('click',function(){write(el.getAttribute('data-set-lang'))});
  });
  var offer=document.getElementById('lang-offer');
  var stay=document.querySelector('[data-lang-stay]');
  if(stay)stay.addEventListener('click',function(){write(stay.getAttribute('data-lang-stay'));if(offer)offer.hidden=true});
  if(!offer)return;
  var saved=read();
  if(saved==='en'||saved==='ru')return;
  var list=[];
  try{
    if(navigator.languages&&navigator.languages.length)list=Array.prototype.slice.call(navigator.languages);
    else if(navigator.language)list=[navigator.language];
  }catch(e){return}
  var primary=list.length?String(list[0]||''):'';
  if(/^ru\b/i.test(primary))offer.hidden=false;
})();

/* Scan submit is never delayed or intercepted. */
(function(){
  var form=document.querySelector('.xr-form');
  if(form)form.addEventListener('submit',function(){var w=form.querySelector('[data-wallet-scan]');if(w)w.name='address'}); /* field is not named address in the page: iOS read name=address as a home address and offered AutoFill Contact despite autocomplete=off; restore the app query param only on submit */
})();

/* Decorative dragon video: poster-safe. Reduced motion or Data Saver never fetches it;
   autoplay refusal (for example Low Power) leaves the poster, never blank or controls. */
(function(){
  var v=document.querySelector('video.dragon-video');
  if(!v)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  try{if(navigator.connection&&navigator.connection.saveData)return}catch(e){}
  var inView=false;
  function play(){
    if(!inView||document.hidden)return;
    if(!v.src)v.src=v.dataset.src;
    var p=v.play(); if(p&&p.catch)p.catch(function(){});
  }
  v.addEventListener('playing',function(){v.classList.add('is-playing')});
  document.addEventListener('visibilitychange',function(){if(document.hidden)v.pause();else play()});
  if(!('IntersectionObserver' in window)){inView=true;play();return}
  new IntersectionObserver(function(es){
    es.forEach(function(e){inView=e.isIntersecting;if(inView)play();else v.pause()});
  },{rootMargin:'120px 0px'}).observe(v);
})();

/* Design 1 Cosmos Portal hero motion: star twinkle/drift + coin nodes on
   elliptical orbits. Reduced motion draws one still frame and stops. */
(function(){
  var canvas=document.querySelector('canvas.cosmos-stars');
  var scene=document.querySelector('.cosmos-scene');
  if(!canvas||!scene||!canvas.getContext)return;
  var ctx=canvas.getContext('2d');
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stars=[],W=0,H=0,t0=performance.now();
  function seed(){
    var hero=canvas.parentElement;
    W=canvas.width=hero.clientWidth;H=canvas.height=hero.clientHeight;
    stars=[];var n=Math.round(W*H/5200);
    for(var i=0;i<n;i++){
      var big=Math.random()<0.06;
      stars.push({x:Math.random()*W,y:Math.random()*H,
        r:big?1.6+Math.random()*1.3:0.4+Math.random()*1.0,
        tw:0.6+Math.random()*2.2,ph:Math.random()*6.283,
        drift:1.5+Math.random()*4.5,warm:Math.random()<0.72});
    }
  }
  function drawStars(t){
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<stars.length;i++){
      var s=stars[i],x=(s.x+t*s.drift)%W;
      var a=0.30+0.70*(0.5+0.5*Math.sin(t*s.tw+s.ph));
      ctx.beginPath();
      ctx.fillStyle=s.warm?'rgba(255,224,160,'+a.toFixed(3)+')':'rgba(255,248,232,'+(a*0.85).toFixed(3)+')';
      if(s.r>1.5){ctx.shadowColor='rgba(255,200,90,.9)';ctx.shadowBlur=9;}else ctx.shadowBlur=0;
      ctx.arc(x,s.y,s.r,0,6.283);ctx.fill();
    }
    ctx.shadowBlur=0;
  }
  var coins=[
    {label:'SOL',rx:.440,ry:.150,speed:.105,off:5.6},
    {label:'BTC',rx:.440,ry:.150,speed:.105,off:2.6},
    {label:'ETH',rx:.360,ry:.118,speed:-.135,off:1.2},
    {label:'BNB',rx:.360,ry:.118,speed:-.135,off:4.2},
    {label:'GRAM',rx:.280,ry:.088,speed:.175,off:0.2}
  ];
  coins.forEach(function(c){
    var el=document.createElement('div');
    el.className='cosmos-node';
    var dot=document.createElement('i');el.appendChild(dot);
    el.appendChild(document.createTextNode(c.label));
    scene.appendChild(el);c.el=el;
  });
  var ROT=-17*Math.PI/180,cosR=Math.cos(ROT),sinR=Math.sin(ROT);
  function drawNodes(t){
    var w=scene.clientWidth,h=scene.clientHeight,cx=.550*w,cy=.335*h;
    coins.forEach(function(c){
      var a=c.off+t*c.speed*Math.PI*2*0.55;
      var ex=Math.cos(a)*c.rx*w,ey=Math.sin(a)*c.ry*h;
      var x=cx+ex*cosR-ey*sinR,y=cy+ex*sinR+ey*cosR;
      var depth=0.5+0.5*Math.sin(a),scale=0.78+0.34*depth;
      c.el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-50%) scale('+scale.toFixed(3)+')';
      c.el.style.opacity=(0.55+0.45*depth).toFixed(3);
      c.el.style.zIndex=depth>0.5?4:2;
    });
  }
  function frame(){
    var t=reduced?0:(performance.now()-t0)/1000;
    drawStars(t);drawNodes(t);
    if(!reduced&&!document.hidden)requestAnimationFrame(frame);
  }
  seed();frame();
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&!reduced)frame();});
  var rz;window.addEventListener('resize',function(){
    clearTimeout(rz);rz=setTimeout(function(){seed();frame();},160);
  });
})();
