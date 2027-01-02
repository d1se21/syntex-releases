const $ = q=>document.querySelector(q)
const root = $('main'), repo='https://github.com/d1se21/syntex-releases/releases', developer='https://github.com/d1se21/syntex-addons/blob/main/docs/ADDONS.md'
const mobileRepo='https://github.com/d1se21/syntex-mobile-releases/releases', mobile=window.mobileRelease
const mobileLink=mobileRepo+'/download/v'+mobile.v+'/'+mobile.file.name
const releases=window.releases || [], latest=releases[0]
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
 user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 21v-2a7.5 5 0 0 1 15 0v2"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 win:'<path fill="currentColor" stroke="none" d="M2 2h9.3v9.3H2zm10.7 0H22v9.3h-9.3zM2 12.7h9.3V22H2zm10.7 0H22V22h-9.3z"/>',
 link:'<path d="M5 19 19 5M6 5h13v13"/>',
 right:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 download:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 editor:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4"/>',
 board:'<rect x="2" y="4" width="8" height="11" rx="1.5"/><rect x="14" y="9" width="8" height="11" rx="1.5"/>',
 graph:'<circle cx="6" cy="6" r="3"/><circle cx="18" cy="10" r="3"/><circle cx="7" cy="19" r="3"/><path d="M9 7l6 2m-9 0 1 7m3 1 6-5"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',menu:'<path d="M3 8h18M3 16h18"/>',
 search:'<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>',
 laptop:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M2 20h20"/>',
 check:'<path d="m4 12 5 5 11-11"/>',expand:'<path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/>'
}
const icon=(name,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`
const logo=`<a href="#home" class="logo"><img src="assets/mark.svg" alt="" width="29" height="29">Syntex</a>`
const external=(url,title)=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${title} ${icon('link',14)}</a>`
const date=v=>new Date(v+'T00:00:00Z').toLocaleDateString(lang==='ru'?'ru-RU':'en-GB',{month:'long',year:'numeric',day:'numeric',timeZone:'UTC'})
const packageLink=(r,key)=>`${repo}/download/v${r.v}/${r.files[key].name}`
let showcase='editor',generation=0
function shell(page){
  const links={home:t('Обзор','Overview'),download:t('Скачать','Download'),news:t('Что нового','What’s new'),help:t('Помощь','Help'),docs:t('Разработчикам','Developers'),account:t('Личный кабинет','Account')}
  $('meta[name="description"]').content=t('Локальные заметки в Markdown, доски и граф связей. Syntex для Windows, Linux и Android.','Local Markdown notes, boards and connected ideas. Syntex for Windows, Linux and Android.')
  const nav=Object.entries(links).filter(([id])=>id!=='account').map(([id,text])=>`<a href="#${id}" ${page===id?'aria-current="page"':''}>${text}</a>`).join('')
  document.title=page==='home'?t('Syntex — заметки, доски и граф','Syntex — notes, boards and graph'):links[page]+' · Syntex'
  document.documentElement.lang=lang
  $('.skip').textContent=t('К содержимому','Skip to content')
  $('header').innerHTML=`<div class="wrap bar">${logo}<nav id="nav">${nav}</nav>
  <div class="actions"><button id="lang" aria-label="${t('Switch to English','Переключить на русский')}" title="${t('Switch to English','Переключить на русский')}">${icon('globe',17)} ${lang==='ru'?'EN':'RU'}</button>

  <button id="menu" aria-expanded="false" aria-controls="nav" aria-label="${t('Меню','Menu')}">${icon('menu',22)}</button></div></div>`
  $('footer').innerHTML=`<div class="wrap bottom">${logo}<div>${nav}${external(repo,'GitHub')}</div></div>`
  $('#lang').onclick=()=>{
    lang=lang==='ru'?'en':'ru'
    try{localStorage.setItem('syntex-site-language',lang)}catch{}
    const next=new URL(location.href)
    next.searchParams.set('lang',lang)
    history.replaceState(null,'',next)
    render()
  }
  $('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#menu').getAttribute('aria-expanded')!=='true'))
  $('#nav').onclick=()=>$('#menu').setAttribute('aria-expanded','false')
}
function home(){
  const android=/Android/i.test(navigator.userAgent)
  const win=latest?.files.win && /Win/i.test(navigator.userAgentData?.platform || navigator.platform)
  const shots={editor:t('Редактор','Editor'),board:t('Доски','Boards'),graph:t('Граф','Graph')}
  const desc={
    editor:t('Составьте план съёмки, добавьте список дел и свяжите его с маршрутом.','Plan a photo shoot, make a checklist and link it to your route.'),
    board:t('Разложите этапы съёмки на доске и соедините карточки стрелками.','Arrange the stages of the shoot on a board and connect cards with arrows.'),
    graph:t('Посмотрите, как маршрут связан с местами съёмки, техникой и отбором кадров.','See how your route connects to locations, gear and the final selection.')
  }
  root.innerHTML=`<section class="hero">
    <canvas id="hills" aria-hidden="true"></canvas>
    <div class="intro">
    <a href="#news" class="badge">${android?'Mobile '+mobile.v+' <i></i>':latest?'Syntex '+latest.v+' <i></i>':''}${t('Что нового','What’s new')} ${icon('right',14)}</a>
    <h1>${t('Ваши заметки.','Your notes.')} <span>${t('Ваши файлы.','Your files.')}</span></h1>
    <p>${t('Пишите в Markdown, собирайте идеи на досках и находите связи между заметками. Храните файлы локально и синхронизируйте их с Android.','Write in Markdown, arrange ideas on boards and explore connections between notes. Keep your files locally and sync them with Android.')}</p>
    <div class="buttons"><a class="btn solid" href="${android?mobileLink:win?packageLink(latest,'win'):'#download'}">${icon(win?'win':'download',18)}${android?t('Скачать для Android','Download for Android'):win?t('Скачать для Windows','Download for Windows'):t('Скачать Syntex','Download Syntex')}</a>
    <a class="btn secondary" href="${win||android?'#download':'#help/start'}">${win||android?t('Все загрузки','All downloads'):t('Первые шаги','Get started')}${icon('right',17)}</a></div>
    </div>
    <div class="showcase">
      <div class="tabs" role="group" aria-label="${t('Снимки приложения','App screenshots')}">${Object.entries(shots).map(([k,v])=>`<button data-shot="${k}">${icon(k,17)}${v}</button>`).join('')}</div>
      <button class="shot" aria-label="${t('Увеличить снимок','Enlarge screenshot')}"><img width="1360" height="850" alt=""><span>${icon('expand')}</span></button>
      <p class="caption" aria-live="polite"></p>
    </div></section>
    <section class="wrap details">
      <div><h2>${t('Начните с папки','Start with a folder')}</h2><p>${t('Откройте папку с файлами .md или создайте пустое хранилище. Для работы с локальными заметками не нужен аккаунт.','Open a folder of .md files or start with an empty vault. No account is required for local notes.')}</p><a href="#help/start">${t('Первые шаги','Getting started')} ${icon('right')}</a></div>
      <div><h2>${t('Настройте под себя','Make it your own')}</h2><p>${t('Включите мини-граф, добавьте шаблоны или напишите свой аддон. Вы сами выбираете, что появится в интерфейсе.','Enable the mini graph, add templates or build your own add-on. Choose which tools appear in your workspace.')}</p>${'<a href="#docs">'+t('Документация для авторов','Developer documentation')+' '+icon('right')+'</a>'}</div>
      <div class="mobile-feature"><h2>Syntex Mobile ${mobile.v}</h2><p>${t('Находите заметки по тегам и расшифровывайте голосовые записи на телефоне. Синхронизируйте их с компьютером в одной сети Wi-Fi без аккаунта.','Find notes by tag and transcribe voice recordings on your phone. Sync with your computer over the same Wi-Fi network without an account.')}</p><a href="#help/mobile">${t('Помощь по Android','Android help')} ${icon('right')}</a></div>
    </section>`
  const show=key=>{
    showcase=key
    for(const b of document.querySelectorAll('[data-shot]'))b.setAttribute('aria-pressed',String(b.dataset.shot===key))
    const img=$('.shot img')
    img.src=`assets/${key}${lang==='en'?'-en':''}.png?v=${latest.v}`
    img.alt='Syntex '+latest.v+' · '+shots[key]
    $('.caption').textContent=desc[key]
  }
  for(const b of document.querySelectorAll('[data-shot]'))b.onclick=()=>show(b.dataset.shot)
  show(showcase)
  $('.shot').onclick=()=>{
    const dialog=$('dialog'),img=$('.shot img')
    $('dialog img').src=img.src
    $('dialog img').alt=img.alt
    $('dialog button').ariaLabel=t('Закрыть','Close')
    dialog.showModal()
  }
  landscape()
}
function landscape(){
  const c=$('#hills'),ctx=c.getContext('2d')
  const scale=Math.min(2,devicePixelRatio||1)
  const w=c.width=Math.floor(c.clientWidth*scale),h=c.height=Math.floor(c.clientHeight*scale)
  if(!w||!h)return
  let seed=47645
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const noise=Array.from({length:4096},()=>rnd()-.5)
  const wave=x=>{
    const i=Math.floor(x),u=x-i,k=u*u*(3-2*u)
    return noise[i&4095]*(1-k)+noise[(i+1)&4095]*k
  }
  const sky=ctx.createLinearGradient(0,0,0,h)
  ;['#101012','#1d1d21','#59595d','#17171a','#101012'].forEach((col,i)=>sky.addColorStop([0,.38,.64,.86,1][i],col))
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h)
  for(let i=0;i<6;i++){
    const top=[88,67,52,36,27,19][i]
    const color=v=>`rgb(${v},${v},${v+Math.round(v*.055)})`
    const shade=ctx.createLinearGradient(0,h*(.36+i*.074),0,h*(.77+i*.045))
    shade.addColorStop(0,color(top));shade.addColorStop(1,color(i<4?top+20:13))
    ctx.fillStyle=shade;ctx.beginPath();ctx.moveTo(0,h)
    for(let x=0;x<=w;x++){
      const u=x/w,side=Math.abs(2*u-1)
      let y=.74+i*.055-side*(.38-i*.012)+.06*Math.sin(u*14+i*2.4)
      for(let j=0;j<9;j++)y+=.146*Math.pow(.54,j)*wave(u*6*2**j+i*461+773)
      ctx.lineTo(x,h*y)
    }
    ctx.lineTo(w,h);ctx.closePath();ctx.fill()
  }
  const data=ctx.getImageData(0,0,w,h)
  for(let i=0;i<data.data.length;i+=4){
    const n=(rnd()-.5)*(data.data[i]*.18+4)
    for(let j=0;j<3;j++)data.data[i+j]+=n
  }
  ctx.putImageData(data,0,0)
}
const pageTop=(title,text)=>`<div class="heading"><h1>${title}</h1><p>${text}</p></div>`
function downloads(){
 const names={win:'Windows',deb:'Linux · Debian / Ubuntu',tar:t('Linux · Архив','Linux · Archive')}
 const unavailable=latest && Object.keys(names).filter(key=>!latest.files[key])
 root.innerHTML=`<section class="page">${pageTop(t('Скачать Syntex','Download Syntex'),latest?`Syntex ${latest.v} · ${date(latest.date)} · x64`:t('Откройте каталог выпусков на GitHub.','Browse releases on GitHub.'))}
 ${Object.entries(latest?.files||{}).sort(([a],[b])=>Number(b==='win')-Number(a==='win')).map(([key,f])=>`<article class="package">
 <div class="split"><h2>${names[key]} ${key!=='win'?'<small>Beta</small>':''}</h2><a class="btn solid" href="${packageLink(latest,key)}">${icon('download')}${t('Скачать','Download')} .${key==='tar'?'tar.gz':key==='win'?'exe':'deb'}</a></div>
 <p>${(f.size/1048576).toFixed(1)} ${t('МиБ','MiB')} · ${key==='win'?t('Установщик без цифровой подписи. Обновления в приложении.','Unsigned installer. In-app updates.'):t('Устанавливайте обновления вручную.','Manual updates.')}</p>
 ${f.sha256?`<details class="hash"><summary>${t('Контрольная сумма','Checksum')} SHA-256</summary><code>${f.sha256}</code></details>`:''}</article>`).join('')}
 <article class="package android">
 <div class="split"><h2>Android · Syntex Mobile ${mobile.v}</h2><a class="btn solid" href="${mobileLink}">${icon('download')}${t('Скачать','Download')} .apk</a></div>
 <p>${(mobile.file.size/1048576).toFixed(1)} ${t('МиБ','MiB')} · ${t('Установите APK поверх предыдущей версии, не удаляя приложение.','Install the APK over your existing app without uninstalling it.')}</p>
 <details class="hash"><summary>${t('Контрольная сумма','Checksum')} SHA-256</summary><code>${mobile.file.sha256}</code></details></article>
 ${unavailable?.length?`<p>${t('Нет сборки для','Unavailable for')} ${unavailable.map(key=>names[key]).join(', ')}.</p>`:''}
 <div class="split more"><a href="#news">${t('История версий','Release history')} ${icon('right')}</a>${external(repo,t('Все файлы на GitHub','All files on GitHub'))}</div></section>`
}
function news(){
 const text=summaries()
 root.innerHTML=`<section class="page">${pageTop(t('Что нового','What’s new'),t('Выпуски для компьютера и Android.','Desktop and Android releases.'))}
 <article class="entry"><time>${date(mobile.date)}</time><h2>Syntex Mobile ${mobile.v}</h2><h3>${t('Теги и локальная синхронизация','Tags and local sync')}</h3>
 <p>${t('В панели «Структура» можно раскрывать и сворачивать теги, не покидая список. Нажмите на результат, чтобы перейти к строке в заметке. Большие списки тегов работают быстрее.','Expand and collapse tags without leaving the outline. Tap a result to jump to the matching line in a note. Large tag lists are faster to browse.')}</p>
 <p>${t('На Android удалены серверная синхронизация и раздел аккаунта. Обмен с компьютером работает напрямую по локальной сети. В фоне приложение реже проверяет сетевые интерфейсы.','Server sync and the account section have been removed on Android. Sync directly with your computer over a local network. The app checks network interfaces less often in the background.')}</p>
 ${external(mobileRepo+'/tag/v'+mobile.v,t('Все изменения','Full release notes'))}</article>
 <article class="entry"><time>${date(window.previousMobileRelease.date)}</time><h2>Syntex Mobile ${window.previousMobileRelease.v}</h2><h3>${t('Голосовые заметки на Android','Voice notes on Android')}</h3><p>${t('Запись до пяти минут и локальная расшифровка на 23 языках. Для смешанной речи выберите два или три языка в режиме «Авто · Бета».','Record up to five minutes and transcribe locally in 23 languages. For mixed speech, select two or three languages in Auto · Beta.')}</p>${external(mobileRepo+'/tag/v'+window.previousMobileRelease.v,t('Все изменения','Full release notes'))}</article>
 ${releases.filter(r=>text[r.v]).map(r=>`<article class="entry"><time>${date(r.date)}</time><h2>Syntex ${r.v}</h2><h3>${text[r.v][0]}</h3>
 <ul>${text[r.v].slice(1).map(l=>`<li>${l}</li>`).join('')}</ul>${external(repo+'/tag/v'+r.v,t('Все изменения','Full release notes'))}</article>`).join('')}
 <h2>${t('Архив выпусков','Release archive')}</h2>
 ${releases.length?`<div class="search">${icon('search')}<input type="search" aria-label="${t('Номер версии','Version number')}" placeholder="${t('Найти версию','Find a version')}"></div>`:''}
 <div id="archive"></div>${external(repo,'GitHub Releases')}</section>`
 function archive(q){
  const found=releases.filter(r=>r.v.includes(q.trim().replace(/^v/i,'')))
  $('#archive').innerHTML=found.length?found.map(r=>`<a class="archive-row" href="${repo}/tag/v${r.v}" rel="noopener noreferrer" target="_blank">Syntex ${r.v}<time>${date(r.date)}</time>${icon('link',15)}</a>`).join(''):`<p>${t('Выпуск не найден.','Release not found.')}</p>`
 }
 archive('')
 if($('.search input'))$('.search input').oninput=e=>archive(e.target.value)
}
function help(id){
 const topics=guides(),chosen=topics.find(g=>g[0]===id)||topics[0]
 root.innerHTML=`<section class="page wide">${pageTop(t('Помощь','Help'),t('Руководство по работе с Syntex','Using Syntex'))}
 <div class="search">${icon('search')}<input type="search" aria-label="${t('Поиск по справке','Search help')}" placeholder="${t('Найти ответ','Find an answer')}"></div>
 <div class="columns"><aside>${topics.map(([k,title])=>`<a href="#help/${k}" ${k===chosen[0]?'aria-current="page"':''}>${title}</a>`).join('')}${'<a href="#docs">'+t('Документация API','API documentation')+' '+icon('right',14)+'</a>'}</aside>
 <div id="answers"></div></div></section>`
 const search=$('.search input')
 function update(){
   const q=search.value.toLowerCase().trim()
   const list=q?topics.flatMap(([k,title,items])=>items.filter(a=>[title,...a].join(' ').toLowerCase().includes(q))):chosen[2]
   $('#answers').innerHTML=`<h2>${q?t('Результаты','Results')+' · '+list.length:chosen[1]}</h2>`+list.map(([question,answer],i)=>`<details ${i===0?'open':''}><summary>${question}${icon('plus',17)}</summary><p>${answer}</p></details>`).join('')+(list.length?'':`<p>${t('Попробуйте другой запрос.','Try another search.')}</p>`)
 }
 search.oninput=update
 $('aside').onclick=()=>{search.value='';update()}
 update()
}
function docs(id,part){
 const guide=window.developerGuide, i=lang==='ru'?0:1
 const current=guide.find(x=>x.key===id)||guide[0], pos=guide.indexOf(current)
 const title=current.title[i], url=developer.replace('ADDONS.md',i?'ADDONS.en.md':'ADDONS.md')
 const href=x=>'#docs/'+x.key
 const inline=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>')
 const copy=t('Копировать','Copy')
 const block=([kind,a,b,c])=>{
  if(kind==='row')return `<div class="dev-row"><code>${esc(a)}</code><span>${inline(i?c:b)}</span></div>`
  if(kind==='sig')return `<pre class="sig"><code>${esc(a.join('\n'))}</code></pre>`
  if(kind==='file')return `<div class="dev-code"><div><strong>${esc(a)}</strong><button type="button">${copy}</button></div><pre><code>${esc(b)}</code></pre></div>`
  if(kind==='h'){
   const anchor=b.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
   return `<h2 id="dev-${anchor}">${inline(i?b:a)}</h2>`
  }
  const tag='p'
  return `<${tag}>${inline(i?b:a)}</${tag}>`
 }
 const contents=['full','isolated'].includes(current.key)?'<div class="dev-index">'+current.blocks.filter(b=>b[0]==='h').map(([,r,e])=>`<a href="${href(current)}/${e.toLowerCase().replace(/[^a-z0-9]+/g,'-')}">${esc(i?e:r)}</a>`).join('')+'</div>':''
 const next=guide[pos+1]
 const label=t('Поиск по справочнику','Search the guide')
 document.title=title+' · '+t('Разработчикам','Developers')+' · Syntex'
 $('meta[name="description"]').content=t('Разработка аддонов Syntex Desktop. Примеры, разрешения, API 29 и публикация.','Build Syntex Desktop add-ons. Examples, permissions, API 29 and publishing.')
 root.innerHTML=`<div class="wrap dev"><aside>
 <strong>${t('Разработка аддонов','Add-on development')}</strong>
 <label class="search">${icon('search',16)}<input type="search" aria-label="${label}" placeholder="${label}"></label>
 <div class="dev-links">${guide.map(x=>`<a href="${href(x)}" ${x===current?'aria-current="page"':''}>${x.title[i]}</a>`).join('')}</div>
 <div class="dev-external">${external(url,t('Справочник на GitHub','Guide on GitHub'))}${external('https://github.com/d1se21/syntex-addons/tree/main/examples',t('Исходники примеров','Example files'))}</div></aside>
 <article><div class="dev-version">Syntex Desktop 0.4.10 <span>API 29</span></div>
 <h1>${title}</h1><div class="dev-content">${contents}${current.blocks.map(block).join('')}</div>
 ${next?`<a class="dev-next" href="${href(next)}">${t('Далее','Next')} · ${next.title[i]} ${icon('right')}</a>`:''}</article></div>`
 const input=$('.dev input'),body=$('.dev-content'),heading=$('.dev h1')
 const original=body.innerHTML
 function search(){
  const q=input.value.trim().toLowerCase()
  heading.textContent=q?t('Результаты поиска','Search results'):title
  const nextLink=$('.dev-next')
  if(nextLink)nextLink.hidden=!!q
  if(!q){ body.innerHTML=original;return }
  body.innerHTML=guide.map(x=>{
    let heading=''
    const found=[]
    for(const [kind,a,b,c] of x.blocks){
     if(kind==='h')heading=i?b:a
     const lines=kind==='sig'?a:kind==='file'?[a,b]:kind==='row'?[a+' '+(i?c:b)]:[i?b:a]
     for(const line of lines)if(line.toLowerCase().includes(q))found.push({line,heading})
    }
    if(!found.length&&!x.title[i].toLowerCase().includes(q))return ''
    return `<section><h2><a href="${href(x)}">${x.title[i]} ${icon('right')}</a></h2>${found.map(m=>`<a class="dev-hit" href="${href(x)}" data-target="${esc(m.heading)}">${inline(m.line)}</a>`).join('')}</section>`
  }).join('')||`<p>${t('Совпадений нет. Попробуйте имя метода или разрешения.','No matches. Try a method or permission name.')}</p>`
 }
 input.oninput=search
 input.onkeydown=e=>{if(e.key==='Escape'){input.value='';search()}}
 $('.dev').onclick=async e=>{
  const link=e.target.closest('a[href^="#docs/"]')
  if(link && !e.ctrlKey && !e.metaKey && !e.shiftKey){
   e.preventDefault()
   const target=link.dataset.target
   if(location.hash!==link.hash)history.pushState(null,'',link.hash)
   render()
   if(target)Array.from(document.querySelectorAll('.dev h2')).find(h=>h.textContent===target)?.scrollIntoView()
   else if(link.hash.split('/').length<3 && matchMedia('(max-width: 890px)').matches)$('.dev article').scrollIntoView()
   return
  }
  const btn=e.target.closest('.dev-code button')
  if(!btn)return
  const code=btn.closest('.dev-code').querySelector('code')
  try{await navigator.clipboard.writeText(code.textContent);btn.textContent=t('Скопировано','Copied')}
  catch{
   const range=document.createRange()
   range.selectNodeContents(code)
   const s=getSelection()
   s.removeAllRanges();s.addRange(range)
   btn.textContent=t('Текст выделен','Text selected')
  }
  setTimeout(()=>btn.textContent=copy,1800)
 }
}

function render(){
  const [key,id,part]=(location.hash||'#home').slice(1).split('/')
  const page=['download','help','news','docs'].includes(key)?key:'home'
  const view=++generation
  $('dialog').close()
  shell(page)
  if(page==='news')news()
  else if(page==='docs')docs(id,part)
  else if(page==='help')help(id)
  else if(page==='download')downloads()
  else home()
  if(page==='docs' && part && document.getElementById('dev-'+part))document.getElementById('dev-'+part).scrollIntoView()
  else window.scrollTo(0,0)
  root.focus({preventScroll:true})
}
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#menu')?.getAttribute('aria-expanded')==='true'){
   $('#menu').setAttribute('aria-expanded','false')
   $('#menu').focus()
 }
})
$('.skip').onclick=e=>{e.preventDefault();root.focus()}
let resizeTimer
window.addEventListener('resize',()=>{
 clearTimeout(resizeTimer)
 resizeTimer=setTimeout(()=>{if($('#hills') && $('#hills').clientWidth!==Math.round($('#hills').width/Math.min(devicePixelRatio||1,2)))landscape()},180)
})
window.addEventListener('hashchange',render)
window.addEventListener('DOMContentLoaded',render)
