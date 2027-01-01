const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-7gSHsI2S.js","assets/routing-D595swhm.js","assets/modulepreload-polyfill-B5Qt9EMX.js","assets/index-CJJc0v0P.css","assets/store-CdQIHtfu.js","assets/browserSSO-DA1-mFX5.js","assets/store-ChhZ-Gh_.css","assets/cloud-DHsB_GqF.js","assets/cloud-X1YKX4Qh.css"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{t as i,a as Ln,g as j,h as Nn,c as me,n as dt,s as ra,i as ca,r as la,l as ut,w as Me,e as pt,_ as In,d as da,k as ua,j as pa,m as ha,p as ga,f as ma}from"./routing-D595swhm.js";function fa(){return`<div class="footer-language">
    <label for="site-language" title="${i("Language")}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>
    </label>
    <span class="footer-language-control">
      <select id="site-language" aria-label="${i("Language")}" data-site-language>
        ${Ln.map(e=>`<option value="${e}" lang="${e}"${j()===e?" selected":""}>${e==="en"?"English":"Русский"}</option>`).join("")}
      </select>
    </span>
  </div>`}function ba(e="/"){document.querySelectorAll("[data-site-language]").forEach(n=>{n.dataset.languageReady||(n.dataset.languageReady="true",n.addEventListener("change",()=>{const t=n.value;if(!Ln.includes(t))return;const a=new URL(window.location.href);a.pathname=Nn(me(dt(a.pathname,e),t),e),ra(t)?a.searchParams.delete("lang"):a.searchParams.set("lang",t),window.location.assign(a.href)}))})}const Cn="https://apps.apple.com/app/id6809145006",tn="https://github.com/AdaEngine/Ada/releases",jn="v1.2.0",ya=["AdaEngine-1.2.0-20261229-macOS.zip","AdaEngine-1.2.0-20261230-macOS-arm64.zip","AdaStudio-Setup-1.2.0-windows-x86_64.exe","AdaStudio-Setup-1.2.0-hotfix.1-windows-x86_64.exe","AdaStudio-v1.2.0-windows-x86_64.zip","AdaStudio-1.2.0-hotfix.1-windows-x86_64.zip","AdaStudio-1.2.0-x86_64-linux.tar.gz","AdaStudio-1.2.0-hotfix.1-x86_64-linux.tar.gz","adastudio.exe","adastudio-macos-universal","adastudio-linux-x86_64","adastudio-linux-aarch64"],he={version:"1.2.0",url:`${tn}/tag/${jn}`,assets:ya.map(e=>({name:e,url:`${tn}/download/${jn}/${e}`}))};function Wn(e){if(typeof e=="string")try{const n=new URL(e);return n.protocol==="https:"&&n.hostname==="github.com"&&!n.username&&!n.password&&["/AdaEngine/Ada/releases/","/AdaEngine/AdaEngine/releases/"].some(t=>n.pathname.startsWith(t))?n.href:void 0}catch{return}}function ht(e){var s;if(!e||typeof e!="object")return;const n=e,t=Wn(n.html_url);if(n.draft||n.prerelease||typeof n.tag_name!="string"||!t)return;const o=((s=n.tag_name.match(/^editor-v(\d+\.\d+(?:\.\d+)?)-\d+$/))==null?void 0:s[1])??n.tag_name.replace(/^(?:editor-)?v/,"");if(!/^\d+\.\d+(?:\.\d+)?(?:[-.][a-zA-Z0-9]+)*$/.test(o))return;const c=[];if(Array.isArray(n.assets))for(const r of n.assets){if(!r||typeof r!="object")continue;const l=Wn(r.browser_download_url);typeof r.name=="string"&&l&&c.push({name:r.name,url:l})}return{version:o,url:t,assets:c}}const wn=["macos","windows","linux"],On=e=>{if(/^adastudio\.exe$/i.test(e))return"windows";if(/^adastudio-macos-(?:universal|arm64|x86_64)$/i.test(e))return"macos";if(/^adastudio-linux-(?:x86_64|aarch64)$/i.test(e))return"linux"};function gt(e,n){return n.assets.filter(({name:t})=>On(t)===e)}function Ue(e){return/universal/i.test(e.name)?"Universal":/(?:arm64|aarch64|apple-silicon)/i.test(e.name)?"ARM64":/(?:x86_64|amd64|x64|intel)/i.test(e.name)?"Intel / AMD":""}function ke(e){return On(e.name)?"CLI":/\.(?:exe|msi|pkg)$/i.test(e.name)?"Installer":/\.dmg$/i.test(e.name)?"Disk image":/\.appimage$/i.test(e.name)?"AppImage":/\.deb$/i.test(e.name)?"Debian package":/\.rpm$/i.test(e.name)?"RPM package":/(?:windows|win32|win64).*\.zip$/i.test(e.name)?"Portable ZIP":/\.zip$/i.test(e.name)?"ZIP archive":"Archive"}function wa(e){var n,t;return((n=e.name.match(/hotfix[.-]\d+/i))==null?void 0:n[0])??((t=e.name.match(/(?:^|[-.])(20\d{6})(?:[-.]|$)/))==null?void 0:t[1])??""}const Re=e=>{var n;return Number(((n=e.name.match(/hotfix[.-](\d+)/i))==null?void 0:n[1])??0)},Ee=e=>{var n;return Number(((n=e.name.match(/(?:^|[-.])(20\d{6})(?:[-.]|$)/))==null?void 0:n[1])??0)},qn=["Installer","Disk image","AppImage","Debian package","RPM package","Portable ZIP","ZIP archive","Archive"];function mt(e,n){return n.assets.filter(({name:t})=>On(t)||/\.(?:sha\d*|sig|asc|blockmap)$/i.test(t)?!1:e==="windows"?/\.(?:exe|msi)$/i.test(t)||/(?:windows|win32|win64).*\.zip$/i.test(t):e==="macos"?/\.(?:dmg|pkg)$/i.test(t)||/(?:macos|mac|darwin|osx).*\.zip$/i.test(t):/\.appimage$/i.test(t)||/linux.*\.(?:zip|tar\.gz|tar\.xz|deb|rpm)$/i.test(t)).sort((t,a)=>qn.indexOf(ke(t))-qn.indexOf(ke(a))||Re(a)-Re(t)||Ee(a)-Ee(t))}function va(e,n){const t=[],a=[],o=mt(e,n);for(const c of o){const s=d=>ke(d)===ke(c)&&Ue(d)===Ue(c),r=o.some(d=>s(d)&&(Re(d)>Re(c)||Re(d)===Re(c)&&Ee(d)>Ee(c))),l=e==="macos"&&!Ue(c)&&Ee(c)>0&&o.some(d=>ke(d)===ke(c)&&!!Ue(d)&&Ee(d)>Ee(c));r||l?a.push(c):t.push(c)}return{preferred:t,earlier:a,cli:gt(e,n)}}function Aa(e,n){const t=c=>c.version.split(/[-.]/).slice(0,3).map(Number),a=t(e),o=t(n);for(let c=0;c<3;c++){const s=(o[c]||0)-(a[c]||0);if(s)return s}return+(n.url===he.url)-+(e.url===he.url)}function Sa(e){const n=Array.isArray(e)?e.map(ht).filter(o=>o!==void 0):[],t=n.find(o=>o.version===he.version&&o.url.replace("/AdaEngine/AdaEngine/","/AdaEngine/Ada/")===he.url),a=t?{...he,assets:[...new Map([...he.assets,...t.assets].map(o=>[o.name,o])).values()]}:he;return[...n.filter(o=>o!==t),a].sort(Aa)}function je(e,n){const t=Sa(e).filter(s=>n===void 0||s.version===n),a=(s,r)=>mt(r,s).length>0,o=(s,r)=>gt(r,s).length>0,c=t.find(s=>wn.some(r=>a(s,r)))??(n!==void 0?t.find(s=>wn.some(r=>o(s,r))):void 0);if(c)return{latest:c,platforms:Object.fromEntries(wn.map(s=>[s,t.find(r=>a(r,s))??t.find(r=>o(r,s))]))}}const Ea=je(void 0);function ft(e){return je(void 0,e)}const _n="https://api.github.com/repos/AdaEngine/Ada/releases";async function Mn(e){try{const n=await fetch(e,{headers:{Accept:"application/vnd.github+json"},signal:AbortSignal.timeout(5e3)});if(n.ok)return await n.json()}catch{}}async function ka(){return je(await Mn(`${_n}?per_page=20`))}async function $a(e){var a;const n=await Mn(`${_n}/tags/${encodeURIComponent("v"+e)}`);if(((a=ht(n))==null?void 0:a.version)===e)return je([n],e);const t=ft(e);return t||je(await Mn(`${_n}?per_page=20`),e)}function J(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{desktop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 21h8m-4-5v5"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',scene:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',code:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/>',agent:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>'}[e]}</svg>`}function xa(e,n){return`
    <main class="studio-page">
      <section class="studio-hero container content-restriction" aria-labelledby="studio-title">
        <p class="studio-eyebrow"><img src="${n("images/ae_logo~dark.svg")}" alt="" width="22" height="22" /> Ada Studio</p>
        <h1 id="studio-title">${i("Your next game.")}<br /><span>${i("Starts here.")}</span></h1>
        <p class="studio-lead">${i("A home for your ideas, scenes, and code.")}<br class="studio-desktop-break" /> ${i("Create with Ada on your desktop, iPad, or phone.")}</p>
        <nav class="studio-platform-links" aria-label="${i("Explore Ada Studio platforms")}">
          <a href="#desktop-ipad">${J("desktop")}<span>${i("Desktop / iPad")}</span>${J("arrow")}</a>
          <a href="#mobile">${J("phone")}<span>${i("Mobile")}</span>${J("arrow")}</a>
        </nav>
        <figure class="studio-hero-media">
          <div class="studio-editor-frame">
            <img src="${n("images/studio/desktop-device.png")}" alt="${i("Ada Studio desktop scene workspace, entity hierarchy, and component inspector in a MacBook frame")}" width="1662" height="848" fetchpriority="high" />
          </div>
          <div class="studio-hero-phone studio-phone-frame">
            <img src="${n("images/studio/mobile-projects-device.png")}" alt="${i("Ada Studio mobile project library with a Medieval Arena preview in an iPhone frame")}" width="851" height="1849" />
          </div>
          <figcaption><span>${i("More room to build. More ways to create.")}</span><span>${i("Powered by Ada")}</span></figcaption>
        </figure>
      </section>

      <section id="desktop-ipad" class="studio-section container content-restriction" aria-labelledby="studio-desktop-title">
        <div class="studio-section-heading">
          <p class="studio-eyebrow">${J("desktop")} ${i("Desktop / iPad")}</p>
          <h2 id="studio-desktop-title">${i("Space for your")}<br /><span>${i("big ideas.")}</span></h2>
          <p>${i("A focused workspace for the whole picture. Shape your scene, find the right file, and keep your code close to the world you’re building.")}</p>
          <div class="studio-actions">
            <a class="studio-button studio-button-primary" href="${e("/download")}">${i("Get Ada Studio")} ${J("arrow")}</a>
            <a class="studio-text-link" href="${Cn}">${i("Get it for iPad")} ${J("arrow")}</a>
          </div>
        </div>
        <div class="studio-workspace-grid">
          <article class="studio-scene-card">
            <div class="studio-card-copy"><span class="studio-feature-icon">${J("scene")}</span><h3>${i("Build a world. Make it yours.")}</h3><p>${i("Work with scenes, entities, and components. Turn a collection of assets into the start of something playable.")}</p></div>
            <div class="studio-scene-art"><img src="${n("images/studio/skeletal-garden.png")}" alt="${i("Skeletal Garden: animated robots, textured props, and a wooded landscape rendered by AdaEngine")}" width="2200" height="1520" loading="lazy" /></div>
            <span class="studio-media-label">${i("Skeletal Garden · Made with Ada")}</span>
          </article>
          <div class="studio-workspace-details">
            <article class="studio-code-card">
              <div class="studio-card-copy"><span class="studio-feature-icon">${J("code")}</span><h3>${i("Your code. Your creative flow.")}</h3><p>${i("Write in Swift and AdaScript. Keep gameplay logic, project files, and tools together.")}</p></div>
              <div class="studio-file-tabs" aria-hidden="true"><span>Player.swift</span><span>game.ada</span></div>
              <pre class="studio-code-sample" aria-label="${i("Swift component example")}"><code><span class="studio-code-purple">@Component</span>
<span class="studio-code-blue">struct</span> Player {
    <span class="studio-code-blue">var</span> speed: <span class="studio-code-mint">Float</span> = <span class="studio-code-peach">240</span>
}</code></pre>
            </article>
            <article class="studio-agent-card"><span class="studio-feature-icon">${J("agent")}</span><div><h3>${i("A little help. A lot of possibility.")}</h3><p>${i("Work with an AI agent inside your project. Explore an idea, ask about code, and shape your next change.")}</p></div></article>
          </div>
        </div>
        <div class="studio-ipad-note">${J("desktop")}<p><strong>${i("A bigger canvas. A familiar workspace.")}</strong> ${i("Desktop and iPad put your project at the center, with room for scenes, code, and the tools around them.")}</p></div>
      </section>

      <section id="mobile" class="studio-section studio-mobile-section container content-restriction" aria-labelledby="studio-mobile-title">
        <div class="studio-mobile-copy">
          <p class="studio-eyebrow">${J("phone")} ${i("Mobile")}</p>
          <h2 id="studio-mobile-title">${i("Small screen.")}<br /><span>${i("Big imagination.")}</span></h2>
          <p class="studio-section-lead">${i("An idea can happen anywhere. Give it a place to grow, right on your phone.")}</p>
          <ol class="studio-mobile-steps">
            <li><span>01</span><div><h3>${i("Start with an idea.")}</h3><p>${i("Describe the game you have in mind. Work with an agent to build it into an Ada project.")}</p></div></li>
            <li><span>02</span><div><h3>${i("Go from build to play.")}</h3><p>${i("Open your game on the same device. Try it, feel it, and find your next idea.")}</p></div></li>
            <li><span>03</span><div><h3>${i("Show what you mean.")}</h3><p>${i("Capture a game frame, mark the part you want to change, and send your feedback to the agent.")}</p></div></li>
          </ol>
          <a class="studio-button studio-button-primary" href="${Cn}">${i("Get Ada for iPhone")} ${J("arrow")}</a>
        </div>
        <figure class="studio-mobile-media">
          <div class="studio-phone-pair">
            <div class="studio-phone-frame studio-phone-build"><img src="${n("images/studio/mobile-build-device.png")}" alt="${i("Ada Studio Mobile Build workspace for Medieval Arena in an iPhone frame")}" width="851" height="1849" loading="lazy" /><span class="studio-phone-caption">${i("Build")}</span></div>
            <div class="studio-phone-frame studio-phone-play"><img src="${n("images/studio/mobile-play-device.png")}" alt="${i("Medieval Arena running in Ada Studio Mobile Play in an iPhone frame")}" width="851" height="1849" loading="lazy" /><span class="studio-phone-caption">${i("Play")}</span></div>
          </div>
          <figcaption>${i("Build and Play in Ada Studio Mobile")}</figcaption>
        </figure>
      </section>

      <section class="studio-final container content-restriction" aria-labelledby="studio-final-title">
        <div class="studio-final-inner">
          <img class="studio-final-logo" src="${n("images/ae_logo~dark.svg")}" alt="" width="64" height="64" loading="lazy" />
          <p class="studio-eyebrow">${i("Make something only you could make.")}</p>
          <h2 id="studio-final-title">${i("An idea is a great start.")}<br />${i("Let’s make it a game.")}</h2>
          <div class="studio-actions">
            <a class="studio-button studio-button-primary" href="${e("/download")}">${i("Get Ada Studio")} ${J("arrow")}</a>
            <a class="studio-button studio-button-secondary" href="${e("/demos")}">${i("Explore Ada demos")} ${J("arrow")}</a>
          </div>
          <a class="studio-source-link" href="https://github.com/AdaEngine/AdaEngine/tree/main/Editor">${i("Explore the editor on GitHub ↗")}</a>
        </div>
      </section>
    </main>
  `}const an=[{id:"lite",name:"Cloud Lite",priceRUB:250,monthlyCredits:250,description:"A little Cloud AI for your first ideas.",action:"Ask about Lite"},{id:"pro",name:"Cloud Pro",priceRUB:500,monthlyCredits:500,description:"Share a playable build. Bring AI into your workflow.",action:"Ask about Pro"},{id:"max",name:"Cloud Max",priceRUB:1e3,monthlyCredits:1e3,description:"More Cloud AI for a busier creative workflow.",action:"Ask about Max"}];function Ge(e,n){return new Intl.NumberFormat(n==="ru"?"ru-RU":"en-US").format(e)}const He={version:"2026-10-24",status:"published",country:"RU",operatorName:"ИП Прусаков Владислав Александрович",operatorAddress:"Россия, Ростовская область, г. Ростов-на-Дону, ул. Борко",privacyEmail:"vp@adaengine.org",registrationDetails:"ИНН 610401298115; ОГРНИП 324619600212291; дата регистрации 27.09.2024; регистрирующий орган — Межрайонная ИФНС России № 26 по Ростовской области"},Je="support@adaengine.org";function bt(e,n){const t=o=>`${n.operatorName}, Российская Федерация. Адрес для обращений: ${n.operatorAddress||"уточняется до запуска"}. Регистрационные сведения: ${n.registrationDetails||He.registrationDetails}. Контакт: ${o}.`,a={terms:{title:"Условия использования Ada Cloud",sections:[{title:"1. Исполнитель и статус редакции",text:t(Je)+" Редакция от 24 октября 2026 года, действует с момента публикации. Открытие регистрации не означает активацию платных функций: возможность покупки и условия конкретного платёжного канала показываются отдельно до оплаты."},{title:"2. Аккаунт, территория и возраст",text:"Первый коммерческий запуск Ada Cloud предназначен для пользователей в Российской Федерации. Запуск для ЕС готовится отдельно. Регистрация допускается с 14 лет. Пользователь обязан законно пользоваться указанным email и размещаемыми материалами, защищать коды входа и сессии. Для сделок пользователей 14–17 лет учитываются требования закона о согласии законного представителя и предусмотренные законом исключения. Способ подтверждения такого согласия для платной подписки должен быть завершён до открытия соответствующего сценария. Наличие банковской карты само по себе не подтверждает необходимую дееспособность."},{title:"3. Возможности Free и Pro",text:"Free включает аккаунт и синхронизацию поддерживаемых переносимых настроек Ada Editor. Pro позволяет временно публиковать готовые web-билды: один активный билд на аккаунт, до пяти начатых загрузок за скользящие 24 часа, включая обновления. Возобновление той же загрузки не считается новой попыткой. ZIP — до 300 МБ; после распаковки — до 600 МБ и 5 000 файлов. Трафик — 10 ГБ за расчётный месяц, без платного превышения; после исчерпания выдача приостанавливается до следующего периода. МБ = 1 000 000 байт, ГБ = 1 000 000 000 байт. Несколько подписок не увеличивают квоты. Хранение проектов, asset store, выплаты авторам и серверный мультиплеер в эти услуги не входят."},{title:"4. Цена и автоматическое продление",text:"Стоимость Pro — 500 рублей за месяц, без пробного периода. Подписка автоматически продлевается с повторным списанием при наличии согласия пользователя. До оплаты показываются итоговая сумма, период, дата следующего списания, платёжный канал и способ управления подпиской. Подпиской, оформленной через App Store, пользователь управляет средствами Apple; доступность покупки зависит от канала и региона."},{title:"5. Отмена и изменение цены",text:"Отключение автопродления прекращает будущие списания, а Pro сохраняется до конца оплаченного периода, если пользователь не запросил возврат с прекращением подписки. Отказ от использования сохранённых платёжных реквизитов должен быть доступен электронно и учитываться при дальнейших списаниях. Удаление аккаунта и управление подпиской — разные действия; при удалении необходимо обеспечить прекращение будущих списаний в соответствующем канале. Оплаченный период не переоценивается. Увеличенная цена для действующей подписки применяется после явного согласия на будущие списания; одно уведомление или молчание не считается согласием. Пожизненная фиксация цены первой волне пользователей не обещается."},{title:"6. Возврат первой покупки",text:"Дополнительно к установленным законом правам пользователь может обратиться за полным возвратом первой покупки Pro в течение семи дней после оплаты, если он не публиковал билды. Обращения принимаются по контактному email исполнителя. Эта добровольная гарантия не означает запрет иных законных возвратов после семи дней или после публикации игры. Порядок обработки возврата через App Store и выбранного веб-провайдера CloudPayments с расчётами через Т-Банк должен быть раскрыт до открытия платежей."},{title:"7. Возврат при сбое услуги",text:"При сбое услуги пользователь может обратиться в поддержку за возвратом 500 рублей за оплаченный месяц Pro. Это денежный возврат, а не восстановление лимита загрузок. После подтверждённого успешного возврата Pro по возвращённой подписке прекращается и её автопродление отключается; остаток периода по ней не сохраняется. Само обращение или неуспешный возврат не прекращают доступ. Независимая действующая подписка другого канала продолжает учитываться. Для обращения укажите аккаунт, идентификатор покупки и описание проблемы; не отправляйте OTP, пароли или данные карты. Критерии сбоя и процедура обработки по платёжным каналам уточняются до запуска. Эти условия не ограничивают обязательные права на возврат, уменьшение цены и иные предусмотренные законом средства защиты."},{title:"8. Публикации и окончание доступа",text:"Секретная ссылка работает 48 часов, публикация в публичном каталоге — 96 часов с момента успешной проверки и публикации. Любой получивший секретную ссылку может открыть игру без регистрации. Обновление атомарно заменяет проверенный билд, сохраняя ссылку и срок; неуспешное обновление сохраняет прежнюю версию. Смена режима создаёт новую публикацию с отключением прежней. После окончания Pro новые публикации запрещены, существующий билд доживает свой срок, если не удалён, не отозван или не заблокирован. Срок продолжает идти при исчерпании трафика. После истечения доступ закрывается, файлы удаляются фоновой задачей; страница каталога может оставаться с отметкой об окончании тестирования. Сервис не заменяет резервное копирование проекта и не может отозвать файлы, уже скачанные посетителем."},{title:"9. Права автора и продвижение",text:"Все принадлежащие пользователю права на созданные им игры, исходный код и иные материалы сохраняются за пользователем. Размещение игры в Ada Cloud не передаёт оператору исключительные права и не даёт ему права самостоятельно продавать игру. Права третьих лиц на использованные в игре компоненты сохраняются за их правообладателями. Для работы выбранных функций пользователь в пределах своих прав предоставляет оператору неисключительную безвозмездную лицензию на воспроизведение, хранение, техническую обработку и доведение загруженных материалов до посетителей в соответствии с выбранным режимом доступа. Территория технической лицензии — весь мир, срок — период хранения и предоставления доступа к материалам по условиям сервиса; удаление из резервных копий описано отдельно в Политике. Частные проекты и секретные билды не становятся публичными автоматически. Для продвижения Ada допускается использование названия, обложки и скриншотов, которые пользователь сам разместил публично в каталоге. Это не разрешает использовать исходный код игры или раскрывать частные материалы. Рекламная лицензия действует, пока материалы публично размещены пользователем в каталоге. После их удаления оператор прекращает новое рекламное использование; ранее размещённые рекламные копии на подконтрольных оператору ресурсах удаляются по обращению правообладателя, если закон не требует иного. Принятие условий не заменяет отдельное согласие на распространение персональных данных, когда оно требуется."},{title:"9.1. Ассеты и лицензии",text:"Пользователь вправе размещать ассеты — модели, текстуры, изображения, музыку, звуки, шрифты, код и другие материалы — только при наличии необходимых прав. Если ассет принадлежит третьему лицу, его лицензия или иное разрешение правообладателя должны допускать выбранные способы использования: включение в игру, публичный показ, распространение, изменение или коммерческое использование, когда такие действия выполняются. Разрешение использовать ассет внутри игры само по себе не означает права выкладывать его исходные файлы отдельно, распространять или продавать их через Store. При отдельной публикации ассета пользователь указывает применимую лицензию и предоставляет права только в допустимых ею пределах; права получателя определяются этой лицензией. Необходимо сохранять требуемые указания авторства, уведомления об авторских правах, тексты лицензий и выполнять иные условия правообладателя. Размещение в Ada не отменяет ограничений исходной лицензии и не позволяет выдать чужой ассет за собственный. По запросу в связи с обоснованной жалобой пользователь предоставляет подтверждение необходимых прав; доступ к спорным материалам может быть временно ограничен на период проверки."},{title:"10. Правила, жалобы и блокировка",text:"Запрещены незаконные материалы, вредоносные сборки, нарушение чужих прав, мошенничество и обход ограничений сервиса. Не размещайте чужие персональные данные без надлежащего основания. Оператор вправе без предварительного уведомления ограничить доступ к отдельным материалам или функциям либо заблокировать аккаунт при нарушении закона или условий, угрозе безопасности, а также в случаях, предусмотренных законом. При наличии обоснованных признаков нарушения доступ к затронутым материалам или функциям может быть временно ограничен на период проверки; мера должна соответствовать характеру и масштабу риска. Оператор может не раскрывать технические методы обнаружения нарушений, конфиденциальные сведения и персональные данные других лиц, если их раскрытие создаёт риск для безопасности или нарушает закон либо права третьих лиц; это не отменяет предоставления информации, обязательной по закону. Направить жалобу или запросить пересмотр ограничения можно через поддержку. Блокировка не передаёт оператору права на игры и ассеты пользователя и не лишает пользователя обязательных прав на возврат, возмещение и иные способы защиты. Ограничение доступа само по себе не означает отмены автопродления подписки; договор и платежи урегулируются отдельно в установленном законом порядке."},{title:"11. Удаление аккаунта и неактивность",text:"Пользователь может запросить удаление аккаунта и связанных данных, включая билды. Обязательные по закону записи рассматриваются отдельно в Политике обработки персональных данных. Установлена политика удаления после шести месяцев неактивности; аккаунты с действующей подпиской, включая остаток оплаченного периода после отключения продления, сохраняются. До удаления за неактивность необходимо отправить предупреждение по email. Автоматическое удаление за неактивность пока не включено: механизм уведомлений и точное определение активности готовятся. Это не препятствует удалению по явному запросу владельца."},{title:"12. Данные, изменения и обращения",text:"Обработка данных описана в отдельной Политике. Принятие условий не включает рекламную рассылку или необязательную аналитику. Новая редакция имеет отдельную версию; существенные изменения согласуются в необходимых законом случаях. Публикация новой редакции сама по себе не даёт права односторонне ухудшать заключённый договор. Применяется законодательство РФ с сохранением обязательных прав пользователя. Обращение в поддержку не является обязательной досудебной процедурой, если закон её не требует."}]},privacy:{title:"Политика обработки персональных данных",sections:[{title:"1. Оператор и статус",text:t(n.privacyEmail)+" Редакция от 24 октября 2026 года, действует с момента публикации. Функции, ещё не включённые в сервисе, и меры в процессе настройки отмечены отдельно."},{title:"2. Какие данные используются",text:"Для аккаунта — email, внутренний идентификатор, имя, идентификаторы выбранных провайдеров входа и сведения о принятии условий. Для синхронизации настроек — разрешённые переносимые настройки Ada Editor. При включённом Ada Studio Web отдельно сохраняются загруженные пользователем частные проекты: исходные файлы, ресурсы, история изменений и сообщения проекта. Частные проекты не становятся публичными от одного сохранения; публикация выполняется отдельно. Ключи AI-провайдеров и локальные пути компьютера не относятся к переносимым настройкам; не загружайте секреты в файлы или сообщения проекта. Для подписки — идентификаторы транзакций, сумма, валюта, статус и сроки; банковскую карту обрабатывает платёжный провайдер. Для публикаций — билды, страницы, обложки, скриншоты, теги, лайки и жалобы. Для обращений — содержание запроса и необходимые сведения о его обработке."},{title:"3. Цели и основания",text:"Данные, необходимые для запрошенных функций, обрабатываются для заключения и исполнения договора; обязательные записи — для соблюдения применимого закона. Защита аккаунтов и сервиса требует соразмерных мер и соответствующего правового основания. Если для отдельной цели необходимо согласие, оно запрашивается отдельно и конкретно. Ознакомление с политикой не является общим согласием на любые действия. Необязательные маркетинговые рассылки и рекламная аналитика Cloud не включаются принятием условий."},{title:"4. IP и региональная доступность",text:"IP используется для защиты от злоупотреблений и определения страны подключения при региональном запуске. Региональный механизм использует локальную GeoIP-базу; он не требует передачи IP стороннему GeoIP API. Страна подключения не подтверждает гражданство или постоянное проживание. Ограничитель OTP использует псевдонимизированные ключи, технические журналы могут содержать сетевые метаданные. Конкретного поставщика GeoIP-базы и условия её использования необходимо раскрыть перед вводом механизма в production."},{title:"5. Сроки хранения",text:"Принятая политика предусматривает хранение технических журналов в течение одного месяца, резервных копий — двух месяцев. Соответствие настроек этим срокам ещё проверяется; до завершения проверки эти сроки являются целевыми и не заявляются как уже внедрённые. Аккаунт и настройки хранятся до удаления; удаление за шесть месяцев неактивности предусматривает предварительное письмо и исключение для действующей подписки. До готовности уведомлений автоматическое удаление за неактивность не включается. Краткоживущие записи входа и защиты очищаются после окончания их технической необходимости. Доступ к билдам ограничен 48/96 часами; целевой срок физической очистки после истечения — 15 минут при исправной инфраструктуре."},{title:"6. Удаление и резервные копии",text:"При удалении аккаунта удаляются связанные пользовательские данные, включая настройки, публикации и билды. Для резервных копий необходимо обеспечить истечение установленного срока и исключить повторное появление удалённых данных при восстановлении; процедура ещё подлежит проверке до запуска. Финансовые документы и минимальные записи, необходимые для исполнения законных обязанностей или защиты прав, могут иметь отдельное основание хранения. Их категории, сроки и основания должны быть определены и раскрыты до открытия платежей. Удаление аккаунта не означает обещания немедленно уничтожить любые обязательные по закону документы."},{title:"7. Хостинг и получатели",text:"По подтверждению оператора VPS размещён в России; название поставщика и договорные условия обработки ещё уточняются. Объектное хранилище первой конфигурации находится на этом VPS, отдельный внешний S3-провайдер не выбран. Контакт support@adaengine.org работает, но production-транспорт автоматических писем пока не настроен. Заявление на подключение веб-платежей предусматривает CloudPayments и расчёты через Т-Банк. Само заявление не подтверждает активацию эквайринга; состав передаваемых данных и договорные условия должны быть уточнены до начала обработки платежей. Эти сведения не подтверждают сами по себе выполнение всех требований локализации и уведомления Роскомнадзора. До запуска должен быть завершён перечень обработчиков, целей, стран и оснований передачи."},{title:"8. Публичность и иностранные сервисы",text:"Страница публичного каталога, имя автора и опубликованные материалы доступны посетителям; обложки, скриншоты и название могут использоваться для продвижения Ada в пределах условий. Секретная ссылка доступна любому, кому она передана, но не становится публичной рекламной публикацией. Выбранные пользователем Apple/Google и App Store могут задействовать иностранных получателей. Их состав, страны, основания и условия трансграничной передачи проверяются до включения соответствующих интеграций. Первый запуск для РФ сам по себе не исключает применимость иностранного законодательства."},{title:"9. Cookies и устройства",text:"Cloud использует защищённые cookies сессии и обновления токена, sessionStorage для незавершённого входа и PKCE, локальную очередь синхронизации Ada Editor. Эти данные нужны для выбранных функций. Кнопки и шрифт Google размещены на нашем сайте; переход к провайдеру происходит после нажатия кнопки. Основной сайт может получать сведения о релизах через GitHub; фактический перечень сетевых получателей проверяется перед запуском. Отдельное разрешение на необязательную аналитику не подменяется согласием на условия."},{title:"10. Права и контакт",text:`Через аккаунт можно изменить имя, отозвать сессии и запросить удаление. На ${Je} можно направить запрос о данных, исправлении, удалении, прекращении обработки или отзыве отдельного согласия. Для защиты аккаунта может потребоваться соразмерное подтверждение личности; не отправляйте пароль, OTP или данные карты. Обращения рассматриваются в применимые законные сроки. Сохраняется право обратиться в Роскомнадзор, а при применимости GDPR — в соответствующий надзорный орган. Для пользователей 14–17 лет отдельно учитываются права законных представителей и основания обработки.`}]},gdpr:{title:"Права пользователей по GDPR",sections:[{title:"Область применения",text:"Первый коммерческий запуск предназначен для РФ; запуск для ЕС/ЕЭЗ пока не объявлен. Местонахождение оператора в РФ и региональные ограничения сами по себе не исключают GDPR. Его применимость необходимо оценить по статье 3, включая предложение товаров или услуг людям в ЕС/ЕЭЗ и мониторинг их поведения. Этот раздел применяется там, где действует GDPR, и не является сертификатом соответствия."},{title:"Прозрачность и основания",text:"Статьи 12–14 предусматривают раскрытие оператора, целей, оснований, получателей, сроков и прав. Для необходимых функций возможна статья 6(1)(b); для законной обязанности — 6(1)(c); законный интерес требует отдельной оценки по 6(1)(f). Договор не превращает любую обработку в необходимую, а ознакомление с политикой не является согласием на произвольные цели."},{title:"Права пользователя",text:"В применимых пределах можно запросить доступ и копию данных, исправление, удаление, ограничение, переносимость, возразить против обработки и отозвать ранее данное согласие. Общий срок ответа по GDPR — один месяц с предусмотренными законом условиями продления. Автоматическое решение с правовыми или сопоставимыми существенными последствиями не является заявленной функцией этого сервиса. Право на жалобу в компетентный надзорный орган сохраняется."},{title:"Передачи и организационные меры",text:"До запуска требуется определить отношения с обработчиками, договорные меры по статье 28, условия международных передач по главе V, сроки хранения и порядок реагирования на инциденты. При применимости GDPR отдельно оцениваются необходимость представителя в ЕС по статье 27, DPO и иные требования. Ни SCC, ни представитель, ни выбранная страна хранения пока не заявлены как уже оформленные."},{title:"Контакт и язык",text:`Оператор: ${n.operatorName}. Контакт: ${Je}. Контактный ящик подтверждён оператором.`}]}};return a.details={title:"Реквизиты и контакты",sections:[{title:"Исполнитель и оператор персональных данных",text:n.operatorName},{title:"Регистрационные сведения",text:n.registrationDetails||He.registrationDetails},{title:"Адрес для обращений",text:n.operatorAddress||He.operatorAddress},{title:"Поддержка, подписка и возвраты",text:Je},{title:"Вопросы обработки персональных данных",text:n.privacyEmail},{title:"Оплата",text:"Цены указаны в российских рублях. Для веб-платежей выбран CloudPayments с расчётами через АО «ТБанк». Приём веб-платежей подключается; до его открытия сайт не принимает оплату. При оплате через App Store действуют доступные пользователю способы оплаты Apple."}]},a.offer={title:"Публичная оферта Ada Cloud",sections:[{title:"Предложение заключить договор",text:`${n.operatorName} предлагает заключить договор на предоставление доступа к платным тарифам Ada Cloud на приведённых ниже условиях. Оферта адресована пользователям в Российской Федерации. Акцепт оферты — успешная оплата выбранной подписки после ознакомления с офертой и её принятия. До открытия оплаты договор на платную подписку через сайт не заключается и средства не списываются. Регистрация бесплатного аккаунта сама по себе не является покупкой подписки. Условия использования ниже составляют часть оферты; обработка персональных данных описана в отдельной Политике. Редакция оферты от 29 октября 2026 года.`},{title:"Тарифы Lite, Pro и Max",text:an.map(o=>`${o.name} — ${Ge(o.priceRUB,"ru")} рублей за месяц, ${Ge(o.monthlyCredits,"ru")} ИИ-кредитов за расчётный месяц на аккаунт.`).join(" ")+" Лимиты публикаций одинаковы для всех платных тарифов и приведены ниже в условиях Pro. На Lite и Max распространяются те же общие условия продления, отмены, возврата первой покупки и окончания доступа, что и на Pro. При сбое услуги возврат за оплаченный месяц определяется стоимостью выбранного тарифа: 250, 500 или 1 000 рублей соответственно. Отдельные платные ИИ-подписки и автоматическая оплата превышения лимита в эти тарифы не входят. Доступность покупки через конкретный канал показывается отдельно; перечень тарифов на сайте сам по себе не означает доступность всех тарифов в App Store."},{title:"ИИ-функции платных тарифов",text:"В каждый платный тариф входит указанный выше общий месячный лимит ИИ-кредитов для поддерживаемых ИИ-функций Ada Studio. Лимит общий для клиентов и устройств пользователя. Доступные инструменты и расход кредитов отображаются в Studio; объём результата зависит от выбранной операции. ИИ-кредиты являются внутренней единицей учёта использования сервиса, а не денежными средствами."},...a.terms.sections]},a[e]??a.privacy}const ye=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function yt(e,n){return`<nav class="commercial-legal-links" aria-label="${i("Legal information",n)}">${[["/legal/offer","Public offer"],["/legal/privacy","Privacy Policy"],["/legal/details","Business details"],["/legal/terms","Terms of Use"]].map(([t,a])=>`<a href="${ye(e(t))}">${i(a,n)}</a>`).join("")}</nav>`}function Ta(e,n){const t=s=>i(s,n),a=s=>`<ul class="pricing-features">${s.map(r=>`<li><span aria-hidden="true">✓</span>${t(r)}</li>`).join("")}</ul>`,o=an.map(s=>`${s.name} — ${Ge(s.priceRUB,n)} ₽`).join(", "),c=[["What am I paying for?","Ada Engine is free and open source. Lite, Pro and Max are subscriptions to Ada Cloud services with different monthly AI credit allowances. Publishing limits are the same across all paid plans. Your games and assets remain yours."],["How does billing work?",`${o}. ${t("Prices are per month, with no trial period. Automatic renewal requires your consent. The total, billing period and next charge date are shown before payment.")}`],["Can I cancel my subscription?","You can turn off renewal and keep your paid plan until the end of the paid period. For subscriptions purchased in the App Store, manage renewal through Apple. For web subscriptions, contact support@adaengine.org."],["How do refunds work?","You may request a full refund of your first paid Cloud subscription within seven days if you have not published builds. This extra guarantee does not limit your statutory rights. Contact support@adaengine.org with your account and purchase ID; never send card details."],["What happens when I reach a limit?","There are no automatic overage charges. Publishing traffic pauses when the monthly allowance runs out. Publication time limits continue to run."]];return`<main class="page-shell commercial-page pricing-page">
    <div class="container content-restriction">
      <header class="pricing-hero">
        <p class="commercial-eyebrow">${t("Ada Cloud · Pricing")}</p>
        <h1>${t("Create for free.")}<br><span>${t("Go further with Cloud.")}</span></h1>
        <p class="commercial-lead">${t("The engine is free and open source. Choose a Cloud plan to share playable builds and use Cloud AI in Ada Studio.")}</p>
        <span class="pricing-period">${t("Monthly billing · Prices in RUB")}</span>
      </header>
      <div class="pricing-grid">
        <section class="pricing-card pricing-card-free" aria-labelledby="free-title">
          <h2 id="free-title">Free</h2>
          <p class="pricing-description">${t("Everything you need to start making your game.")}</p>
          <p class="pricing-price">0 ₽ <span>${t("forever")}</span></p>
          <p class="pricing-caption">${t("No subscription required")}</p>
          <a class="pricing-action" href="${ye(e("/download"))}">${t("Download Ada")}</a>
          ${a(["Free and open-source Ada Engine","Create games locally with Ada tools","An Ada account and supported editor settings sync","Your games, code and assets remain yours"])}
        </section>
        ${an.map(s=>`<section class="pricing-card pricing-card-${s.id}" aria-labelledby="${s.id}-title" data-plan="${s.id}">
          <h2 id="${s.id}-title">${s.name}</h2>
          <p class="pricing-description">${t(s.description)}</p>
          <p class="pricing-price">${Ge(s.priceRUB,n)} ₽ <span>${t("/ month")}</span></p>
          <p class="pricing-caption">${t("One account · Monthly subscription")}</p>
          <div class="pricing-credit"><strong>${Ge(s.monthlyCredits,n)}</strong><span>${t("AI credits each month")}<small>${t("Shared across your Studio clients and devices")}</small></span></div>
          <a class="pricing-action${s.id==="pro"?" pricing-action-primary":""}" href="mailto:support@adaengine.org">${t(s.action)}</a>
          ${a(["Everything in Free","Cloud AI within your monthly credit allowance; available tools are shown in Studio","Web build publishing with the limits below"])}
        </section>`).join("")}
      </div>
      <p class="pricing-availability pricing-payment-status">${t("Web payments are being connected. No online purchase is available yet.")}</p>
      <section class="pricing-publishing" aria-labelledby="publishing-title"><div><p class="commercial-eyebrow">${t("Lite · Pro · Max")}</p><h2 id="publishing-title">${t("Publishing included in every paid plan")}</h2><p>${t("Choose your AI allowance. The same publishing limits apply to Lite, Pro and Max.")}</p></div>${a(["One active web build per account","Up to 5 upload attempts per rolling 24 hours","Up to 300 MB per ZIP; 600 MB and 5,000 files unpacked","10 GB of publishing traffic per billing month","48-hour unlisted links or 96-hour public playtests"])}</section>
      <section class="pricing-included" aria-labelledby="pricing-ownership"><span aria-hidden="true">↗</span><div><h2 id="pricing-ownership">${t("Your work stays yours.")}</h2><p>${t("Publishing with Ada Cloud does not transfer ownership of your games, libraries or assets. Third-party licenses still apply.")}</p></div><a href="${ye(e("/legal/offer"))}">${t("Read the public offer")} ↗</a></section>
      <section class="pricing-faq" aria-labelledby="pricing-questions"><h2 id="pricing-questions">${t("A few things to know")}</h2><div>${c.map(([s,r])=>`<details><summary>${t(s)}</summary><p>${t(r)}</p></details>`).join("")}</div></section>
      <div class="commercial-contact"><p>${t("Questions about billing or your account?")} <a href="mailto:support@adaengine.org">support@adaengine.org</a></p>${yt(e,n)}</div>
    </div>
  </main>`}function Ia(e,n,t){const a=bt(e,He);return`<main class="page-shell commercial-page legal-page"><div class="container content-restriction">
    <header class="legal-hero"><a class="commercial-eyebrow" href="${ye(n("/pricing"))}">← ${i("Pricing",t)}</a><h1 lang="ru">${ye(a.title)}</h1>${t==="en"?'<p class="commercial-lead">These documents are provided in Russian for services offered in Russia.</p>':""}</header>
    ${yt(n,t)}
    <article class="public-legal-document" lang="ru">${a.sections.map(o=>`<section><h2>${ye(o.title)}</h2><p>${ye(o.text).replace(/\b(?:support|vp)@adaengine\.org\b/g,c=>`<a href="mailto:${c}">${c}</a>`)}</p></section>`).join("")}</article>
    <div class="commercial-contact"><a href="mailto:support@adaengine.org">support@adaengine.org</a> · <a href="${ye(n("/pricing"))}">${i("Pricing",t)}</a></div>
  </div></main>`}function Ca(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function wt(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw new Error("map is read-only")}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw new Error("set is read-only")}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(n=>{const t=e[n],a=typeof t;(a==="object"||a==="function")&&!Object.isFrozen(t)&&wt(t)}),e}class zn{constructor(n){n.data===void 0&&(n.data={}),this.data=n.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}}function vt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function we(e,...n){const t=Object.create(null);for(const a in e)t[a]=e[a];return n.forEach(function(a){for(const o in a)t[o]=a[o]}),t}const _a="</span>",Vn=e=>!!e.scope,Ma=(e,{prefix:n})=>{if(e.startsWith("language:"))return e.replace("language:","language-");if(e.includes(".")){const t=e.split(".");return[`${n}${t.shift()}`,...t.map((a,o)=>`${a}${"_".repeat(o+1)}`)].join(" ")}return`${n}${e}`};class Ra{constructor(n,t){this.buffer="",this.classPrefix=t.classPrefix,n.walk(this)}addText(n){this.buffer+=vt(n)}openNode(n){if(!Vn(n))return;const t=Ma(n.scope,{prefix:this.classPrefix});this.span(t)}closeNode(n){Vn(n)&&(this.buffer+=_a)}value(){return this.buffer}span(n){this.buffer+=`<span class="${n}">`}}const Kn=(e={})=>{const n={children:[]};return Object.assign(n,e),n};class Dn{constructor(){this.rootNode=Kn(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(n){this.top.children.push(n)}openNode(n){const t=Kn({scope:n});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(n){return this.constructor._walk(n,this.rootNode)}static _walk(n,t){return typeof t=="string"?n.addText(t):t.children&&(n.openNode(t),t.children.forEach(a=>this._walk(n,a)),n.closeNode(t)),n}static _collapse(n){typeof n!="string"&&n.children&&(n.children.every(t=>typeof t=="string")?n.children=[n.children.join("")]:n.children.forEach(t=>{Dn._collapse(t)}))}}class Pa extends Dn{constructor(n){super(),this.options=n}addText(n){n!==""&&this.add(n)}startScope(n){this.openNode(n)}endScope(){this.closeNode()}__addSublanguage(n,t){const a=n.root;t&&(a.scope=`language:${t}`),this.add(a)}toHTML(){return new Ra(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}}function We(e){return e?typeof e=="string"?e:e.source:null}function At(e){return Te("(?=",e,")")}function La(e){return Te("(?:",e,")*")}function Na(e){return Te("(?:",e,")?")}function Te(...e){return e.map(t=>We(t)).join("")}function Oa(e){const n=e[e.length-1];return typeof n=="object"&&n.constructor===Object?(e.splice(e.length-1,1),n):{}}function Bn(...e){return"("+(Oa(e).capture?"":"?:")+e.map(a=>We(a)).join("|")+")"}function St(e){return new RegExp(e.toString()+"|").exec("").length-1}function Da(e,n){const t=e&&e.exec(n);return t&&t.index===0}const Ba=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function Un(e,{joinWith:n}){let t=0;return e.map(a=>{t+=1;const o=t;let c=We(a),s="";for(;c.length>0;){const r=Ba.exec(c);if(!r){s+=c;break}s+=c.substring(0,r.index),c=c.substring(r.index+r[0].length),r[0][0]==="\\"&&r[1]?s+="\\"+String(Number(r[1])+o):(s+=r[0],r[0]==="("&&t++)}return s}).map(a=>`(${a})`).join(n)}const Ua=/\b\B/,Et="[a-zA-Z]\\w*",Fn="[a-zA-Z_]\\w*",kt="\\b\\d+(\\.\\d+)?",$t="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",xt="\\b(0b[01]+)",Fa="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",Ga=(e={})=>{const n=/^#![ ]*\//;return e.binary&&(e.begin=Te(n,/.*\b/,e.binary,/\b.*/)),we({scope:"meta",begin:n,end:/$/,relevance:0,"on:begin":(t,a)=>{t.index!==0&&a.ignoreMatch()}},e)},qe={begin:"\\\\[\\s\\S]",relevance:0},Ha={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[qe]},ja={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[qe]},Wa={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},dn=function(e,n,t={}){const a=we({scope:"comment",begin:e,end:n,contains:[]},t);a.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});const o=Bn("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return a.contains.push({begin:Te(/[ ]+/,"(",o,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),a},qa=dn("//","$"),za=dn("/\\*","\\*/"),Va=dn("#","$"),Ka={scope:"number",begin:kt,relevance:0},Za={scope:"number",begin:$t,relevance:0},Ya={scope:"number",begin:xt,relevance:0},Xa={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[qe,{begin:/\[/,end:/\]/,relevance:0,contains:[qe]}]},Ja={scope:"title",begin:Et,relevance:0},Qa={scope:"title",begin:Fn,relevance:0},ei={begin:"\\.\\s*"+Fn,relevance:0},ni=function(e){return Object.assign(e,{"on:begin":(n,t)=>{t.data._beginMatch=n[1]},"on:end":(n,t)=>{t.data._beginMatch!==n[1]&&t.ignoreMatch()}})};var Qe=Object.freeze({__proto__:null,APOS_STRING_MODE:Ha,BACKSLASH_ESCAPE:qe,BINARY_NUMBER_MODE:Ya,BINARY_NUMBER_RE:xt,COMMENT:dn,C_BLOCK_COMMENT_MODE:za,C_LINE_COMMENT_MODE:qa,C_NUMBER_MODE:Za,C_NUMBER_RE:$t,END_SAME_AS_BEGIN:ni,HASH_COMMENT_MODE:Va,IDENT_RE:Et,MATCH_NOTHING_RE:Ua,METHOD_GUARD:ei,NUMBER_MODE:Ka,NUMBER_RE:kt,PHRASAL_WORDS_MODE:Wa,QUOTE_STRING_MODE:ja,REGEXP_MODE:Xa,RE_STARTERS_RE:Fa,SHEBANG:Ga,TITLE_MODE:Ja,UNDERSCORE_IDENT_RE:Fn,UNDERSCORE_TITLE_MODE:Qa});function ti(e,n){e.input[e.index-1]==="."&&n.ignoreMatch()}function ai(e,n){e.className!==void 0&&(e.scope=e.className,delete e.className)}function ii(e,n){n&&e.beginKeywords&&(e.begin="\\b("+e.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",e.__beforeBegin=ti,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function si(e,n){Array.isArray(e.illegal)&&(e.illegal=Bn(...e.illegal))}function oi(e,n){if(e.match){if(e.begin||e.end)throw new Error("begin & end are not supported with match");e.begin=e.match,delete e.match}}function ri(e,n){e.relevance===void 0&&(e.relevance=1)}const ci=(e,n)=>{if(!e.beforeMatch)return;if(e.starts)throw new Error("beforeMatch cannot be used with starts");const t=Object.assign({},e);Object.keys(e).forEach(a=>{delete e[a]}),e.keywords=t.keywords,e.begin=Te(t.beforeMatch,At(t.begin)),e.starts={relevance:0,contains:[Object.assign(t,{endsParent:!0})]},e.relevance=0,delete t.beforeMatch},li=["of","and","for","in","not","or","if","then","parent","list","value"],di="keyword";function Tt(e,n,t=di){const a=Object.create(null);return typeof e=="string"?o(t,e.split(" ")):Array.isArray(e)?o(t,e):Object.keys(e).forEach(function(c){Object.assign(a,Tt(e[c],n,c))}),a;function o(c,s){n&&(s=s.map(r=>r.toLowerCase())),s.forEach(function(r){const l=r.split("|");a[l[0]]=[c,ui(l[0],l[1])]})}}function ui(e,n){return n?Number(n):pi(e)?0:1}function pi(e){return li.includes(e.toLowerCase())}const Zn={},$e=e=>{console.error(e)},Yn=(e,...n)=>{console.log(`WARN: ${e}`,...n)},_e=(e,n)=>{Zn[`${e}/${n}`]||(console.log(`Deprecated as of ${e}. ${n}`),Zn[`${e}/${n}`]=!0)},sn=new Error;function It(e,n,{key:t}){let a=0;const o=e[t],c={},s={};for(let r=1;r<=n.length;r++)s[r+a]=o[r],c[r+a]=!0,a+=St(n[r-1]);e[t]=s,e[t]._emit=c,e[t]._multi=!0}function hi(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw $e("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),sn;if(typeof e.beginScope!="object"||e.beginScope===null)throw $e("beginScope must be object"),sn;It(e,e.begin,{key:"beginScope"}),e.begin=Un(e.begin,{joinWith:""})}}function gi(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw $e("skip, excludeEnd, returnEnd not compatible with endScope: {}"),sn;if(typeof e.endScope!="object"||e.endScope===null)throw $e("endScope must be object"),sn;It(e,e.end,{key:"endScope"}),e.end=Un(e.end,{joinWith:""})}}function mi(e){e.scope&&typeof e.scope=="object"&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function fi(e){mi(e),typeof e.beginScope=="string"&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope=="string"&&(e.endScope={_wrap:e.endScope}),hi(e),gi(e)}function bi(e){function n(s,r){return new RegExp(We(s),"m"+(e.case_insensitive?"i":"")+(e.unicodeRegex?"u":"")+(r?"g":""))}class t{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(r,l){l.position=this.position++,this.matchIndexes[this.matchAt]=l,this.regexes.push([l,r]),this.matchAt+=St(r)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);const r=this.regexes.map(l=>l[1]);this.matcherRe=n(Un(r,{joinWith:"|"}),!0),this.lastIndex=0}exec(r){this.matcherRe.lastIndex=this.lastIndex;const l=this.matcherRe.exec(r);if(!l)return null;const d=l.findIndex((h,y)=>y>0&&h!==void 0),p=this.matchIndexes[d];return l.splice(0,d),Object.assign(l,p)}}class a{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(r){if(this.multiRegexes[r])return this.multiRegexes[r];const l=new t;return this.rules.slice(r).forEach(([d,p])=>l.addRule(d,p)),l.compile(),this.multiRegexes[r]=l,l}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(r,l){this.rules.push([r,l]),l.type==="begin"&&this.count++}exec(r){const l=this.getMatcher(this.regexIndex);l.lastIndex=this.lastIndex;let d=l.exec(r);if(this.resumingScanAtSamePosition()&&!(d&&d.index===this.lastIndex)){const p=this.getMatcher(0);p.lastIndex=this.lastIndex+1,d=p.exec(r)}return d&&(this.regexIndex+=d.position+1,this.regexIndex===this.count&&this.considerAll()),d}}function o(s){const r=new a;return s.contains.forEach(l=>r.addRule(l.begin,{rule:l,type:"begin"})),s.terminatorEnd&&r.addRule(s.terminatorEnd,{type:"end"}),s.illegal&&r.addRule(s.illegal,{type:"illegal"}),r}function c(s,r){const l=s;if(s.isCompiled)return l;[ai,oi,fi,ci].forEach(p=>p(s,r)),e.compilerExtensions.forEach(p=>p(s,r)),s.__beforeBegin=null,[ii,si,ri].forEach(p=>p(s,r)),s.isCompiled=!0;let d=null;return typeof s.keywords=="object"&&s.keywords.$pattern&&(s.keywords=Object.assign({},s.keywords),d=s.keywords.$pattern,delete s.keywords.$pattern),d=d||/\w+/,s.keywords&&(s.keywords=Tt(s.keywords,e.case_insensitive)),l.keywordPatternRe=n(d,!0),r&&(s.begin||(s.begin=/\B|\b/),l.beginRe=n(l.begin),!s.end&&!s.endsWithParent&&(s.end=/\B|\b/),s.end&&(l.endRe=n(l.end)),l.terminatorEnd=We(l.end)||"",s.endsWithParent&&r.terminatorEnd&&(l.terminatorEnd+=(s.end?"|":"")+r.terminatorEnd)),s.illegal&&(l.illegalRe=n(s.illegal)),s.contains||(s.contains=[]),s.contains=[].concat(...s.contains.map(function(p){return yi(p==="self"?s:p)})),s.contains.forEach(function(p){c(p,l)}),s.starts&&c(s.starts,r),l.matcher=o(l),l}if(e.compilerExtensions||(e.compilerExtensions=[]),e.contains&&e.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=we(e.classNameAliases||{}),c(e)}function Ct(e){return e?e.endsWithParent||Ct(e.starts):!1}function yi(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(n){return we(e,{variants:null},n)})),e.cachedVariants?e.cachedVariants:Ct(e)?we(e,{starts:e.starts?we(e.starts):null}):Object.isFrozen(e)?we(e):e}var wi="11.11.1";class vi extends Error{constructor(n,t){super(n),this.name="HTMLInjectionError",this.html=t}}const vn=vt,Xn=we,Jn=Symbol("nomatch"),Ai=7,_t=function(e){const n=Object.create(null),t=Object.create(null),a=[];let o=!0;const c="Could not find the language '{}', did you forget to load/include a language module?",s={disableAutodetect:!0,name:"Plain text",contains:[]};let r={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:Pa};function l(u){return r.noHighlightRe.test(u)}function d(u){let b=u.className+" ";b+=u.parentNode?u.parentNode.className:"";const f=r.languageDetectRe.exec(b);if(f){const x=H(f[1]);return x||(Yn(c.replace("{}",f[1])),Yn("Falling back to no-highlight mode for this block.",u)),x?f[1]:"no-highlight"}return b.split(/\s+/).find(x=>l(x)||H(x))}function p(u,b,f){let x="",C="";typeof b=="object"?(x=u,f=b.ignoreIllegals,C=b.language):(_e("10.7.0","highlight(lang, code, ...args) has been deprecated."),_e("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),C=u,x=b),f===void 0&&(f=!0);const D={code:x,language:C};re("before:highlight",D);const G=D.result?D.result:h(D.language,D.code,f);return G.code=D.code,re("after:highlight",G),G}function h(u,b,f,x){const C=Object.create(null);function D(g,w){return g.keywords[w]}function G(){if(!E.keywords){V.addText(B);return}let g=0;E.keywordPatternRe.lastIndex=0;let w=E.keywordPatternRe.exec(B),I="";for(;w;){I+=B.substring(g,w.index);const M=oe.case_insensitive?w[0].toLowerCase():w[0],K=D(E,M);if(K){const[pe,sa]=K;if(V.addText(I),I="",C[M]=(C[M]||0)+1,C[M]<=Ai&&(Xe+=sa),pe.startsWith("_"))I+=w[0];else{const oa=oe.classNameAliases[pe]||pe;ae(w[0],oa)}}else I+=w[0];g=E.keywordPatternRe.lastIndex,w=E.keywordPatternRe.exec(B)}I+=B.substring(g),V.addText(I)}function se(){if(B==="")return;let g=null;if(typeof E.subLanguage=="string"){if(!n[E.subLanguage]){V.addText(B);return}g=h(E.subLanguage,B,!0,Ye[E.subLanguage]),Ye[E.subLanguage]=g._top}else g=A(B,E.subLanguage.length?E.subLanguage:null);E.relevance>0&&(Xe+=g.relevance),V.__addSublanguage(g._emitter,g.language)}function X(){E.subLanguage!=null?se():G(),B=""}function ae(g,w){g!==""&&(V.startScope(w),V.addText(g),V.endScope())}function Ie(g,w){let I=1;const M=w.length-1;for(;I<=M;){if(!g._emit[I]){I++;continue}const K=oe.classNameAliases[g[I]]||g[I],pe=w[I];K?ae(pe,K):(B=pe,G(),B=""),I++}}function Ke(g,w){return g.scope&&typeof g.scope=="string"&&V.openNode(oe.classNameAliases[g.scope]||g.scope),g.beginScope&&(g.beginScope._wrap?(ae(B,oe.classNameAliases[g.beginScope._wrap]||g.beginScope._wrap),B=""):g.beginScope._multi&&(Ie(g.beginScope,w),B="")),E=Object.create(g,{parent:{value:E}}),E}function De(g,w,I){let M=Da(g.endRe,I);if(M){if(g["on:end"]){const K=new zn(g);g["on:end"](w,K),K.isMatchIgnored&&(M=!1)}if(M){for(;g.endsParent&&g.parent;)g=g.parent;return g}}if(g.endsWithParent)return De(g.parent,w,I)}function hn(g){return E.matcher.regexIndex===0?(B+=g[0],1):(yn=!0,0)}function gn(g){const w=g[0],I=g.rule,M=new zn(I),K=[I.__beforeBegin,I["on:begin"]];for(const pe of K)if(pe&&(pe(g,M),M.isMatchIgnored))return hn(w);return I.skip?B+=w:(I.excludeBegin&&(B+=w),X(),!I.returnBegin&&!I.excludeBegin&&(B=w)),Ke(I,g),I.returnBegin?0:w.length}function mn(g){const w=g[0],I=b.substring(g.index),M=De(E,g,I);if(!M)return Jn;const K=E;E.endScope&&E.endScope._wrap?(X(),ae(w,E.endScope._wrap)):E.endScope&&E.endScope._multi?(X(),Ie(E.endScope,g)):K.skip?B+=w:(K.returnEnd||K.excludeEnd||(B+=w),X(),K.excludeEnd&&(B=w));do E.scope&&V.closeNode(),!E.skip&&!E.subLanguage&&(Xe+=E.relevance),E=E.parent;while(E!==M.parent);return M.starts&&Ke(M.starts,g),K.returnEnd?0:w.length}function fn(){const g=[];for(let w=E;w!==oe;w=w.parent)w.scope&&g.unshift(w.scope);g.forEach(w=>V.openNode(w))}let Ce={};function Ze(g,w){const I=w&&w[0];if(B+=g,I==null)return X(),0;if(Ce.type==="begin"&&w.type==="end"&&Ce.index===w.index&&I===""){if(B+=b.slice(w.index,w.index+1),!o){const M=new Error(`0 width match regex (${u})`);throw M.languageName=u,M.badRule=Ce.rule,M}return 1}if(Ce=w,w.type==="begin")return gn(w);if(w.type==="illegal"&&!f){const M=new Error('Illegal lexeme "'+I+'" for mode "'+(E.scope||"<unnamed>")+'"');throw M.mode=E,M}else if(w.type==="end"){const M=mn(w);if(M!==Jn)return M}if(w.type==="illegal"&&I==="")return B+=`
`,1;if(bn>1e5&&bn>w.index*3)throw new Error("potential infinite loop, way more iterations than matches");return B+=I,I.length}const oe=H(u);if(!oe)throw $e(c.replace("{}",u)),new Error('Unknown language: "'+u+'"');const P=bi(oe);let be="",E=x||P;const Ye={},V=new r.__emitter(r);fn();let B="",Xe=0,Se=0,bn=0,yn=!1;try{if(oe.__emitTokens)oe.__emitTokens(b,V);else{for(E.matcher.considerAll();;){bn++,yn?yn=!1:E.matcher.considerAll(),E.matcher.lastIndex=Se;const g=E.matcher.exec(b);if(!g)break;const w=b.substring(Se,g.index),I=Ze(w,g);Se=g.index+I}Ze(b.substring(Se))}return V.finalize(),be=V.toHTML(),{language:u,value:be,relevance:Xe,illegal:!1,_emitter:V,_top:E}}catch(g){if(g.message&&g.message.includes("Illegal"))return{language:u,value:vn(b),illegal:!0,relevance:0,_illegalBy:{message:g.message,index:Se,context:b.slice(Se-100,Se+100),mode:g.mode,resultSoFar:be},_emitter:V};if(o)return{language:u,value:vn(b),illegal:!1,relevance:0,errorRaised:g,_emitter:V,_top:E};throw g}}function y(u){const b={value:vn(u),illegal:!1,relevance:0,_top:s,_emitter:new r.__emitter(r)};return b._emitter.addText(u),b}function A(u,b){b=b||r.languages||Object.keys(n);const f=y(u),x=b.filter(H).filter(te).map(X=>h(X,u,!1));x.unshift(f);const C=x.sort((X,ae)=>{if(X.relevance!==ae.relevance)return ae.relevance-X.relevance;if(X.language&&ae.language){if(H(X.language).supersetOf===ae.language)return 1;if(H(ae.language).supersetOf===X.language)return-1}return 0}),[D,G]=C,se=D;return se.secondBest=G,se}function k(u,b,f){const x=b&&t[b]||f;u.classList.add("hljs"),u.classList.add(`language-${x}`)}function v(u){let b=null;const f=d(u);if(l(f))return;if(re("before:highlightElement",{el:u,language:f}),u.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",u);return}if(u.children.length>0&&(r.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(u)),r.throwUnescapedHTML))throw new vi("One of your code blocks includes unescaped HTML.",u.innerHTML);b=u;const x=b.textContent,C=f?p(x,{language:f,ignoreIllegals:!0}):A(x);u.innerHTML=C.value,u.dataset.highlighted="yes",k(u,f,C.language),u.result={language:C.language,re:C.relevance,relevance:C.relevance},C.secondBest&&(u.secondBest={language:C.secondBest.language,relevance:C.secondBest.relevance}),re("after:highlightElement",{el:u,result:C,text:x})}function m(u){r=Xn(r,u)}const $=()=>{F(),_e("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function T(){F(),_e("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let _=!1;function F(){function u(){F()}if(document.readyState==="loading"){_||window.addEventListener("DOMContentLoaded",u,!1),_=!0;return}document.querySelectorAll(r.cssSelector).forEach(v)}function R(u,b){let f=null;try{f=b(e)}catch(x){if($e("Language definition for '{}' could not be registered.".replace("{}",u)),o)$e(x);else throw x;f=s}f.name||(f.name=u),n[u]=f,f.rawDefinition=b.bind(null,e),f.aliases&&O(f.aliases,{languageName:u})}function N(u){delete n[u];for(const b of Object.keys(t))t[b]===u&&delete t[b]}function ie(){return Object.keys(n)}function H(u){return u=(u||"").toLowerCase(),n[u]||n[t[u]]}function O(u,{languageName:b}){typeof u=="string"&&(u=[u]),u.forEach(f=>{t[f.toLowerCase()]=b})}function te(u){const b=H(u);return b&&!b.disableAutodetect}function ve(u){u["before:highlightBlock"]&&!u["before:highlightElement"]&&(u["before:highlightElement"]=b=>{u["before:highlightBlock"](Object.assign({block:b.el},b))}),u["after:highlightBlock"]&&!u["after:highlightElement"]&&(u["after:highlightElement"]=b=>{u["after:highlightBlock"](Object.assign({block:b.el},b))})}function ue(u){ve(u),a.push(u)}function fe(u){const b=a.indexOf(u);b!==-1&&a.splice(b,1)}function re(u,b){const f=u;a.forEach(function(x){x[f]&&x[f](b)})}function Ae(u){return _e("10.7.0","highlightBlock will be removed entirely in v12.0"),_e("10.7.0","Please use highlightElement now."),v(u)}Object.assign(e,{highlight:p,highlightAuto:A,highlightAll:F,highlightElement:v,highlightBlock:Ae,configure:m,initHighlighting:$,initHighlightingOnLoad:T,registerLanguage:R,unregisterLanguage:N,listLanguages:ie,getLanguage:H,registerAliases:O,autoDetection:te,inherit:Xn,addPlugin:ue,removePlugin:fe}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=wi,e.regex={concat:Te,lookahead:At,either:Bn,optional:Na,anyNumberOfTimes:La};for(const u in Qe)typeof Qe[u]=="object"&&wt(Qe[u]);return Object.assign(e,Qe),e},Ne=_t({});Ne.newInstance=()=>_t({});var Si=Ne;Ne.HighlightJS=Ne;Ne.default=Ne;const ce=Ca(Si);function Ei(e){const n=e.regex,t={},a={begin:/\$\{/,end:/\}/,contains:["self",{begin:/:-/,contains:[t]}]};Object.assign(t,{className:"variable",variants:[{begin:n.concat(/\$[\w\d#@][\w\d_]*/,"(?![\\w\\d])(?![$])")},a]});const o={className:"subst",begin:/\$\(/,end:/\)/,contains:[e.BACKSLASH_ESCAPE]},c=e.inherit(e.COMMENT(),{match:[/(^|\s)/,/#.*$/],scope:{2:"comment"}}),s={begin:/<<-?\s*(?=\w+)/,starts:{contains:[e.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,className:"string"})]}},r={className:"string",begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,t,o]};o.contains.push(r);const l={match:/\\"/},d={className:"string",begin:/'/,end:/'/},p={match:/\\'/},h={begin:/\$?\(\(/,end:/\)\)/,contains:[{begin:/\d+#[0-9a-f]+/,className:"number"},e.NUMBER_MODE,t]},y=["fish","bash","zsh","sh","csh","ksh","tcsh","dash","scsh"],A=e.SHEBANG({binary:`(${y.join("|")})`,relevance:10}),k={className:"function",begin:/\w[\w\d_]*\s*\(\s*\)\s*\{/,returnBegin:!0,contains:[e.inherit(e.TITLE_MODE,{begin:/\w[\w\d_]*/})],relevance:0},v=["if","then","else","elif","fi","time","for","while","until","in","do","done","case","esac","coproc","function","select"],m=["true","false"],$={match:/(\/[a-z._-]+)+/},T=["break","cd","continue","eval","exec","exit","export","getopts","hash","pwd","readonly","return","shift","test","times","trap","umask","unset"],_=["alias","bind","builtin","caller","command","declare","echo","enable","help","let","local","logout","mapfile","printf","read","readarray","source","sudo","type","typeset","ulimit","unalias"],F=["autoload","bg","bindkey","bye","cap","chdir","clone","comparguments","compcall","compctl","compdescribe","compfiles","compgroups","compquote","comptags","comptry","compvalues","dirs","disable","disown","echotc","echoti","emulate","fc","fg","float","functions","getcap","getln","history","integer","jobs","kill","limit","log","noglob","popd","print","pushd","pushln","rehash","sched","setcap","setopt","stat","suspend","ttyctl","unfunction","unhash","unlimit","unsetopt","vared","wait","whence","where","which","zcompile","zformat","zftp","zle","zmodload","zparseopts","zprof","zpty","zregexparse","zsocket","zstyle","ztcp"],R=["chcon","chgrp","chown","chmod","cp","dd","df","dir","dircolors","ln","ls","mkdir","mkfifo","mknod","mktemp","mv","realpath","rm","rmdir","shred","sync","touch","truncate","vdir","b2sum","base32","base64","cat","cksum","comm","csplit","cut","expand","fmt","fold","head","join","md5sum","nl","numfmt","od","paste","ptx","pr","sha1sum","sha224sum","sha256sum","sha384sum","sha512sum","shuf","sort","split","sum","tac","tail","tr","tsort","unexpand","uniq","wc","arch","basename","chroot","date","dirname","du","echo","env","expr","factor","groups","hostid","id","link","logname","nice","nohup","nproc","pathchk","pinky","printenv","printf","pwd","readlink","runcon","seq","sleep","stat","stdbuf","stty","tee","test","timeout","tty","uname","unlink","uptime","users","who","whoami","yes"];return{name:"Bash",aliases:["sh","zsh"],keywords:{$pattern:/\b[a-z][a-z0-9._-]+\b/,keyword:v,literal:m,built_in:[...T,..._,"set","shopt",...F,...R]},contains:[A,e.SHEBANG(),k,h,c,s,$,r,l,d,p,t]}}const Qn="[A-Za-z$_][0-9A-Za-z$_]*",ki=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],$i=["true","false","null","undefined","NaN","Infinity"],Mt=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Rt=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],Pt=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],xi=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","global"],Ti=[].concat(Pt,Mt,Rt);function Ii(e){const n=e.regex,t=(f,{after:x})=>{const C="</"+f[0].slice(1);return f.input.indexOf(C,x)!==-1},a=Qn,o={begin:"<>",end:"</>"},c=/<[A-Za-z0-9\\._:-]+\s*\/>/,s={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(f,x)=>{const C=f[0].length+f.index,D=f.input[C];if(D==="<"||D===","){x.ignoreMatch();return}D===">"&&(t(f,{after:C})||x.ignoreMatch());let G;const se=f.input.substring(C);if(G=se.match(/^\s*=/)){x.ignoreMatch();return}if((G=se.match(/^\s+extends\s+/))&&G.index===0){x.ignoreMatch();return}}},r={$pattern:Qn,keyword:ki,literal:$i,built_in:Ti,"variable.language":xi},l="[0-9](_?[0-9])*",d=`\\.(${l})`,p="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",h={className:"number",variants:[{begin:`(\\b(${p})((${d})|\\.)?|(${d}))[eE][+-]?(${l})\\b`},{begin:`\\b(${p})\\b((${d})\\b|\\.)?|(${d})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},y={className:"subst",begin:"\\$\\{",end:"\\}",keywords:r,contains:[]},A={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,y],subLanguage:"xml"}},k={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,y],subLanguage:"css"}},v={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,y],subLanguage:"graphql"}},m={className:"string",begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,y]},T={className:"comment",variants:[e.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:a+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},_=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,A,k,v,m,{match:/\$\d+/},h];y.contains=_.concat({begin:/\{/,end:/\}/,keywords:r,contains:["self"].concat(_)});const F=[].concat(T,y.contains),R=F.concat([{begin:/(\s*)\(/,end:/\)/,keywords:r,contains:["self"].concat(F)}]),N={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,contains:R},ie={variants:[{match:[/class/,/\s+/,a,/\s+/,/extends/,/\s+/,n.concat(a,"(",n.concat(/\./,a),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,a],scope:{1:"keyword",3:"title.class"}}]},H={relevance:0,match:n.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...Mt,...Rt]}},O={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},te={variants:[{match:[/function/,/\s+/,a,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[N],illegal:/%/},ve={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function ue(f){return n.concat("(?!",f.join("|"),")")}const fe={match:n.concat(/\b/,ue([...Pt,"super","import"].map(f=>`${f}\\s*\\(`)),a,n.lookahead(/\s*\(/)),className:"title.function",relevance:0},re={begin:n.concat(/\./,n.lookahead(n.concat(a,/(?![0-9A-Za-z$_(])/))),end:a,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},Ae={match:[/get|set/,/\s+/,a,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},N]},u="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+e.UNDERSCORE_IDENT_RE+")\\s*=>",b={match:[/const|var|let/,/\s+/,a,/\s*/,/=\s*/,/(async\s*)?/,n.lookahead(u)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[N]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:r,exports:{PARAMS_CONTAINS:R,CLASS_REFERENCE:H},illegal:/#(?![$_A-z])/,contains:[e.SHEBANG({label:"shebang",binary:"node",relevance:5}),O,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,A,k,v,m,T,{match:/\$\d+/},h,H,{scope:"attr",match:a+n.lookahead(":"),relevance:0},b,{begin:"("+e.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[T,e.REGEXP_MODE,{className:"function",begin:u,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,contains:R}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:o.begin,end:o.end},{match:c},{begin:s.begin,"on:begin":s.isTrulyOpeningTag,end:s.end}],subLanguage:"xml",contains:[{begin:s.begin,end:s.end,skip:!0,contains:["self"]}]}]},te,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+e.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[N,e.inherit(e.TITLE_MODE,{begin:a,className:"title.function"})]},{match:/\.\.\./,relevance:0},re,{match:"\\$"+a,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[N]},fe,ve,ie,Ae,{match:/\$[(.]/}]}}function Ci(e){const n={className:"attr",begin:/"(\\.|[^\\"\r\n])*"(?=\s*:)/,relevance:1.01},t={match:/[{}[\],:]/,className:"punctuation",relevance:0},a=["true","false","null"],o={scope:"literal",beginKeywords:a.join(" ")};return{name:"JSON",aliases:["jsonc"],keywords:{literal:a},contains:[n,t,e.QUOTE_STRING_MODE,o,e.C_NUMBER_MODE,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE],illegal:"\\S"}}function _i(e){const n=e.regex,t={begin:/<\/?[A-Za-z_]/,end:">",subLanguage:"xml",relevance:0},a={begin:"^[-\\*]{3,}",end:"$"},o={className:"code",variants:[{begin:"(`{3,})[^`](.|\\n)*?\\1`*[ ]*"},{begin:"(~{3,})[^~](.|\\n)*?\\1~*[ ]*"},{begin:"```",end:"```+[ ]*$"},{begin:"~~~",end:"~~~+[ ]*$"},{begin:"`.+?`"},{begin:"(?=^( {4}|\\t))",contains:[{begin:"^( {4}|\\t)",end:"(\\n)$"}],relevance:0}]},c={className:"bullet",begin:"^[ 	]*([*+-]|(\\d+\\.))(?=\\s+)",end:"\\s+",excludeEnd:!0},s={begin:/^\[[^\n]+\]:/,returnBegin:!0,contains:[{className:"symbol",begin:/\[/,end:/\]/,excludeBegin:!0,excludeEnd:!0},{className:"link",begin:/:\s*/,end:/$/,excludeBegin:!0}]},r=/[A-Za-z][A-Za-z0-9+.-]*/,l={variants:[{begin:/\[.+?\]\[.*?\]/,relevance:0},{begin:/\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,relevance:2},{begin:n.concat(/\[.+?\]\(/,r,/:\/\/.*?\)/),relevance:2},{begin:/\[.+?\]\([./?&#].*?\)/,relevance:1},{begin:/\[.*?\]\(.*?\)/,relevance:0}],returnBegin:!0,contains:[{match:/\[(?=\])/},{className:"string",relevance:0,begin:"\\[",end:"\\]",excludeBegin:!0,returnEnd:!0},{className:"link",relevance:0,begin:"\\]\\(",end:"\\)",excludeBegin:!0,excludeEnd:!0},{className:"symbol",relevance:0,begin:"\\]\\[",end:"\\]",excludeBegin:!0,excludeEnd:!0}]},d={className:"strong",contains:[],variants:[{begin:/_{2}(?!\s)/,end:/_{2}/},{begin:/\*{2}(?!\s)/,end:/\*{2}/}]},p={className:"emphasis",contains:[],variants:[{begin:/\*(?![*\s])/,end:/\*/},{begin:/_(?![_\s])/,end:/_/,relevance:0}]},h=e.inherit(d,{contains:[]}),y=e.inherit(p,{contains:[]});d.contains.push(y),p.contains.push(h);let A=[t,l];return[d,p,h,y].forEach($=>{$.contains=$.contains.concat(A)}),A=A.concat(d,p),{name:"Markdown",aliases:["md","mkdown","mkd"],contains:[{className:"section",variants:[{begin:"^#{1,6}",end:"$",contains:A},{begin:"(?=^.+?\\n[=-]{2,}$)",contains:[{begin:"^[=-]*$"},{begin:"^",end:"\\n",contains:A}]}]},t,c,d,p,{className:"quote",begin:"^>\\s+",contains:A,end:"$"},o,a,l,s,{scope:"literal",match:/&([a-zA-Z0-9]+|#[0-9]{1,7}|#[Xx][0-9a-fA-F]{1,6});/}]}}function Lt(e){return e?typeof e=="string"?e:e.source:null}function Be(e){return L("(?=",e,")")}function L(...e){return e.map(t=>Lt(t)).join("")}function Mi(e){const n=e[e.length-1];return typeof n=="object"&&n.constructor===Object?(e.splice(e.length-1,1),n):{}}function ee(...e){return"("+(Mi(e).capture?"":"?:")+e.map(a=>Lt(a)).join("|")+")"}const Gn=e=>L(/\b/,e,/\w$/.test(e)?/\b/:/\B/),Ri=["Protocol","Type"].map(Gn),et=["init","self"].map(Gn),Pi=["Any","Self"],An=["actor","any","associatedtype","async","await",/as\?/,/as!/,"as","borrowing","break","case","catch","class","consume","consuming","continue","convenience","copy","default","defer","deinit","didSet","distributed","do","dynamic","each","else","enum","extension","fallthrough",/fileprivate\(set\)/,"fileprivate","final","for","func","get","guard","if","import","indirect","infix",/init\?/,/init!/,"inout",/internal\(set\)/,"internal","in","is","isolated","nonisolated","lazy","let","macro","mutating","nonmutating",/open\(set\)/,"open","operator","optional","override","package","postfix","precedencegroup","prefix",/private\(set\)/,"private","protocol",/public\(set\)/,"public","repeat","required","rethrows","return","set","some","static","struct","subscript","super","switch","throws","throw",/try\?/,/try!/,"try","typealias",/unowned\(safe\)/,/unowned\(unsafe\)/,"unowned","var","weak","where","while","willSet"],nt=["false","nil","true"],Li=["assignment","associativity","higherThan","left","lowerThan","none","right"],Ni=["#colorLiteral","#column","#dsohandle","#else","#elseif","#endif","#error","#file","#fileID","#fileLiteral","#filePath","#function","#if","#imageLiteral","#keyPath","#line","#selector","#sourceLocation","#warning"],tt=["abs","all","any","assert","assertionFailure","debugPrint","dump","fatalError","getVaList","isKnownUniquelyReferenced","max","min","numericCast","pointwiseMax","pointwiseMin","precondition","preconditionFailure","print","readLine","repeatElement","sequence","stride","swap","swift_unboxFromSwiftValueWithType","transcode","type","unsafeBitCast","unsafeDowncast","withExtendedLifetime","withUnsafeMutablePointer","withUnsafePointer","withVaList","withoutActuallyEscaping","zip"],Nt=ee(/[/=\-+!*%<>&|^~?]/,/[\u00A1-\u00A7]/,/[\u00A9\u00AB]/,/[\u00AC\u00AE]/,/[\u00B0\u00B1]/,/[\u00B6\u00BB\u00BF\u00D7\u00F7]/,/[\u2016-\u2017]/,/[\u2020-\u2027]/,/[\u2030-\u203E]/,/[\u2041-\u2053]/,/[\u2055-\u205E]/,/[\u2190-\u23FF]/,/[\u2500-\u2775]/,/[\u2794-\u2BFF]/,/[\u2E00-\u2E7F]/,/[\u3001-\u3003]/,/[\u3008-\u3020]/,/[\u3030]/),Ot=ee(Nt,/[\u0300-\u036F]/,/[\u1DC0-\u1DFF]/,/[\u20D0-\u20FF]/,/[\uFE00-\uFE0F]/,/[\uFE20-\uFE2F]/),Sn=L(Nt,Ot,"*"),Dt=ee(/[a-zA-Z_]/,/[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/,/[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/,/[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/,/[\u1E00-\u1FFF]/,/[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/,/[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/,/[\u2C00-\u2DFF\u2E80-\u2FFF]/,/[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/,/[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/,/[\uFE47-\uFEFE\uFF00-\uFFFD]/),on=ee(Dt,/\d/,/[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/),le=L(Dt,on,"*"),en=L(/[A-Z]/,on,"*"),Oi=["attached","autoclosure",L(/convention\(/,ee("swift","block","c"),/\)/),"discardableResult","dynamicCallable","dynamicMemberLookup","escaping","freestanding","frozen","GKInspectable","IBAction","IBDesignable","IBInspectable","IBOutlet","IBSegueAction","inlinable","main","nonobjc","NSApplicationMain","NSCopying","NSManaged",L(/objc\(/,le,/\)/),"objc","objcMembers","propertyWrapper","requires_stored_property_inits","resultBuilder","Sendable","testable","UIApplicationMain","unchecked","unknown","usableFromInline","warn_unqualified_access"],Di=["iOS","iOSApplicationExtension","macOS","macOSApplicationExtension","macCatalyst","macCatalystApplicationExtension","watchOS","watchOSApplicationExtension","tvOS","tvOSApplicationExtension","swift"];function Bi(e){const n={match:/\s+/,relevance:0},t=e.COMMENT("/\\*","\\*/",{contains:["self"]}),a=[e.C_LINE_COMMENT_MODE,t],o={match:[/\./,ee(...Ri,...et)],className:{2:"keyword"}},c={match:L(/\./,ee(...An)),relevance:0},s=An.filter(P=>typeof P=="string").concat(["_|0"]),r=An.filter(P=>typeof P!="string").concat(Pi).map(Gn),l={variants:[{className:"keyword",match:ee(...r,...et)}]},d={$pattern:ee(/\b\w+/,/#\w+/),keyword:s.concat(Ni),literal:nt},p=[o,c,l],h={match:L(/\./,ee(...tt)),relevance:0},y={className:"built_in",match:L(/\b/,ee(...tt),/(?=\()/)},A=[h,y],k={match:/->/,relevance:0},v={className:"operator",relevance:0,variants:[{match:Sn},{match:`\\.(\\.|${Ot})+`}]},m=[k,v],$="([0-9]_*)+",T="([0-9a-fA-F]_*)+",_={className:"number",relevance:0,variants:[{match:`\\b(${$})(\\.(${$}))?([eE][+-]?(${$}))?\\b`},{match:`\\b0x(${T})(\\.(${T}))?([pP][+-]?(${$}))?\\b`},{match:/\b0o([0-7]_*)+\b/},{match:/\b0b([01]_*)+\b/}]},F=(P="")=>({className:"subst",variants:[{match:L(/\\/,P,/[0\\tnr"']/)},{match:L(/\\/,P,/u\{[0-9a-fA-F]{1,8}\}/)}]}),R=(P="")=>({className:"subst",match:L(/\\/,P,/[\t ]*(?:[\r\n]|\r\n)/)}),N=(P="")=>({className:"subst",label:"interpol",begin:L(/\\/,P,/\(/),end:/\)/}),ie=(P="")=>({begin:L(P,/"""/),end:L(/"""/,P),contains:[F(P),R(P),N(P)]}),H=(P="")=>({begin:L(P,/"/),end:L(/"/,P),contains:[F(P),N(P)]}),O={className:"string",variants:[ie(),ie("#"),ie("##"),ie("###"),H(),H("#"),H("##"),H("###")]},te=[e.BACKSLASH_ESCAPE,{begin:/\[/,end:/\]/,relevance:0,contains:[e.BACKSLASH_ESCAPE]}],ve={begin:/\/[^\s](?=[^/\n]*\/)/,end:/\//,contains:te},ue=P=>{const be=L(P,/\//),E=L(/\//,P);return{begin:be,end:E,contains:[...te,{scope:"comment",begin:`#(?!.*${E})`,end:/$/}]}},fe={scope:"regexp",variants:[ue("###"),ue("##"),ue("#"),ve]},re={match:L(/`/,le,/`/)},Ae={className:"variable",match:/\$\d+/},u={className:"variable",match:`\\$${on}+`},b=[re,Ae,u],f={match:/(@|#(un)?)available/,scope:"keyword",starts:{contains:[{begin:/\(/,end:/\)/,keywords:Di,contains:[...m,_,O]}]}},x={scope:"keyword",match:L(/@/,ee(...Oi),Be(ee(/\(/,/\s+/)))},C={scope:"meta",match:L(/@/,le)},D=[f,x,C],G={match:Be(/\b[A-Z]/),relevance:0,contains:[{className:"type",match:L(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/,on,"+")},{className:"type",match:en,relevance:0},{match:/[?!]+/,relevance:0},{match:/\.\.\./,relevance:0},{match:L(/\s+&\s+/,Be(en)),relevance:0}]},se={begin:/</,end:/>/,keywords:d,contains:[...a,...p,...D,k,G]};G.contains.push(se);const X={match:L(le,/\s*:/),keywords:"_|0",relevance:0},ae={begin:/\(/,end:/\)/,relevance:0,keywords:d,contains:["self",X,...a,fe,...p,...A,...m,_,O,...b,...D,G]},Ie={begin:/</,end:/>/,keywords:"repeat each",contains:[...a,G]},Ke={begin:ee(Be(L(le,/\s*:/)),Be(L(le,/\s+/,le,/\s*:/))),end:/:/,relevance:0,contains:[{className:"keyword",match:/\b_\b/},{className:"params",match:le}]},De={begin:/\(/,end:/\)/,keywords:d,contains:[Ke,...a,...p,...m,_,O,...D,G,ae],endsParent:!0,illegal:/["']/},hn={match:[/(func|macro)/,/\s+/,ee(re.match,le,Sn)],className:{1:"keyword",3:"title.function"},contains:[Ie,De,n],illegal:[/\[/,/%/]},gn={match:[/\b(?:subscript|init[?!]?)/,/\s*(?=[<(])/],className:{1:"keyword"},contains:[Ie,De,n],illegal:/\[|%/},mn={match:[/operator/,/\s+/,Sn],className:{1:"keyword",3:"title"}},fn={begin:[/precedencegroup/,/\s+/,en],className:{1:"keyword",3:"title"},contains:[G],keywords:[...Li,...nt],end:/}/},Ce={match:[/class\b/,/\s+/,/func\b/,/\s+/,/\b[A-Za-z_][A-Za-z0-9_]*\b/],scope:{1:"keyword",3:"keyword",5:"title.function"}},Ze={match:[/class\b/,/\s+/,/var\b/],scope:{1:"keyword",3:"keyword"}},oe={begin:[/(struct|protocol|class|extension|enum|actor)/,/\s+/,le,/\s*/],beginScope:{1:"keyword",3:"title.class"},keywords:d,contains:[Ie,...p,{begin:/:/,end:/\{/,keywords:d,contains:[{scope:"title.class.inherited",match:en},...p],relevance:0}]};for(const P of O.variants){const be=P.contains.find(Ye=>Ye.label==="interpol");be.keywords=d;const E=[...p,...A,...m,_,O,...b];be.contains=[...E,{begin:/\(/,end:/\)/,contains:["self",...E]}]}return{name:"Swift",keywords:d,contains:[...a,hn,gn,Ce,Ze,oe,mn,fn,{beginKeywords:"import",end:/$/,contains:[...a],relevance:0},fe,...p,...A,...m,_,O,...b,...D,G,ae]}}const rn="[A-Za-z$_][0-9A-Za-z$_]*",Bt=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],Ut=["true","false","null","undefined","NaN","Infinity"],Ft=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Gt=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],Ht=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],jt=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","global"],Wt=[].concat(Ht,Ft,Gt);function Ui(e){const n=e.regex,t=(f,{after:x})=>{const C="</"+f[0].slice(1);return f.input.indexOf(C,x)!==-1},a=rn,o={begin:"<>",end:"</>"},c=/<[A-Za-z0-9\\._:-]+\s*\/>/,s={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(f,x)=>{const C=f[0].length+f.index,D=f.input[C];if(D==="<"||D===","){x.ignoreMatch();return}D===">"&&(t(f,{after:C})||x.ignoreMatch());let G;const se=f.input.substring(C);if(G=se.match(/^\s*=/)){x.ignoreMatch();return}if((G=se.match(/^\s+extends\s+/))&&G.index===0){x.ignoreMatch();return}}},r={$pattern:rn,keyword:Bt,literal:Ut,built_in:Wt,"variable.language":jt},l="[0-9](_?[0-9])*",d=`\\.(${l})`,p="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",h={className:"number",variants:[{begin:`(\\b(${p})((${d})|\\.)?|(${d}))[eE][+-]?(${l})\\b`},{begin:`\\b(${p})\\b((${d})\\b|\\.)?|(${d})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},y={className:"subst",begin:"\\$\\{",end:"\\}",keywords:r,contains:[]},A={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,y],subLanguage:"xml"}},k={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,y],subLanguage:"css"}},v={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,y],subLanguage:"graphql"}},m={className:"string",begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,y]},T={className:"comment",variants:[e.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:a+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},_=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,A,k,v,m,{match:/\$\d+/},h];y.contains=_.concat({begin:/\{/,end:/\}/,keywords:r,contains:["self"].concat(_)});const F=[].concat(T,y.contains),R=F.concat([{begin:/(\s*)\(/,end:/\)/,keywords:r,contains:["self"].concat(F)}]),N={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,contains:R},ie={variants:[{match:[/class/,/\s+/,a,/\s+/,/extends/,/\s+/,n.concat(a,"(",n.concat(/\./,a),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,a],scope:{1:"keyword",3:"title.class"}}]},H={relevance:0,match:n.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...Ft,...Gt]}},O={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},te={variants:[{match:[/function/,/\s+/,a,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[N],illegal:/%/},ve={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function ue(f){return n.concat("(?!",f.join("|"),")")}const fe={match:n.concat(/\b/,ue([...Ht,"super","import"].map(f=>`${f}\\s*\\(`)),a,n.lookahead(/\s*\(/)),className:"title.function",relevance:0},re={begin:n.concat(/\./,n.lookahead(n.concat(a,/(?![0-9A-Za-z$_(])/))),end:a,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},Ae={match:[/get|set/,/\s+/,a,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},N]},u="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+e.UNDERSCORE_IDENT_RE+")\\s*=>",b={match:[/const|var|let/,/\s+/,a,/\s*/,/=\s*/,/(async\s*)?/,n.lookahead(u)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[N]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:r,exports:{PARAMS_CONTAINS:R,CLASS_REFERENCE:H},illegal:/#(?![$_A-z])/,contains:[e.SHEBANG({label:"shebang",binary:"node",relevance:5}),O,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,A,k,v,m,T,{match:/\$\d+/},h,H,{scope:"attr",match:a+n.lookahead(":"),relevance:0},b,{begin:"("+e.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[T,e.REGEXP_MODE,{className:"function",begin:u,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,contains:R}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:o.begin,end:o.end},{match:c},{begin:s.begin,"on:begin":s.isTrulyOpeningTag,end:s.end}],subLanguage:"xml",contains:[{begin:s.begin,end:s.end,skip:!0,contains:["self"]}]}]},te,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+e.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[N,e.inherit(e.TITLE_MODE,{begin:a,className:"title.function"})]},{match:/\.\.\./,relevance:0},re,{match:"\\$"+a,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[N]},fe,ve,ie,Ae,{match:/\$[(.]/}]}}function Fi(e){const n=e.regex,t=Ui(e),a=rn,o=["any","void","number","boolean","string","object","never","symbol","bigint","unknown"],c={begin:[/namespace/,/\s+/,e.IDENT_RE],beginScope:{1:"keyword",3:"title.class"}},s={beginKeywords:"interface",end:/\{/,excludeEnd:!0,keywords:{keyword:"interface extends",built_in:o},contains:[t.exports.CLASS_REFERENCE]},r={className:"meta",relevance:10,begin:/^\s*['"]use strict['"]/},l=["type","interface","public","private","protected","implements","declare","abstract","readonly","enum","override","satisfies"],d={$pattern:rn,keyword:Bt.concat(l),literal:Ut,built_in:Wt.concat(o),"variable.language":jt},p={className:"meta",begin:"@"+a},h=(v,m,$)=>{const T=v.contains.findIndex(_=>_.label===m);if(T===-1)throw new Error("can not find mode to replace");v.contains.splice(T,1,$)};Object.assign(t.keywords,d),t.exports.PARAMS_CONTAINS.push(p);const y=t.contains.find(v=>v.scope==="attr"),A=Object.assign({},y,{match:n.concat(a,n.lookahead(/\s*\?:/))});t.exports.PARAMS_CONTAINS.push([t.exports.CLASS_REFERENCE,y,A]),t.contains=t.contains.concat([p,c,s,A]),h(t,"shebang",e.SHEBANG()),h(t,"use_strict",r);const k=t.contains.find(v=>v.label==="func.def");return k.relevance=0,Object.assign(t,{name:"TypeScript",aliases:["ts","tsx","mts","cts"]}),t}function Gi(e){const n=e.regex,t=n.concat(/[\p{L}_]/u,n.optional(/[\p{L}0-9_.-]*:/u),/[\p{L}0-9_.-]*/u),a=/[\p{L}0-9._:-]+/u,o={className:"symbol",begin:/&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/},c={begin:/\s/,contains:[{className:"keyword",begin:/#?[a-z_][a-z1-9_-]+/,illegal:/\n/}]},s=e.inherit(c,{begin:/\(/,end:/\)/}),r=e.inherit(e.APOS_STRING_MODE,{className:"string"}),l=e.inherit(e.QUOTE_STRING_MODE,{className:"string"}),d={endsWithParent:!0,illegal:/</,relevance:0,contains:[{className:"attr",begin:a,relevance:0},{begin:/=\s*/,relevance:0,contains:[{className:"string",endsParent:!0,variants:[{begin:/"/,end:/"/,contains:[o]},{begin:/'/,end:/'/,contains:[o]},{begin:/[^\s"'=<>`]+/}]}]}]};return{name:"HTML, XML",aliases:["html","xhtml","rss","atom","xjb","xsd","xsl","plist","wsf","svg"],case_insensitive:!0,unicodeRegex:!0,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,relevance:10,contains:[c,l,r,s,{begin:/\[/,end:/\]/,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,contains:[c,s,l,r]}]}]},e.COMMENT(/<!--/,/-->/,{relevance:10}),{begin:/<!\[CDATA\[/,end:/\]\]>/,relevance:10},o,{className:"meta",end:/\?>/,variants:[{begin:/<\?xml/,relevance:10,contains:[l]},{begin:/<\?[a-z][a-z0-9]+/}]},{className:"tag",begin:/<style(?=\s|>)/,end:/>/,keywords:{name:"style"},contains:[d],starts:{end:/<\/style>/,returnEnd:!0,subLanguage:["css","xml"]}},{className:"tag",begin:/<script(?=\s|>)/,end:/>/,keywords:{name:"script"},contains:[d],starts:{end:/<\/script>/,returnEnd:!0,subLanguage:["javascript","handlebars","xml"]}},{className:"tag",begin:/<>|<\/>/},{className:"tag",begin:n.concat(/</,n.lookahead(n.concat(t,n.either(/\/>/,/>/,/\s/)))),end:/\/?>/,contains:[{className:"name",begin:t,relevance:0,starts:d}]},{className:"tag",begin:n.concat(/<\//,n.lookahead(n.concat(t,/>/))),contains:[{className:"name",begin:t,relevance:0},{begin:/>/,relevance:0,endsParent:!0}]}]}}function Hi(e){const n="true false yes no null",t="[\\w#;/?:@&=+$,.~*'()[\\]]+",a={className:"attr",variants:[{begin:/[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/},{begin:/"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/},{begin:/'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/}]},o={className:"template-variable",variants:[{begin:/\{\{/,end:/\}\}/},{begin:/%\{/,end:/\}/}]},c={className:"string",relevance:0,begin:/'/,end:/'/,contains:[{match:/''/,scope:"char.escape",relevance:0}]},s={className:"string",relevance:0,variants:[{begin:/"/,end:/"/},{begin:/\S+/}],contains:[e.BACKSLASH_ESCAPE,o]},r=e.inherit(s,{variants:[{begin:/'/,end:/'/,contains:[{begin:/''/,relevance:0}]},{begin:/"/,end:/"/},{begin:/[^\s,{}[\]]+/}]}),y={className:"number",begin:"\\b"+"[0-9]{4}(-[0-9][0-9]){0,2}"+"([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?"+"(\\.[0-9]*)?"+"([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?"+"\\b"},A={end:",",endsWithParent:!0,excludeEnd:!0,keywords:n,relevance:0},k={begin:/\{/,end:/\}/,contains:[A],illegal:"\\n",relevance:0},v={begin:"\\[",end:"\\]",contains:[A],illegal:"\\n",relevance:0},m=[a,{className:"meta",begin:"^---\\s*$",relevance:10},{className:"string",begin:"[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"},{begin:"<%[%=-]?",end:"[%-]?%>",subLanguage:"ruby",excludeBegin:!0,excludeEnd:!0,relevance:0},{className:"type",begin:"!\\w+!"+t},{className:"type",begin:"!<"+t+">"},{className:"type",begin:"!"+t},{className:"type",begin:"!!"+t},{className:"meta",begin:"&"+e.UNDERSCORE_IDENT_RE+"$"},{className:"meta",begin:"\\*"+e.UNDERSCORE_IDENT_RE+"$"},{className:"bullet",begin:"-(?=[ ]|$)",relevance:0},e.HASH_COMMENT_MODE,{beginKeywords:n,keywords:{literal:n}},y,{className:"number",begin:e.C_NUMBER_RE+"\\b",relevance:0},k,v,c,s],$=[...m];return $.pop(),$.push(r),A.contains=$,{name:"YAML",case_insensitive:!0,aliases:["yml"],contains:m}}ce.registerLanguage("bash",Ei);ce.registerLanguage("adascript",e=>({name:"AdaScript",keywords:{keyword:"var const func class struct enum import from if else for in while repeat switch case default break continue return async await",literal:"true false null",type:"Any Bool Int Float String List Map Range"},contains:[e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,{scope:"meta",begin:/@[A-Za-z_]\w*/},{scope:"property",begin:/\.[A-Za-z_]\w*/},e.C_NUMBER_MODE]}));ce.registerLanguage("javascript",Ii);ce.registerLanguage("json",Ci);ce.registerLanguage("markdown",_i);ce.registerLanguage("swift",e=>{const n=Bi(e);return n.contains=[{scope:"property",begin:/\.[A-Za-z_]\w*/},...n.contains??[]],n});ce.registerLanguage("typescript",Fi);ce.registerLanguage("xml",Gi);ce.registerLanguage("yaml",Hi);const ji={ada:"adascript",html:"xml",js:"javascript",md:"markdown",sh:"bash",shell:"bash",ts:"typescript",txt:"plaintext",yml:"yaml"};function qt(e){const n=e.trim().toLowerCase();return ji[n]??n}function zt(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Vt(e){const n=qt(e);return n?`language-${zt(n)}`:"language-plaintext"}function Kt(e,n){const t=qt(n);return!t||t==="plaintext"||!ce.getLanguage(t)?zt(e):ce.highlight(e,{language:t,ignoreIllegals:!0}).value}function Wi(e,n){const t=e.replace(/\r\n?/g,`
`).split(`
`);return t.length>1&&t[t.length-1]===""&&t.pop(),t.map((a,o)=>`<span class="code-line"><span class="code-line-number" aria-hidden="true">${o+1}</span><span class="code-line-content">${Kt(a,n)}</span></span>`).join("")}const qi=`---
title: "Introducing Ada 0.1.0"
slug: "introducing-adaengine-0-1-0"
description: "Ada 0.1.0 is the first public milestone for a Swift-first, data-driven game engine and app framework."
date: "2026-06-1 13:36"
author: "SpectralDragon"
tags:
  - release
image: images/main/tilemap.png
published: true
featured: true
---

# Introducing Ada 0.1.0

![Ada Editor workspace](images/main/ada-editor.png "Ada Editor workspace with Swift source, scene preview, SwiftPM commands, and the output console.")

After a long road, I am excited to introduce **Ada 0.1.0**: a free and open source game engine and app framework written in Swift.

Ada is built around a simple idea: Swift should be a great language for making games, interactive apps, tools, and creative software — not only apps for Apple platforms. Swift is expressive, safe, fast, and comfortable to write. Ada tries to bring those strengths into game development with a modular engine, a data-driven architecture, and APIs that feel natural to Swift developers.

Ada is available on GitHub under the [MIT license](https://github.com/AdaEngine/AdaEngine). This first release is still early, but it is already a real milestone: the engine can open windows, run an ECS-driven game loop, render sprites and UI, load assets and scenes, play audio, handle input, run physics, and build examples across the engine modules.

:::warning Early release
Ada 0.1.0 is an early release. APIs will change, some features are incomplete, documentation is still growing, and you should expect rough edges. I do not recommend using it for serious production projects yet unless you are comfortable with instability and want to help shape the engine.
:::

If that sounds exciting, you can jump straight into the [tutorials](https://docs.adaengine.org/tutorials/adaengine/) or explore the [GitHub repository](https://github.com/AdaEngine/AdaEngine).

:::info
This article includes links to Ada documentation and source code where possible. The docs are generated from the codebase, so they will continue improving together with the engine.
:::

## What is Ada?

Ada is a data-driven game engine and app framework for Swift. Its core design goals are:

- **Simple**: easy to learn for newcomers, but still flexible enough for experienced users.
- **Modular**: most engine features are delivered as plugins, so you can choose what your app needs.
- **Data-driven**: the heart of Ada is an Entity Component System.
- **Fast iteration**: the engine is designed for quick builds and quick feedback.
- **Capable**: the first focus is a complete 2D workflow, with 3D support already present and planned to grow.
- **Cross-platform by design**: Ada currently targets Apple platforms and is actively moving toward broader support including Windows, Linux, Android, and WebAssembly/WebGPU.

The current feature set includes:

- **Sprites**: render many textures with batching; use individual textures, sprite sheets, and animated textures.
- **Scenes**: save and load ECS worlds from human-readable scene files.
- **Tilemaps**: build levels with [LDtk](https://ldtk.io) or integrate another editor with the provided APIs.
- **2D physics**: built-in support powered by [Box2D v3](https://box2d.io).
- **Assets**: load and save game assets, with async loading and asset handles.
- **Hot asset reloading**: reload changed assets at runtime and stay in the flow.
- **Audio**: load and play sound resources, including spatial playback attached to entities.
- **Plugins**: rendering, audio, input, UI, events, physics, scenes, sprites, and other systems are composed through plugins.
- **Events and observation**: communicate across your game with global events or ECS-style frame events.
- **Parent/child relationships**: build entity hierarchies and propagate transforms through them.
- **Multiple render backends**: Metal on Apple platforms and WebGPU/Dawn where enabled.
- **Render graphs**: control how rendering work is scheduled and composed.
- **AdaUI**: build game and app UI with a SwiftUI-inspired API.
- **Gamepads**: access connected gamepads on supported platforms.
- **Examples**: a growing set of demos for sprites, UI, input, events, scenes, tilemaps, and 3D.

## A Swift-native app entry point

Ada apps start with an API that should feel familiar if you have used SwiftUI:

\`\`\`swift
import AdaEngine

@main
struct AdaApp: App {
    var body: some AppScene {
        DefaultAppWindow()
            .windowMode(.windowed)
            .windowTitle("Ada App")
    }
}
\`\`\`

That is enough to create a window and install the default engine plugins.

The core philosophy is customization through plugins. Rendering, audio, input, events, UI, physics, scenes, sprites, and other features are added to an application through plugin composition. You can start with sensible defaults or build a smaller runtime by selecting only the parts you need.

For more control, use [\`EmptyWindow\`](https://docs.adaengine.org/adaapp/emptywindow) and add plugins manually:

\`\`\`swift
import AdaEngine

@main
struct AdaApp: App {
    var body: some AppScene {
        EmptyWindow()
            .addPlugins(DefaultPlugins())
            .windowMode(.windowed)
            .windowTitle("Ada App")
    }
}
\`\`\`

[\`DefaultPlugins\`](https://docs.adaengine.org/adaengine/defaultplugins/) is the bundle most users should start with. When you need a lighter runtime, you can disable parts of the bundle with [\`disable(_:)\`](https://docs.adaengine.org/adaengine/defaultplugins/disable(_:)).

## Entity Component System

Ada's heart is its ECS framework. It is inspired by engines and frameworks such as Bevy and RealityKit, but it is designed to feel natural in Swift.

In an Entity Component System:

- **Entities** are unique identifiers.
- **Components** are pieces of data attached to entities.
- **Systems** are logic that reads and writes components.
- **Resources** are unique world-level values.

This approach keeps game data separate from game logic. It also makes it easier to scale a game from a few objects to many systems and many entities.

AdaECS uses normal Swift types and adds macros to reduce boilerplate:

\`\`\`swift
import AdaEngine

@Component
struct Position {
    var value: Float
}

@Component
struct Velocity {
    var value: Float
}

@System
func Movement(
    _ query: Query<
        Ref<Position>, // read-write access
        Velocity       // read-only access
    >
) {
    query.forEach { position, velocity in
        position.value += velocity.value
    }
}

struct ExamplePlugin: Plugin {
    func setup(in app: AppWorlds) {
        app.spawn {
            Position(value: 0)
            Velocity(value: 1)
        }

        app.spawn {
            Position(value: 1)
            Velocity(value: 2)
        }

        app.addSystem(MovementSystem.self, on: .update)
    }
}

@main
struct AdaApp: App {
    var body: some AppScene {
        DefaultAppWindow()
            .addPlugins(ExamplePlugin())
    }
}
\`\`\`

The \`@System\` macro generates the concrete system type for you. You write the logic as a Swift function; Ada turns it into a registered ECS system.

### Queries

Queries fetch components from the world:

\`\`\`swift
@System
func Movement(_ query: Query<Entity, Transform>) {
    query.forEach { entity, transform in
        // Iterate over every entity with a Transform.
    }
}
\`\`\`

### Filter queries

Filters restrict the set of matching entities:

\`\`\`swift
@System
func PlayerMovement(
    _ query: FilterQuery<Entity, Transform, With<Player>>
) {
    query.forEach { entity, transform in
        // Iterate only over entities that also have Player.
    }
}
\`\`\`

### Change detection

Change detection lets a system react only when relevant data changes:

\`\`\`swift
@System
func EnemyHealthBar(
    _ query: FilterQuery<Enemy, Changed<Health>>
) {
    query.forEach { enemy in
        // Run when Health has been added or changed.
    }
}
\`\`\`

### Resources

Resources store unique world-level data:

\`\`\`swift
struct GameScore: Resource {
    var score: Int
    var bulletFireCount: Int
}

world.insertResource(GameScore(score: 0, bulletFireCount: 0))

@System
func UpdateScore(score: ResMut<GameScore>) {
    score.score += 1
}
\`\`\`

Delta time is also exposed as a resource:

\`\`\`swift
@System
func Movement(
    time: Res<DeltaTime>,
    query: Query<Ref<Position>>
) {
    query.forEach {
        $0.value += 20 * time.deltaTime
    }
}
\`\`\`

### Commands

When a system needs to spawn or delete entities, or insert components, it can use [\`Commands\`](https://docs.adaengine.org/adaecs/commands). Commands are collected and then applied after the system finishes, which keeps system execution safe.

\`\`\`swift
@System
func GameStartup(_ commands: Commands) {
    commands.spawn("Player") {
        Player()
        Transform()
    }
}
\`\`\`

### Local values

Systems can keep local state with [\`Local\`](https://docs.adaengine.org/adaecs/local):

\`\`\`swift
@System
func UpdateData(isUpdated: Local<Bool> = false) {
    if !isUpdated.wrappedValue {
        // Perform one-time work.
        isUpdated.wrappedValue = true
    }
}
\`\`\`

### Struct systems

For more control, AdaECS also supports struct-based systems with [\`@PlainSystem\`](https://docs.adaengine.org/adaecs/plainsystem(dependencies:)):

\`\`\`swift
@PlainSystem(dependencies: [
    .after(EnemyMovement.self),
    .before(PhysicsSystem.self)
])
struct MovementSystem {
    @Query<Player, Transform>
    private var playerQuery

    init(world: World) {}

    func update(context: UpdateContext) {
        playerQuery.forEach {
            // Update player movement here.
        }
    }
}
\`\`\`

### Schedulers

Systems run in schedulers. Ada includes common stages such as startup, pre-update, update, fixed update, and others:

\`\`\`swift
world
    .addSystem(StartupSystem.self, on: .startup)
    .addSystem(MovementSystem.self, on: .fixedUpdate)
    .addSystem(UpdateEnemySystem.self, on: .preUpdate)
    .addSystem(UpdateScoreSystem.self, on: .update)
\`\`\`

\`.startup\` runs once when the app launches. You can also build custom schedulers when your game needs its own execution model.

:::warning Early release
Be careful with system dependencies. If a system depends on another system that is not registered in the same scheduler, the app can fail at runtime.
:::

### Bundles

Bundles combine several components into one reusable unit. The \`@Bundle\` macro generates the code needed to unpack the bundle into components:

\`\`\`swift
@Bundle
struct EnemyBundle {
    let enemy = Enemy()
    let transform: Transform
    let health: Health
}

world.spawn(
    "Enemy",
    bundle: EnemyBundle(
        transform: Transform(),
        health: Health(30)
    )
)
\`\`\`

### Scriptable objects

If you prefer a Unity-like workflow for some gameplay code, Ada provides [\`ScriptableObject\`](https://docs.adaengine.org/adascene/scriptableobject) and [\`ScriptableComponents\`](https://docs.adaengine.org/adascene/scriptablecomponents):

\`\`\`swift
final class Player: ScriptableObject {
    func update(_ deltaTime: TimeInterval) {
        if input.isKeyPressed(.w) {
            // Move player.
        }
    }
}

world.spawn("Player") {
    ScriptableComponents(
        components: [
            Player()
        ]
    )
}
\`\`\`

This gives you a familiar object-style escape hatch while the engine remains ECS-first.

## AdaUI

Ada includes a UI framework called AdaUI. It is inspired by SwiftUI and is designed for both games and editor-like tools.

SwiftUI proved how productive declarative UI can be. AdaUI brings a similar style into the engine, so UI code can be written directly in Swift and rendered inside an Ada scene.

![AdaUI and SwiftUI layout diff for a media card stack](images/main/adaui_example_1.jpg "AdaUI and SwiftUI layout comparison for a media review card stack.")

![AdaUI and SwiftUI layout diff for a chat composer shell](images/main/adaui_example_2.jpg "AdaUI and SwiftUI layout comparison for a chat composer shell.")

### Views

A view implements the [\`View\`](https://docs.adaengine.org/adaui/view) protocol:

\`\`\`swift
struct GameOverView: View {
    var body: some View {
        Text("Game Over")
    }
}
\`\`\`

### Layout

AdaUI includes familiar stack layout primitives:

\`\`\`swift
struct GameOverView: View {
    var body: some View {
        VStack(spacing: 20) {
            Text("Game Over")
            Text("Try again")
        }
    }
}
\`\`\`

### Interactive elements

Buttons and other interactive controls can be composed in the same style:

\`\`\`swift
struct MenuView: View {
    var body: some View {
        Button("Start Game") {
            // Start game.
        }

        Button(action: {
            // Open settings.
        }, label: {
            Text("Settings")
                .foregroundColor(.red)
        })
    }
}
\`\`\`

### Modifiers

Modifiers apply style and behavior:

\`\`\`swift
struct GameOverView: View {
    var body: some View {
        VStack(spacing: 20) {
            Text("Game Over")
                .font(.system(size: 50))
                .foregroundColor(.red)
        }
    }
}
\`\`\`

### State and bindings

Views can store state and update when that state changes:

\`\`\`swift
struct GameOverView: View {
    @State private var isDead = false

    var body: some View {
        VStack(spacing: 20) {
            if isDead {
                Text("Game Over")
                    .font(.system(size: 50))
                    .foregroundColor(.red)
            }
        }
        .onEvent(YourGameEvent.UserDied) {
            self.isDead = true
        }
    }
}
\`\`\`

Bindings pass state between views:

\`\`\`swift
struct ParentView: View {
    @State private var isDead = false

    var body: some View {
        SubView(isDead: $isDead)
    }
}

struct SubView: View {
    @Binding var isDead: Bool

    var body: some View {
        if isDead {
            Text("Game Over")
        }
    }
}
\`\`\`

### Attaching UI to an entity

To show a view in the world, attach it with [\`UIComponent\`](https://docs.adaengine.org/adaui/uicomponent):

\`\`\`swift
let gameOverView = GameOverView()

world.spawn("GameOverView") {
    UIComponent(view: gameOverView)
}
\`\`\`

### Environment access

AdaUI views can read values from the environment. For example, a view attached to an entity can access the ECS world:

\`\`\`swift
struct DebugView: View {
    @Environment(\\.world)
    private var world

    var body: some View {
        Button("Spawn Enemy") {
            world.spawn("Enemy", bundle: EnemyBundle())
        }
    }
}
\`\`\`

### Images

Images can be used directly in UI:

\`\`\`swift
struct UserAvatarView: View {
    var body: some View {
        Image("@res://avatar.png")
    }
}
\`\`\`

AdaUI is especially important for the future of Ada because the editor is planned to be built on top of the same UI system that games can use.

![Ada Editor UI](images/main/ada-editor.png "The editor is planned around the same AdaUI foundations available to games and tools.")

## 2D features

Ada 0.1.0 is focused on building a strong 2D foundation.

### Sprites

Sprites are a core building block for many 2D games. Ada can render sprites from [\`Texture2D\`](https://docs.adaengine.org/adarender/texture2d) and other texture resources:

\`\`\`swift
let texture = try await AssetsManager.load(Texture2D.self, at: "@res://sprite.png")

world.spawn {
    Sprite(texture: texture)
    Transform()
}
\`\`\`

### Texture atlases and sprite sheets

Texture atlases can be used for animation, tile sets, and optimized rendering:

\`\`\`swift
let image = try await AssetsManager.load(Image.self, at: "@res://characters.png")
let textureAtlas = TextureAtlas(from: image, size: Vector2(16, 16))

world.spawn {
    Sprite(
        texture: textureAtlas[0, 1],
        size: Size(width: 16, height: 16)
    )
    Transform()
}
\`\`\`

If sprite size is not specified, Ada can infer it from the texture.

### Tilemaps

Ada includes a dedicated \`AdaTilemap\` module. The built-in demos include both custom tilemap examples and LDtk-based tilemap loading. This makes it possible to build levels visually and then load them into an ECS world.

The goal is to support practical 2D workflows: draw levels in an editor, load them as data, attach physics, and iterate quickly.

![Tilemap demo](images/main/tilemap.png "A tilemap scene rendered by Ada.")

### 2D physics

Ada includes \`AdaPhysics\`, backed by Box2D. You can attach collision components to entities and receive collision events through the event system.

Physics is integrated into the ECS world, so gameplay code can combine transforms, sprites, collision components, and systems in the same data-driven model.

## Scenes

A scene is a collection of entities, components, and resources that can be saved, loaded, and spawned into a world.

You can think about a scene as a prefab or level file: it describes a piece of your game that can be loaded when needed.

### Scene files

Scenes are saved as human-readable YAML. A scene file can include entities, component data, transforms, sprites, physics components, and resources:

\`\`\`yaml
version: 1.0.0
scene: Scene
world:
  entities:
  - name: Ground
    id: 122210699653662020
    components:
      AdaSprite.Sprite:
        tintColor:
          red: 1.0
          green: 1.0
          blue: 1.0
          alpha: 1.0
        flipX: false
        flipY: false
      AdaTransform.Transform:
        rotation:
          x: 0.0
          y: 0.0
          z: 0.0
          w: 1.0
        scale:
          x: 3.0
          y: 0.19
          z: 0.19
        position:
          x: 0.0
          y: -1.0
          z: 0.0
      AdaPhysics.Collision2DComponent:
        shapes:
        - fixture:
            box:
              _0:
                halfWidth: 0.5
                halfHeight: 0.5
                offset:
                  x: 0.0
                  y: 0.0
        mode:
          default: {}
  resources: {}
\`\`\`

### Loading scenes

Scenes are assets, so they can be loaded through the asset system:

\`\`\`swift
let scene = try await AssetsManager.load(Scene.self, at: "@res://game_scene.ascn")

world.spawn("Spawned scene") {
    DynamicScene(scene: scene)
}
\`\`\`

The spawned scene can attach its entities and resources under a parent entity.

### Hot reloading scenes

Scene hot reloading is one of the most important iteration features. When a scene file changes, Ada can apply those changes to a running scene without requiring a restart or a full rebuild. This makes level editing and gameplay tuning much faster.

:::info
Hot reload is an early feature, but the direction is clear: edit data, see the result immediately, and stay focused on the game instead of the build loop.
:::

## Events

Games and apps need to communicate constantly: collisions begin, buttons are pressed, UI opens, enemies spawn, players connect, and systems need to react.

Ada supports both global event-style messaging and ECS frame events.

### EventManager

You can subscribe to an event and store the cancellable token:

\`\`\`swift
let cancellable = world.subscribe(
    on: CollisionEvents.Began.self
) { payload in
    // Handle collision.
}

world.eventManager.sendEvent(SomeEvent())

// Or send globally:
EventManager.default.sendEvent(SomeEvent())
\`\`\`

### ECS events

For ECS-native workflows, Ada provides \`Events\` and \`EventSender\`:

\`\`\`swift
@System
func HostConnection(_ events: Events<OnConnect>) {
    for event in events {
        print("User connected", event.userId)
    }
}

@System
func ConnectionUpdate(_ sender: EventSender<OnConnect>) {
    sender(OnConnect(userId: "player#123"))
}
\`\`\`

:::note
ECS events are frame events: they are stored only for the current frame.
:::

## Assets

The asset system lets you load and save game data. Assets are referenced through handles, which makes hot reloading possible.

For example, loading a texture looks like this:

\`\`\`swift
let texture: AssetHandle<Texture2D> = try await AssetsManager.load(
    Texture2D.self,
    at: "@res://my_texture.png"
)
\`\`\`

The \`@res://\` prefix points to your app resource directory. By default, Ada looks for an \`Assets\` or \`Resources\` folder in your target. You can also set the resource directory manually.

To load from a specific bundle:

\`\`\`swift
let texture: AssetHandle<Texture2D> = try await AssetsManager.load(
    Texture2D.self,
    at: "my_texture.png",
    from: Foundation.Bundle(path: "")
)
\`\`\`

To enable hot reloading for an asset, pass \`handleChanges: true\`:

\`\`\`swift
let texture: AssetHandle<Texture2D> = try await AssetsManager.load(
    Texture2D.self,
    at: "@res://my_texture.png",
    handleChanges: true
)
\`\`\`

### Adding a new asset type

You can add support for custom assets by implementing the [\`Asset\`](https://docs.adaengine.org/adaassets/asset) protocol:

\`\`\`swift
struct MyAsset: Asset {
    init(asset decoder: AssetDecoder) async throws {
        // Decode asset contents.
    }

    func encodeContents(with encoder: AssetEncoder) async throws {
        // Encode asset contents.
    }

    static func extensions() -> [String] {
        ["txt"]
    }
}
\`\`\`

This makes the asset available to the same loading pipeline as built-in textures, sounds, scenes, and other resources.

## Audio

Ada includes an \`AdaAudio\` module backed by miniaudio. You can load an audio resource and play it from an entity:

\`\`\`swift
let backgroundSound = try await AssetsManager.load(
    AudioResource.self,
    at: "@res://background.wav"
)

let player = world.spawn {
    Player()
}

player.prepareAudio(backgroundSound)
    .setLoop(true)
    .play()
\`\`\`

Audio can be attached to entities, which opens the door for spatial sound and gameplay-driven playback.

## Rendering

Rendering in Ada is split into modules and plugins. The current codebase includes:

- \`AdaRender\` for render abstractions, cameras, materials, meshes, textures, render pipelines, and render graphs.
- \`AdaSprite\` for 2D sprite rendering.
- \`AdaCorePipelines\` for built-in rendering pipelines and shaders.
- Metal support on Apple platforms.
- WebGPU support through Dawn/Swan where enabled.
- Shader compilation and transpilation infrastructure built around SPIR-V tooling.

This release already includes the foundation for both 2D and 3D rendering. The 2D path is the most mature today. 3D exists — including meshes, cameras, materials, and a cube demo — but it needs more work before it feels complete.

Render graphs are an important part of the future direction. They make rendering work explicit and composable, which should help the engine grow from simple sprite scenes to more advanced pipelines.

## Platforms and tooling

Ada is a Swift Package using Swift 6.2. The package currently declares Apple platform targets such as macOS 15, iOS 18, tvOS 18, and visionOS 2. It also contains conditional compilation and platform backends for Linux, Windows, Android, WASI/WebAssembly, Metal, WebGPU, X11, and browser runtimes.

Not every platform is equally mature yet. Apple platforms are the most ready today, while Windows, Linux, Android, and Web are part of the active cross-platform direction.

The repository also includes SwiftPM plugins and tools, including:

- an Ada web export plugin,
- WebGPU/Tint related build tooling,
- a texture atlas builder tool and plugins,
- shader transpilation tooling,
- generated documentation support through DocC.

## Examples

The repository includes examples under [\`Demos\`](https://github.com/AdaEngine/AdaEngine/tree/main/Demos), including:

- sprite rendering,
- many sprites / stress examples,
- custom materials,
- 2D lighting,
- transparency,
- text rendering,
- gamepad input,
- scene loading,
- LDtk tilemaps,
- scriptable components,
- collision events,
- UI examples such as buttons, text fields, scene views, animated text, and a Kanban board,
- a simple 3D cube example,
- small game demos such as Snowman Attacks.

Examples are important because they show what the engine can already do and also act as practical tests for engine workflows.

![Duck Hunt demo](images/main/duck_hunt.png "A small Duck Hunt style demo running with Ada.")

![Space Invaders demo](images/main/space_invaders.jpeg "A Space Invaders style demo from the Ada examples.")

## Why I built Ada

Making games was my childhood dream. I started learning Java because I wanted to make Minecraft mods. Later I became an iOS engineer, but the dream of building games never disappeared.

I spent a lot of free time learning Godot, exploring the game development community, and trying to understand how engines work internally. I started with a small Metal project, kept experimenting, and after years of work reached this milestone: the first Ada release.

I love open source. I love Swift. I have built many open source Swift projects, and I wanted to see what would happen if Swift was used not only for apps, but also for a full game engine.

Swift has a lot to offer: value types, protocol-oriented design, macros, structured concurrency, memory safety, strong tooling, and a syntax that is pleasant to write. The biggest problem is not the language — it is the idea that Swift belongs only to macOS and iOS development.

I do not believe that is true. Swift can be more than that. Ada is my attempt to help prove it.

## What's next?

Ada 0.1.0 is a beginning, not a finish line. The next phase is about expanding the engine, polishing the experience, and growing the community.

### More platforms

The long-term goal is to support as many platforms as possible. Swift is a safe and powerful language, and I believe it can be a great fit for cross-platform game development.

The next important platform work includes WebAssembly/WebGPU, Linux, Android, and continued Windows support.

### The editor

Game developers want to prototype faster and write less boilerplate. AdaUI gives us the foundation to build an editor with the same UI framework that games can use.

Building the Ada Editor in AdaUI is an important goal: it will improve the UI framework, validate the engine tooling, and make Ada more approachable for users who prefer visual workflows.

### 3D rendering and polish

The 2D feature set is the main focus of this release, but 3D support is already present and will continue improving. There is a lot of work to do: better materials, more complete rendering features, MSAA, richer scene tooling, model workflows, and more.

The engine also needs polish across many systems: asset workflows, hot reloading, editor integration, diagnostics, examples, and API design.

### Documentation and tutorials

The API is still unstable and documentation is sparse in places. In the near future, Ada needs more tutorials, better guides, and more examples that show complete workflows from project setup to finished game mechanics.

Good documentation is not optional. It is part of the engine.

## Join Ada

If any of this sounds interesting, please check out [Ada on GitHub](https://github.com/AdaEngine/AdaEngine), read the [tutorial series](https://docs.adaengine.org/tutorials/adaengine/), explore the examples, and join the discussion.

Ada is currently built by volunteers. If you want to help build a Swift game engine — with code, documentation, examples, testing, design feedback, or ideas — you are very welcome.

This is only version 0.1.0, but it is the start of something I have wanted to build for a long time.

Let's make games with Swift.
`,zi=`---
title: "AdaEngine 1.0.0: From an Engine to a Game Development Environment"
slug: "introducing-adaengine-1-0-0"
description: "A new Ada Studio with AI agents and A2UI, AdaScript with AOT, native Android support, multiplayer, expanded 3D rendering, and Ada Cloud — what is new in AdaEngine 1.0.0."
date: "2026-10-11"
author: "SpectralDragon"
tags:
  - release
image: images/articles/ada-engine-release-1-0-0-visionos-designed.png
published: true
featured: true
---

![AdaEngine 1.0.0 release cover](images/articles/ada-engine-release-1-0-0-visionos-designed.png "AdaEngine 1.0.0 — Ada Studio in a spatial workspace.")

We are introducing **AdaEngine 1.0.0**, a major update to our open-source game engine built with Swift.

Our first public release established the foundation: ECS, rendering, scenes, assets, physics, audio, and AdaUI. Since then, we have been working to bring these capabilities together into a practical game development workflow.

Version 1.0.0 introduces a new Ada Studio with AI agents and interactive A2UI tools, significantly expands AdaScript, and adds native Android support, multiplayer, more advanced 3D rendering, and cloud infrastructure for sharing user-created games.

The journey from a first scene to a game you can share now runs through a connected set of tools.

## The new Ada Studio

The biggest addition is **Ada Studio**, a development environment for AdaEngine. It brings together project management, code, scenes, assets, interfaces, and game execution.

Studio supports both Swift and AdaScript projects. Its shared interface is built with AdaUI: we use our own UI framework for an everyday development tool and improve it through real workloads.

![Ada Studio desktop](images/studio/desktop.png "Ada Studio brings code, scenes, and development tools into one workspace.")

### Editor Mode

Editor Mode provides a workspace with a project navigator, document tabs, a scene viewport, and an Inspector.

You can create and edit 2D and 3D scenes, manage entity hierarchies, add components, and configure cameras, lighting, physics, and materials. Move, Scale, and Rotate tools let you work directly in the viewport, while Undo and Redo make experimentation easier.

The workspace can be split into two panes: keep code beside a scene, or edit several documents at once.

### Agent Mode

Desktop Studio now includes **Agent Mode**, a dedicated interface for developing with an AI agent.

Conversations and their results sit at the center of this mode. You can switch sessions, share selected code and images with an agent, open changed files, and return to the regular editor.

Both modes share the same documents and project state, making it easy to move between discussing a task and editing it yourself.

On macOS, Studio connects to external agents through the **Agent Client Protocol (ACP)**. Its catalog discovers installed agents and offers compatible adapters for Codex and Claude Code; it also recognizes Gemini CLI, OpenCode, GitHub Copilot, and Sloppy ACP. Compatible distributions can be installed and connected from Studio. Authentication stays with the selected agent.

Conversations are saved with the project. Switching sessions preserves drafts, attachments, and selected context, while a running task remains associated with its original conversation. An agent's changes can be opened in the regular editor and reviewed as a diff. Each project window runs one agent task at a time.

Agent Mode and the regular chat in Editor Mode share the same tools. The interface changes how the workspace is organized; available actions depend on the capabilities of the current host.

![Agent Mode in Ada Studio](showcases/adaengine-1-0-0/agent-mode.png "Agent Mode: project sessions, context, and a document workspace.")

### Tilemap Editor and assets

Studio now has a built-in tilemap editor with painting, erasing, layers, a tile palette, zoom, and panning.

The tileset editor configures tile sources and their geometry. For 2D lighting, you can define light-occlusion polygons and override them for individual map cells.

Studio also includes a texture atlas editor, image previews, and GLB/glTF import. A model can be opened in a 3D preview, an animation clip selected, and the model placed in a scene.

![Tilemap Editor](showcases/adaengine-1-0-0/tilemap-editor.png "Editing the Medieval Arena map: canvas, layers, and tile palette.")

### Code Editor and debugging

The code editor supports syntax highlighting for Swift, AdaScript, YAML, and GLSL, along with completion, hints, definition navigation, and diagnostics. Search works within a file or across the project.

Swift projects on macOS have integrated **LLDB** support: breakpoints, stepping, threads, call stacks, variables, watches, and a command console.

AdaScript supports diagnostics, execution in Play, and hot reload. Full execution debugging for AdaScript remains a future step.

## AI agents: from an idea to a working scene

Studio agents work with the project itself: code, scenes, assets, settings, and execution results. On desktop, these capabilities are exposed through editor tools and MCP; on mobile, they are provided by the embedded agent runtime.

### Project context and engine knowledge

An agent can read the project structure, retrieve exact API and component descriptions, find documentation, and open examples. Reference material ships with Studio and is available offline.

This helps the agent use existing engine features and work with actual component fields. Scene tools support reading and structured changes, with document revision checks and Undo.

### Images, tiles, and 3D assets

Images can be attached to a conversation as visual references. Mobile Studio also supports pasting images and annotating screenshots to communicate a desired result or a problem more precisely.

Agent tools cover several parts of asset preparation:

- Creating procedural textures: solid colors, gradients, checkerboards, noise, and flat normal maps.
- Generating and editing images when an image provider is configured.
- Reading, editing, and packing texture atlases.
- Creating tilesets and editing tilemap layers and cells.
- Validating and importing GLB/glTF files, and inspecting model structure, materials, skeletons, and animation clips.
- Changing PBR parameters and assigning textures to model materials.
- Searching online reference material and downloading assets into the project for subsequent validation.

The available tools depend on the platform. Importing and configuring an existing 3D model is supported; rig creation and skeletal keyframe editing require separate tools.

### Game development harness

We added the built-in **\`ada-game-builder\`** workflow to help an agent move through the full development cycle, from a game mechanic to a result that can be checked.

It covers scenes and scripts, assets, desktop and touch controls, HUDs, restarting the game, and verification. For longer tasks, the workflow uses project notes about design and progress to preserve decisions between sessions.

Studio ships with skills for 3D assets, materials, animations, and UI forms. An agent can find and read the relevant instructions as it works. Mobile Studio can also import custom Markdown skills and store persistent instructions.

### Checking results and fixing errors

An agent can start builds, read diagnostics and logs, validate scenes, and run isolated simulations. Mobile simulation lets it supply keyboard input, advance a game by several frames, and inspect entity positions and component values.

Visible Play and completed GPU-frame capture are available for visual checks. On mobile, the agent can send a captured frame to a configured vision model for analysis. Desktop tools also expose CPU metrics and profiler recordings for embedded game sessions.

Builds, simulation, and visible execution check different aspects of a project. Logic checks help find behavioral errors; rendering, audio, networking, and touch interaction need to be checked in Play.

### Mobile agents and background tasks

On iPhone and iPad, the agent runs inside Studio and uses tools scoped to the current project. You can select a provider and model, configure step limits and repair attempts after a failed check, and choose whether Play opens automatically.

On iOS/iPadOS 26, user-started tasks can continue in the background through the system's continued processing mechanism. An activity shows the current phase, duration, and errors. The system controls available background time; Play rendering and frame capture require the app to be open.

## A2UI: interactive tools inside the chat

**A2UI** lets an agent respond with an interactive interface. The agent describes a form declaratively, and Studio renders it with native AdaUI components inside the conversation. Elements can appear incrementally as the response arrives.

Our forms catalog includes text, rows, columns, buttons, input fields, toggles, selectors, and numeric sliders. Values are bound to the form's data model. Required fields and allowed ranges are validated locally: errors appear beside the inputs, and an invalid form cannot be submitted.

::video[Native A2UI controls](showcases/adaengine-1-0-0/a2ui-controls.mp4 "A2UI in Studio: an NPC role selector, dialog toggle, and slider. The form uses demonstration data; the video shows local controls." poster="showcases/adaengine-1-0-0/a2ui-controls.png")

### From a form to a game interface

For example, you can ask an agent to prepare an NPC configuration form with a name, behavior parameters, and dialog options. When you submit the form, its values return to the original session, and the agent continues with your choices.

A generated UI preview can be opened with **Open in UI Designer**. Studio creates a regular \`.ui\` project asset that you can edit visually or in YAML, save, and include in your game. Export preserves native components, bindings, current values, and form validation. Button actions connect to application logic through the usual AdaUI mechanisms.

On iPhone, **Open UI Source** opens the exported asset in the file editor. This hands the interface over to the project; later manual Designer changes are not automatically sent back to the agent.

![An A2UI form in UI Designer](showcases/adaengine-1-0-0/ui-designer-npc.png "NPCProfile.ui: a form exported from A2UI and opened in the regular UI Designer.")

### Scene tools

A chat card can become a small editor tool. An agent might create an NPC placement card with a copy count and spacing, or a color card with a system color picker and an Apply button.

Supported local actions run directly in Studio without another model request. Cards can duplicate an entity subtree, change a registered color field, or apply several scene edits in one transaction.

Studio checks the scene revision before applying an edit. If the document changed independently, a stale card asks for refreshed data. Desktop changes enter the regular Undo/Redo history; an iPhone card stores the information needed to undo its latest application. These changes affect the scene being edited; an already running Play session must be restarted.

### Native UI on desktop and iPhone

The same cards are available in macOS ACP chat and embedded iPhone chat. Their state and entered values are saved with the session. Form submissions return to the conversation that created them and preserve the current message draft.

Inside the engine, the integration is provided by **\`AdaA2UI\`**, an A2UI v0.9.1 adapter with its own forms catalog. It can be added to AdaUI applications and connected to an agent through event callbacks. Interactive responses can therefore become part of your own development tools as well as Studio.

## Studio on desktop and mobile

Desktop Studio provides a workspace with multiple panes, build tools, debugging, and Git integration.

Mobile Studio is adapted for iPhone and iPad. On iPhone, project navigation, files, code, scenes, Play, and chat have dedicated screens. iPad offers a wider workspace.

AdaScript projects can be edited and run in the embedded runtime on a mobile device, making phones and tablets useful for prototyping and testing touch controls.

![Ada Studio mobile](images/studio/mobile-play-device.png "Checking a game in Play on iPhone.")

### Ada Player

**Ada Player** lets you send a supported project from Studio to another device for testing.

Studio discovers Players on the local network, connects through a pairing code, transfers the project, and receives execution messages. This shortens the path between changing a game and checking it on a device.

### visionOS and spatial applications

Version 1.0.0 introduces a foundation for immersive visionOS applications.

AdaEngine can render a world in a fully immersive space, use separate projections for each eye, and support spatial interaction with objects. Compatible devices can use foveated rendering.

AdaUI panels can be placed in spatial windows through the native host. The [Immersive Garden](https://github.com/AdaEngine/Ada/tree/main/Demos/ImmersiveGarden) example combines a game world with control tools. This is a foundation for spatial applications; a full Studio port to visionOS and a general XR export path are still ahead.

## AdaScript: a language for game logic

**AdaScript** is a scripting language integrated with AdaEngine and Ada Studio. It lets you write game logic, define components and systems, attach behavior to entities, and use engine APIs.

The language uses \`.ada\` files and supports functions, classes, structs, collections, and asynchronous operations. It is dynamically typed by default; strict type checking can be enabled for individual files or an entire project.

### Project structure and the .ada directory

An AdaScript project is a regular directory containing source files, assets, and configuration. Scripts with the \`.ada\` extension live in \`Sources/\`, while the hidden \`.ada/\` directory stores project settings and Studio's working data.

A small game project might look like this:

\`\`\`text title="MyGame/"
MyGame/
├── .ada/
│   └── project.json
├── Sources/
│   ├── PlayerController.ada
│   ├── Health.ada
│   ├── GameRules.ada
│   └── HealthRegeneration.ada
└── Assets/
    ├── Scenes/
    │   └── Main.ascn
    ├── Maps/
    │   └── Level.tilemap
    ├── Tiles/
    │   └── Level.tileset
    ├── Textures/
    │   └── Player.png
    └── UI/
        └── HUD.ui
\`\`\`

\`Sources/\` contains game logic: systems, components, resources, and scriptable behavior. \`Assets/\` contains scenes, images, models, audio, tilemaps, and UI assets. These directory paths can be changed in project settings.

The main configuration file is **\`.ada/project.json\`**. It defines the project name, build system, file locations, entry point, runtime plugins, and other settings. Here is a configuration for a 2D game:

\`\`\`json title=".ada/project.json"
{
  "schemaVersion": 3,
  "project": {
    "name": "MyGame"
  },
  "build": {
    "system": "adascript"
  },
  "paths": {
    "sources": "Sources",
    "assets": "Assets",
    "resourceRoots": ["Assets"]
  },
  "runtime": {
    "moduleName": "MyGame",
    "entry": {
      "scene": "Assets/Scenes/Main.ascn"
    },
    "plugins": {
      "preset": "game2d",
      "presetVersion": 1
    }
  },
  "editor": {
    "startupScene": "Assets/Scenes/Main.ascn"
  }
}
\`\`\`

\`build.system\` selects the AdaScript path. \`paths\` defines source and asset locations, \`runtime.entry.scene\` selects the game's initial scene, and \`runtime.plugins\` controls the available engine features. The \`game2d\` and \`game3d\` presets can be extended through \`enable\` and \`disable\`. \`editor.startupScene\` specifies a fallback scene for execution inside the editor.

The same file stores named input actions in \`inputActions\`, launch parameters, and runtime window settings. The main fields are available through **Project Settings**, so everyday configuration can be done in Studio's interface.

Additional files and directories appear inside \`.ada/\` as you work:

- \`workspace/\` — open-document state and project agent sessions.
- \`chat-ui/\` — additional A2UI card state and undo data in mobile Studio.
- \`libraries.lock.json\` — AdaScript dependencies pinned to exact Git commits.
- \`libraries/\` — the installed source files of those libraries.
- \`cli-build/\` — the build cache created by the CLI.
- \`android-signing/\` — development-signing keys for Android APKs, created during export.
- \`publication-images/\` — the cover and screenshots selected for publishing from Studio.

The relevant tools create these directories as needed. \`project.json\` describes the game, while \`workspace/\` and \`cli-build/\` support editing and builds. A library lockfile can be saved to restore pinned versions on another computer; keeping \`libraries/\` alongside it lets you share a project with dependencies already installed for offline work.

In a portable AdaScript project, Studio's host provides the application lifecycle, so a separate \`main()\` and \`Package.swift\` are not needed. Swift projects additionally use \`Package.swift\` and connect AdaScript through a build plugin. Exports go to \`Exports/macOS\`, \`Exports/Web\`, or \`Exports/Android\` by default.

### Annotations

Annotations connect AdaScript declarations to the engine:

- \`@system\` registers an ECS system.
- \`@component\` and \`@resource\` describe game data.
- \`@query\` and \`@res\` provide access to components and resources.
- \`@scriptable\` attaches behavior to an entity.
- \`@export\` makes behavior fields persistent and editable in the Inspector.
- \`@tool\` declares a Studio tool with its own \`.ui\` panel and editor actions.
- Network annotations describe commands, RPCs, and replicated components.

### What id means in annotations

\`id\` is a declaration's stable name in the engine. In \`@component(id: "game.health")\`, for example, \`game.health\` identifies the Health component type. That type can be attached to many entities, each with its own health values and numeric \`entity.id\`.

Identifiers are used for registration, Swift-side data lookup, scriptable behavior persistence, system ordering, and network schemas. An explicit \`id\` lets you rename a class in source code while keeping its external identity. Changing the ID itself requires updating references and accounting for previously saved data.

The \`game.\` prefix is a useful naming convention. It does not create a language namespace. A library can choose its own prefix, such as \`combat.health\`, to avoid collisions with game declarations.

A \`@system\` ID defaults to the class name; an explicit ID is useful for \`@after\` and \`@before\`. An ID is required for \`@scriptable\`, \`@tool\`, and network declarations such as \`@network_command\`, \`@rpc\`, and \`@replicated_component\`. Where supported, \`version\` separately describes the declaration or schema version. Identifiers must be unique within their respective registry.

### Entity data: @component

A component stores data for an individual entity. Each character can have its own current and maximum health:

\`\`\`adascript title="Health.ada"
@component(id: "game.health")
struct Health {
    @export var current = 100.0;
    @export var maximum = 100.0;
}
\`\`\`

### Entity behavior: @scriptable

\`@scriptable\` describes behavior that can be attached to an entity in a scene. This example moves a character horizontally, with \`speed\` exposed in Studio's Inspector:

\`\`\`adascript title="PlayerController.ada"
@scriptable(id: "game.player-controller")
class PlayerController {
    @export var speed = 5.0;

    @component(required: true)
    var transform: Transform;

    @res
    var input: Input;

    func update(context) {
        var right = input.getActionStrength("MoveRight");
        var left = input.getActionStrength("MoveLeft");
        var direction = right - left;
        var distance = direction * speed * context.deltaTime;

        var position = transform.position;
        position[0] += distance;
        transform.position = position;
    }
}
\`\`\`

\`@component(required: true)\` binds the property to the Transform of the entity the script is attached to. \`@res\` provides the current world's Input resource. The \`MoveLeft\` and \`MoveRight\` actions are configured in **Project Settings → Input Bindings**; this example requires the Input plugin to be enabled.

\`@scriptable\` supports \`ready(context)\`, \`update(context)\`, \`fixedUpdate(context)\`, \`event(events, context)\`, and \`destroy(context)\`. \`ready\` runs when behavior is attached, and \`destroy\` runs when it is removed. Asynchronous tasks can wait for asset loading, the next frame, or a timer while remaining associated with the game object's lifecycle.

### Shared world settings: @resource and @res

A resource stores shared world data. For example, health regeneration speed can be moved from individual characters into game rules:

\`\`\`adascript title="GameRules.ada"
@resource(id: "game.rules", autoInsert: true)
struct GameRules {
    @export var healthRegenPerSecond = 5.0;
}
\`\`\`

In a SwiftPM project, \`AdaScriptBuildPlugin\` generates backing types for components and resources. \`autoInsert: true\` inserts the resource into the world before systems are installed. A system or scriptable behavior can then access it with \`@res var rules: GameRules;\`.

### Systems and scheduling: @system

\`@system\` registers a class as an ECS system. Its \`update(context)\` method is called by the selected **scheduler**, a stage in the world's system execution cycle. The \`scheduler\` parameter selects that stage, and \`context.deltaTime\` provides its current time step.

The standard cycle includes:

- \`startup\` — initialization once on the scheduler runner's first update; it runs again when the world is restarted.
- \`preUpdate\` — the stage before the main update.
- \`update\` — the main game logic stage and the default when \`scheduler\` is omitted.
- \`postUpdate\` — the stage after the main update.

A startup system can create an entity with components from our project:

\`\`\`adascript title="GameSetup.ada"
@system(scheduler: "startup", id: "game.setup")
class GameSetup {
    func update(context) {
        context.world.spawn([Transform(), Health()]);
    }
}
\`\`\`

Even in \`startup\`, the system entry point is named \`update(context)\`. The class constructor creates the script instance; the startup system gets access to the game world and performs initial setup. The HealthRegeneration system below uses \`update\` and executes its logic whenever that stage runs.

Ordering can be expressed with \`@after\` and \`@before\`, using another system's ID:

\`\`\`adascript title="System ordering"
@after(id: "game.health-regeneration")
@system(scheduler: "update", id: "game.health-observer")
class HealthObserver {
    func update(context) {
        // Logic that runs after HealthRegeneration.
    }
}
\`\`\`

Both systems must belong to the same AdaScript module and scheduler. Unknown IDs, self-dependencies, and cycles are rejected during validation. Additional schedulers can be set up on the Swift side of the host. The \`fixedUpdate(context)\` callback on \`@scriptable\` belongs to the behavior lifecycle; it is a separate mechanism from these standard stages.

### Working with many entities: @query

A system accesses matching entities through \`@query\`. Here it updates every Health component using the shared GameRules resource from the previous example:

\`\`\`adascript title="HealthRegeneration.ada"
@system(scheduler: "update", id: "game.health-regeneration")
class HealthRegeneration {
    @query(Health)
    var characters;

    @res
    var rules: GameRules;

    func update(context) {
        var amount = rules.healthRegenPerSecond
            * context.deltaTime;

        for (var entity in characters) {
            if (entity.health.current < entity.health.maximum) {
                var next = entity.health.current + amount;

                if (next > entity.health.maximum) {
                    next = entity.health.maximum;
                }

                entity.health.current = next;
            }
        }
    }
}
\`\`\`

\`@system\` registers the system with the scheduler, while \`@query(Health)\` selects active entities with a Health component. Inside the loop, the component is available as \`entity.health\`; writing a field updates ECS storage. This is useful for shared logic that processes many objects.

A query can fetch several components and apply filters. If the project registers Player and Frozen components, a system can declare this query:

\`\`\`adascript title="A query with filters"
@query(Health, Transform, with: Player, without: Frozen)
var players;
\`\`\`

Its rows expose \`entity.health\` and \`entity.transform\`. Filters check component presence: the query includes entities with Player that do not have Frozen. Query row data is valid during the current iteration; keep the values you need between system updates rather than retaining row references.

### Asynchronous logic: async/await

AdaScript can express a sequence of operations with **\`async func\`** and **\`await\`**. Waiting suspends that task while the game continues updating. A regular callback starts such a function with \`Tasks.start(...)\`:

\`\`\`adascript title="DelayedAnnouncement.ada"
async func announceLater() {
    await Time.sleep(1.0);
    System.print("One game-time second passed");

    await Tasks.nextFrame();
    System.print("The next frame is ready");
}

@system(id: "game.announcement")
class AnnouncementSystem {
    var started = false;

    func update(context) {
        if (!started) {
            started = true;
            Tasks.start(announceLater());
        }
    }
}
\`\`\`

\`Time.sleep\` uses scheduler game time and stops advancing when the scheduler is paused. \`Time.sleepRealTime\` uses a monotonic clock; the task still resumes at a dispatch point in the scripting runtime. \`Tasks.nextFrame\` waits for the next frame. \`Tasks.start\` returns a handle with \`status()\` and \`cancel()\`.

Asynchronous operations are also available for assets. Loading an image returns a result that can be checked after \`await\`:

\`\`\`adascript title="Asynchronous asset loading"
async func loadPlayerTexture() {
    var result = await Assets.loadAsync(
        "@res://Textures/Player.png"
    );

    if (result.isSuccess()) {
        System.print("Player texture is ready");
    } else {
        System.print(result.message());
    }
}
\`\`\`

Start this function with \`Tasks.start(loadPlayerTexture())\` as well. Operations that can fail expose \`isSuccess()\`, \`value()\`, \`errorCode()\`, and \`message()\`. Saves provides asynchronous persistence operations, and \`Tasks.promise()\` can connect a wait to the result of another callback.

The \`update(context)\` methods and \`@scriptable\` callbacks remain synchronous; they start a separate async function. Contexts, query rows, resource views, and commands are valid only within the callback. Pass independent values into a task, such as a number, a string, or a copy of the data you need. Types whose lifetime is tied to a callback can be marked \`@nonsendable\`; the runtime also checks transferred values. Continuations execute in the serialized scripting runtime, rather than on a background I/O thread.

### Accessing AdaScript data from Swift

In a SwiftPM project, \`AdaScriptBuildPlugin\` generates backing types for AdaScript components and resources, and the generated plugin registers them with the engine. The names of those Swift types are an internal generation detail. Integrations should use the declaration name or its stable ID, such as \`Health\` or \`game.health\`.

After installing \`AdaScriptPluginsGenerated()\`, a component can be retrieved from the same world by ID and its reflected fields read. Here, \`world\` is the game World and \`playerID\` identifies an existing entity with Health:

\`\`\`swift title="Reading Health from Swift"
import AdaECS

if let component = world.getComponent(
    named: "game.health", from: playerID
), let descriptor = ComponentReflectionRegistry.descriptor(
    named: String(reflecting: type(of: component))
) {
    let fields = descriptor.readPayload(from: component)
    if case .double(let current)? = fields["current"] {
        print("Health:", current)
    }
}
\`\`\`

Similarly, \`world.getResource(named: "game.rules")\` returns a registered resource as \`any Resource\`. The scripting bridge provides an SPI for reading a specific field of a generated resource:

\`\`\`swift title="Reading GameRules from Swift — SPI"
@_spi(Scripting) import AdaECS

if let resourceType = RuntimeTypeRegistry.resourceType(
    named: "game.rules"
), let descriptor = RuntimeResourceReflectionRegistry
    .descriptor(for: resourceType),
   let field = descriptor.fields.first(where: {
       $0.key == "healthRegenPerSecond"
   }),
   case .double(let rate)? = world.readResourceField(
       type: resourceType, field: field
   ) {
    print("Regeneration per second:", rate)
}
\`\`\`

The SPI supports scripting bridge integrations and can change separately from the public API. Read data during a coordinated world access phase, such as a Swift system that declares access to the relevant data. The resulting values can be passed to Swift UI code or other game logic.

Runtime-defined components in the portable runtime and AOT use a world-local schema and payload. They can be read without knowing the generated Swift type:

\`\`\`swift title="A runtime component from Swift"
import AdaECS

if let schema = world.runtimeComponentDescriptor(
    named: "game.health"
), let health = world.getRuntimeComponent(
    schema.componentID, from: playerID
), let index = schema.fields.firstIndex(where: {
    $0.key == "current"
}) {
    print(health.values[index])
}
\`\`\`

In native AOT, scalar resources declared by the compiled module are stored in the public \`AdaScriptNativeResources\` resource container. Its \`values\` is indexed first by resource ID, then by field name:

\`\`\`swift title="A native AOT resource from Swift"
import AdaECS
import AdaScripting

let rules = world.getResource(AdaScriptNativeResources.self)
let rate = rules?.values["game.rules"]?["healthRegenPerSecond"]
print(rate as Any)
\`\`\`

This last path applies to builds with native AOT support. If data is originally declared in Swift, it can be retrieved through regular typed ECS APIs, while AdaScript binds the same data with \`@query\`, \`@component\`, and \`@res\`. Choose the API that matches how your project registers its data.

### Studio tools: @tool

Studio on macOS lets you create **custom tools in AdaScript**: add a panel to the right sidebar, bind its controls to script fields, and perform actions on the open scene. \`@tool\` describes the tool, \`.ui\` defines its interface, and AdaScript methods implement its behavior.

Tools live beside the game in a dedicated project directory:

\`\`\`text title="Tool module"
Tools/
└── LevelHelper/
    ├── LevelHelper.ada
    └── LevelHelper.ui
\`\`\`

Each directory directly inside \`Tools/\` forms a module. Its \`.ada\` files and relative imports are compiled together. The reserved \`Tools/\` directory is excluded from game script loading: the tool runs in the editor rather than becoming a game system.

For example, **Level Helper** creates a row of entities with Transform. Its annotation defines a stable ID, name, version, API version, and document permissions; \`activate(editor)\` registers the panel:

\`\`\`adascript title="LevelHelper.ada"
@tool(
    id: "studio.level-helper",
    name: "Level Helper",
    version: "1.0.0",
    api: 1,
    platforms: ["macos"],
    permissions: [
        "editor.documents.read",
        "editor.documents.write"
    ]
)
class LevelHelper {
    @export var count = 3.0;
    @export var status = "Open a scene, then Generate.";

    func activate(editor) {
        editor.addPanel(
            id: "level-helper",
            title: "Level Helper",
            location: "right",
            ui: "LevelHelper.ui"
        );
    }

    func generate(editor) {
        if (editor.scenePath == "") {
            status = "Open a scene first.";
            return;
        }

        var total = Math.clamp(count, 1.0, 32.0);
        var i = 0;
        while (i < total) {
            editor.createEntity(
                name: "Generated " + (i + 1),
                x: i * 48.0,
                y: 0.0
            );
            i += 1;
        }
        status = "Generated " + total + " entities.";
    }
}
\`\`\`

The \`LevelHelper.ui\` path is resolved relative to the declaring \`.ada\` file and must remain inside the module. In Studio API 1, a tool can register up to eight right-sidebar panels with unique IDs. The host removes them when the tool is disabled or its project closes; the script can additionally implement \`deactivate()\` if needed.

The interface uses the regular \`.ui\` format and can be edited in UI Designer. Our example needs a slider, a button, and a result label:

\`\`\`yaml title="LevelHelper.ui"
format: ada.ui
schemaVersion: 1
inputs:
  - name: count
    type: number
    defaultValue: 3
  - name: status
    type: string
    defaultValue: Ready
actions:
  - name: generate
root:
  id: level-helper
  type: VStack
  arguments:
    spacing: {value: 12}
  children:
    - id: count
      type: Slider
      arguments:
        value: {binding: count}
        min: {value: 1}
        max: {value: 32}
        step: {value: 1}
    - id: generate
      type: Button
      arguments:
        title: {value: Generate}
      actions:
        action: generate
    - id: status
      type: Text
      arguments:
        text: {binding: status}
\`\`\`

Each input binds to an \`@export\` field with the same name and a compatible type. Strings, booleans, integers, and floating-point numbers are supported. The panel starts with the script instance's values; \`.ui\` \`defaultValue\` fields are used for Designer previews. Before an action, control values are copied to the tool's fields, and after it finishes, values are copied back to the interface. The \`generate\` action calls \`func generate(editor)\`; tool callbacks are synchronous.

**Scene changes are applied as one batch.** \`editor.createEntity(...)\` stages entities, and Studio applies them only after the callback succeeds. In this example, one Generate creates the entire row, one Undo removes it, Redo restores it, and regular Save persists the scene. If the callback fails or the original scene has changed, the staged batch is not applied. \`editor.scenePath\`, \`editor.sceneRevision\`, and \`editor.entityCount\` are also available; an action can create up to 256 entities.

**Studio manages enablement and access.** Tools are disabled by default. The wrench button opens Studio Tools; before running code or displaying \`.ui\`, Studio asks you to review permissions and choose **Allow and Enable**. Versions, enablement, and access settings live in **Settings → Project → Studio Tools**. **Revoke Access** immediately removes panels and cancels pending actions. Consent is stored locally for each project; changes to the source location, API, platforms, or requested permissions require consent again.

The current runtime implements \`editor.documents.read\` and \`editor.documents.write\`. The static schema can describe a wider permission set, but this host does not yet expose network, process, clipboard, or workspace file APIs.

**Reload lets you refine a tool without closing the project.** A valid \`.ui\` reload preserves entered values. A successful script reload replaces its instance and registrations; an invalid script or interface keeps the previous working version active and reports diagnostics. The runtime bounds callback execution time, loops, memory, and recursion.

This layer is available **on macOS**. iPadOS support, command, menu, and formatter registration, async callbacks, and marketplace distribution remain future steps. Panels use \`.ui\`.

The [Studio Tools documentation](https://docs.adaengine.org/adaengine/studiotools/) covers lifecycle, bindings, scene access, and reload. You can copy the [complete Level Helper example](https://github.com/AdaEngine/Ada/tree/main/Editor/Documentation/Examples/StudioTools/LevelHelper) into your project's \`Tools/LevelHelper/\` directory.

### AdaScript addons: reusable libraries

Game logic can be packaged as an **AdaScript addon**, a library of functions, ECS systems, and scriptable behavior. Shared damage logic, inventory systems, or a character controller can be reused across games.

A library lives in a separate repository. Its root contains \`ada-library.json\`, which describes its identifier, version, source files, and dependencies:

\`\`\`text title="CombatAddon/"
CombatAddon/
├── ada-library.json
└── Sources/
    └── Damage.ada
\`\`\`

\`\`\`json title="ada-library.json"
{
  "schemaVersion": 1,
  "id": "example.combat",
  "version": "1.0.0",
  "api": 1,
  "sources": ["Sources/Damage.ada"],
  "dependencies": []
}
\`\`\`

\`sources\` lists all library source files, including imported helper files. For example, \`Damage.ada\` might contain this function:

\`\`\`adascript title="CombatAddon/Sources/Damage.ada"
func applyDamage(current, damage) {
    var remaining = current - damage;
    if (remaining < 0) {
        return 0;
    }
    return remaining;
}
\`\`\`

In Studio, open **Settings → Project → AdaScript Libraries**, enter a public GitHub repository and a tag or commit, then select **Install / Update**. Rebuild the game or restart Play after installation. The current provider supports public GitHub repositories.

A function from an installed addon can be imported by library ID, independently of where the game script is located:

\`\`\`adascript title="Importing into a game"
import { applyDamage }
    from "@example.combat/Sources/Damage";

var health = applyDamage(100.0, 25.0); // 75
\`\`\`

Library \`@system\` and \`@scriptable\` declarations participate in normal game module registration. Required engine features are enabled through Runtime Settings. Libraries share the game's module, so their classes, functions, and annotation IDs must have unique names.

Installation stores source files in \`.ada/libraries/\` and exact Git commits in \`.ada/libraries.lock.json\`. Libraries can have their own dependencies, also pinned to specific commits. **Restore Locked Libraries** restores the same set on another computer. Builds and execution use installed sources and do not download libraries automatically.

For a fully offline project, keep both the lockfile and \`.ada/libraries/\`. In a SwiftPM game, \`AdaScriptBuildPlugin\` includes addon sources in the build alongside game scripts. Libraries make it easier to share reusable logic while keeping dependencies reproducible.

### Hot reload

Studio can update supported AdaScript game logic during execution. If a new script version contains an error, the previous version continues running.

This shortens the feedback loop for behavior changes. Data schema changes and other incompatible edits may require restarting the game.

### The new AOT compiler

The release includes an **experimental AOT path** for AdaScript.

Supported code is compiled ahead of time into native code. The path covers ECS integration, scriptable object lifecycles, and asynchronous coroutine tasks.

Studio uses it to export AdaScript projects to macOS, Web, and Android. AOT is currently limited to a supported subset of the language; unsupported constructs produce explicit errors.

## Native Android support

AdaEngine now has a native Android host. Game code runs in Swift, and rendering uses WebGPU through Swan/Dawn over Vulkan.

Standalone Studio on macOS can select Android as a run target, discover a device or emulator, build an APK, install it, and launch the game. Studio can also start a configured Android Virtual Device.

Export supports AdaScript AOT and compatible Swift AdaEngine projects. The current workflow creates development-signed APKs; producing an AAB and publishing to Google Play require a separate process.

![Android Build & Export](showcases/adaengine-1-0-0/android-build-export.png "Configuring the Android SDK, NDK, and JDK in Studio before export and launch.")

## Networking and multiplayer

The new **AdaMultiplayer** module provides infrastructure for local and internet multiplayer.

It includes a host-authoritative model, replication of registered ECS components, typed commands and RPCs, and interpolation of received state.

Transport is separate from game logic. You can use a local connection, the Ada Cloud relay, or a custom transport implementation. AdaScript provides annotations for network data and commands.

This keeps the game model in ECS while making the data shared between participants explicit.

### A replicated component: player state

In AdaScript, a network component is declared with \`@replicated_component\`. It already acts as an ECS component, so an additional \`@component\` annotation is unnecessary. Here is a small example of movement along one axis:

\`\`\`adascript
@replicated_component(
    id: "game.network-player",
    version: 1,
    authority: "host",
    visibility: "all_peers"
)
struct NetworkPlayer {
    @network_field(1) var peer = "";
    @network_field(2, interpolate: "linear") var x = 0.0;
    @network_field(3) var health = 100;
    @local var animationTime = 0.0;
}
\`\`\`

The host stores authoritative state and sends \`peer\`, \`x\`, and \`health\` to participants. Linear interpolation is enabled for the numeric \`x\` coordinate. \`animationTime\` stays local, so each client can use it for its own character animation.

\`id\` identifies the component's network schema. The numbers in \`@network_field(1)\`, \`(2)\`, and \`(3)\` identify fields within that schema. They are stable protocol tags, rather than array indices: preserve a field's tag when renaming it. Compatible builds must agree on \`id\`, \`version\`, field tags, and types.

On the host, a component can be created with a regular ECS command inside a system callback, passing the ID of the participant who owns the player:

\`\`\`adascript
context.world.spawn([
    NetworkPlayer(peer: session.localPeerID)
]);
\`\`\`

Here, \`session\` is the \`AdaScriptMultiplayerState\` resource. For a remote player, the host passes that participant's peer ID instead of \`session.localPeerID\`. The generated creation path for the replicated component adds a replication marker to the entity; no manually assembled snapshot is needed.

### Working with a component and declaring an RPC

A peer sends movement intent, and the host calculates the new coordinate. The \`receiveMove\` method is declared as an RPC. Its body records input separately for each sender, which is then applied to the corresponding component through \`@query\`:

\`\`\`adascript
@system(scheduler: "update", id: "game.network-movement")
class NetworkMovementSystem {
    @res var input: Input;
    @res var multiplayer: Multiplayer;
    @res var session: AdaScriptMultiplayerState;
    @query(NetworkPlayer) var players;

    var movementByPeer = [:];

    @rpc(
        id: "game.move-player",
        version: 1,
        direction: "peer_to_host",
        delivery: "unreliable_sequenced",
        channel: "input"
    )
    func receiveMove(@network_field(1) moveX = 0.0) {
        // The transport provides source; the sender cannot supply it.
        if (moveX < -1.0) moveX = -1.0;
        if (moveX > 1.0) moveX = 1.0;
        movementByPeer[source] = moveX;
    }

    func update(context) {
        var moveX = input.getActionStrength("MoveRight")
            - input.getActionStrength("MoveLeft");

        if (session.role == "peer") {
            multiplayer.send(receiveMove(moveX));
            return;
        }
        if (session.role != "host") return;

        // Apply the host player's local input directly.
        movementByPeer[session.localPeerID] = moveX;

        for (var row in players) {
            var movement = movementByPeer[row.networkPlayer.peer];
            if (movement == null) continue;

            // A regular write to the ECS component on the host.
            row.networkPlayer.x += movement * 175.0 * context.deltaTime;
        }
    }
}
\`\`\`

Calling \`receiveMove(moveX)\` constructs a typed command; \`multiplayer.send(...)\` queues it for transmission. The body of \`receiveMove\` executes **on the receiver before \`update\`**, with \`source\` holding the sender ID supplied by the transport. The body is not automatically called on the sending client. The example therefore handles the host's own input directly.

We match \`source\` to the \`NetworkPlayer.peer\` assigned by the host when creating the player. A client controls its own character without selecting someone else's entity through the payload. Input is clamped to −1 through 1; speed and the resulting coordinate are determined by the host. Once \`row.networkPlayer.x\` is updated, replication delivers the state to participants.

\`peer_to_host\` specifies the RPC direction. \`unreliable_sequenced\` suits continuously refreshed input: the next packet replaces a lost one, and stale packets are discarded. Commands that require guaranteed delivery and ordering use \`reliable_ordered\`. Like components, RPCs have stable \`id\`, \`version\`, and parameter tags.

The example assumes the multiplayer runtime is enabled, \`MoveRight\` / \`MoveLeft\` actions are configured, and the host creates players as they join the session. It is a foundation for movement logic; a game also needs to clear input on disconnects or timeouts and remove players who leave.

Read more in the documentation:

- [AdaScript: multiplayer schemas and RPCs](https://docs.adaengine.org/adascripting/adascriptlanguage/#Multiplayer-schemas) — declarations, command transmission, and receiver-side method execution.
- [AdaMultiplayer: runtime setup and transports](https://docs.adaengine.org/adamultiplayer/) — plugin configuration, entity replication, and network sessions in Swift.

![Medieval Arena](showcases/adaengine-1-0-0/medieval-arena.png "Medieval Arena: a 2D AdaScript game with network gameplay logic.")

## New AdaUI features

AdaUI has grown alongside Studio.

The animation system now includes transactions, \`withAnimation\`, binding animation, and selected-value changes. Navigation, tabs, sheets, and full-screen presentations have built-in transitions.

We also improved text handling, selection, writing directions, clipping, and interface updates.

A major addition is the **visual UI Designer**. Interfaces can be built as \`.ui\` assets, with editable hierarchies, properties, and modifiers, plus inputs, actions, and bindings. UI elements can bind to exported fields of gameplay behavior.

AdaUI is used in both games and Studio itself, continuously testing the framework against complex interfaces.

::video[AdaUI Kanban](showcases/adaengine-1-0-0/adaui-kanban.mp4 "AdaUI in practice: an interactive Kanban board. Recording from the engine's demo gallery." poster="showcases/adaengine-1-0-0/adaui-kanban.png")

## 2D improvements

Our 2D work focused on level creation and rendering correctness.

Tilemaps now have a complete workflow in Studio: tilesets, palettes, layers, map editing, and geometry configuration for lighting and shadows.

For sprites, we improved batching, size handling, and culling updates. Texture atlas tools are now part of the editor's asset workflow, making graphics easier to prepare and use.

::video[Sprite rendering](showcases/adaengine-1-0-0/sprite-rendering.mp4 "A 2D example from the engine's demo gallery, with many sprites in one game world." poster="showcases/adaengine-1-0-0/sprite-rendering.png")

## A major 3D update

AdaEngine's 3D capabilities have expanded substantially.

![Skeletal Garden](images/studio/skeletal-garden.png "Skeletal Garden: animated characters, materials, lighting, and a 3D game world.")

![Skeletal Garden overview](showcases/adaengine-1-0-0/garden-overview.png "Skeletal Garden: terrain, vegetation, and the central character area.")

### Box3D physics

We added integration with [Box3D](https://github.com/erincatto/box3d), a library for three-dimensional rigid-body physics.

The engine now has 3D bodies, collision shapes, and a character controller. Skeletal Garden uses them for movement, collisions, jumping, and terrain traversal.

::video[3D physics demonstration](showcases/adaengine-1-0-0/physics-3d.mp4 "Interacting 3D objects: a recording from the engine's archived demo gallery." poster="showcases/adaengine-1-0-0/physics-3d.png")

### Models and animation

GLB/glTF support covers model hierarchies, PBR materials, skeletons, and animation clips. GPU skinning and independent animation playback for model instances have been added.

Animation graphs support clip blending, additive layers, bone masks, and animation events. They can be edited and previewed in Studio.

### Lighting and effects

PBR rendering, image-based lighting, local lights, and shadows continue to develop.

We added cascaded directional shadows, **SSAO**, FXAA, and per-camera environment settings. SSAO adds depth where objects meet, while IBL uses the environment for lighting and reflections.

Move the slider to compare actual frames of the same scene with SSAO disabled and enabled.

::compare[SSAO: contact shadows in Skeletal Garden](showcases/adaengine-1-0-0/garden-no-ssao.png showcases/adaengine-1-0-0/garden-ssao.png "Without SSAO" "SSAO")

### MetalFX

Supported Metal devices can use spatial upscaling and temporal reconstruction through **MetalFX**.

The temporal path uses frame history and motion vectors from the camera, objects, and skeletal animation. UI is composited after image reconstruction and retains the output resolution.

::compare[MetalFX: spatial and temporal reconstruction, macOS / Metal](showcases/adaengine-1-0-0/garden-metalfx-spatial.png showcases/adaengine-1-0-0/garden-metalfx-temporal.png "Spatial" "Temporal")

These static frames are useful for inspecting detail. Temporal reconstruction quality in motion and rendering cost require separate measurements.

### WebGPU

WebGPU continues to develop as a portable graphics backend for AdaEngine. It is used for Web targets and by the native Android host over Vulkan.

Effect availability depends on the platform and backend capabilities.

![Skeletal Garden on WebGPU](showcases/adaengine-1-0-0/garden-webgpu.png "A Skeletal Garden frame from a native WebGPU run.")

## Performance

We reworked important ECS paths: entity creation, component composition changes, and query iteration. This included reducing unnecessary copies, ARC operations, and allocations, as well as correcting component lifetimes.

A local Release benchmark operating on **4,000 entities** produced these median CPU times:

- **Entity creation:** 179.18 ms → 4.43 ms.
- **Component insertion and removal:** 592.45 ms → 20.23 ms.
- **InsertCoW workload:** 299.37 ms → 10.13 ms.

These are before-and-after measurements of a specific ECS storage optimization. They were taken on Apple arm64 with Swift 6.2.4 in Release, using three warmups and 30 measured samples. They describe those workloads, rather than an overall FPS improvement or a comparison of every feature across releases. [Methodology and full results](https://docs.adaengine.org/adaengine/ecsstoragebenchmark/).

Studio also gained a **Performance panel and Timeline**: CPU update time, entity count, process memory, ECS system durations, and an event history with Chrome Trace export. This helps locate causes of delays while developing a game.

![Performance Timeline](showcases/adaengine-1-0-0/performance-timeline.png "A recorded CPU Timeline: world updates, ECS, and render graph nodes.")

## Ada Cloud and user-created games

**Ada Cloud** expands the ways games can be distributed.

UGC supports persistent versions, fixed files and metadata, moderation, and publication history. Each new version is reviewed separately, while the currently approved game remains available until its update is approved.

Community in Studio lets you discover games, read descriptions, view screenshots, and run supported AdaScript publications in the embedded player. Compatible multiplayer games offer Solo, Host, and room-code joining.

[Ada Store](https://store.adaengine.org/store) is also growing as a catalog of assets, scripts, templates, and tools. It complements the game library with materials for building your own projects.

## Automation through the CLI

Standalone Studio on macOS includes the **\`adastudio\` CLI**.

This is an important part of working with **AI agents**. An agent needs a way to check its changes: read project configuration, find script errors, and produce a build. The CLI provides that path through the terminal without opening a Studio window or connecting to its embedded chat. The same commands work for manual use and CI.

The CLI uses Studio's own project validator, AdaScript builder, and exporter. An agent works with saved files and receives results in a format suited to automation:

- \`doctor\` checks for the Build SDK and build tools.
- \`project inspect\` reads project configuration and structure without rewriting metadata.
- \`validate\` checks AdaScript, the entry scene, and runtime bindings.
- \`build\` packages an AdaScript game as a macOS application.
- \`export\` creates a supported build for macOS, Web, or Android.

For example, an agent can check a project and build it after making corrections:

\`\`\`bash title="Validating and building an AdaScript project"
STUDIO="/Applications/Ada Studio.app/Contents/MacOS/adastudio"

"$STUDIO" doctor --format json
"$STUDIO" project inspect --project ./MyGame --format json
"$STUDIO" validate --project ./MyGame --format json

"$STUDIO" build --project ./MyGame \\
  --target macos --configuration release \\
  --output ./Build/MyGame --format json
\`\`\`

With \`--format json\`, stdout contains one report with \`ok\`, \`exitCode\`, \`diagnostics\`, and paths to \`artifacts\`. Tool logs go separately to stderr. Diagnostics include an error code, message, and, when the compiler supplies them, a file, line, and column. An agent can locate the problem, make a correction, and repeat the check. Exit codes distinguish an invalid project from a missing toolchain or a build failure.

This creates a repeatable **edit → validate → fix → build** cycle. In CI, it helps check changes before human review and preserve artifacts for later execution. A successful \`validate\` checks code and configuration; gameplay, rendering, and controls are checked separately in simulation and visible Play. For SwiftPM projects, this command validates metadata and layout; the actual scope is reported in \`details.validationScope\`.

### Comparison with Unity CLI

The approach will be familiar to Unity developers: the editor supports batch-mode automation, and the modern **Unity CLI** offers \`unity build\`, \`unity test\`, and \`unity run\`, along with JSON output. A macOS game build can be expressed like this:

\`\`\`bash title="Unity CLI example"
unity build ./MyUnityGame --target StandaloneOSX \\
  --output-path ./Build/MyUnityGame.app --format json
\`\`\`

Unity CLI launches the required editor in batch mode; builds can use the built-in path, a Build Profile, or a custom C# method. In Ada Studio, validation and export commands are bundled with the standalone app and use its project pipeline without starting the windowed runtime. In both cases, agents benefit from explicit commands, structured results, and repeatable operations. [Unity CLI documentation](https://github.com/Unity-Technologies/skills/blob/main/skills/unity-cli/references/build-run-test.md), [Unity batch mode](https://docs.unity.com/en-us/engine/6000.3/manual/building-and-publishing/build-command-line).

Commands and current capabilities are described in the [Ada Studio CLI documentation](https://docs.adaengine.org/adaengine/studiocli/). Builds require the relevant platform tools; Web export additionally uses a compatible Swift WebAssembly SDK.

## Let's make games

AdaEngine remains an open-source Swift project under the MIT license.

Version 1.0.0 brings together the engine, visual tools, scripting language, AI workflows, and distribution infrastructure. For us, it is a significant step toward an environment where it is easy to experiment, build games, and share them.

Explore the [examples](/demos), try [Studio](/studio), and join [AdaEngine on GitHub](https://github.com/AdaEngine/Ada) through code, documentation, games, and feedback.

**Let's make games with Swift and AdaScript.**
`,Vi=`---
title: "AdaEngine 1.1.0: Build, light, and animate 3D worlds"
slug: "introducing-adaengine-1-1-0"
description: "A first look at AdaEngine and Ada Studio 1.1.0, with SAGA rendering, dynamic lighting, terrain tools, Full Body IK, and an expanded command line."
date: "2026-12-13"
author: "SpectralDragon"
tags:
  - release
image: images/articles/adaengine-1-1-0/forest-terrain.jpg
published: true
featured: true
---

AdaEngine and Ada Studio 1.1.0 bring more of the 3D workflow into the editor. You can block out a level, sculpt the ground, build a material, and pose a character in the same project. Underneath, the engine moves to SAGA and adds dynamic global illumination that responds to changes at runtime.

**Release preview.** Version 1.1.0 is in preparation. The [download page](https://adaengine.org/download/) lists the builds that are currently available.

![A dirt path through a forest rendered by AdaEngine](images/articles/adaengine-1-1-0/forest-terrain.jpg "A forest terrain test scene rendered in AdaEngine.")

## Build levels directly in Ada Studio

Start with solid shapes and cut out openings with constructive solid geometry (CSG). The shapes stay editable, and Studio can generate collision for the result. Sculpt terrain around your level, then place decals on primitives and static or rigid meshes to add details like signs and road markings. Shader Graph lets you build reusable materials by connecting nodes and previewing the result.

[CSG tools](https://github.com/AdaEngine/Ada/pull/228) · [Terrain authoring](https://github.com/AdaEngine/Ada/pull/210) · [Decals](https://github.com/AdaEngine/Ada/pull/229) · [Shader Graph](https://github.com/AdaEngine/Ada/pull/198)

## Animate characters and sprites

Edit skeletal animation curves on a timeline and combine animation logic in a graph. Full Body IK lets you pose a character against several targets at once. For example, you can keep both feet planted while moving a hand toward a ledge. Ada Studio includes a starter humanoid rig, and the engine adds a 3D character controller, Box3D physics, and Recast navigation for gameplay.

![Ada Studio showing a humanoid rig, animation timeline, and Full Body IK inspector](images/articles/adaengine-1-1-0/studio-full-body-ik.jpg "Full Body IK controls and the animation timeline in a Windows development build of Ada Studio.")

For 2D projects, Studio can edit sprite clips, preview Spine skeletons, and adjust particle emitters and lifetime curves with a live preview. The engine supports atlas and Aseprite sprite animation, plus a pixel-perfect camera preset with integer scaling and full-resolution UI.

> **Faster sprite batching.** AdaEngine groups compatible sprites into ordered runs, reducing the CPU work needed to prepare each sprite while preserving draw order.
>
> Horde Survival averaged **60 FPS with all 60,000 enemies visible** in an eight-second overview run at 1280 × 720 using Chromium and WebGPU on an Apple silicon Mac. [Play Horde Survival](https://adaengine.org/demos/horde-survival/).

[Animation authoring](https://github.com/AdaEngine/Ada/pull/209) · [Full Body IK](https://github.com/AdaEngine/Ada/pull/246) · [3D character locomotion](https://github.com/AdaEngine/Ada/pull/226) · [Particle FX](https://docs.adaengine.org/adaengine/engineparticlefx/)

## SAGA rendering and dynamic light

SAGA runs on Metal across supported Apple platforms, Vulkan on Windows, Linux, and Android, and WebGPU in the browser. Engine shaders now use WESL. The 3D renderer also gains procedural skies and volumetric clouds, with Neutral and Filmic presets for the camera.

![Four differently shaded spheres on a red plane in a SAGA test scene](images/articles/adaengine-1-1-0/saga-materials.jpg "A Shader Graph material test rendered through SAGA on Windows.")

Opt-in dynamic global illumination uses scene geometry and a surface cache to calculate diffuse bounce light without baking lighting or requiring ray-tracing hardware. Enclosed rooms receive less skylight, and bright or emissive surfaces can cast bounced light onto nearby objects. Dynamic GI has been verified on Windows Vulkan. It is also enabled on Linux Vulkan and macOS Metal, where hardware verification is pending. Web and mobile builds use ordinary lighting. Interactive path tracing is a separate opt-in mode, with hardware ray queries on supported desktop Vulkan devices.

[SAGA migration](https://github.com/AdaEngine/Ada/pull/214) · [Dynamic global illumination](https://docs.adaengine.org/adaengine/dynamicglobalillumination/) · [Atmosphere and clouds](https://github.com/AdaEngine/Ada/pull/216) · [Interactive path tracing](https://github.com/AdaEngine/Ada/pull/234)

## A faster workflow from scene to Play

Common scene edits now update the native viewport in place. Drag across a numeric field to adjust a value, or click a reference count above an AdaScript or Swift declaration to jump to its uses. In the Agent chat, drop in a file or mark up a scene to show which part of the project you want to discuss. Desktop Studio can connect Ada AI to local MCP servers.

Save frequently adjusted values, such as a scene's light intensity, as project controls in the desktop Tweaks panel. Studio also adds Cloud-backed collaboration sessions. Invite read-only guests to see the scene and follow another participant's camera during a review.

AdaScript can handle UI events, define ECS systems and queries, and run functions marked with \`@test\`. Windows gains a standalone editor with native file drops and local project tools. The expanded \`adastudio\` CLI can manage projects and assets, validate changes, run tests, and deploy to Android, with commands varying by platform. Studio Web uses AdaWebPlayer for its viewport and Play, and Studio Mobile has an Android host for browsing, editing, and running AdaScript projects.

[Live scene edits](https://github.com/AdaEngine/Ada/pull/235) · [Tweaks](https://github.com/AdaEngine/Ada/pull/267) · [Collaboration sessions](https://github.com/AdaEngine/Ada/pull/271) · [AdaScript integration](https://github.com/AdaEngine/Ada/pull/244) · [Studio CLI guide](https://docs.adaengine.org/adaengine/studiocli/)

## Upgrading an existing project

- **Custom shaders.** Port legacy Metal and GLSL shaders to WESL. [WESL shader guide](https://docs.adaengine.org/adaengine/weslshaders/)
- **Reflection API.** Rename \`EditorComponentReflection\` and \`EditorComponentReflectionRegistry\` to \`ComponentReflection\` and \`ComponentReflectionRegistry\`. Related descriptor and field types now use \`Reflected…\` names. [Current reflection API](https://github.com/AdaEngine/Ada/blob/2c8b930e/Sources/AdaECS/Component/ComponentReflection.swift)
- **Source builds.** Use the toolchain pinned for your platform. Native Windows builds use Swift 6.3.1 and MSVC 14.44 or later. macOS, Linux, and WebAssembly builds use Swift 6.3.2. [Toolchain pins](https://github.com/AdaEngine/Ada/blob/2c8b930e/Tools/ada-toolchain.json)
- **Examples.** The technical demos are now standalone packages in [AdaExamples](https://github.com/AdaEngine/AdaExamples).

[AdaEngine changelog](https://github.com/AdaEngine/Ada/blob/2c8b930e/CHANGELOG.md) · [Ada Studio changelog](https://github.com/AdaEngine/Ada/blob/2c8b930e/Editor/CHANGELOG.md) · [Download Ada](https://adaengine.org/download/)
`,Ki=[{name:"Vladislav Prusakov",description:"AdaEngine Founder, iOS Engineer",username:"SpectralDragon",avatar:"authors/spectraldragon.jpg",socials:[{username:"SpectralDragon",social:"github"},{username:"SpectralDragon_",social:"twitter"}]}],Zi={},Yi=Ki,Xi=Zi?Object.assign({"./content/articles/introducing-adaengine-0-1-0.md":qi,"./content/articles/introducing-adaengine-1-0-0.md":zi,"./content/articles/introducing-adaengine-1-1-0.md":Vi}):{};function Ji(e){const n=e.replace(/\r\n/g,`
`);if(!n.startsWith(`---
`))return{frontmatter:{},body:n.trim()};const t=n.indexOf(`
---
`,4);if(t===-1)return{frontmatter:{},body:n.trim()};const a=n.slice(4,t),o=n.slice(t+5).trim(),c={};let s=null;for(const r of a.split(`
`)){const l=r.trim();if(!l){s=null;continue}if(l.startsWith("- ")&&s){const y=c[s],A=at(l.slice(2).trim()),k=Array.isArray(y)?y:[];k.push(A),c[s]=k;continue}const d=r.indexOf(":");if(d===-1){s=null;continue}const p=r.slice(0,d).trim(),h=r.slice(d+1).trim();if(!h){c[p]=[],s=p;continue}c[p]=at(h),s=null}return{frontmatter:c,body:o}}function at(e){return e.startsWith("[")&&e.endsWith("]")?e.slice(1,-1).split(",").map(n=>n.trim().replace(/^['"]|['"]$/g,"")).filter(Boolean):e==="true"?!0:e==="false"?!1:e.replace(/^['"]|['"]$/g,"")}function W(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function nn(e){return/^(https?:|data:|blob:|\/)/.test(e)?e:`${"/".endsWith("/")?"/":"//"}${e.replace(/^\/+/,"")}`}function Zt(e){return/^https?:\/\//.test(e)}function En(e){return e.trim().replace(/^@/,"").toLowerCase()}function Qi(e){var t;if(typeof e.url=="string")return e.url;if(typeof e.profileUrl=="string")return e.profileUrl;const n=(t=e.socials)==null?void 0:t.find(a=>a.social==="github");if(typeof(n==null?void 0:n.url)=="string")return n.url;if(typeof(n==null?void 0:n.username)=="string")return`https://github.com/${n.username.replace(/^@/,"")}`;if(typeof e.username=="string")return`https://github.com/${e.username.replace(/^@/,"")}`}function es(e,n){if(typeof e!="string"||!e.trim())throw new Error(`Invalid article author in ${n}`);const t=En(e),a=Yi.find(o=>En(o.username??o.name)===t||En(o.name)===t);return a?{name:a.name,url:Qi(a),avatar:typeof a.avatar=="string"?a.avatar:void 0}:Zt(e)?{name:e,url:e}:{name:e}}function ns(e,n){if(!/^(https?:\/\/|\/|\.\/|\.\.\/|[A-Za-z0-9/_-])/.test(n))return Pe(e);const t=W(n),a=Zt(n)?' target="_blank" rel="noreferrer"':"";return`<a href="${t}"${a}>${Pe(e)}</a>`}function Pe(e){return W(e).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+)\*/g,"<em>$1</em>")}function ts(e,n){let t=0;for(let a=n;a<e.length;a+=1){const o=e[a];if(o==="("){t+=1;continue}if(o===")"){if(t===0)return a;t-=1}}return-1}function de(e){let n="",t=0;for(;t<e.length;){const a=e.indexOf("[",t);if(a===-1){n+=Pe(e.slice(t));break}const o=e.indexOf("]",a+1);if(o===-1||e[o+1]!=="("){n+=Pe(e.slice(t,a+1)),t=a+1;continue}const c=o+2,s=ts(e,c);if(s===-1){n+=Pe(e.slice(t,a+1)),t=a+1;continue}n+=Pe(e.slice(t,a)),n+=ns(e.slice(a+1,o),e.slice(c,s)),t=s+1}return n}function as(e){const n=e.toLowerCase();return{ada:"AdaScript",adascript:"AdaScript",js:"JavaScript",javascript:"JavaScript",json:"JSON",md:"Markdown",markdown:"Markdown",sh:"Shell",shell:"Shell",swift:"Swift",ts:"TypeScript",typescript:"TypeScript",yaml:"YAML",yml:"YAML"}[n]??(e?e[0].toUpperCase()+e.slice(1):"Code")}function is(e){var o;const n=e.match(/(?:^|\s)(?:title|filename)=["']([^"']+)["']/),t=((o=e.split(/\s+/)[0])==null?void 0:o.replace(/[^\w#+-]/g,""))??"",a=(n==null?void 0:n[1])??e.replace(t,"").trim().replace(/^["']|["']$/g,"");return{language:t,title:a}}function ss(e,n,t){const a=as(n);return`
    <figure class="article-code-block">
      <figcaption>
        <span>${W(t)}</span>
        <span>${W(a)}</span>
      </figcaption>
      <pre><code class="${Vt(n)}">${Kt(e,n)}</code></pre>
    </figure>
  `}function os(e){const n=e.match(/^::compare\[([^\]]+)\]\(([^\s)]+)\s+([^\s)]+)\s+"([^"]+)"\s+"([^"]+)"\)$/);if(n){const[,A,k,v,m,$]=n;return`
      <figure class="article-media article-comparison" data-article-comparison>
        <div class="article-comparison-frame" style="--comparison-position:50%">
          <img src="${W(nn(v))}" alt="${W($)}" loading="lazy" />
          <img class="article-comparison-before" src="${W(nn(k))}" alt="${W(m)}" loading="lazy" />
          <span class="article-comparison-label article-comparison-label-before">${W(m)}</span>
          <span class="article-comparison-label article-comparison-label-after">${W($)}</span>
        </div>
        <input type="range" min="0" max="100" value="50" aria-label="${W(A)}" aria-valuetext="50% ${W(m)}" data-article-comparison-range data-before-label="${W(m)}" />
        <figcaption>${de(A)}</figcaption>
      </figure>
    `}const t=e.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/),a=e.match(/^::video\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?(?:\s+poster="([^"]+)")?\)$/),o=t??a;if(!o)return null;const[,c,s,r,l]=o,d=nn(s),p=r||c,h=!!a||/\.(mp4|webm|ogg|mov)$/i.test(s),y=h?`<video controls playsinline preload="metadata"${l?` poster="${W(nn(l))}"`:""} src="${W(d)}">${W(c)}</video>`:`<img src="${W(d)}" alt="${W(c)}" loading="lazy" role="button" tabindex="0" aria-label="Open image fullscreen" data-article-lightbox-image />`;return`
    <figure class="article-media ${h?"article-media-video":"article-media-image"}">
      ${y}
      ${p?`<figcaption>${de(p)}</figcaption>`:""}
    </figure>
  `}function rs(e){const n=[];let t=!1;const a=()=>{t&&(n.push("</ul>"),t=!1)};for(const o of e){const c=o.trim();if(!c){a();continue}if(c.startsWith("- ")){t||(n.push("<ul>"),t=!0),n.push(`<li>${de(c.slice(2))}</li>`);continue}a(),n.push(`<p>${de(c)}</p>`)}return a(),n.join(`
`)}function cs(e,n,t){const a=["note","tip","warning","danger","info"].includes(e)?e:"note";return`
    <aside class="article-callout article-callout-${a}">
      <span class="article-callout-icon" aria-hidden="true">!</span>
      <div>
        <p class="article-callout-title">${de(n||{danger:"Important",info:"Info",note:"Note",tip:"Tip",warning:"Warning"}[a])}</p>
        ${rs(t)}
      </div>
    </aside>
  `}function it(e,n){const t=e.toLowerCase().replace(/`([^`]+)`/g,"$1").replace(/&[a-z]+;/gi,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"section",a=n.get(t)??0;return n.set(t,a+1),a===0?t:`${t}-${a+1}`}function ls(e){const n=e.split(`
`),t=[],a=[],o=new Map;let c=!1,s=!1,r="",l="",d=[],p=!1,h="note",y="",A=[];const k=()=>{c&&(t.push("</ul>"),c=!1)},v=()=>{s&&(t.push(ss(d.join(`
`),r,l)),s=!1,r="",l="",d=[])},m=()=>{p&&(t.push(cs(h,y,A)),p=!1,h="note",y="",A=[])};for(const $ of n){if($.startsWith("```")){if(k(),m(),s)v();else{const R=is($.slice(3).trim());r=R.language,l=R.title,s=!0}continue}if(s){d.push($);continue}if($.trim()===":::"){k(),m();continue}if(p){A.push($);continue}const T=$.trim();if(!T){k();continue}if(T.startsWith("- ")){c||(t.push("<ul>"),c=!0),t.push(`<li>${de(T.slice(2))}</li>`);continue}k();const _=T.match(/^:::(note|tip|warning|danger|info)(?:\s+(.+))?$/i);if(_){h=_[1].toLowerCase(),y=_[2]??"",A=[],p=!0;continue}const F=os(T);if(F){t.push(F);continue}if(T.startsWith("### ")){const R=T.slice(4),N=it(R,o);a.push({id:N,title:R,level:3}),t.push(`<h3 id="${W(N)}">${de(R)}</h3>`);continue}if(T.startsWith("## ")){const R=T.slice(3),N=it(R,o);a.push({id:N,title:R,level:2}),t.push(`<h2 id="${W(N)}">${de(R)}</h2>`);continue}if(T.startsWith("# ")){t.push(`<h1>${de(T.slice(2))}</h1>`);continue}t.push(`<p>${de(T)}</p>`)}return k(),v(),m(),{html:t.join(`
`),toc:a}}function Yt(e){return e.replace(/^#.*$/gm,"").replace(/```[\s\S]*?```/g,"").replace(/\[([^\]]+)\]\(([^)]+)\)/g,"$1").replace(/[*`_>#-]/g,"").replace(/\s+/g," ").trim()}function ds(e){return Yt(e).slice(0,180)}function us(e){const n=Yt(e).split(" ").filter(Boolean).length;return Math.max(1,Math.ceil(n/180))}function ps(e,n){const t=e.title,a=e.slug,o=e.description,c=e.date,s=e.author,r=e.tags,l=e.image,d=e.published,p=e.draft,h=e.featured;if(typeof t!="string"||typeof a!="string"||typeof o!="string"||typeof c!="string")throw new Error(`Invalid article frontmatter in ${n}`);return{title:t,slug:a,description:o,date:c,author:es(s,n),tags:Array.isArray(r)?r.filter(y=>typeof y=="string"):[],image:typeof l=="string"?l:void 0,published:typeof d=="boolean"?d:!0,draft:typeof p=="boolean"?p:!1,featured:typeof h=="boolean"?h:!1}}const kn={path:"articles/introducing-adaengine-1-2-0/",image:"articles/introducing-adaengine-1-2-0/media/winter.jpg",label:"Release preview",title:"What’s new in AdaEngine 1.2.0",description:"Explore OpenXR, WebXR, spatial AdaUI and the Storm Pass timeline in Ada Studio."},Oe=Object.entries(Xi).map(([e,n])=>{const{frontmatter:t,body:a}=Ji(n),o=ps(t,e),c=ls(a);return{...o,excerpt:ds(a),html:c.html,readingTime:us(a),toc:c.toc}}).filter(e=>e.published&&!e.draft).sort((e,n)=>new Date(n.date).getTime()-new Date(e.date).getTime());Oe.filter(e=>e.featured);function hs(e){return Oe.find(n=>n.slug===e)}const $n={schemaVersion:1,generatedAt:"",repository:"AdaEngine/AdaEngine",commit:null,demos:[]};let st=null;const xn=new Map;function Xt(e){return/^(https?:|data:|blob:|\/)/.test(e)?e:`${"/".endsWith("/")?"/":"//"}${e.replace(/^\/+/,"")}`}async function Jt(){return st??(st=fetch(Xt("demos/manifest.json"),{headers:{Accept:"application/json"}}).then(e=>e.ok?e.json():$n).then(e=>({...$n,...e,demos:[...e.demos??[]].map(n=>({...n,title:i(n.title),description:i(n.description),tagTitle:i(n.tagTitle)})).sort((n,t)=>n.tag.localeCompare(t.tag)||n.title.localeCompare(t.title))})).catch(()=>$n)),st}async function gs(e){const n=Xt(e.source);return xn.set(n,xn.get(n)??fetch(n).then(t=>{if(!t.ok)throw new Error(`Failed to load ${e.source}`);return t.text()}).catch(()=>"")),xn.get(n)??""}function ms(e,n){return e.demos.find(t=>t.slug===n)}function fs(e){const n=new Map;for(const t of e){const a=n.get(t.tag)??{tag:t.tag,title:t.tagTitle,demos:[]};a.demos.push(t),n.set(t.tag,a)}return[...n.values()]}const Le="https://adaengine.org",Fe="Ada",ne=`${Le}/images/social/ada-preview-v2.png`;function bs(e,n){return{...e,title:i(e.title,n),description:i(e.description,n),path:me(e.path,n)}}const ys={learn:{title:"Learn Ada - Swift Game Engine Tutorials and Examples",description:"Learn Ada with Swift game development guides, ECS fundamentals, rendering notes, physics examples, and links to source code.",path:"/learn",image:ne,type:"website"},community:{title:"Ada Community - Swift Game Development Contributors",description:"Join the Ada community, follow development, discuss Swift game engine ideas, and contribute to the open-source project.",path:"/community",image:ne,type:"website"},donate:{title:"Support Ada - Open-Source Swift Game Engine",description:"Support Ada development through donations, code contributions, examples, bug reports, and documentation improvements.",path:"/donate",image:ne,type:"website"}};function ze(e){if(/^https?:\/\//.test(e))return e;const n=e.startsWith("/")?e:`/${e}`;return`${Le}${n==="/"?"/":n.replace(/\/$/,"")}`}function ot(e){if(e.name==="pricing")return{title:"Ada Cloud Pricing — Free, Lite, Pro and Max",description:`Ada Engine is free and open source. Cloud plans: ${an.map(n=>`${n.name} ${n.priceRUB} RUB/month`).join(", ")}. Publishing is included in every paid plan.`,path:"/pricing",image:ne,type:"website"};if(e.name==="legal"){const n=bt(e.page,He);return{title:`${n.title} — Ada`,description:n.sections[0].text,path:`/legal/${e.page}`,image:ne,type:"website"}}return e.name==="home"?{title:"Ada - Open-Source Swift Game Engine",description:"Ada is an open-source game engine for Swift developers, with ECS, 2D and 3D rendering, physics, UI, editor tooling, and WebAssembly demos.",path:"/",image:ne,type:"website"}:e.name==="build"?{title:"Build with Ada",description:"Start a game in Playground, use the Ada Studio CLI, or download Ada Studio for your computer.",path:"/build",image:ne,type:"website"}:e.name==="download"?{title:"Download Ada — Mac, Windows, Linux and iOS",description:"Download Ada for your platform. Find desktop releases, source code and the iOS app on the App Store.",path:"/download",image:ne,type:"website"}:e.name==="studio"?{title:"Ada Studio - Game Creation on Desktop, iPad and Mobile",description:"Meet Ada Studio. Build scenes, write Swift and AdaScript, and work with an AI agent on desktop and iPad. Bring your game ideas to life on mobile.",path:"/studio",image:`${Le}/images/studio/desktop.png`,type:"website"}:e.name==="blog"?{title:"Ada News - Swift Game Engine Updates",description:"Read Ada updates, release notes, engineering deep dives, and Swift game development articles from the project team.",path:"/blog",image:ne,type:"website"}:e.name==="demos"?{title:"Ada Demos - Games and Swift Examples",description:"Play Ada demos in your browser, download games for Windows and explore the Swift source code.",path:"/demos",image:ne,type:"website"}:e.name==="static-page"?ys[e.page]:e.name==="demo"?{title:"Ada Demo - Swift WebAssembly Example",description:"This Ada demo page lists a Swift WebAssembly example when the demo is available.",path:`/demos/${e.slug}`,image:ne,type:"website",robots:"noindex, follow"}:e.name==="article"?{title:"Ada Article",description:"This Ada article page is available when the requested article has been published.",path:`/articles/${e.slug}`,image:ne,type:"article",robots:"noindex, follow"}:{title:"Page Not Found - Ada",description:"This Ada page could not be found. Return to the open-source Swift game engine homepage.",path:e.name==="not-found"?e.path:"/",image:ne,type:"website",robots:"noindex, follow"}}function ws(e,n="en"){return{title:`${e.title} - ${i("Ada News",n)}`,description:e.description,path:me(`/articles/${e.slug}`,n),image:e.image?ze(e.image):ne,type:"article"}}function vs(e,n="en"){if(e.download){const t=e.hasBuild&&e.embed?e.browser:void 0;return{title:`${i(e.title,n)} - ${i("Ada Demos",n)} · ${t?"WebGPU · ":""}${e.download.platform}`,description:i((t==null?void 0:t.description)??e.description,n),path:me(`/demos/${e.slug}`,n),image:ze(e.download.screenshots[0].src),type:"website"}}return{title:`${i(e.title,n)} - ${i("Ada WebAssembly Demo",n)}`,description:`${i(e.description,n)} ${i("View the Swift source and run the WebAssembly build for this Ada demo.",n)}`,path:me(`/demos/${e.slug}`,n),image:ne,type:"website"}}function As(e){const n=ze(e.path),t={"@context":"https://schema.org","@type":"WebSite",name:Fe,url:Le,description:"Ada is an open-source Swift game engine for 2D and 3D games, ECS architecture, rendering, physics, UI, and demos."};return e.path==="/"?[t,{"@context":"https://schema.org","@type":"SoftwareSourceCode",name:Fe,codeRepository:"https://github.com/AdaEngine/AdaEngine",programmingLanguage:"Swift",license:"https://github.com/AdaEngine/AdaEngine/blob/main/LICENSE",url:n,description:e.description}]:e.type==="article"?[t,{"@context":"https://schema.org","@type":"BlogPosting",headline:e.title,description:e.description,image:e.image,mainEntityOfPage:n,publisher:{"@type":"Organization",name:Fe,url:Le}}]:[t,{"@context":"https://schema.org","@type":"WebPage",name:e.title,description:e.description,url:n,isPartOf:{"@type":"WebSite",name:Fe,url:Le}}]}const z=document.querySelector("#app")??Ss(),xe="/",ge=dt(window.location.pathname,xe),Tn=new URLSearchParams(window.location.search).get("lang"),Qt=Tn==="en"||Tn==="ru"?Tn:null,Ve=ca(ge,Qt??la(),navigator.languages??[navigator.language]);ma(Ve);document.documentElement.lang=Ve;Ve!==ut(ge)&&window.location.replace(`${Nn(me(ge,Ve),xe)}${window.location.search}${window.location.hash}`);function Ss(){throw new Error("Root app container #app was not found")}const Es="images/main/tilemap.png",rt=["images/main/tilemap.png","images/main/space_invaders.jpeg","images/main/duck_hunt.png"],ks={learn:{title:i("Learn Ada"),lead:i("Master game development in Swift. From your first sprite to advanced Metal rendering techniques."),sections:[{title:i("Documentation"),body:i("Read guides, API notes and examples for the engine core, ECS, renderer, physics and UI systems."),links:[{label:i("Open documentation"),href:"https://docs.adaengine.org/"}]},{title:i("Examples"),body:i("Explore sample projects such as tilemaps, arcade games and Swift-first game prototypes."),links:[{label:i("Browse examples"),href:"https://github.com/AdaEngine/AdaEngine/tree/main/Examples"}]},{title:i("Features"),body:i("Return to the home page feature overview for a quick summary of what Ada can do."),links:[{label:i("View features"),href:`${U("/")}#features`}]}]},community:{title:i("Community"),lead:i("Join Ada discussions, follow development and help the project grow together with other Swift developers."),sections:[{title:i("GitHub Discussions"),body:i("Ask questions, share ideas and discuss engine development directly with the community."),links:[{label:i("Join discussions"),href:"https://github.com/AdaEngine/AdaEngine/discussions"}]},{title:i("Source Code"),body:i("Report issues, contribute fixes and review the current engine implementation on GitHub."),links:[{label:i("Open repository"),href:"https://github.com/AdaEngine/AdaEngine"}]}]},donate:{title:i("Donate"),lead:i("Ada is free and open source forever. Donations help support ongoing development, examples and documentation."),sections:[{title:i("Support the project"),body:i("If Ada is useful to you, consider supporting development through the donation page."),links:[{label:i("Donate on Boosty"),href:"https://boosty.to/adaengine"}]},{title:i("Contribute instead"),body:i("Code contributions, bug reports, examples and documentation improvements are also a great way to help."),links:[{label:i("Contribute on GitHub"),href:"https://github.com/AdaEngine/AdaEngine"}]}]}},ct=[{title:i("Getting Started"),cards:[{title:i("Get Started"),body:i("Install the engine and create your first window in under 5 minutes."),href:"https://docs.adaengine.org/tutorials/adaengine",icon:"book"},{title:"ECS",body:i("Understand the Entity-Component-System architecture that powers Ada."),href:"https://docs.adaengine.org/adaecs/",icon:"play"},{title:i("2D Physics Tutorial"),body:i("Add rigid bodies, collision shapes, and handle physics callbacks."),href:"https://docs.adaengine.org/adaphysics/",icon:"layout"}]},{title:i("API Reference & Documentation"),cards:[{title:i("Core Framework"),body:i("Math, Collections, and basic Engine systems."),href:"https://docs.adaengine.org/adaengine/"},{title:i("Rendering Pipeline"),body:i("Materials, Shaders, Render Graphs, and Metal integration."),href:"https://docs.adaengine.org/adarender/"},{title:i("Audio System"),body:i("Spatial audio, sound effects, and music streaming."),href:"https://docs.adaengine.org/adaaudio/"}]}],$s=[{title:"GitHub",subtitle:i("Contribute to source code"),href:"https://github.com/AdaEngine/AdaEngine",icon:"images/socials/github.svg"},{title:"Discord",subtitle:i("Live chat & support"),href:"https://discord.gg/JkEPE7nwDu",icon:"images/socials/discord.svg"},{title:"Reddit",subtitle:i("r/AdaEngine discussions"),href:"https://www.reddit.com/r/AdaEngine/",icon:"images/socials/reddit.svg"},{title:"Telegram",subtitle:i("Announcements channel"),href:"https://t.me/adaengine",iconClass:"community-link-icon-telegram",iconMarkup:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M42.2 8.7 35.8 39c-.5 2.1-1.8 2.6-3.6 1.6l-9.9-7.3-4.8 4.6c-.5.5-1 .9-2 .9l.7-10.1L34.6 12c.8-.7-.2-1.1-1.2-.4L10.6 25.9.8 22.8c-2.1-.7-2.2-2.1.4-3.1L39.5 4.9c1.8-.7 3.4.4 2.7 3.8Z"/></svg>'},{title:"X (Twitter)",subtitle:i("Follow @ada_engine"),href:"https://x.com/ada_engine",iconClass:"community-link-icon-x",iconMarkup:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M28.4 20.6 43.1 4h-3.5L26.9 18.4 16.7 4H5l15.5 21.9L5 43.4h3.5L22 28.1l10.8 15.3h11.7L28.4 20.6Zm-4.8 5.4-1.6-2.2L9.6 6.5H15l10 14 1.6 2.2 13 18.2h-5.4L23.6 26Z"/></svg>'}],xs=[{title:"Boosty",subtitle:i("Monthly Sponsorship"),body:i("Become a backer on Boosty to get early access to updates, exclusive tutorials, and your name in the engine credits."),href:"https://boosty.to/adaengine",action:i("Support on Boosty"),icon:"images/icons/ic_boosty.svg",tone:"boosty"},{title:"DonationAlerts",subtitle:i("One-time Donation"),body:i("Prefer to make a one-time contribution? You can support us via DonationAlerts with various payment methods."),href:"https://www.donationalerts.com/r/adaengine",action:i("Donate via DA"),icon:"images/donation_alerts_logo.svg",tone:"donation-alerts"}];function S(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ts(e){return/^https?:\/\//.test(e)}function un(e){return e.split(/[T ]/,1)[0].replace(/-(\d)$/,"-0$1")}function Hn(e){return new Intl.DateTimeFormat(j()==="ru"?"ru-RU":"en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}).format(new Date(un(e)))}function U(e){if(/^store(?:-test)?\./.test(window.location.hostname)&&/^\/cloud(\/|$)/.test(e))return Rn(new URL(e,window.location.hostname.startsWith("store-test.")?"https://cloud-test.adaengine.org":"https://cloud.adaengine.org").href);const n=/^\/(cloud|games|legal|store)(?:\/|[?#]|$)/.test(Me(e)),t=/^(store|cloud)(?:-test)?\./.test(window.location.hostname)?"https://adaengine.org":void 0;if(e=me(e,j()),t&&!n)return Rn(new URL(e,t).href);const a=Nn(e,xe);if(Qt){const o=new URL(a,window.location.origin);return o.searchParams.set("lang",j()),`${o.pathname}${o.search}${o.hash}`}return a}function Rn(e){const n=new URL(e);return n.pathname=me(n.pathname,j()),j()==="en"&&n.searchParams.set("lang","en"),n.href}function q(e){const n=xe.endsWith("/")?xe:`${xe}/`,t=e.replace(/^\/+/,"");return`${n}${t}`}function Q(e,n,t){let a=document.head.querySelector(`meta[${e}="${n}"]`);a||(a=document.createElement("meta"),a.setAttribute(e,n),document.head.appendChild(a)),a.content=t}function Is(e,n){var t;(t=document.head.querySelector(`meta[${e}="${n}"]`))==null||t.remove()}function cn(e){e=bs(e,j());const n=ze(e.path);let t=document.head.querySelector('link[rel="canonical"]');t||(t=document.createElement("link"),t.rel="canonical",document.head.appendChild(t)),document.title=e.title,t.href=n;for(const a of document.head.querySelectorAll("link[data-language-alternate]"))a.remove();for(const a of[...Ln,"x-default"]){const o=document.createElement("link");o.rel="alternate",o.hreflang=a,o.href=ze(me(e.path,a==="x-default"?"en":a)),o.dataset.languageAlternate="true",document.head.appendChild(o)}Q("property","og:locale",j()==="ru"?"ru_RU":"en_US"),Q("name","description",e.description),Q("property","og:site_name",Fe),Q("property","og:title",e.title),Q("property","og:description",e.description),Q("property","og:type",e.type),Q("property","og:url",n),Q("property","og:image",e.image),Q("property","og:image:alt",e.title),Q("name","twitter:card","summary_large_image"),Q("name","twitter:title",e.title),Q("name","twitter:description",e.description),Q("name","twitter:image",e.image),Q("name","twitter:image:alt",e.title),e.robots?Q("name","robots",e.robots):Is("name","robots");for(const a of document.head.querySelectorAll("script[data-seo-structured-data]"))a.remove();for(const a of As(e)){const o=document.createElement("script");o.type="application/ld+json",o.dataset.seoStructuredData="true",o.textContent=JSON.stringify(a),document.head.appendChild(o)}}function ea(){return Rn(ga(window.location.hostname))}function Z(){const e=pt(window.location.pathname,"/"),n=/^\/store(\/|$)/.test(Me(ge))||/^store(?:-test)?\./.test(window.location.hostname)&&Me(ge)==="/",t=/^\/(cloud|games)(\/|$)/.test(Me(ge))||/^cloud(?:-test)?\./.test(window.location.hostname)&&Me(ge)==="/",a=n?"store":t?"cloud":e.name==="static-page"?e.page:e.name==="demo"?"demos":e.name;return da({activePage:a,assetFor:q,hrefFor:U,locale:j(),playgroundHref:ea(),showNews:Oe.length>0,storeHref:n?U("/store"):ua(window.location.hostname,j())})}function Cs(){const e={"introducing-adaengine-1-1-0":[i("Terrain and lighting in AdaEngine 1.1.0"),i("Sculpt the ground, light a scene and pose a character in the editor.")],"introducing-adaengine-1-0-0":[i("AdaEngine 1.0.0 and the new Ada Studio"),i("AI agents come to Studio, and the engine adds Android support and multiplayer.")],"introducing-adaengine-0-1-0":[i("Introducing Ada 0.1.0"),i("A look back at the first public release of our Swift engine, from scenes and sprites to tilemaps.")]};return Oe.slice(0,3).map((n,t)=>{const[a,o]=e[n.slug]??[n.title,n.description];return`
      <a class="news-item" href="${U(`/articles/${n.slug}`)}">
        <span class="thumbnail"><img src="${q(ta(n,t))}" alt="" loading="lazy" decoding="async" /></span>
        <div>
          <h3>${S(a)}</h3>
          <p>${S(o)}</p>
          <time datetime="${un(n.date)}">${Hn(n.date)}</time>
        </div>
      </a>
    `}).join("")}function na(e=[]){const n=e[0]??i("News");return`<span class="blog-entry-tag blog-entry-tag-${["release","tutorial","engineering","markdown","frontmatter","vite"].find(a=>n.toLowerCase().includes(a))??"default"}">${S(i(n))}</span>`}function ta(e,n){return e.image??rt[n%rt.length]??Es}function _s(){const e=[{...kn,date:null,tags:["release"],title:i(kn.title),description:i(kn.description)},...Oe];z.innerHTML=`
    ${Z()}
    <main class="page-shell blog-page-shell">
      <section class="container content-restriction blog-page">
        <header class="blog-page-hero">
          <p class="page-eyebrow">${i("01 / Engine news")}</p>
          <h1>${i("Engine News")}</h1>
          <p>${i("Updates, release notes, and engineering deep dives from the Ada team.")}</p>
        </header>
        ${e.length?`<div class="blog-timeline">
                ${e.map((n,t)=>`
                      <article class="blog-entry">
                        <aside class="blog-entry-meta" aria-label="${i("Article metadata")}">
                          ${n.date===null?`<span>${i(n.label)}</span>`:`<time datetime="${un(n.date)}">${Hn(n.date)}</time>`}
                          ${na(n.tags)}
                        </aside>
                        <a class="blog-entry-card" href="${n.date===null?q(n.path):U(`/articles/${n.slug}`)}"${n.date===null?' hreflang="en"':""}>
                          <img class="blog-entry-cover" src="${q(ta(n,t))}" alt="" loading="lazy" />
                          <span class="blog-entry-cover-overlay" aria-hidden="true"></span>
                          <span class="blog-entry-content">
                            <h2>${S(n.title)}</h2>
                            <p>${S(n.description)}</p>
                            <span class="blog-entry-action">${i("Read full article →")}</span>
                          </span>
                        </a>
                      </article>
                    `).join("")}
              </div>`:`<div class="blog-empty">
                <h2>${i("No articles yet")}</h2>
                <p>${i("Fresh Ada updates will appear here soon.")}</p>
              </div>`}
      </section>
    </main>
    ${Y()}
  `}function Ms(e){const n=fs(e.demos),t=n.map(a=>`
        <a class="article-toc-link demo-category-link" href="#demo-group-${S(a.tag)}" data-demo-category-link="demo-group-${S(a.tag)}">
          <span>${S(a.title)}</span>
          <small>${a.demos.length}</small>
        </a>
      `).join("");z.innerHTML=`
    ${Z()}
    <main class="page-shell demos-page-shell">
      <section class="container content-restriction demos-page">
        <header class="demos-hero">
          <p class="eyebrow">${i("Games and Swift examples")}</p>
          <h1>${i("Ada Demos")}</h1>
          <p>${i("Play Ada demos in your browser, download games for Windows and explore the Swift source code.")}</p>
        </header>
        ${n.length?`<div class="demos-browse-layout">
                <aside class="demo-category-nav" aria-label="${i("Demo categories")}">
                  <div class="article-toc-panel demo-category-panel">
                    <p class="article-toc-title">${i("Categories")}</p>
                    <nav class="article-toc-list demo-category-list">${t}</nav>
                  </div>
                </aside>
                <div class="demo-groups">
                  ${n.map(a=>`
                        <section class="demo-group" aria-labelledby="demo-group-${S(a.tag)}">
                          <div class="demo-group-heading">
                            <h2 id="demo-group-${S(a.tag)}">${S(a.title)}</h2>
                            <span>${a.demos.length} ${j()==="ru"?"демо":a.demos.length===1?"demo":"demos"}</span>
                          </div>
                          <div class="demo-card-grid">
                            ${a.demos.map(Rs).join("")}
                          </div>
                        </section>
                      `).join("")}
                </div>
              </div>`:`<div class="demo-empty">
                <h2>${i("No demos published yet")}</h2>
                <p>${i("The website will show demos after the Ada export workflow publishes the first manifest.")}</p>
              </div>`}
      </section>
    </main>
    ${Y()}
  `}function aa(e){return`${Math.ceil(e/1048576)} ${j()==="ru"?"МБ":"MB"}`}function Rs(e){const n=e.download,t=e.hasBuild&&e.embed,a=n?`${t?"WebGPU · ":""}${n.platform} · ZIP · ${aa(n.bytes)}`:e.sourcePath,o=n?t?i("Play in browser"):i("View game"):i("Open demo");return`
    <a class="demo-card" href="${U(`/demos/${e.slug}`)}">
      <span class="demo-card-tag">${S(e.tagTitle)}</span>
      <h3>${S(e.title)}</h3>
      <p>${S(e.description)}</p>
      <span class="demo-card-meta">${S(a)}</span>
      ${n||t?`<span class="demo-card-action">${o}</span>`:`<span class="demo-card-action demo-card-action-muted">${i("Source only")}</span>`}
    </a>
  `}function Ps(e){if(!e.hasBuild||!e.embed)return e.download?"":`<section class="demo-player demo-player-empty">
      <h2>${i("Build artifact is not available")}</h2>
      <p>${i("This demo is listed in the manifest, but the WebAssembly export was not published.")}</p>
    </section>`;const{browser:n}=e,t=e.embed.includes("?")?"&":"?",a=q(e.embed)+(n?`${t}lang=${j()}`:""),o=n?"autoplay; fullscreen":"fullscreen; gamepad; keyboard-map; clipboard-read; clipboard-write; webgpu"+(e.product==="WebXRRoom"?"; xr-spatial-tracking":"");return`
    <section class="demo-player" aria-label="${S(e.title)} (${i("Embedded demo")})">
      ${n?`<div class="demo-game-guide" id="demo-game-guide">
        <p>${S(i(n.requirements))}</p>
        <ul aria-label="${i("Controls")}">
          ${n.controls.map(({key:c,action:s})=>`<li><kbd>${S(c)}</kbd> ${S(i(s))}</li>`).join("")}
        </ul>
      </div>`:""}
      <button class="demo-player-fullscreen" type="button" aria-label="${i("Open demo fullscreen")}" title="${i("Open fullscreen")}" data-demo-fullscreen>
        <svg class="demo-player-fullscreen-enter-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg class="demo-player-fullscreen-exit-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <iframe title="${S(e.title)}" src="${S(a)}" allow="${o}"${n?' aria-describedby="demo-game-guide"':" allowfullscreen webkitallowfullscreen"}></iframe>
    </section>
  `}function Ls(e,n,t){const a=e.screenshots[0];return`
    <section class="demo-release" aria-label="${i("Game download")}">
      <figure class="demo-gallery">
        <a href="${q(a.src)}" target="_blank" rel="noreferrer" data-demo-image>
          <img width="1728" height="972" src="${q(a.src)}" alt="${S(i(a.alt))}" ${t?'loading="lazy"':'fetchpriority="high"'} />
        </a>
        <figcaption>${e.screenshots.map((o,c)=>`
          <button type="button" aria-pressed="${c===0}" data-demo-shot="${c}">${S(i(o.label))}</button>
        `).join("")}</figcaption>
      </figure>
      <div class="demo-install">
        <a class="demo-download-link" href="${S(e.url)}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>
          ${i("Download for")} ${S(e.platform)}
        </a>
        <p class="demo-file-size">ZIP · ${aa(e.bytes)}</p>
        <p>${S(i(e.requirements))}</p>
        <p>${S(i(e.install))}</p>
        <h2>${i("Controls")}</h2>
        <p>${S(i(e.controls))}</p>
        <a class="demo-source-link" target="_blank" rel="noreferrer" href="${S(n)}/${S(e.projectPath)}">${i("Full project on GitHub")} ↗</a>
      </div>
    </section>
  `}function Ns(e){const n=document.querySelector("[data-demo-image]"),t=n==null?void 0:n.querySelector("img");if(!n||!t)return;const a=document.querySelectorAll("[data-demo-shot]");a.forEach((o,c)=>o.addEventListener("click",()=>{const s=e.screenshots[c];n.href=t.src=q(s.src),t.alt=i(s.alt),a.forEach(r=>r.setAttribute("aria-pressed",String(r===o)))}))}async function Os(e){const n=await Jt(),t=ms(n,e);if(!t){pn(i("Demo not found"),i("Check the address or return to the demos page."));return}cn(vs(t,j()));const a=await gs(t),o=t.sourceRepository??n.repository,c=t.sourceRef??n.commit??"main",s=`https://github.com/${o}/blob/${c}/${t.sourcePath}`,r=t.hasBuild&&!!t.embed;z.innerHTML=`
    ${Z()}
    <main class="page-shell demo-detail-shell">
      <article class="container content-restriction demo-detail-page${r&&t.browser?" demo-browser-game":""}">
        <header class="demo-detail-hero">
          <a class="article-back-link" href="${U("/demos")}">${i("Back to Demos")}</a>
          <span class="demo-card-tag">${S(t.tagTitle)}</span>
          <h1>${S(t.title)}</h1>
          <p>${S(t.description)}</p>
          ${t.download?"":`<a class="demo-source-link" href="${s}" target="_blank" rel="noreferrer">${S(t.sourcePath)}</a>`}
        </header>
        ${Ps(t)}
        ${t.download?Ls(t.download,`https://github.com/${o}/tree/${c}`,r):""}
        <section class="demo-source-section" aria-labelledby="demo-source-title">
          <div class="demo-source-heading">
            <h2 id="demo-source-title">${i("Source")}</h2>
            <a class="demo-source-github-link" href="${s}" target="_blank" rel="noreferrer">
              <svg class="demo-source-github-icon" viewBox="0 0 438.549 438.549" aria-hidden="true" focusable="false"><path d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8C295.736 15.166 259.057 5.365 219.27 5.365c-39.78 0-76.47 9.804-110.062 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.853 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.42-1.996 2.474-2.282 3.71-5.14 3.71-8.562 0-.57-.05-5.708-.144-15.417-.098-9.71-.144-18.18-.144-25.406l-6.567 1.136c-4.187.767-9.47 1.092-15.846 1-6.375-.09-12.992-.757-19.843-2-6.854-1.23-13.23-4.085-19.13-8.558-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.9-9.233-8.992-14.56-4.093-5.33-8.232-8.944-12.42-10.847l-1.998-1.43c-1.332-.952-2.568-2.1-3.71-3.43-1.143-1.33-1.998-2.663-2.57-3.997-.57-1.335-.097-2.43 1.428-3.29 1.525-.858 4.28-1.275 8.28-1.275l5.708.853c3.807.763 8.516 3.042 14.133 6.85 5.615 3.807 10.23 8.755 13.847 14.843 4.38 7.807 9.657 13.755 15.846 17.848 6.184 4.093 12.42 6.136 18.7 6.136 6.28 0 11.703-.476 16.273-1.423 4.565-.95 8.848-2.382 12.847-4.284 1.713-12.758 6.377-22.56 13.988-29.41-10.847-1.14-20.6-2.857-29.263-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.98-3.9-12.373-5.852-26.647-5.852-42.825 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.38-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.284 18.794 7.953 23.84 10.995 5.046 3.04 9.09 5.618 12.135 7.708 17.706-4.947 35.977-7.42 54.82-7.42s37.116 2.473 54.822 7.42l10.85-6.85c7.418-4.57 16.18-8.757 26.26-12.564 10.09-3.806 17.803-4.854 23.135-3.14 8.562 21.51 9.325 40.923 2.28 58.24 15.035 16.18 22.558 35.788 22.558 58.818 0 16.178-1.958 30.497-5.853 42.966-3.9 12.47-8.94 22.457-15.125 29.98-6.19 7.52-13.9 13.85-23.13 18.985-9.233 5.14-18.183 8.85-26.84 11.135-8.663 2.286-18.416 4.004-29.264 5.146 9.894 8.563 14.842 22.078 14.842 40.54v60.237c0 3.422 1.19 6.28 3.572 8.562 2.38 2.278 6.136 2.95 11.276 1.994 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.16 41.826-81.126 41.826-128.906-.01-39.77-9.818-76.454-29.414-110.05z"/></svg>
              <span>${i("Open on GitHub")}</span>
              <svg class="demo-source-external-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
          </div>
          <figure class="article-code-block demo-source-code">
            <figcaption>
              <span>${S(t.sourcePath)}</span>
              <span>Swift</span>
            </figcaption>
            <pre class="code-with-line-numbers"><code class="${Vt("swift")}">${Wi(a,"swift")}</code></pre>
          </figure>
        </section>
      </article>
    </main>
    ${Y()}
  `,t.download&&Ns(t.download)}function Ds(){return`
    <nav class="footer-social-links" aria-label="${i("Social links")}">
      <a class="footer-social-link" href="https://github.com/AdaEngine/AdaEngine" target="_blank" rel="noreferrer" aria-label="${i("Ada on GitHub")}"><svg viewBox="0 0 438.549 438.549" aria-hidden="true" focusable="false"><path d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8C295.736 15.166 259.057 5.365 219.27 5.365c-39.78 0-76.47 9.804-110.062 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.853 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.42-1.996 2.474-2.282 3.71-5.14 3.71-8.562 0-.57-.05-5.708-.144-15.417-.098-9.71-.144-18.18-.144-25.406l-6.567 1.136c-4.187.767-9.47 1.092-15.846 1-6.375-.09-12.992-.757-19.843-2-6.854-1.23-13.23-4.085-19.13-8.558-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.9-9.233-8.992-14.56-4.093-5.33-8.232-8.944-12.42-10.847l-1.998-1.43c-1.332-.952-2.568-2.1-3.71-3.43-1.143-1.33-1.998-2.663-2.57-3.997-.57-1.335-.097-2.43 1.428-3.29 1.525-.858 4.28-1.275 8.28-1.275l5.708.853c3.807.763 8.516 3.042 14.133 6.85 5.615 3.807 10.23 8.755 13.847 14.843 4.38 7.807 9.657 13.755 15.846 17.848 6.184 4.093 12.42 6.136 18.7 6.136 6.28 0 11.703-.476 16.273-1.423 4.565-.95 8.848-2.382 12.847-4.284 1.713-12.758 6.377-22.56 13.988-29.41-10.847-1.14-20.6-2.857-29.263-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.98-3.9-12.373-5.852-26.647-5.852-42.825 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.38-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.284 18.794 7.953 23.84 10.995 5.046 3.04 9.09 5.618 12.135 7.708 17.706-4.947 35.977-7.42 54.82-7.42s37.116 2.473 54.822 7.42l10.85-6.85c7.418-4.57 16.18-8.757 26.26-12.564 10.09-3.806 17.803-4.854 23.135-3.14 8.562 21.51 9.325 40.923 2.28 58.24 15.035 16.18 22.558 35.788 22.558 58.818 0 16.178-1.958 30.497-5.853 42.966-3.9 12.47-8.94 22.457-15.125 29.98-6.19 7.52-13.9 13.85-23.13 18.985-9.233 5.14-18.183 8.85-26.84 11.135-8.663 2.286-18.416 4.004-29.264 5.146 9.894 8.563 14.842 22.078 14.842 40.54v60.237c0 3.422 1.19 6.28 3.572 8.562 2.38 2.278 6.136 2.95 11.276 1.994 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.16 41.826-81.126 41.826-128.906-.01-39.77-9.818-76.454-29.414-110.05z"/></svg></a>
      <a class="footer-social-link" href="https://discord.gg/JkEPE7nwDu" target="_blank" rel="noreferrer" aria-label="${i("Ada on Discord")}"><svg viewBox="0 0 127.14 96.36" aria-hidden="true" focusable="false"><path d="M107.7 8.07A105.15 105.15 0 0 0 81.47 0a72.06 72.06 0 0 0-3.36 6.83A97.68 97.68 0 0 0 49 6.83 72.37 72.37 0 0 0 45.64 0a105.89 105.89 0 0 0-26.25 8.09C2.79 32.65-1.71 56.6.54 80.21a105.73 105.73 0 0 0 32.17 16.15 77.7 77.7 0 0 0 6.89-11.11 68.42 68.42 0 0 1-10.85-5.18c.91-.66 1.8-1.34 2.66-2a75.57 75.57 0 0 0 64.32 0c.87.71 1.76 1.39 2.66 2a68.68 68.68 0 0 1-10.87 5.19 77 77 0 0 0 6.89 11.1 105.25 105.25 0 0 0 32.19-16.14c2.64-27.38-4.51-51.11-18.9-72.15ZM42.45 65.69C36.18 65.69 31 60 31 53s5-12.74 11.43-12.74S54 46 53.89 53s-5.05 12.69-11.44 12.69Zm42.24 0C78.41 65.69 73.25 60 73.25 53s5-12.74 11.44-12.74S96.23 46 96.12 53s-5.04 12.69-11.43 12.69Z"/></svg></a>
      <a class="footer-social-link" href="https://x.com/ada_engine" target="_blank" rel="noreferrer" aria-label="${i("Ada on Twitter")}"><svg viewBox="0 0 512 512" aria-hidden="true" focusable="false"><path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"/></svg></a>
      <a class="footer-social-link" href="https://t.me/adaengine" target="_blank" rel="noreferrer" aria-label="${i("Ada on Telegram")}"><svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M42.2 8.7 35.8 39c-.5 2.1-1.8 2.6-3.6 1.6l-9.9-7.3-4.8 4.6c-.5.5-1 .9-2 .9l.7-10.1L34.6 12c.8-.7-.2-1.1-1.2-.4L10.6 25.9.8 22.8c-2.1-.7-2.2-2.1.4-3.1L39.5 4.9c1.8-.7 3.4.4 2.7 3.8Z"/></svg></a>
    </nav>
  `}function Y(){return`
    <footer class="footer">
      <div class="footer-dot-field" aria-hidden="true"></div>
      <div class="footer-container">
        <div class="footer-columns">
          <section>
            <h3>Ada</h3>
            <a href="${U("/studio")}">${i("Studio")}</a>
            <a href="${U("/download")}">${i("Download")}</a>
            <a href="${U("/pricing")}">${i("Pricing")}</a>
            <a href="https://github.com/AdaEngine/AdaEngine">${i("Source code")}<span class="footer-external-mark" aria-hidden="true">↗</span></a>
          </section>
          <section>
            <h3>${i("Project")}</h3>
            ${Oe.length?`<a href="${U("/blog")}">${i("Blog")}</a>`:""}
            <a href="${U("/learn")}">${i("Learn")}</a>
            <a href="${U("/community")}">${i("Community")}</a>
          </section>
          <section>
            <h3>${i("Information")}</h3>
            <a href="${U("/donate")}">${i("Donate")}</a>
            <a href="https://github.com/AdaEngine/AdaEngine/blob/main/LICENSE">${i("License")}<span class="footer-external-mark" aria-hidden="true">↗</span></a>
            <a href="${U("/legal/offer")}">${i("Public offer")}</a>
            <a href="${U("/legal/privacy")}">${i("Privacy Policy")}</a>
            <a href="${U("/legal/details")}">${i("Business details")}</a>
          </section>
        </div>
        <div class="footer-bottom">
          <p>${i("© 2021-2026 Vladislav Prusakov and contributors. All rights reserved.")}</p>
          ${Ds()}
          ${fa()}
        </div>
        <div class="footer-blueprint-mark" aria-hidden="true">Ada</div>
      </div>
    </footer>
  `}function Bs(e){return e?`
    <span class="learn-card-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        ${{book:'<path d="M7 5.5h8.5a2.5 2.5 0 0 1 2.5 2.5v11H9.5A2.5 2.5 0 0 0 7 21.5V5.5Z"/><path d="M7 5.5A2.5 2.5 0 0 1 9.5 3H18v16"/>',play:'<circle cx="12" cy="12" r="9"/><path d="m10.5 8.5 5 3.5-5 3.5v-7Z"/>',layout:'<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M9 5v14"/><path d="M4 10h16"/>'}[e]}
      </svg>
    </span>
  `:""}function Us(){const e=ks.learn;z.innerHTML=`
    ${Z()}
    <main class="page-shell learn-page-shell">
      <section class="container content-restriction learn-page">
        <header class="learn-hero">
          <p class="page-eyebrow">${i("01 / Learn Ada")}</p>
          <h1>${e.title}</h1>
          <p>${e.lead}</p>
        </header>
        ${ct.map(n=>{const t=`learn-section-${ct.indexOf(n)}`;return`
              <section class="learn-section" aria-labelledby="${t}">
                <h2 id="${t}">${n.title}</h2>
                <div class="learn-grid">
                  ${n.cards.map(a=>`
                        <a class="learn-card" href="${a.href}">
                          ${Bs(a.icon)}
                          <h3>${a.title}</h3>
                          <p>${a.body}</p>
                        </a>
                      `).join("")}
                </div>
              </section>
            `}).join("")}
      </section>
    </main>
    ${Y()}
  `}function Fs(e){if(e==="learn"){Us();return}if(e==="community"){Hs();return}if(e==="donate"){Gs();return}}function Gs(){z.innerHTML=`
    ${Z()}
    <main class="page-shell donation-page-shell">
      <section class="container content-restriction donation-page">
        <header class="donation-hero">
          <p class="page-eyebrow">${i("01 / Support the project")}</p>
          <h1>${i("Support Ada")}</h1>
          <p>${i("Ada is an independent open-source project. Your support helps us dedicate more time to development and tooling.")}</p>
        </header>
        <div class="donation-options" aria-label="${i("Donation options")}">
          ${xs.map(e=>`
                <article class="donation-card donation-card-${e.tone}">
                  <span class="donation-card-logo" aria-hidden="true">
                    <img src="${q(e.icon)}" alt="" loading="lazy" />
                  </span>
                  <div class="donation-card-brand">${e.title}</div>
                  <h2>${e.subtitle}</h2>
                  <p>${e.body}</p>
                  <a class="donation-card-action" href="${e.href}" target="_blank" rel="noreferrer">${e.action}</a>
                </article>
              `).join("")}
        </div>
        <section class="donation-contribute" aria-labelledby="donation-contribute-title">
          <h2 id="donation-contribute-title">${i("Code Contributions")}</h2>
          <p>
            ${i("Can't support financially? Code contributions are equally valuable! Check out our")}
            <a href="https://github.com/AdaEngine/AdaEngine/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22good%20first%20issue%22" target="_blank" rel="noreferrer">${i("good first issues")}</a>
            ${i("on GitHub to get started.")}
          </p>
        </section>
      </section>
    </main>
    ${Y()}
  `}function Hs(){z.innerHTML=`
    ${Z()}
    <main class="page-shell community-page-shell">
      <section class="container content-restriction community-page">
        <header class="community-hero">
          <p class="page-eyebrow">${i("01 / Made together")}</p>
          <h1>${i("Join the Community")}</h1>
          <p>${i("Connect with other developers, share your projects, and contribute to the engine.")}</p>
        </header>
        <div class="community-link-grid" aria-label="${i("Ada community links")}">
          ${$s.map(e=>`
                <a class="community-link-card" href="${e.href}" target="_blank" rel="noreferrer">
                  <span class="community-link-icon ${e.iconClass??""}">
                    ${e.iconMarkup??`<img src="${q(e.icon??"")}" alt="" width="42" height="42" loading="lazy" />`}
                  </span>
                  <span class="community-link-copy">
                    <strong>${e.title}</strong>
                    <span>${e.subtitle}</span>
                  </span>
                </a>
              `).join("")}
        </div>
      </section>
    </main>
    ${Y()}
  `}async function js(){const{renderHomeContent:e,setupHome:n}=await In(async()=>{const{renderHomeContent:t,setupHome:a}=await import("./index-7gSHsI2S.js");return{renderHomeContent:t,setupHome:a}},__vite__mapDeps([0,1,2,3]));return z.innerHTML=`
    <div class="home-page">
      ${Z()}
      ${e(U,q,Cs())}
      ${Y()}
    </div>
  `,()=>n(q)}function Ws(e){const n=hs(e);if(!n){pn(i("Article not found"),i("Check the address or return to the blog."));return}cn(ws(n,j())),z.innerHTML=`
    ${Z()}
    <main class="page-shell article-page-shell">
      <div class="container article-reading-layout">
        <article class="safe-area-insets article-page">
          <header class="article-hero">
            <a class="article-back-link" href="${U("/blog")}">${i("Back to News")}</a>
            ${na(n.tags)}
            <h1 lang="en">${n.title}</h1>
            <div class="article_info">
              ${zs(n.author)}
              <span aria-hidden="true">•</span>
              <time datetime="${un(n.date)}">${Hn(n.date)}</time>
              <span aria-hidden="true">•</span>
              <span>${n.readingTime} ${j()==="ru"?"мин чтения":"min read"}</span>
            </div>
            <p class="article-item-description">${n.description}</p>
          </header>
          ${j()==="ru"?`<p class="article-language-note">${i("This article is currently available in English.")}</p>`:""}
          <div class="article-content" lang="en">${n.html}</div>
        </article>
        ${Ks(n.toc)}
      </div>
    </main>
    ${qs()}
    ${Y()}
  `}function qs(){return`
    <div class="article-image-lightbox" role="dialog" aria-modal="true" aria-label="${i("Fullscreen article image")}" hidden data-article-lightbox>
      <button class="article-image-lightbox-backdrop" type="button" aria-label="${i("Close fullscreen image")}" data-article-lightbox-close></button>
      <figure class="article-image-lightbox-frame">
        <button class="article-image-lightbox-close demo-player-fullscreen" type="button" aria-label="${i("Close fullscreen image")}" title="${i("Close")}" data-article-lightbox-close>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
          </svg>
        </button>
        <img src="" alt="" data-article-lightbox-preview />
        <figcaption data-article-lightbox-caption hidden></figcaption>
      </figure>
    </div>
  `}function zs(e){const n=`${j()==="ru"?"Автор:":"By"} ${e.name}`,a=`
    ${e.avatar?`<img class="article-author-avatar" src="${S(Vs(e.avatar))}" alt="${S(`${i("Avatar")}: ${e.name}`)}" loading="lazy" />`:""}
    <span class="article-author-label">${S(n)}</span>
  `;return!e.url||!Ts(e.url)?`<span class="article-author">${a}</span>`:`
    <a class="article-author article-author-link" href="${S(e.url)}" target="_blank" rel="author noreferrer">
      ${a}
      <svg class="article-author-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M5 3.5h7.5V11M12.25 3.75 4 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </a>
  `}function Vs(e){return/^(https?:|data:|blob:|\/)/.test(e)||e.startsWith("images/")?q(e):q(`images/${e}`)}function lt(e,n){return e.map(t=>`
        <a class="article-toc-link article-toc-link-level-${t.level}" href="#${t.id}" data-article-toc-link="${t.id}" data-toc-context="${n}">
          <span>${S(t.title)}</span>
        </a>
      `).join("")}function Ks(e){var o;if(!e.length)return"";const n=lt(e,"desktop"),t=lt(e,"mobile"),a=((o=e[0])==null?void 0:o.title)??i("Start");return`
    <aside class="article-toc" aria-label="${i("On this page")}">
      <div class="article-toc-panel">
        <p class="article-toc-title">${i("On this page")}</p>
        <div class="article-toc-progress" aria-hidden="true">
          <span data-article-progress-fill></span>
        </div>
        <p class="article-toc-progress-label"><span data-article-progress-label>0%</span> ${i("read")}</p>
        <nav class="article-toc-list">${n}</nav>
      </div>
    </aside>
    <div class="article-mobile-reader-nav" data-mobile-reader-nav>
      <button class="article-mobile-reader-button" type="button" data-mobile-toc-toggle aria-expanded="false" aria-controls="article-mobile-toc-sheet" aria-label="${i("Open article sections")}">
        <span class="article-mobile-progress" aria-hidden="true">
          <span data-article-progress-fill></span>
        </span>
        <span class="article-mobile-reader-copy">
          <span data-article-progress-label>0%</span>
          <strong data-current-section>${S(a)}</strong>
        </span>
        <span class="article-mobile-reader-action" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
      <div class="article-mobile-toc-sheet" id="article-mobile-toc-sheet" data-mobile-toc-sheet hidden>
        <div class="article-mobile-toc-header">
          <span>${i("On this page")}</span>
          <span><span data-article-progress-label>0%</span> ${i("read")}</span>
        </div>
        <nav class="article-mobile-toc-list">${t}</nav>
      </div>
    </div>
  `}function pn(e=i("Page not found"),n=i("This route does not exist yet.")){z.innerHTML=`
    ${Z()}
    <main class="page-shell">
      <section class="container content-restriction safe-area-insets status-page">
        <p class="page-eyebrow">${i("404 / Page unavailable")}</p>
        <h1>${e}</h1>
        <p>${n}</p>
        <a class="header-buttons" href="${U("/")}">${i("Home")}</a>
      </section>
    </main>
    ${Y()}
  `}function Zs(){const e=document.querySelector(".article-content"),n=document.querySelector("[data-mobile-reader-nav]"),t=document.querySelector("[data-mobile-toc-toggle]"),a=document.querySelector("[data-mobile-toc-sheet]"),o=Array.from(document.querySelectorAll(".article-content h2[id], .article-content h3[id]")),c=Array.from(document.querySelectorAll("[data-article-toc-link]")),s=Array.from(document.querySelectorAll("[data-article-progress-fill]")),r=Array.from(document.querySelectorAll("[data-article-progress-label]")),l=Array.from(document.querySelectorAll("[data-current-section]"));if(!e||!o.length||!c.length)return;let d,p;const h=v=>{if(!(!t||!a||!n)){if(window.clearTimeout(d),t.setAttribute("aria-expanded",String(v)),v){a.hidden=!1,n.classList.remove("is-closing"),n.classList.add("is-open");return}n.classList.remove("is-open"),n.classList.add("is-closing"),d=window.setTimeout(()=>{a.hidden=!0,n.classList.remove("is-closing")},520)}},y=v=>{const m=document.getElementById(v);m&&(m.scrollIntoView({behavior:"smooth",block:"start"}),h(!1))},A=v=>{const m=v.closest(".article-toc-list, .article-mobile-toc-list");if(!m)return;const $=m.getBoundingClientRect(),T=v.getBoundingClientRect(),_=16,F=T.top<$.top+_,R=T.bottom>$.bottom-_;if(!F&&!R)return;const N=F?T.top-$.top-_:T.bottom-$.bottom+_;m.scrollTo({top:m.scrollTop+N,behavior:"smooth"})};c.forEach(v=>{v.addEventListener("click",m=>{const $=v.dataset.articleTocLink;$&&(m.preventDefault(),history.replaceState(null,"",`${window.location.pathname}${window.location.search}#${$}`),y($))})}),t==null||t.addEventListener("click",()=>{const v=t.getAttribute("aria-expanded")==="true";h(!v)}),document.addEventListener("keydown",v=>{v.key==="Escape"&&h(!1)}),document.addEventListener("click",v=>{!n||!v.target||n.contains(v.target)||h(!1)});const k=()=>{var H;const v=window.scrollY+Math.min(180,window.innerHeight*.28),m=o.slice().reverse().find(O=>O.getBoundingClientRect().top+window.scrollY<=v)??o[0],$=m.id,T=e.offsetTop,_=e.offsetTop+e.scrollHeight-window.innerHeight,F=_<=T?1:Math.min(1,Math.max(0,(window.scrollY-T)/(_-T))),R=`${Math.round(F*100)}%`,N=((H=m.textContent)==null?void 0:H.trim())||"Start",ie=$!==p;p=$,s.forEach(O=>{O.style.transform=`scaleX(${F})`}),r.forEach(O=>{O.textContent=R}),l.forEach(O=>{O.textContent=N}),c.forEach(O=>{const te=O.dataset.articleTocLink===$;O.classList.toggle("is-active",te),O.setAttribute("aria-current",te?"true":"false"),te&&ie&&A(O)})};window.addEventListener("scroll",k,{passive:!0}),window.addEventListener("resize",k),k()}function Ys(){const e=Array.from(document.querySelectorAll("[data-demo-category-link]")),n=e.map(c=>{var s;return(s=document.getElementById(c.dataset.demoCategoryLink??""))==null?void 0:s.closest(".demo-group")}).filter(c=>!!c);if(!e.length||!n.length)return;let t;const a=c=>{const s=c.closest(".demo-category-list");if(!s||s.scrollWidth<=s.clientWidth)return;const r=s.getBoundingClientRect(),l=c.getBoundingClientRect(),d=12,p=l.left<r.left+d,h=l.right>r.right-d;if(!p&&!h)return;const y=p?l.left-r.left-d:l.right-r.right+d;s.scrollTo({left:s.scrollLeft+y,behavior:"smooth"})},o=()=>{var d;const c=window.scrollY+Math.min(180,window.innerHeight*.28),r=(d=(n.slice().reverse().find(p=>p.getBoundingClientRect().top+window.scrollY<=c)??n[0]).querySelector("h2[id]"))==null?void 0:d.id,l=r!==t;t=r,e.forEach(p=>{const h=p.dataset.demoCategoryLink===r;p.classList.toggle("is-active",h),h?p.setAttribute("aria-current","location"):p.removeAttribute("aria-current"),h&&l&&a(p)})};e.forEach(c=>{c.addEventListener("click",s=>{const r=c.dataset.demoCategoryLink,l=r?document.getElementById(r):null;!l||!r||(s.preventDefault(),history.replaceState(null,"",`${window.location.pathname}${window.location.search}#${r}`),l.scrollIntoView({behavior:"smooth",block:"start"}))})}),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),o()}function ln(e,n=!0){const a=[{id:"macos",title:"Mac",description:i("The native editor for your Mac. Build with AdaScript and Swift.")},{id:"windows",title:"Windows",description:i("Create Ada games on your Windows PC.")},{id:"linux",title:"Linux",description:i("Build with the open-source engine on Linux.")}].map(({id:o,title:c,description:s})=>{const r=e.platforms[o],l=r?va(o,r):{preferred:[],earlier:[],cli:[]},d=(h,y=!1)=>{const A=Ue(h),k=wa(h),v=[i(ke(h)),A&&i(A)].filter(Boolean).join(" · ");return`<a class="${y?"header-buttons":"download-source-link"}" href="${S(h.url)}" title="${S(h.name)}">${v} <span>v${S((r==null?void 0:r.version)??"")}${k?" · "+S(k):""}</span>${y?"":`<small>${S(h.name)}</small>`}</a>`},p=(h,y)=>y.length?`<details class="download-alternatives"><summary>${i(h)}</summary><ul>${y.map(A=>`<li>${d(A)}</li>`).join("")}</ul></details>`:"";return`<article class="platform-download" aria-labelledby="download-${o}">
      <span class="platform-symbol platform-symbol-image" aria-hidden="true" style="--platform-icon: url('${q(`images/downloads/${o}.svg`)}')"></span>
      <h2 id="download-${o}">${c}</h2><p>${s}</p>
      <div class="platform-download-actions">${l.preferred.length?l.preferred.map(h=>d(h,!0)).join(""):`<span class="download-status">${i("No desktop package listed")}</span><a class="download-source-link" href="${S((r==null?void 0:r.url)??e.latest.url)}">${i("View release on GitHub")}</a>`}${p("Earlier builds",l.earlier)}${p("CLI tools",l.cli)}</div>
    </article>`}).join("");return n?a+`<article class="platform-download platform-download-ios" aria-labelledby="download-ios">
    <span class="platform-symbol" aria-hidden="true">▯</span>
    <h2 id="download-ios">iOS</h2><p>${i("Create and run AdaScript projects on iPad.")}</p>
    <div class="platform-download-actions"><a class="app-store-badge" href="${Cn}" aria-label="${i("Download on the App Store")}"><img src="${q("images/downloads/app-store.svg")}" alt="${i("Download on the App Store")}" width="120" height="40" /></a></div>
  </article>`:a}function Xs(){const e=[i("Help me set up Ada Studio for this AI client. Check my OS and look for adastudio, including inside the installed editor. Check adastudio --help before using commands."),i("If Studio is missing, ask before installing anything. Find the official installer for my OS and CPU under Assets at https://github.com/AdaEngine/Ada/releases."),i("Windows x64: download adastudio.exe and run ./adastudio.exe install latest --format json in PowerShell. The installed CLI is adastudio.exe inside installedPath."),i("macOS on Apple silicon or Intel: download adastudio-macos-universal and its .sha256 from the same release. Verify it with shasum -a 256 -c adastudio-macos-universal.sha256, then run chmod +x adastudio-macos-universal and ./adastudio-macos-universal install latest --format json. The installed CLI is Contents/MacOS/adastudio inside the app at installedPath."),i("Linux: download adastudio-linux-x86_64 or adastudio-linux-aarch64 for my CPU and its .sha256 from the same release. With <asset> replaced by that file name, run sha256sum -c <asset>.sha256. After verification, run chmod +x <asset> and ./<asset> install latest --format json. The installed CLI is adastudio inside installedPath."),i("If I request a specific release, use its exact tag in place of latest. If a checksum fails, stop. If there is no compatible installer or Studio archive, explain what is missing and use the CLI guide at https://docs.adaengine.org/adaengine/studiocli/ or the download page at https://adaengine.org/download."),i("Find this client with adastudio mcp configure --list. Replace <client> with its ID and preview adastudio setup <client> --dry-run. Show me the MCP and skill changes. Ask before applying them and tell me if I should restart the client."),i("Create a new AdaScript project in a separate folder. Make a 2D game where the arrow keys move a robot who collects five stars. Show the score and a win screen. Run adastudio validate --project . from the project folder, fix any errors and explain how to play.")].join(`

`);return`
    <ul class="build-agents">
      <li>Claude Code</li><li>Codex</li><li>Grok Build</li><li>Antigravity</li>
    </ul>
    <details class="build-prompt">
      <summary id="prompt-label">${i("Preview prompt")}</summary>
      <textarea readonly rows="7" aria-labelledby="prompt-label">${S(e)}</textarea>
    </details>`}function Js(){const e=z.querySelector(".build-cli"),n=e==null?void 0:e.querySelector("details"),t=e==null?void 0:e.querySelector("textarea"),a=e==null?void 0:e.querySelector("button"),o=e==null?void 0:e.querySelector('[role="status"]');if(!n||!t||!a||!o)return;let c;a.addEventListener("click",async()=>{window.clearTimeout(c);try{await navigator.clipboard.writeText(t.value),o.textContent=i("Copied"),c=window.setTimeout(()=>{o.textContent=""},2500)}catch{n.open=!0,t.focus(),t.select(),o.textContent=i("Copy the selected prompt manually.")}})}function Qs(){const e=[{id:"playground",context:i("In your browser"),name:"Playground",description:i("Try a game idea in your browser. Build a scene and play it right away, without installing anything."),artwork:`<img src="${q("images/build/mascots.webp")}" alt="" />`,action:i("Open Playground"),href:ea(),icon:"M5 12h14m-6-6 6 6-6 6"},{id:"cli",context:i("With an AI agent"),name:"Ada Studio CLI",description:i("Paste the prompt into your agent to connect Ada Studio and build a game where you collect stars."),artwork:'<code class="build-terminal"><span>$ <b>adastudio</b> setup codex</span><span>$ <i></i></span></code>',action:i("CLI guide"),href:"https://docs.adaengine.org/adaengine/studiocli/",icon:"M6 18 18 6M6 6h12v12"},{id:"studio",context:i("On your desktop"),name:"Ada Studio",description:i("Design levels, animate characters and write scripts in one editor. Test your game as you work."),artwork:`<img src="${q("images/build/studio-animation.webp")}" alt="" />`,action:i("Download Ada Studio"),href:U("/download"),icon:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"}];z.innerHTML=`${Z()}
    <main class="page-shell build-page">
      <div class="container build-content">
        <header class="build-hero">
          <img src="${q("images/ae_logo_white.svg")}" width="48" height="34" alt="" />
          <h1>${i("Build with Ada")}</h1>
          <p>${i("Where do you want to start?")}</p>
        </header>
        <div class="build-grid">
          ${e.map(n=>`
            <article class="build-card build-${n.id}">
              <div class="build-art" aria-hidden="true">${n.artwork}</div>
              <div class="build-copy">
                <span>${n.context}</span>
                <h2>${n.name}</h2>
                <p>${n.description}</p>
                ${n.id==="cli"?Xs():""}
                <div class="build-actions">
                  ${n.id==="cli"?`
                    <button class="build-action" type="button">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></svg>
                      ${i("Copy prompt")}
                    </button>`:""}
                  <a class="build-action" href="${S(n.href)}">${n.action}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${n.icon}"/></svg>
                  </a>
                </div>
                ${n.id==="cli"?'<div role="status"></div>':""}
              </div>
            </article>`).join("")}
        </div>
      </div>
    </main>${Y()}`,Js()}function ia(){const e=new URLSearchParams(location.search).get("version");return e&&/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(e)?e:null}function eo(){const e=ia();if(e){const n=ft(e);z.innerHTML=`${Z()}
      <main class="page-shell download-page-shell"><section class="container content-restriction download-page">
        <header class="download-hero">
          <h1>${ha("Download Ada Studio {0}",e)}</h1>
          <p role="status" data-version-download-status>${n?i("Choose your platform. Start building."):i("Checking for installers…")}</p>
          <div class="download-release-links">
            <a class="download-release" href="${U("/download")}">${i("Other versions")} <span aria-hidden="true">↗</span></a>
            <a class="download-release" data-version-release-link href="${S((n==null?void 0:n.latest.url)??tn)}">${i("View releases on GitHub")} <span aria-hidden="true">↗</span></a>
          </div>
        </header>
        <div class="download-grid" data-download-cards${n?"":" hidden"}>${n?ln(n,!1):""}</div>
      </section></main>
      ${Y()}`;return}z.innerHTML=`${Z()}
    <main class="page-shell download-page-shell"><section class="container content-restriction download-page">
      <header class="download-hero"><p class="hero-eyebrow">${i("Make something of your own")}</p>
        <h1>${i("Download Ada")}</h1><p>${i("Choose your platform. Start building.")}</p>
        <div class="download-release-links">
          <a class="download-release" href="/articles/introducing-adaengine-1-2-0/" hreflang="en">${i("What’s new in AdaEngine 1.2.0")} <span aria-hidden="true">↗</span></a>
          <a class="download-release" data-release-link href="${he.url}">${i("Release notes ·")} <span data-download-version>v${he.version}</span> ↗</a>
          <a class="download-release" href="${tn}">${i("View releases on GitHub")} <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <div class="download-grid" data-download-cards>${ln(Ea)}</div>
      <p class="download-footnote">${i("Ada is free and open source. Desktop downloads appear here as installers are released.")}</p>
    </section></main>${Y()}`}async function no(){const e=document.querySelector("[data-download-cards]");if(!e)return;const n=ia();if(n){const o=await $a(n),c=document.querySelector("[data-version-download-status]");if(!o){c&&(c.textContent=i("Could not load installers for this version. Check releases on GitHub."));return}c&&(c.textContent=i("Choose your platform. Start building."));const s=document.querySelector("[data-version-release-link]");s&&(s.href=o.latest.url),e.innerHTML=ln(o,!1),e.hidden=!1;return}const t=await ka(),a=t.latest;document.querySelectorAll("[data-download-version]").forEach(o=>{o.textContent=`v${a.version}`}),document.querySelectorAll("[data-release-link]").forEach(o=>{o.href=a.url}),e.innerHTML=ln(t)}async function to(){if(Ve!==ut(ge))return;z.classList.remove("store-app");const e=Me(ge),n=pt(window.location.pathname,"/");if(n.name==="pricing"||n.name==="legal"){cn(ot(n)),z.innerHTML=`${Z()}${n.name==="pricing"?Ta(U,j()):Ia(n.page,U,j())}${Y()}`;return}if(/^\/store(\/|$)/.test(e)||(window.location.hostname.startsWith("store.")||window.location.hostname.startsWith("store-test."))&&e==="/"){const{renderStore:t}=await In(async()=>{const{renderStore:a}=await import("./store-CdQIHtfu.js");return{renderStore:a}},__vite__mapDeps([4,1,5,6]));await t(z,Z,Pn,Y);return}if(/^\/(cloud|games)(\/|$)/.test(e)||/^cloud(?:-test)?\./.test(window.location.hostname)&&e==="/"){const{renderCloud:t}=await In(async()=>{const{renderCloud:a}=await import("./cloud-DHsB_GqF.js");return{renderCloud:a}},__vite__mapDeps([7,1,5,2,8]));await t(z,Z,Pn,void 0,Y);return}if(cn(ot(n)),n.name==="studio"){z.innerHTML=`${Z()}${xa(U,q)}${Y()}`;return}if(n.name==="build"){Qs();return}if(n.name==="download"){eo();return}if(n.name==="home")return js();if(n.name==="blog"){_s();return}if(n.name==="demos"){Ms(await Jt());return}if(n.name==="demo"){await Os(n.slug);return}if(n.name==="static-page"){Fs(n.page);return}if(n.name==="article"){Ws(n.slug);return}pn()}function Pn(){ba(xe);const e=document.querySelector(".header");e&&pa(e,j())}function ao(){Pn(),oo(),ro(),Ys(),Zs(),so(),io()}function io(){document.querySelectorAll("[data-article-comparison-range]").forEach(e=>{var t;const n=(t=e.closest("[data-article-comparison]"))==null?void 0:t.querySelector(".article-comparison-frame");n&&e.addEventListener("input",()=>{n.style.setProperty("--comparison-position",`${e.value}%`),e.setAttribute("aria-valuetext",`${e.value}% ${e.dataset.beforeLabel}`)})})}function so(){const e=document.querySelector("[data-article-lightbox]"),n=e==null?void 0:e.querySelector("[data-article-lightbox-preview]"),t=e==null?void 0:e.querySelector("[data-article-lightbox-caption]"),a=e==null?void 0:e.querySelector(".article-image-lightbox-close");let o=null;if(!e||!n||!t)return;const c=()=>{e.hidden=!0,n.removeAttribute("src"),document.body.classList.remove("article-lightbox-open"),o instanceof HTMLElement&&o.focus()},s=r=>{var p,h;const l=r.closest("figure"),d=((h=(p=l==null?void 0:l.querySelector("figcaption"))==null?void 0:p.textContent)==null?void 0:h.trim())??"";o=document.activeElement,n.src=r.currentSrc||r.src,n.alt=r.alt,t.textContent=d,t.hidden=!d,e.hidden=!1,document.body.classList.add("article-lightbox-open"),a==null||a.focus()};document.querySelectorAll("[data-article-lightbox-image]").forEach(r=>{r.addEventListener("click",()=>s(r)),r.addEventListener("keydown",l=>{l.key!=="Enter"&&l.key!==" "||(l.preventDefault(),s(r))})}),e.querySelectorAll("[data-article-lightbox-close]").forEach(r=>{r.addEventListener("click",c)}),document.addEventListener("keydown",r=>{r.key==="Escape"&&!e.hidden&&c()})}function oo(){const e=document.querySelector(".demo-player:not(.demo-player-empty)"),n=e==null?void 0:e.querySelector("[data-demo-fullscreen]");if(!e||!n)return;const t=e.closest(".demo-browser-game")?e.querySelector("iframe"):null,a=document,o=e,c=document.fullscreenEnabled||a.webkitFullscreenEnabled||typeof e.requestFullscreen=="function"||typeof o.webkitRequestFullscreen=="function",s=()=>document.fullscreenElement??a.webkitFullscreenElement??null,r=()=>s()===e;let l=!1;const d=()=>{l=!0,e.classList.add("is-viewport-fullscreen"),document.body.classList.add("demo-viewport-fullscreen-open"),k()},p=()=>{l=!1,e.classList.remove("is-viewport-fullscreen"),document.body.classList.remove("demo-viewport-fullscreen-open"),k()},h=async()=>c?typeof e.requestFullscreen=="function"?(await e.requestFullscreen(),!0):typeof o.webkitRequestFullscreen=="function"?(await o.webkitRequestFullscreen(),!0):!1:!1,y=async()=>{try{if(await h())return}catch(m){console.warn("Native fullscreen is unavailable, using viewport fullscreen fallback",m)}d()},A=async()=>{var m;if(l){p();return}if(typeof document.exitFullscreen=="function"){await document.exitFullscreen();return}await((m=a.webkitExitFullscreen)==null?void 0:m.call(a))},k=()=>{const m=r()||l;e.classList.toggle("is-fullscreen",m),n.setAttribute("aria-label",m?i("Exit demo fullscreen"):i("Open demo fullscreen")),n.title=m?i("Exit fullscreen"):i("Open fullscreen")};n.addEventListener("click",async()=>{try{if(r()||l){await A();return}await y(),t==null||t.focus({preventScroll:!0})}catch(m){console.error("Failed to toggle demo fullscreen",m)}}),document.addEventListener("fullscreenchange",k),document.addEventListener("webkitfullscreenchange",k);const v=m=>{m.key==="Escape"&&l&&p()};document.addEventListener("keydown",v),t==null||t.addEventListener("load",()=>{var m;(m=t.contentDocument)==null||m.addEventListener("keydown",v)}),k()}function ro(){const e=document.querySelector(".demo-player:not(.demo-player-empty)"),n=e==null?void 0:e.querySelector("iframe");if(!e||!n||e.closest(".demo-browser-game"))return;const t=document.createElement("canvas");t.width=1,t.height=1;const a=t.getContext("2d",{willReadFrequently:!0});if(!a)return;let o=0,c=0,s={red:34,green:211,blue:238};const r=(p,h,y)=>{s={red:Math.round(s.red*.7+p*.3),green:Math.round(s.green*.7+h*.3),blue:Math.round(s.blue*.7+y*.3)},e.style.setProperty("--demo-ambient",`${s.red} ${s.green} ${s.blue}`),e.classList.add("has-ambient-light")},l=p=>{if(p.origin!==window.location.origin)return;const h=p.data;if(!h||typeof h!="object"||h.type!=="ada-demo-ambient"||!Array.isArray(h.color)||h.color.length<3)return;const[y,A,k]=h.color.map(Number);[y,A,k].every(Number.isFinite)&&r(y,A,k)},d=()=>{var p;try{const h=(p=n.contentDocument)==null?void 0:p.querySelector("canvas");if(!h||h.width<=0||h.height<=0){c+=1,o=window.setTimeout(d,c<120?250:1e3);return}const y=Math.max(0,Math.floor(h.width*.5)),A=Math.max(0,Math.floor(h.height*.42));a.clearRect(0,0,1,1),a.drawImage(h,y,A,1,1,0,0,1,1);const[k,v,m,$]=a.getImageData(0,0,1,1).data;$>0&&k+v+m>8&&r(k,v,m),c=0,o=window.setTimeout(d,450)}catch{c+=1,o=window.setTimeout(d,c<12?450:1200)}};n.addEventListener("load",()=>{window.clearTimeout(o),c=0,o=window.setTimeout(d,500)}),window.addEventListener("message",l),o=window.setTimeout(d,500)}to().catch(e=>{console.error(e),pn(i("Page failed to load"),i("Refresh the page or try again in a moment."))}).then(e=>{try{ao(),e==null||e()}catch(n){console.error("Failed to initialize page interactions",n)}no()});export{an as c,He as d,Ge as f,bt as l,kn as r};
