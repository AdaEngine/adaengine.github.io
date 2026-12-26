const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/store-CcuAqImW.js","assets/browserSSO-DA1-mFX5.js","assets/store-ChhZ-Gh_.css","assets/cloud-BWUD9GSq.js","assets/cloud-X1YKX4Qh.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const s of l.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();const Qn="modulepreload",ea=function(e){return"/"+e},Rt={},_t=function(t,n,i){let o=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),r=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));o=Promise.allSettled(n.map(c=>{if(c=ea(c),c in Rt)return;Rt[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const h=document.createElement("link");if(h.rel=d?"stylesheet":Qn,d||(h.as="script"),h.crossOrigin="",h.href=c,r&&h.setAttribute("nonce",r),document.head.appendChild(h),d)return new Promise((w,A)=>{h.addEventListener("load",w),h.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${c}`)))})}))}function l(s){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=s,window.dispatchEvent(r),!r.defaultPrevented)throw s}return o.then(s=>{for(const r of s||[])r.status==="rejected"&&l(r.reason);return t().catch(l)})},ta="Главная",na="Студия",aa="Новости",ia="Демо",sa="Обучение",oa="Сообщество",ra="Магазин",la="Поддержать",ca="Скачать",da="Скопировано",ua="Проект",pa="Поддержка",ha="Блог",ma="Сообщество",ga="Лицензия",fa="Закрыть",ba="Возможность",ya="Документация",wa="Примеры",va="Возможности",Aa="Начало",Sa="Категории",Ea="Исходный код",ka="Редактор",xa="Клиент",Ca="Галерея",$a="Телефон",Ia="Создавайте",Ta="Играйте",Pa="Язык",Ma="релиз",Da="Игры",Ra="Управление",_a="Бой",La="Литейная",Na="Ввод",Oa="Сцены",Ba="Интерфейс",Ua="Движок",Ga="прочитано",Fa="Аватар",ja="Почта",Ha="Отмена",Wa="Сохранено",qa="Бесплатно",za="Отозвать",Va="Видимость",Ya="Описание",Ka="ПРОЕКТ",Za="Игра",Xa="ПУБЛИКАЦИИ",Ja="опубликована",Qa="одобрено",ei="отклонено",ti="Заблокировано",ni="Аккаунт",ai="Создать",ii="Cloud",si="Опубликовано",oi="Администрирование",ri="Нет",li="Текстуры",ci="Материалы",di="Аудио",ui="Анимации",pi="Скрипты",hi="Шаблоны",mi="Инструменты",gi="БЕСПЛАТНО",fi="Постоянная ссылка",bi="Оценка",yi="Изменить",wi="Удалить",vi="Версия",Ai="Категория",Si="Нравится",Ei="Пожаловаться",ki="Тарифы",xi="навсегда",Ci="Информация",$i="Профиль",Ii="Тариф",Ti={Home:ta,Studio:na,News:aa,Demos:ia,Learn:sa,Socials:oa,Store:ra,Donate:la,Download:ca,"Build with Ada":"Создавайте с Ada","Start a game in Playground, use the Ada Studio CLI, or download Ada Studio for your computer.":"Начните создавать игру в Playground, работайте с Ada Studio CLI или скачайте Ada Studio для компьютера.","Where do you want to start?":"С чего хотите начать?","In your browser":"В браузере","Try a game idea in your browser. Build a scene and play it right away, without installing anything.":"Проверьте идею игры прямо в браузере. Соберите сцену и сразу запустите её без установки программ.","Open Playground":"Открыть Playground","With an AI agent":"С ИИ-агентом","Paste the prompt into your agent to connect Ada Studio and build a game where you collect stars.":"Вставьте промпт в чат с агентом. Он поможет подключить Ada Studio и создать игру, где нужно собирать звёзды.","CLI guide":"О CLI","Preview prompt":"Показать промпт","Copy prompt":"Копировать промпт",Copied:da,"Copy the selected prompt manually.":"Скопируйте выделенный промпт вручную.","Help me set up Ada Studio for this AI client. Check my OS and look for adastudio, including inside the installed editor. Check adastudio --help before using commands.":"Помоги настроить Ada Studio для этого ИИ-клиента. Определи мою ОС и найди adastudio, в том числе в папке установленного редактора. Сначала проверь доступные команды через adastudio --help.","If Studio is missing, ask before installing anything. Find the official installer for my OS and CPU under Assets at https://github.com/AdaEngine/Ada/releases.":"Если Studio нет, запроси разрешение на установку. Найди официальный установщик для моей ОС и архитектуры в разделе Assets на https://github.com/AdaEngine/Ada/releases.","Windows x64: download adastudio.exe and run ./adastudio.exe install latest --format json in PowerShell. The installed CLI is adastudio.exe inside installedPath.":"Windows x64: скачай adastudio.exe и выполни ./adastudio.exe install latest --format json в PowerShell. Установленный CLI — adastudio.exe внутри installedPath.","macOS on Apple silicon or Intel: download adastudio-macos-universal and its .sha256 from the same release. Verify it with shasum -a 256 -c adastudio-macos-universal.sha256, then run chmod +x adastudio-macos-universal and ./adastudio-macos-universal install latest --format json. The installed CLI is Contents/MacOS/adastudio inside the app at installedPath.":"macOS на Apple silicon или Intel: скачай adastudio-macos-universal и его файл .sha256 из одного релиза. Проверь контрольную сумму командой shasum -a 256 -c adastudio-macos-universal.sha256. Затем выполни chmod +x adastudio-macos-universal и ./adastudio-macos-universal install latest --format json. Установленный CLI — Contents/MacOS/adastudio внутри приложения по пути installedPath.","Linux: download adastudio-linux-x86_64 or adastudio-linux-aarch64 for my CPU and its .sha256 from the same release. With <asset> replaced by that file name, run sha256sum -c <asset>.sha256. After verification, run chmod +x <asset> and ./<asset> install latest --format json. The installed CLI is adastudio inside installedPath.":"Linux: выбери adastudio-linux-x86_64 или adastudio-linux-aarch64 по архитектуре процессора и скачай его вместе с файлом .sha256 из одного релиза. Подставь имя файла вместо <asset> и выполни sha256sum -c <asset>.sha256. После успешной проверки выполни chmod +x <asset> и ./<asset> install latest --format json. Установленный CLI — adastudio внутри installedPath.","If I request a specific release, use its exact tag in place of latest. If a checksum fails, stop. If there is no compatible installer or Studio archive, explain what is missing and use the CLI guide at https://docs.adaengine.org/adaengine/studiocli/ or the download page at https://adaengine.org/download.":"Если я укажу конкретный релиз, подставь его точный тег вместо latest. Если контрольная сумма не совпадает, остановись. Если совместимый установщик или архив Studio недоступен, объясни, чего не хватает, и обратись к руководству https://docs.adaengine.org/adaengine/studiocli/ или странице загрузки https://adaengine.org/ru/download.","Find this client with adastudio mcp configure --list. Replace <client> with its ID and preview adastudio setup <client> --dry-run. Show me the MCP and skill changes. Ask before applying them and tell me if I should restart the client.":"Найди этот клиент через adastudio mcp configure --list. Подставь его идентификатор вместо <client> и выполни adastudio setup <client> --dry-run. Покажи, что изменится в настройках MCP и навыках. Спроси разрешение перед применением и скажи, нужно ли перезапустить клиент.","Create a new AdaScript project in a separate folder. Make a 2D game where the arrow keys move a robot who collects five stars. Show the score and a win screen. Run adastudio validate --project . from the project folder, fix any errors and explain how to play.":"Создай новый проект на AdaScript в отдельной папке. Сделай 2D-игру, где игрок стрелками управляет роботом и собирает пять звёзд. Покажи счёт и экран победы. Выполни adastudio validate --project . в папке проекта, исправь ошибки и объясни, как запустить игру.","On your desktop":"На компьютере","Design levels, animate characters and write scripts in one editor. Test your game as you work.":"Создавайте уровни, оживляйте персонажей и пишите скрипты в одном редакторе. Сразу проверяйте изменения в игре.","Download Ada Studio":"Скачать Ada Studio",Project:ua,Foundation:pa,Blog:ha,Community:ma,"Source code":"Исходный код",License:ga,"Ada home":"Ada — главная","Open menu":"Открыть меню","Close menu":"Закрыть меню","Main navigation":"Основная навигация","Social links":"Социальные сети","Ada on GitHub":"Ada на GitHub","Ada on Discord":"Ada в Discord","Ada on Twitter":"Ada в Twitter","Ada on Telegram":"Ada в Telegram","Loading GitHub stars":"Загрузка числа звёзд на GitHub","01 / Introduction":"01 / Знакомство","Open source. Endless possibilities.":"Открытый код. Безграничные возможности.","A game engine for Swift developers":"Игровой движок для Swift-разработчиков","Your ideas.":"Ваши идеи.","Built in":"Созданы на","An open-source engine for the worlds you want to create. Build 2D and 3D games with modern Swift and tools that feel right at home.":"Движок с открытым кодом для миров, которые вы хотите создать. Разрабатывайте 2D- и 3D-игры на современном Swift с привычными инструментами.","Read the docs":"Документация","Available platforms":"Доступные платформы","Built to make things":"Создан для творчества","Ada Editor showing a Swift project and source code":"Проект на Swift и исходный код в Ada Editor","Native tools. Your creative space.":"Нативные инструменты. Пространство для творчества.","02 / Capabilities":"02 / Возможности","A complete creative toolkit":"Всё для ваших идей","Small details.":"Маленькие детали.","Big possibilities.":"Большие возможности.","Everything you need to bring a world to life, built around the way you write Swift.":"Всё, что нужно, чтобы оживить ваш мир, с привычным подходом к коду на Swift.","Explore feature":"Подробнее","Loading animated feature preview":"Загрузка анимированного превью","Loading preview":"Загрузка превью","Close feature details":"Закрыть описание возможности",Close:fa,Feature:ba,"03 / From the team":"03 / От команды","All news":"Все новости","The latest from Ada.":"Новое в Ada.","Updates, ideas and things we’re building.":"Обновления, идеи и наши разработки.","04 / Made together":"04 / Создаём вместе","Independent. Open. Community-built.":"Независимый проект. Открытый код. Вместе с сообществом.","Make something":"Создайте что-то","of your own.":"своё.","Share your work, ask a question, or help shape what comes next.":"Делитесь работами, задавайте вопросы и помогайте развивать проект.","Join the community":"Присоединиться","© 2021-2026 Vladislav Prusakov and contributors. All rights reserved.":"© 2021–2026 Владислав Прусаков и участники проекта. Все права защищены.","Learn Ada":"Изучайте Ada","Master game development in Swift. From your first sprite to advanced Metal rendering techniques.":"Освойте разработку игр на Swift: от первого спрайта до продвинутого рендеринга на Metal.",Documentation:ya,"Read guides, API notes and examples for the engine core, ECS, renderer, physics and UI systems.":"Руководства, описание API и примеры для ядра движка, ECS, рендеринга, физики и интерфейсов.","Open documentation":"Открыть документацию",Examples:wa,"Explore sample projects such as tilemaps, arcade games and Swift-first game prototypes.":"Изучайте примеры: тайловые карты, аркады и игровые прототипы на Swift.","Browse examples":"Посмотреть примеры",Features:va,"Return to the home page feature overview for a quick summary of what Ada can do.":"Познакомьтесь с возможностями Ada на главной странице.","View features":"Посмотреть возможности","Join Ada discussions, follow development and help the project grow together with other Swift developers.":"Обсуждайте Ada, следите за разработкой и развивайте проект вместе с другими Swift-разработчиками.","GitHub Discussions":"Обсуждения на GitHub","Ask questions, share ideas and discuss engine development directly with the community.":"Задавайте вопросы, делитесь идеями и обсуждайте разработку движка с сообществом.","Join discussions":"Участвовать в обсуждениях","Source Code":"Исходный код","Report issues, contribute fixes and review the current engine implementation on GitHub.":"Сообщайте об ошибках, предлагайте исправления и изучайте исходный код движка на GitHub.","Open repository":"Открыть репозиторий","Ada is free and open source forever. Donations help support ongoing development, examples and documentation.":"Ada навсегда останется бесплатным движком с открытым кодом. Пожертвования помогают развивать движок, примеры и документацию.","Support the project":"Поддержать проект","If Ada is useful to you, consider supporting development through the donation page.":"Если Ada полезен вам, поддержите его разработку пожертвованием.","Donate on Boosty":"Поддержать на Boosty","Contribute instead":"Помочь проекту","Code contributions, bug reports, examples and documentation improvements are also a great way to help.":"Код, сообщения об ошибках, примеры и улучшения документации — тоже отличный способ помочь.","Contribute on GitHub":"Помочь на GitHub","Getting Started":"Первые шаги","Get Started":"Начать","Install the engine and create your first window in under 5 minutes.":"Установите движок и создайте первое окно меньше чем за 5 минут.","Understand the Entity-Component-System architecture that powers Ada.":"Разберитесь в архитектуре Entity-Component-System, на которой построен Ada.","2D Physics Tutorial":"Урок по 2D-физике","Add rigid bodies, collision shapes, and handle physics callbacks.":"Добавьте твёрдые тела, формы коллизий и обработку физических событий.","API Reference & Documentation":"Справочник API и документация","Core Framework":"Ядро движка","Math, Collections, and basic Engine systems.":"Математика, коллекции и основные системы движка.","Rendering Pipeline":"Конвейер рендеринга","Materials, Shaders, Render Graphs, and Metal integration.":"Материалы, шейдеры, графы рендеринга и интеграция с Metal.","Audio System":"Аудиосистема","Spatial audio, sound effects, and music streaming.":"Пространственный звук, звуковые эффекты и потоковое воспроизведение музыки.","Contribute to source code":"Участвовать в разработке","Live chat & support":"Общение и помощь","r/AdaEngine discussions":"Обсуждения в r/AdaEngine","Announcements channel":"Канал с новостями","Follow @ada_engine":"Следить за @ada_engine","Monthly Sponsorship":"Ежемесячная поддержка","Become a backer on Boosty to get early access to updates, exclusive tutorials, and your name in the engine credits.":"Поддержите нас на Boosty: получите ранний доступ к обновлениям, эксклюзивные уроки и упоминание в благодарностях движка.","Support on Boosty":"Поддержать на Boosty","One-time Donation":"Разовое пожертвование","Prefer to make a one-time contribution? You can support us via DonationAlerts with various payment methods.":"Хотите помочь разово? Поддержите нас через DonationAlerts удобным способом оплаты.","Donate via DA":"Поддержать через DA","01 / Learn Ada":"01 / Изучайте Ada","01 / Support the project":"01 / Поддержка проекта","Support Ada":"Поддержите Ada","Ada is an independent open-source project. Your support helps us dedicate more time to development and tooling.":"Ada — независимый проект с открытым кодом. Ваша поддержка позволяет уделять больше времени движку и инструментам разработки.","Donation options":"Способы поддержки","Code Contributions":"Участие в разработке","Can't support financially? Code contributions are equally valuable! Check out our":"Не можете помочь финансово? Участие в разработке не менее ценно! Посмотрите"," good first issues":" задачи для новичков","good first issues":"задачи для новичков","on GitHub to get started.":"на GitHub, чтобы начать.","01 / Made together":"01 / Создаём вместе","Join the Community":"Присоединяйтесь к сообществу","Connect with other developers, share your projects, and contribute to the engine.":"Общайтесь с разработчиками, делитесь проектами и участвуйте в развитии движка.","Ada community links":"Сообщество Ada","01 / Engine news":"01 / Новости движка","Engine News":"Новости движка","Updates, release notes, and engineering deep dives from the Ada team.":"Обновления, заметки о релизах и технические статьи команды Ada.","Article metadata":"Сведения о статье","Read full article →":"Читать статью →","No articles yet":"Статей пока нет","Fresh Ada updates will appear here soon.":"Скоро здесь появятся новости Ada.","Back to News":"К новостям","On this page":"Содержание","Open article sections":"Открыть содержание статьи",Start:Aa,"Fullscreen article image":"Изображение статьи на весь экран","Close fullscreen image":"Закрыть изображение","Live WebAssembly examples":"Интерактивные примеры WebAssembly","Ada Demos":"Демо Ada","Explore browser builds generated from the Swift files in the Ada repository. Each demo page includes the embedded build and the source that produced it.":"Запускайте в браузере примеры из Swift-файлов репозитория Ada. На каждой странице есть интерактивное демо и его исходный код.","Demo categories":"Категории демо",Categories:Sa,"No demos published yet":"Демо пока нет","The website will show demos after the Ada export workflow publishes the first manifest.":"Демо появятся после первой публикации сборок Ada для браузера.","Open demo":"Открыть демо","Source only":"Только исходный код","Demo not found":"Демо не найдено","Check the address or return to the demos page.":"Проверьте адрес или вернитесь к списку демо.","Back to Demos":"К списку демо","Open demo fullscreen":"Открыть демо на весь экран","Open fullscreen":"На весь экран","Exit fullscreen":"Выйти из полноэкранного режима","Exit demo fullscreen":"Выйти из полноэкранного режима демо","Build artifact is not available":"Сборка недоступна","This demo is listed in the manifest, but the WebAssembly export was not published.":"Демо есть в списке, но его сборка WebAssembly ещё не опубликована.",Source:Ea,"Open on GitHub":"Открыть на GitHub","Article not found":"Статья не найдена","Check the address or return to the blog.":"Проверьте адрес или вернитесь к новостям.","Page not found":"Страница не найдена","This route does not exist yet.":"Такой страницы пока нет.","404 / Page unavailable":"404 / Страница недоступна","Page failed to load":"Не удалось загрузить страницу","Refresh the page or try again in a moment.":"Обновите страницу или попробуйте чуть позже.","The native editor for your Mac. Build with AdaScript and Swift.":"Нативный редактор для Mac. Создавайте на AdaScript и Swift.","Create Ada games on your Windows PC.":"Создавайте игры на Ada на вашем ПК с Windows.","Build with the open-source engine on Linux.":"Создавайте на Linux с движком с открытым кодом.","Installer coming soon":"Установщик скоро появится","Get the source code ↗":"Скачать исходный код ↗","Create and run AdaScript projects on iPad.":"Создавайте и запускайте проекты на AdaScript на iPad.","Download on the App Store":"Загрузить в App Store","Make something of your own":"Создайте что-то своё","Download Ada":"Скачать Ada","Choose your platform. Start building.":"Выберите платформу и начните создавать.","Release notes ·":"О релизе ·","What's new in 1.1.0":"Что нового в 1.1.0","Ada is free and open source. Desktop downloads appear here as installers are released.":"Ada — бесплатный движок с открытым кодом. Установщики для компьютеров появляются здесь по мере выпуска.","Download · ARM64":"Скачать · ARM64","Download · Intel / AMD":"Скачать · Intel / AMD",Editor:ka,"A native scene editor and Swift-first workspace for building Ada projects.":"Нативный редактор сцен и рабочее пространство для проектов Ada на Swift.","Open Ada Editor":"Открыть Ada Editor",Client:xa,"A focused desktop client for project-oriented AI agent sessions and day-to-day work.":"Настольный клиент для работы с ИИ-агентами в проектах и повседневных задач.","Open Sloppy Client":"Открыть Sloppy Client",Showcase:Ca,"Project screenshots":"Скриншоты проектов","Choose project":"Выбрать проект","Data Driven":"Данные в основе","Ada build around custom Entity Component System. Simple to use, fast and cache-friendly for your game architecture.":"Ada построен на собственной Entity Component System: простой, быстрой и эффективной при работе с кешем.","2D Renderer":"2D-рендеринг","Supports real-time 2D rendering for your games and apps. Write custom shaders, materials and render pipelines.":"2D-рендеринг в реальном времени для игр и приложений. Создавайте свои шейдеры, материалы и конвейеры рендеринга.","2D Physics":"2D-физика","Ada supports Box2D v3 physics with parallel calculations, lightweight memory usage and fast simulation.":"Ada поддерживает Box2D v3: параллельные вычисления, экономное использование памяти и быструю симуляцию.","Render Graphs":"Графы рендеринга","Construct your own render pipeline using powerful render graphs.":"Создавайте собственный конвейер с помощью графов рендеринга.","Custom UI Engine":"Собственный UI-движок","Create your own UI using a SwiftUI-like approach that fits naturally into Ada scenes.":"Создавайте интерфейсы в стиле SwiftUI, органично встроенные в сцены Ada.","Free and Open Source":"Бесплатный и открытый","Ada is 100% free for you. Licensed by MIT. Learn, modify or use without royalties or runtime fees.":"Ada полностью бесплатен и доступен по лицензии MIT. Изучайте, изменяйте и используйте без роялти и платы за исполнение.","Write gameplay scripts with AdaScript, powered by the Gravity language runtime and integrated with Ada ECS.":"Пишите игровые скрипты на AdaScript с рантаймом Gravity и интеграцией с Ada ECS.","3D Rendering":"3D-рендеринг","Build 3D scenes with cameras, materials, lighting, skyboxes and extensible render pipelines.":"Создавайте 3D-сцены с камерами, материалами, освещением, скайбоксами и расширяемыми конвейерами рендеринга.","3D Physics":"3D-физика","Simulate rigid bodies, collisions and constraints in 3D with the integrated Box3D physics engine.":"Симулируйте твёрдые тела, столкновения и ограничения в 3D со встроенным физическим движком Box3D.","Ada is built around a custom, data-oriented Entity Component System inspired by modern Swift APIs. Components keep game state small and explicit, while systems operate through typed queries, resources, schedules and macros such as @Component and @System. This makes gameplay code modular, cache-friendly and easier to scale from a tiny prototype to a full scene with input, animation, physics and rendering working together.":"В основе Ada — собственная Entity Component System, ориентированная на данные и вдохновлённая современными API Swift. Компоненты хранят компактное и явное состояние игры, а системы работают с типизированными запросами, ресурсами, расписаниями и макросами @Component и @System. Такой код остаётся модульным, эффективно использует кеш и легко растёт от прототипа до полноценной сцены с вводом, анимацией, физикой и рендерингом.","Ada ships with a high-level 2D rendering stack for sprites, text, tilemaps, cameras and custom materials. The demos cover sprite animation, transparency, lighting, text rendering, WGSL experiments and stress scenes, while the renderer still leaves room for lower-level control when you need custom shaders or pipeline work. It is designed for Swift-first game code where drawing a scene should feel direct, but not boxed in.":"Ada предлагает высокоуровневый 2D-рендеринг спрайтов, текста, тайловых карт, камер и собственных материалов. В демо есть анимация спрайтов, прозрачность, освещение, текст, эксперименты с WGSL и нагрузочные сцены. При необходимости доступны низкоуровневое управление, свои шейдеры и конвейеры. Отрисовка сцены на Swift остаётся простой и гибкой.","The Physics2D plugin integrates Box2D with Ada entities through components such as PhysicsBody2DComponent and Collision2DComponent. Simulation runs on the fixed-update schedule, then syncs transforms back into the scene so gameplay systems can react through the same ECS flow as the rest of the engine. It includes collision events, debug drawing support and world resources for direct access when a game needs deeper physics control.":"Плагин Physics2D связывает Box2D с сущностями Ada через PhysicsBody2DComponent и Collision2DComponent. Симуляция выполняется с фиксированным шагом, затем трансформации синхронизируются со сценой. Игровые системы обрабатывают результат в общем потоке ECS. Доступны события столкновений, отладочная отрисовка и прямой доступ к физическому миру для более тонкой настройки.","Rendering is organized around RenderGraph resources, nodes, slots, subgraphs and an executor that runs the graph each frame. Core 2D and 3D pipelines are assembled as graphs, and cameras can point at specific render subgraphs for flexible composition. Diagnostics can snapshot nodes, edges, subgraphs and frame records, which makes custom pipelines easier to reason about when you add post-processing, offscreen passes or specialized rendering stages.":"Рендеринг построен на ресурсах RenderGraph, узлах, слотах, подграфах и исполнителе, запускающем граф каждый кадр. Основные 2D- и 3D-конвейеры собираются из графов, а камеры могут использовать отдельные подграфы. Диагностика сохраняет узлы, связи, подграфы и данные кадров, помогая разрабатывать постобработку, внеэкранные проходы и специализированные этапы рендеринга.","AdaUI brings a SwiftUI-like declarative layer into Ada with views, result builders, environment values, layout containers, gestures, animation, text fields, scroll views and navigation primitives. UI can live naturally beside game scenes, and the engine includes tooling such as a 3D AdaUI debug view for inspecting live UI trees. The goal is to make editor panels, HUDs and in-game interfaces feel native to the same Swift codebase as your gameplay.":"AdaUI — декларативный интерфейс в стиле SwiftUI: представления, result builders, окружение, контейнеры, жесты, анимация, текстовые поля, прокрутка и навигация. Интерфейсы соседствуют с игровыми сценами, а 3D-отладчик AdaUI позволяет изучать дерево UI во время работы. Панели редактора, HUD и игровые интерфейсы становятся естественной частью вашего кода на Swift.","Ada is MIT licensed and developed in the open, with source, tutorials, generated API documentation, demos and build guides available from the repository. You can study the engine internals, modify them for your project, ship without royalties or runtime fees, and contribute fixes, examples or documentation back to the community. The project is still evolving, so the roadmap is visible where the code actually lives.":"Ada развивается открыто под лицензией MIT. В репозитории доступны исходники, уроки, документация API, демо и инструкции по сборке. Изучайте устройство движка, изменяйте его для своего проекта, выпускайте игры без роялти и делитесь исправлениями, примерами и документацией с сообществом. Проект растёт, а планы развития находятся рядом с кодом.","AdaScript brings the Gravity scripting runtime into Ada for fast gameplay iteration. Scripts declare their component queries and use capability-scoped access to read or update reflected ECS fields, so scripted systems participate in the same scheduling and access rules as native Swift systems. Keep performance-critical code in Swift and move tuning, behaviours and gameplay logic into reloadable scripts.":"AdaScript использует рантайм Gravity для быстрой итерации над игровым процессом. Скрипты объявляют запросы к компонентам и читают или изменяют поля ECS в пределах выданных полномочий. Скриптовые системы следуют тем же правилам доступа и расписаниям, что и системы на Swift. Оставляйте критичный к скорости код на Swift, а настройки, поведение и игровую логику переносите в перезагружаемые скрипты.","Ada’s 3D stack is built around the same render-graph architecture as its core renderer. Compose camera views, materials, meshes, lights, environment settings and skyboxes into a Swift-first scene, then extend the pipeline with your own passes and subgraphs when a project needs custom post-processing or rendering techniques.":"3D-стек Ada использует ту же архитектуру графов рендеринга, что и основной рендерер. Объединяйте камеры, материалы, меши, свет, окружение и скайбоксы в сцене на Swift. Расширяйте конвейер собственными проходами и подграфами, когда нужны особая постобработка или приёмы рендеринга.","Ada includes a Box3D-backed 3D physics path for rigid body simulation, collision queries and joint constraints. It is designed to work alongside Ada entities and transforms, with a dedicated example target for validating 3D physics scenes. Box3D brings a C17 rigid-body simulation core while Ada keeps the scene-facing API in Swift.":"Ada использует Box3D для симуляции твёрдых тел, запросов столкновений и ограничений сочленений в 3D. Физика работает с сущностями и трансформациями Ada; отдельный пример помогает проверять физические сцены. Ядро Box3D написано на C17, а API сцены остаётся на Swift.","Your next game.":"Ваша следующая игра.","Starts here.":"Начинается здесь.","A home for your ideas, scenes, and code.":"Дом для ваших идей, сцен и кода.","Create with Ada on your desktop, iPad, or phone.":"Создавайте с Ada на компьютере, iPad или телефоне.","Explore Ada Studio platforms":"Платформы Ada Studio","Desktop / iPad":"Компьютер / iPad",Mobile:$a,"Ada Studio desktop scene workspace, entity hierarchy, and component inspector in a MacBook frame":"Сцена, иерархия сущностей и инспектор компонентов Ada Studio на MacBook","Ada Studio mobile project library with a Medieval Arena preview in an iPhone frame":"Библиотека проектов Ada Studio с превью Medieval Arena на iPhone","More room to build. More ways to create.":"Больше пространства. Больше способов творить.","Powered by Ada":"На базе Ada","Space for your":"Пространство для","big ideas.":"больших идей.","A focused workspace for the whole picture. Shape your scene, find the right file, and keep your code close to the world you’re building.":"Всё для работы над проектом: создавайте сцены, находите нужные файлы и держите код рядом с миром, который строите.","Get Ada Studio":"Скачать Ada Studio","Get it for iPad":"Скачать для iPad","Build a world. Make it yours.":"Создайте свой мир.","Work with scenes, entities, and components. Turn a collection of assets into the start of something playable.":"Работайте со сценами, сущностями и компонентами. Превратите набор ресурсов в начало настоящей игры.","Skeletal Garden: animated robots, textured props, and a wooded landscape rendered by AdaEngine":"Skeletal Garden: анимированные роботы, объекты с текстурами и лесной пейзаж в AdaEngine","Skeletal Garden · Made with Ada":"Skeletal Garden · Создано на Ada","Your code. Your creative flow.":"Ваш код. Ваш ритм творчества.","Write in Swift and AdaScript. Keep gameplay logic, project files, and tools together.":"Пишите на Swift и AdaScript. Держите игровую логику, файлы проекта и инструменты вместе.","Swift component example":"Пример компонента на Swift","A little help. A lot of possibility.":"Немного помощи. Много возможностей.","Work with an AI agent inside your project. Explore an idea, ask about code, and shape your next change.":"Работайте с ИИ-агентом прямо в проекте. Развивайте идеи, задавайте вопросы о коде и готовьте изменения.","A bigger canvas. A familiar workspace.":"Больше пространства. Привычные инструменты.","Desktop and iPad put your project at the center, with room for scenes, code, and the tools around them.":"На компьютере и iPad в центре внимания — ваш проект: сцены, код и все необходимые инструменты.","Small screen.":"Маленький экран.","Big imagination.":"Большое воображение.","An idea can happen anywhere. Give it a place to grow, right on your phone.":"Идея может прийти где угодно. Дайте ей развиться прямо на телефоне.","Start with an idea.":"Начните с идеи.","Describe the game you have in mind. Work with an agent to build it into an Ada project.":"Опишите задуманную игру. Вместе с агентом превратите её в проект Ada.","Go from build to play.":"От разработки к игре.","Open your game on the same device. Try it, feel it, and find your next idea.":"Откройте игру на том же устройстве. Пробуйте, играйте и находите новые идеи.","Show what you mean.":"Покажите, что нужно изменить.","Capture a game frame, mark the part you want to change, and send your feedback to the agent.":"Сделайте скриншот игры, отметьте нужную область и отправьте пожелания агенту.","Get Ada for iPhone":"Скачать Ada для iPhone","Ada Studio Mobile Build workspace for Medieval Arena in an iPhone frame":"Разработка Medieval Arena в Ada Studio Mobile на iPhone","Medieval Arena running in Ada Studio Mobile Play in an iPhone frame":"Игра Medieval Arena в Ada Studio Mobile на iPhone",Build:Ia,Play:Ta,"Build and Play in Ada Studio Mobile":"Создавайте и играйте в Ada Studio Mobile","Make something only you could make.":"Создайте то, что можете только вы.","An idea is a great start.":"Идея — отличное начало.","Let’s make it a game.":"Превратим её в игру.","Explore Ada demos":"Посмотреть демо Ada","Explore the editor on GitHub ↗":"Редактор на GitHub ↗",Language:Pa,"This article is currently available in English.":"Эта статья пока доступна на английском языке.",release:Ma,"Ada - Open-Source Swift Game Engine":"Ada — игровой движок на Swift с открытым кодом","Ada is an open-source game engine for Swift developers, with ECS, 2D and 3D rendering, physics, UI, editor tooling, and WebAssembly demos.":"Ada — игровой движок на Swift с открытым кодом: ECS, 2D- и 3D-рендеринг, физика, UI, редактор и демо на WebAssembly.","Download Ada — Mac, Windows, Linux and iOS":"Скачать Ada — Mac, Windows, Linux и iOS","Download Ada for your platform. Find desktop releases, source code and the iOS app on the App Store.":"Скачайте Ada для вашей платформы: версии для компьютеров, исходный код и приложение для iOS в App Store.","Ada Studio - Game Creation on Desktop, iPad and Mobile":"Ada Studio — создание игр на компьютере, iPad и телефоне","Meet Ada Studio. Build scenes, write Swift and AdaScript, and work with an AI agent on desktop and iPad. Bring your game ideas to life on mobile.":"Знакомьтесь с Ada Studio. Создавайте сцены, пишите на Swift и AdaScript, работайте с ИИ-агентом на компьютере и iPad. Воплощайте игровые идеи на телефоне.","Ada News - Swift Game Engine Updates":"Новости Ada — обновления игрового движка на Swift","Read Ada updates, release notes, engineering deep dives, and Swift game development articles from the project team.":"Читайте новости Ada, заметки о релизах и технические статьи команды о разработке игр на Swift.","Ada Demos - Swift WebAssembly Game Examples":"Демо Ada — игровые примеры на Swift и WebAssembly","Explore Ada WebAssembly demos built from Swift source files, including 2D rendering, UI, physics, and scene examples.":"Запускайте демо Ada на WebAssembly из исходников на Swift: 2D-рендеринг, интерфейсы, физика и сцены.","Learn Ada - Swift Game Engine Tutorials and Examples":"Изучайте Ada — уроки и примеры разработки игр на Swift","Learn Ada with Swift game development guides, ECS fundamentals, rendering notes, physics examples, and links to source code.":"Изучайте Ada: уроки разработки игр на Swift, основы ECS, рендеринг, примеры физики и исходный код.","Ada Community - Swift Game Development Contributors":"Сообщество Ada — разработчики игр на Swift","Join the Ada community, follow development, discuss Swift game engine ideas, and contribute to the open-source project.":"Присоединяйтесь к сообществу Ada, следите за разработкой, обсуждайте идеи и участвуйте в проекте с открытым кодом.","Support Ada - Open-Source Swift Game Engine":"Поддержите Ada — игровой движок на Swift с открытым кодом","Support Ada development through donations, code contributions, examples, bug reports, and documentation improvements.":"Поддержите Ada пожертвованиями, кодом, примерами, сообщениями об ошибках и улучшениями документации.","Ada Demo - Swift WebAssembly Example":"Демо Ada — пример на Swift и WebAssembly","This Ada demo page lists a Swift WebAssembly example when the demo is available.":"Пример Ada на Swift и WebAssembly доступен на этой странице после публикации.","Ada Article":"Статья Ada","This Ada article page is available when the requested article has been published.":"Статья Ada будет доступна на этой странице после публикации.","Page Not Found - Ada":"Страница не найдена — Ada","This Ada page could not be found. Return to the open-source Swift game engine homepage.":"Страница Ada не найдена. Вернитесь на главную страницу игрового движка на Swift с открытым кодом.","Ada News":"Новости Ada","Ada WebAssembly Demo":"Демо Ada на WebAssembly","View the Swift source and run the WebAssembly build for this Ada demo.":"Изучите исходный код на Swift и запустите это демо Ada на WebAssembly.",Games:Da,"Games and Swift examples":"Игры и примеры на Swift","Play Ada demos in your browser, download games for Windows and explore the Swift source code.":"Запускайте демо в браузере, скачивайте игры для Windows и изучайте их исходный код на Swift.","Ada Demos - Games and Swift Examples":"Демо Ada — игры и примеры на Swift","View game":"Открыть игру","Play in browser":"Играть в браузере","Play Zerg Rush in a WebGPU browser or download it for Windows. Fire on the beat, dodge the Hounds and face the Conductor in this rhythm shooter built with AdaEngine.":"Играйте в Zerg Rush в браузере с WebGPU или скачайте игру для Windows. Стреляйте в такт, уклоняйтесь от Гончих и сразитесь с Дирижёром в ритм-шутере на AdaEngine.","Use a desktop browser with WebGPU, a mouse and a keyboard.":"Играйте на компьютере в браузере с WebGPU. Нужны мышь и клавиатура.","Start or resume":"Начать или продолжить","Toggle fullscreen":"На весь экран","Pause or exit fullscreen":"Пауза или выход из полноэкранного режима","Game download":"Скачать игру","Download for":"Скачать для",Controls:Ra,"Full project on GitHub":"Весь проект на GitHub",Combat:_a,Foundry:La,"The Conductor":"Дирижёр","Fire on the beat, dodge the Hounds and take down the Conductor in a blazing foundry. Fight four waves or see how long you can last in Survival.":"Стреляйте в такт, уклоняйтесь от Гончих и доберитесь до Дирижёра в раскалённой литейной. Пройдите четыре волны или попробуйте продержаться как можно дольше в «Выживании».","Vulkan graphics, keyboard and mouse. Russian menus.":"Нужны видеокарта с поддержкой Vulkan, клавиатура и мышь. Меню на русском.","Extract the ZIP, leave the Play folder beside Zerg Rush.exe and open the executable. Press Enter on «В бой» to start.":"Распакуйте ZIP целиком. Оставьте папку Play рядом с Zerg Rush.exe. Запустите этот файл и нажмите Enter на строке «В бой».","Move with WASD. Start a burst with the left mouse button when the yellow marks meet. Press Space twice to double jump, Shift to dash and Q to switch weapons.":"Двигайтесь на WASD. Когда жёлтые метки сойдутся у прицела, начните очередь левой кнопкой мыши. Два нажатия пробела дают двойной прыжок, Shift — рывок, Q меняет оружие.","A horned Hound rushing the player in front of the foundry wheel":"Рогатая Гончая бросается на игрока перед колесом литейной","First wave in the foundry seen from behind the machine gun":"Первая волна в литейной, вид от первого лица с пулемётом","The Conductor beside the main menu of Zerg Rush":"Дирижёр в главном меню Zerg Rush",Input:Na,Scene:Oa,UI:Ba,"Bunnies Stress Example":"Нагрузочный тест с кроликами","A bunny stress test scene similar to bevymark.":"Нагрузочный тест с кроликами по аналогии с bevymark.","Custom Material Example":"Собственный материал","Lighting 2D Example":"Освещение в 2D","Many Sprites Example":"Множество спрайтов","System for rotating and translating the camera":"Система поворота и перемещения камеры","Sprite Example":"Спрайт","Text 2D Example":"Текст в 2D","Transform Ent Children Example":"Трансформации дочерних сущностей","Transparency Example":"Прозрачность","WGSL Example":"Шейдеры WGSL","WebXR Room":"Комната WebXR","Throw cubes at the target and reset them with a trigger or pinch. Play in a headset with WebXR and WebGPU projection layers, or preview the room on desktop.":"Бросайте кубики в мишень и возвращайте их на стол курком или щипком. Для игры нужен шлем с WebXR и поддержкой слоёв проекции WebGPU. На компьютере доступен просмотр комнаты.","Simple Cube Example":"Простой куб","Simple Collide Event Example":"События столкновений","short hand of sending event or use `sender.send(OnCollide...)`":"Сокращённая отправка события или вызов `sender.send(OnCollide...)`","Snowman Attacks Example":"Атака снеговиков","Gamepad Example":"Геймпад","Custom Tile Map Example":"Собственная тайловая карта","Ldtk Tilemap Example":"Тайловая карта LDtk","Load Scene Example":"Загрузка сцены","Scriptable Component Example":"Скриптовый компонент","Animated Text Renderer Example":"Анимированный текст","Button Example":"Кнопка","Kanban Board Example":"Канбан-доска","Native View Example":"Нативное представление","Scene View Example":"Представление сцены","Text Field Example":"Текстовое поле","UITest Scene Example":"Тестовая сцена UI","A 2D AdaEngine demo built from CustomMaterialExample.":"Пример Ada: собственный материал.","A 2D AdaEngine demo built from Lighting2DExample.":"Пример Ada: освещение в 2d.","A 2D AdaEngine demo built from SpriteExample.":"Пример Ada: спрайт.","A 2D AdaEngine demo built from Text2dExample.":"Пример Ada: текст в 2d.","A 2D AdaEngine demo built from TransformEntChildrenExample.":"Пример Ada: трансформации дочерних сущностей.","A 2D AdaEngine demo built from TransparencyExample.":"Пример Ada: прозрачность.","A 2D AdaEngine demo built from WGSLExample.":"Пример Ada: шейдеры wgsl.","A 3D AdaEngine demo built from SimpleCubeExample.":"Пример Ada: простой куб.","A Games AdaEngine demo built from SnowmanAttacksExample.":"Пример Ada: атака снеговиков.","A Input AdaEngine demo built from GamepadExample.":"Пример Ada: геймпад.","A Scene AdaEngine demo built from CustomTileMapExample.":"Пример Ada: собственная тайловая карта.","A Scene AdaEngine demo built from LdtkTilemapExample.":"Пример Ada: тайловая карта ldtk.","A Scene AdaEngine demo built from LoadSceneExample.":"Пример Ada: загрузка сцены.","A Scene AdaEngine demo built from ScriptableComponentExample.":"Пример Ada: скриптовый компонент.","A UI AdaEngine demo built from AnimatedTextRendererExample.":"Пример Ada: анимированный текст.","A UI AdaEngine demo built from ButtonExample.":"Пример Ada: кнопка.","A UI AdaEngine demo built from KanbanBoardExample.":"Пример Ada: канбан-доска.","A UI AdaEngine demo built from NativeViewExample.":"Пример Ada: нативное представление.","A UI AdaEngine demo built from SceneViewExample.":"Пример Ada: представление сцены.","A UI AdaEngine demo built from TextFieldExample.":"Пример Ada: текстовое поле.","A UI AdaEngine demo built from UITestSceneExample.":"Пример Ada: тестовая сцена ui.",Engine:Ua,read:Ga,"Embedded demo":"Интерактивное демо",Avatar:Fa,"GitHub stars":"звёзд на GitHub","Cloud Services will open soon.":"Облачные сервисы скоро откроются.","Cloud Services are launching in selected countries first. You can create an account now. Payments, settings sync and publishing will become available when we launch in your region.":"Сервисы Cloud сначала появятся в отдельных странах. Аккаунт можно создать уже сейчас. Оплата, синхронизация настроек и публикация станут доступны после запуска в вашем регионе.","Cloud is temporarily unavailable. Please try again.":"Cloud временно недоступен. Попробуйте ещё раз.","Request failed ({0})":"Не удалось выполнить запрос ({0})"," Try again in {0} min.":" Попробуйте ещё раз через {0} мин.","Please accept the Terms of Use before continuing.":"Примите условия использования, чтобы продолжить.","Code sent. Check your email.":"Код отправлен. Проверьте почту.","Sign in with Apple":"Войти через Apple","Sign in with Google":"Войти через Google","Link another sign-in method":"Добавить способ входа","Sign in to Ada Editor":"Войти в Ada Editor","Sign in to Ada":"Войти в Ada","Return to Ada Store →":"Вернуться в Ada Store →","Only existing organization operators can sign in.":"Войти могут только существующие операторы организации.","This test environment is invite-only. Ask an administrator to grant access to your account ID or email.":"Тестовое окружение доступно по приглашению. Попросите администратора выдать доступ вашему аккаунту или почте.","Your editor settings and shared games, in one account.":"Настройки редактора и опубликованные игры в одном аккаунте.","Create your Ada account. Cloud Services will open soon in your region.":"Создайте аккаунт Ada. Сервисы Cloud скоро появятся в вашем регионе.","or continue with email":"или используйте почту","I agree to the {0}":"Я принимаю {0}","Terms of Use":"Условия использования","How we handle personal data: {0} · {1}":"Как мы обрабатываем персональные данные: {0} · {1}","Privacy Policy":"Политика конфиденциальности","GDPR rights":"Права по GDPR","Draft legal documents — preview only, not yet effective.":"Юридические документы пока являются проектом и ещё не вступили в силу.","OTP Code":"Одноразовый код","Verify code":"Подтвердить код","Enter the code sent to {0}.":"Введите код, отправленный на {0}.","Change email":"Изменить почту",Email:ja,"Send code":"Отправить код","Continue to Ada Editor":"Продолжить в Ada Editor","Sign in to the editor as {0}.":"Войти в редактор как {0}.","your Ada account":"вашу учётную запись Ada","Unexpected editor callback":"Неожиданный ответ редактора","Return to Ada Editor":"Вернуться в Ada Editor","Your browser will return you to the editor. If it does not open automatically, use the link below.":"Браузер вернёт вас в редактор. Если он не откроется автоматически, воспользуйтесь ссылкой ниже.","Use another account":"Использовать другой аккаунт",Cancel:Ha,"Your account":"Ваш аккаунт","Display name":"Отображаемое имя","Save name":"Сохранить название",Saved:Wa,"Copy account ID":"Скопировать ID аккаунта","Account ID copied.":"ID аккаунта скопирован.","Account ID":"ID аккаунта","Ada Pro":"Ada Pro",Free:qa,"Paid access until {0}":"Оплаченный доступ до {0}","Sync your editor settings for free. Pro adds web build publishing.":"Синхронизация настроек редактора бесплатна. Pro добавляет публикацию веб-сборок.","Pro: one active build per project · five uploads per day · 10 GB game traffic per month":"Pro: одна активная сборка на проект · пять загрузок в день · 10 ГБ игрового трафика в месяц","Manage App Store subscription":"Управлять подпиской App Store","Subscribe monthly":"Подписаться на месяц","Web payments are not available yet. App Store purchases are managed in Ada Editor.":"Веб-оплата пока недоступна. Покупками App Store можно управлять в Ada Editor.","Editor settings":"Настройки редактора","Show synced settings":"Показать синхронизированные настройки","Existing subscription":"Действующая подписка","Devices and account access":"Устройства и доступ к аккаунту","Signed in {0}":"Вход: {0}",Revoke:za,"Sign out on all devices":"Выйти на всех устройствах","Delete account":"Удалить аккаунт","Delete your account, synced settings and game publications? Subscription cancellation is managed separately with your payment provider.":"Удалить аккаунт, синхронизированные настройки и опубликованные игры? Подписку нужно отменить отдельно у платёжного провайдера.","Upload a new version":"Загрузить новую версию","Web game ZIP or AdaScript game package · 300 MB maximum":"ZIP веб-игры или пакет AdaScript · не более 300 МБ","Game package ZIP":"ZIP-пакет игры",Visibility:Va,"Permanent game · reviewed before publishing":"Постоянная игра · проверка перед публикацией","Secret link · 48 hours":"Секретная ссылка · 48 часов","Temporary catalog test · 96 hours":"Временный тест в каталоге · 96 часов","Upload progress":"Ход загрузки","Upload new build":"Загрузить новую сборку","Select a ZIP up to 300 MB.":"Выберите ZIP размером до 300 МБ.","Upload failed. Retry to reuse this upload.":"Не удалось загрузить файл. Повторите попытку, чтобы продолжить ту же загрузку.","Upload interrupted. Retry to reuse this upload.":"Загрузка прервана. Повторите попытку, чтобы продолжить ту же загрузку.","Checking the archive and preparing your game…":"Проверяем архив и готовим игру…","Build is not ready yet. You can retry this upload.":"Сборка пока не готова. Можно повторить загрузку.","Version submitted for review. Your approved version stays available while this one is checked.":"Версия отправлена на проверку. Пока идёт проверка, одобренная версия остаётся доступной.","Build published. Replacing a temporary build keeps its link and expiry time.":"Сборка опубликована. При замене временной сборки ссылка и срок её действия сохраняются.","Publishing requires an active Pro subscription.":"Для публикации нужна действующая подписка Pro.","Game title":"Название игры",Description:Ya,"Tags, separated by commas":"Теги через запятую","Cover image":"Обложка","Screenshots — up to five":"Скриншоты — до пяти","NEW GAME PAGE":"НОВАЯ СТРАНИЦА ИГРЫ","Create a game page":"Создать страницу игры","Add its catalog details now. You can upload a playable build after the project is created.":"Заполните данные для каталога. Готовую сборку можно загрузить после создания страницы.","Create game page":"Создать страницу игры","Choose a cover and up to five screenshots, each no larger than 5 MB.":"Выберите обложку и до пяти скриншотов размером не более 5 МБ каждый.","Game pages: {0}":"Страниц игр: {0}","New game page":"Новая страница игры","Build active":"Сборка активна","No active build":"Активной сборки нет","No game pages yet. Create one to upload your first public build.":"Страниц игр пока нет. Создайте страницу, чтобы загрузить первую публичную сборку.",PROJECT:Ka,"Delete game page":"Удалить страницу игры","Current build":"Текущая сборка","Permanent game · version {0}":"Постоянная игра · версия {0}","Game catalog test":"Тест в каталоге игр","Secret link":"Секретная ссылка","Available until you unpublish it":"Доступна, пока вы не снимете её с публикации","Available until {0}":"Доступна до {0}","Play in Ada Studio ↗":"Играть в Ada Studio ↗","Open build ↗":"Открыть сборку ↗",Game:Za,"Unpublish game":"Снять игру с публикации","Delete current build":"Удалить текущую сборку","Delete the current build? The public link will stop working immediately.":"Удалить текущую сборку? Публичная ссылка сразу перестанет работать.","No active build. Upload a ZIP to create one.":"Активной сборки нет. Загрузите ZIP, чтобы создать её.","New uploads are not available in your region yet. You can still delete this project or its current build.":"Новые загрузки пока недоступны в вашем регионе. Вы можете удалить проект или его текущую сборку.",PUBLICATIONS:Xa,"Create your first game page":"Создайте первую страницу игры","Each game page keeps its catalog details and public releases.":"Страница игры хранит данные для каталога и опубликованные версии.","Previous builds":"Предыдущие сборки","These builds were published before projects were introduced. You can keep using or delete them.":"Эти сборки опубликованы до появления проектов. Вы можете продолжить пользоваться ими или удалить их.","Play in Ada Studio":"Играть в Ada Studio","Open build":"Открыть сборку","Delete build":"Удалить сборку","Permanent versions":"Постоянные версии","Only approved versions can go live. You can restore a previous approved version.":"Публиковать можно только одобренные версии. Вы можете вернуть предыдущую одобренную версию.","Version {0} · {1}":"Версия {0} · {1}",live:Ja,"awaiting review":"на проверке",approved:Qa,rejected:ei,"Created {0}":"Создано {0}","Create preview link":"Создать ссылку предпросмотра","Play preview in Ada Studio ↗":"Открыть предпросмотр в Ada Studio ↗","Open preview ↗":"Открыть предпросмотр ↗","Game preview":"Предпросмотр игры","This unlisted preview link expires in 10 minutes. Share it only with reviewers.":"Непубличная ссылка предпросмотра действует 10 минут. Передавайте её только проверяющим.","Make this version live":"Опубликовать эту версию","Remove version":"Удалить версию","Remove this version and unpublish the game?":"Удалить эту версию и снять игру с публикации?","Remove this version permanently?":"Удалить эту версию без возможности восстановления?","Administrator access required":"Нужен доступ администратора","Test environment access":"Доступ к тестовому окружению","Game versions awaiting review":"Версии игр на проверке","No versions are waiting for review.":"Версий на проверке нет.","{0} · version {1}":"{0} · версия {1}","Author: {0}":"Автор: {0}","Reason for rejection":"Причина отклонения","Create review preview":"Создать предпросмотр для проверки","Open review preview ↗":"Открыть предпросмотр для проверки ↗","Review the game and its metadata. The unlisted preview expires in 10 minutes.":"Проверьте игру и её данные. Непубличный предпросмотр доступен в течение 10 минут.","Approve and publish":"Одобрить и опубликовать","Version approved and published.":"Версия одобрена и опубликована.","Reject version":"Отклонить версию","Enter a reason so the author can fix this version.":"Укажите причину, чтобы автор мог исправить версию.","Version rejected. The author can see your reason.":"Версия отклонена. Автор увидит указанную причину.","Game reports":"Жалобы на игры","Game page":"Страница игры","Block game":"Заблокировать игру",Blocked:ti,"Playground navigation":"Разделы Playground","Cloud navigation":"Навигация Cloud",Account:ni,"My projects":"Мои проекты",Create:ai,"Ada Playground":"Ada Playground",Cloud:ii,"Ada Playground — Create. Share. Play.":"Ada Playground — Создавайте. Делитесь. Играйте.","{0} · {1}":"{0} · {1}",Published:si,"Draft — not yet in effect":"Проект — не вступил в силу","Back to sign in":"Вернуться ко входу",Admin:oi,"Editor sign-in is unavailable":"Вход в редактор недоступен","The request may have expired. Start sign-in again from Ada Editor.":"Срок запроса мог истечь. Начните вход заново из Ada Editor.","Go to account":"Открыть аккаунт","Cloud is temporarily unavailable":"Cloud временно недоступен","Try again":"Попробовать снова","Only invited users can sign in to this test environment. Add an existing account ID or invite a new user by email. An email invitation becomes account access after the first verified sign-in.":"В тестовое окружение могут входить только приглашённые пользователи. Добавьте ID существующего аккаунта или пригласите нового пользователя по почте. После первого подтверждённого входа приглашение станет доступом к аккаунту.","Access type":"Тип доступа","Email invitation":"Приглашение по почте","Email or account ID":"Почта или ID аккаунта","Account UUID":"UUID аккаунта","Grant access":"Выдать доступ","Refresh access list":"Обновить список доступа","Allowed users and pending invitations":"Пользователи с доступом и ожидающие приглашения","No invitations or user grants. Only configured administrators can sign in.":"Приглашений и выданных доступов нет. Войти могут только администраторы из конфигурации.","{0}: {1}":"{0}: {1}","Revoke access":"Отозвать доступ","Configured administrator":"Администратор из конфигурации","Access revoked. New sign-ins and session renewals are blocked; existing access tokens expire within 15 minutes.":"Доступ отозван. Новый вход и продление сессий заблокированы; выданные токены перестанут действовать в течение 15 минут.","Could not revoke access":"Не удалось отозвать доступ","Administrators: {0}. Administrator access is configured by the server operator.":"Администраторы: {0}. Их доступ настраивает оператор сервера.",None:ri,"Access granted.":"Доступ выдан.","Could not grant access":"Не удалось выдать доступ","Could not load access list":"Не удалось загрузить список доступа","Request failed":"Не удалось выполнить запрос","2D art":"2D-графика","3D models":"3D-модели",Textures:li,Materials:ci,Audio:di,Animations:ui,Scripts:pi,Templates:hi,"UI kits":"UI-наборы",Tools:mi,"Store API is unavailable. Please try again later.":"Магазин недоступен. Попробуйте позже.","Store unavailable ({0}). Please try again.":"Магазин недоступен ({0}). Попробуйте ещё раз.","Ada Store · Free assets for your next game":"Ada Store · Бесплатные ресурсы для вашей следующей игры","Store navigation":"Навигация по магазину","Community assets":"Ресурсы сообщества","Free assets for your next game.":"Бесплатные ресурсы для вашей следующей игры.","Discover models, textures, sounds and scripts from the Ada community. Download them for free and bring them into Ada Studio.":"Модели, текстуры, звуки и скрипты от сообщества Ada. Скачивайте бесплатно и используйте в Ada Studio.","Share an asset":"Поделиться ресурсом","Free to download. Open to everyone.":"Бесплатно. Доступно каждому.","Search models, sounds, scripts…":"Найти модели, звуки, скрипты…","Search assets":"Поиск ресурсов","Sort assets":"Сортировка ресурсов","Most downloaded":"Популярные","Highest rated":"С высоким рейтингом","Recently added":"Недавно добавленные","Asset categories":"Категории ресурсов","Explore the store":"Каталог ресурсов","Load more":"Показать ещё","Made by creators. Shared with the community.":"Создано авторами. Доступно сообществу.","Ada Studio ↗":"Ada Studio ↗","Your Cloud account ↗":"Ваш аккаунт Cloud ↗","My assets":"Мои ресурсы","Sign in":"Войти",FREE:gi,"No ratings yet":"Пока без оценок","Loading assets…":"Загрузка ресурсов…","{0} assets":"Ресурсов: {0}","No assets match your search. Try another category or search term.":"Ничего не найдено. Попробуйте другую категорию или поисковый запрос.","The shelves are ready for your first creation. Share an asset to get the community started.":"Здесь появятся ваши работы. Поделитесь первым ресурсом с сообществом.","The store could not be loaded.":"Не удалось загрузить магазин.","All assets":"Все ресурсы","Close ×":"Закрыть ×","Asset details":"Информация о ресурсе","Loading…":"Загрузка…","View image for {0}":"Изображение ресурса «{0}»","{0} reviews · ↓ {1} downloads":"Отзывов: {0} · ↓ Скачиваний: {1}","Download ZIP ↓":"Скачать ZIP ↓","Open in Ada Studio ↗":"Открыть в Ada Studio ↗",Permalink:fi,"Community reviews":"Отзывы сообщества","Be the first to leave a review.":"Оставьте первый отзыв.",Rating:bi,"{0} stars":"Оценка: {0}","How did this asset work in your project?":"Как этот ресурс проявил себя в вашем проекте?","Your review":"Ваш отзыв","Post / update my review":"Опубликовать / обновить мой отзыв","Remove my review":"Удалить мой отзыв","Review saved.":"Отзыв сохранён.","Review failed":"Не удалось сохранить отзыв","Sign in to leave a review →":"Войдите, чтобы оставить отзыв →","Asset unavailable":"Ресурс недоступен","Your assets":"Ваши ресурсы","You have not shared an asset yet.":"Вы пока не поделились ни одним ресурсом."," · Blocked":" · Заблокирован",Edit:yi,Delete:wi,"Delete “{0}” from the store?":"Удалить «{0}» из магазина?","Could not load your assets":"Не удалось загрузить ваши ресурсы","Edit asset":"Изменить ресурс","Share your creation":"Поделитесь своей работой","A preview + up to 8 gallery images, 5 MB each. JPEG, PNG or WebP. ZIP archive up to 300 MB.":"Превью и до 8 изображений галереи, по 5 МБ каждое. JPEG, PNG или WebP. ZIP-архив до 300 МБ.","Asset name":"Название ресурса","Author display name":"Отображаемое имя автора","Author name":"Имя автора",Version:vi,Category:Ai,"Tags (comma separated, up to 8)":"Теги через запятую, не больше 8","Replace preview (optional)":"Заменить превью (необязательно)","Preview image":"Изображение превью","Replace gallery (optional)":"Заменить галерею (необязательно)","Gallery images":"Изображения галереи","New ZIP version (optional)":"Новая версия ZIP (необязательно)","Asset ZIP":"ZIP-архив ресурса","I own these assets or have permission to distribute them under the selected license.":"Я владею этими ресурсами или имею право распространять их под выбранной лицензией.","Save changes":"Сохранить изменения","Publish free asset":"Опубликовать бесплатный ресурс","Maximum 8 gallery images.":"Не больше 8 изображений в галерее.","Images must be JPEG, PNG or WebP up to 5 MB.":"Изображения должны быть в формате JPEG, PNG или WebP, не больше 5 МБ.","ZIP must be between 1 byte and 300 MB.":"Размер ZIP-архива должен быть от 1 байта до 300 МБ.","Use up to 8 tags of 30 bytes each.":"Укажите не больше 8 тегов, до 30 байт каждый.","{0} is required and must fit within {1} UTF-8 bytes.":"Поле «{0}» обязательно и должно занимать не больше {1} байт в UTF-8.","Uploading images…":"Загрузка изображений…","Uploading archive…":"Загрузка архива…","Archive upload failed. Please try again.":"Не удалось загрузить архив. Попробуйте ещё раз.","Checking archive…":"Проверка архива…","Changes saved.":"Изменения сохранены.","Your asset is live in the store.":"Ваш ресурс опубликован в магазине.","Publishing failed":"Не удалось опубликовать ресурс","The store is temporarily unavailable.":"Магазин временно недоступен.","Create a project":"Создать проект","Public games":"Открытые игры","Games published to the catalog will appear here. Secret test links are not listed.":"Здесь появятся опубликованные игры. Закрытые тестовые ссылки в каталог не попадают.","Play game ↗":"Играть ↗","Version {0} · reviewed":"Версия {0} · проверена","Test ends {0}":"Тест завершится {0}","This test has ended. The game page remains available.":"Этот тест завершён. Страница игры остаётся доступной.","{0} likes":"Отметок «Нравится»: {0}",Like:Si,"Remove like":"Убрать отметку","Like removed":"Отметка удалена","Describe the problem with this game":"Опишите проблему с этой игрой",Report:Ei,"Report sent":"Жалоба отправлена",Pricing:ki,"Legal information":"Правовая информация","Public offer":"Публичная оферта","Business details":"Реквизиты и контакты","Ada Cloud · Pricing":"Ada Cloud · Тарифы","Create for free.":"Создавайте бесплатно.","Go further with Cloud.":"Больше с Ada Cloud.","The engine is free and open source. Add Pro when you want to share playable builds and use Cloud AI in Ada Studio.":"Движок бесплатный, с открытым исходным кодом. Подключите Pro, чтобы делиться игровыми сборками и использовать облачный ИИ в Ada Studio.","Monthly billing · Prices in RUB":"Оплата за месяц · Цены в рублях","Everything you need to start making your game.":"Всё, чтобы начать создавать свою игру.",forever:xi,"No subscription required":"Подписка не требуется","Free and open-source Ada Engine":"Бесплатный Ada Engine с открытым исходным кодом","Create games locally with Ada tools":"Локальная разработка игр с инструментами Ada","An Ada account and supported editor settings sync":"Аккаунт Ada и синхронизация поддерживаемых настроек редактора","Your games, code and assets remain yours":"Ваши игры, код и ассеты остаются вашими","For your next release":"Для вашего следующего релиза","Share a playable build. Bring AI into your workflow.":"Делитесь игровыми сборками. Работайте с облачным ИИ.","/ month":"/ месяц","One account · Monthly subscription":"Один аккаунт · Подписка на месяц","AI credits each month":"ИИ-кредитов каждый месяц","Shared across your Studio clients and devices":"Общий лимит для всех клиентов Studio и устройств","Ask about Pro":"Узнать о подключении Pro","Web payments are being connected. No online purchase is available yet.":"Подключаем оплату на сайте. Онлайн-покупка пока недоступна.","Everything in Free":"Всё из Free","Cloud AI within your monthly credit allowance; available tools are shown in Studio":"Облачный ИИ в пределах месячного лимита; доступные инструменты показаны в Studio","One active web build per account":"Одна активная веб-сборка на аккаунт","Up to 5 upload attempts per rolling 24 hours":"До 5 попыток загрузки за скользящие 24 часа","Up to 300 MB per ZIP; 600 MB and 5,000 files unpacked":"ZIP до 300 МБ; после распаковки — до 600 МБ и 5 000 файлов","10 GB of publishing traffic per billing month":"10 ГБ трафика публикаций за расчётный месяц","48-hour unlisted links or 96-hour public playtests":"Секретные ссылки на 48 часов или публичное тестирование на 96 часов","Your work stays yours.":"Ваше творчество принадлежит вам.","Publishing with Ada Cloud does not transfer ownership of your games, libraries or assets. Third-party licenses still apply.":"Публикация в Ada Cloud не передаёт нам права на ваши игры, библиотеки и ассеты. Условия лицензий сторонних материалов сохраняются.","Read the public offer":"Прочитать оферту","A few things to know":"Ответы на частые вопросы","What am I paying for?":"За что я плачу?","Ada Engine is free and open source. Pro is a subscription to Ada Cloud services. Your games and assets remain yours.":"Ada Engine бесплатный и имеет открытый исходный код. Pro — подписка на сервисы Ada Cloud. Права на ваши игры и ассеты сохраняются за вами.","How does billing work?":"Как устроена оплата?","Pro costs 500 RUB per month, with no trial period. Automatic renewal requires your consent. The total, billing period and next charge date are shown before payment.":"Pro стоит 500 ₽ в месяц, без пробного периода. Для автоматического продления требуется ваше согласие. Итоговая сумма, период и дата следующего списания показываются до оплаты.","Can I cancel my subscription?":"Можно ли отменить подписку?","You can turn off renewal and keep Pro until the end of the paid period. For subscriptions purchased in the App Store, manage renewal through Apple. For web subscriptions, contact support@adaengine.org.":"Можно отключить продление и сохранить Pro до конца оплаченного периода. Подпиской из App Store управляйте через Apple. По вопросам веб-подписки обращайтесь на support@adaengine.org.","How do refunds work?":"Как оформить возврат?","You may request a full refund of your first Pro purchase within seven days if you have not published builds. This extra guarantee does not limit your statutory rights. Contact support@adaengine.org with your account and purchase ID; never send card details.":"Можно запросить полный возврат первой покупки Pro в течение семи дней, если вы не публиковали сборки. Эта дополнительная гарантия не ограничивает ваши права по закону. Напишите на support@adaengine.org, указав аккаунт и идентификатор покупки; не отправляйте данные карты.","What happens when I reach a limit?":"Что произойдёт при исчерпании лимита?","There are no automatic overage charges. Publishing traffic pauses when the monthly allowance runs out. Publication time limits continue to run.":"Автоматической доплаты за превышение нет. После исчерпания месячного трафика выдача сборок приостанавливается. При этом срок публикации продолжает идти.","Questions about billing or your account?":"Вопросы об оплате или аккаунте?","Ada Cloud Pricing — Free and Pro":"Тарифы Ada Cloud — Free и Pro","Ada Engine is free and open source. Cloud Pro costs 500 RUB per month and includes publishing and 500 monthly AI credits.":"Ada Engine бесплатный и имеет открытый исходный код. Cloud Pro за 500 ₽ в месяц включает публикацию сборок и 500 ИИ-кредитов ежемесячно.",Information:Ci,"A little Cloud AI for your first ideas.":"Немного облачного ИИ для первых идей.","More Cloud AI for a busier creative workflow.":"Больше облачного ИИ для активной работы над игрой.","Ask about Lite":"Узнать о Lite","Ask about Max":"Узнать о Max","The engine is free and open source. Choose a Cloud plan to share playable builds and use Cloud AI in Ada Studio.":"Движок бесплатный, с открытым исходным кодом. Выберите тариф Cloud, чтобы делиться игровыми сборками и использовать облачный ИИ в Ada Studio.","Ada Engine is free and open source. Lite, Pro and Max are subscriptions to Ada Cloud services with different monthly AI credit allowances. Publishing limits are the same across all paid plans. Your games and assets remain yours.":"Ada Engine бесплатный и имеет открытый исходный код. Lite, Pro и Max — подписки на сервисы Ada Cloud с разными месячными лимитами ИИ-кредитов. Лимиты публикаций одинаковы у всех платных тарифов. Права на ваши игры и ассеты сохраняются за вами.","Prices are per month, with no trial period. Automatic renewal requires your consent. The total, billing period and next charge date are shown before payment.":"Цены указаны за месяц, без пробного периода. Для автоматического продления требуется ваше согласие. Итоговая сумма, период и дата следующего списания показываются до оплаты.","You can turn off renewal and keep your paid plan until the end of the paid period. For subscriptions purchased in the App Store, manage renewal through Apple. For web subscriptions, contact support@adaengine.org.":"Можно отключить продление и сохранить доступ по тарифу до конца оплаченного периода. Подпиской из App Store управляйте через Apple. По вопросам веб-подписки обращайтесь на support@adaengine.org.","You may request a full refund of your first paid Cloud subscription within seven days if you have not published builds. This extra guarantee does not limit your statutory rights. Contact support@adaengine.org with your account and purchase ID; never send card details.":"Можно запросить полный возврат первой платной подписки Cloud в течение семи дней, если вы не публиковали сборки. Эта дополнительная гарантия не ограничивает ваши права по закону. Напишите на support@adaengine.org, указав аккаунт и идентификатор покупки; не отправляйте данные карты.","Web build publishing with the limits below":"Публикация веб-сборок с указанными ниже лимитами","Lite · Pro · Max":"Lite · Pro · Max","Publishing included in every paid plan":"Публикации во всех платных тарифах","Choose your AI allowance. The same publishing limits apply to Lite, Pro and Max.":"Выберите свой лимит ИИ-кредитов. Для Lite, Pro и Max действуют одинаковые лимиты публикаций.","Ada Cloud Pricing — Free, Lite, Pro and Max":"Тарифы Ada Cloud — Free, Lite, Pro и Max","Ada Engine is free and open source. Cloud plans: Cloud Lite 250 RUB/month, Cloud Pro 500 RUB/month, Cloud Max 1000 RUB/month. Publishing is included in every paid plan.":"Ada Engine бесплатный и имеет открытый исходный код. Тарифы Cloud: Lite — 250 ₽/месяц, Pro — 500 ₽/месяц, Max — 1 000 ₽/месяц. Публикация сборок включена во все платные тарифы.","{0} ₽":"{0} ₽","per month":"в месяц","{0} AI credits a month":"{0} ИИ-кредитов в месяц","Current plan":"Текущий тариф","Account sections":"Разделы аккаунта",Profile:$i,Plan:Ii,"Sign-in and security":"Вход и безопасность","Choose a plan":"Выберите тариф","I accept the {0} and agree to a monthly charge for the selected plan until I turn off renewal.":"Я принимаю документ «{0}» и согласен на ежемесячное списание за выбранный тариф, пока не отключу продление.","Accept the offer and monthly renewal before paying.":"Перед оплатой примите оферту и ежемесячное продление.","The payment form could not be loaded. Please try again.":"Не удалось загрузить платёжную форму. Попробуйте ещё раз.","The payment did not go through. No access was changed.":"Оплата не прошла. Доступ не изменился.","Payment received. Activating your plan…":"Оплата получена. Подключаем тариф…","Payment is being processed. Refresh this page in a minute.":"Платёж обрабатывается. Обновите страницу через минуту.","Turn off automatic renewal":"Отключить автопродление","Turn off automatic renewal? Your plan stays active until the end of the paid period.":"Отключить автопродление? Тариф будет действовать до конца оплаченного периода.","Automatic renewal is off. Your plan stays active until the end of the paid period.":"Автопродление отключено. Тариф действует до конца оплаченного периода.","Turning off automatic renewal is still being processed. No new charge will be accepted.":"Отключение автопродления ещё обрабатывается. Новые списания не будут приняты.","The last charge failed. We will retry unless you turn off renewal.":"Последнее списание не прошло. Мы повторим попытку, если вы не отключите продление.","Next charge: {0}":"Следующее списание: {0}","Sync your editor settings for free. Paid plans add web build publishing and Cloud AI.":"Синхронизируйте настройки редактора бесплатно. Платные тарифы добавляют публикацию веб-сборок и облачный ИИ.","Paid plans: one active build per project · five uploads per day · 10 GB game traffic per month":"Платные тарифы: одна активная сборка на проект · пять загрузок в день · 10 ГБ игрового трафика в месяц","Delete your account, synced settings and game publications? A web subscription is cancelled automatically; manage an App Store subscription in your Apple account.":"Удалить аккаунт, синхронизированные настройки и опубликованные игры? Подписка с сайта отменится автоматически; подпиской App Store управляйте в аккаунте Apple.","Publishing requires an active paid plan.":"Для публикации нужен активный платный тариф."},tn="ada-site-language",St=["en","ru"];let Et="en";function kt(e){return/^\/ru(?:\/|$)/.test(e)?"ru":"en"}function ye(e){return e.replace(/^\/ru(?=\/|$)/,"")||"/"}function le(e,t){const n=e.search(/[?#]/);if(n>=0)return le(e.slice(0,n)||"/",t)+e.slice(n);const i=ye(e);return t==="en"?i:`/ru${i==="/"?"":i}`}function Nr(e,...t){return a(e).replace(/\{(\d+)\}/g,(n,i)=>String(t[Number(i)]??""))}function Or(e,t,n){const i=le(e,t);if(n!=="en"&&n!=="ru")return i;const o=new URL(i,"https://ada.invalid");return o.searchParams.set("lang",t),`${o.pathname}${o.search}${o.hash}`}function Pi(e){for(const t of e){const n=t.toLowerCase().split(/[-_]/)[0];if(n==="ru"||n==="en")return n}return"en"}function Mi(e,t,n){return kt(e)==="ru"?"ru":t==="en"||t==="ru"?t:Pi(n)}function q(){return Et}function Di(e){Et=e}function a(e,t=Et){return t==="ru"?Ti[e]??e:e}function Ri(){try{return window.localStorage.getItem(tn)}catch{return null}}function _i(e){try{return window.localStorage.setItem(tn,e),!0}catch{return!1}}const Li=["offer","details","terms","privacy","gdpr"];function nn(e){const t=e.trim().replace(/\/$/,"");return!t||t==="."||t==="/"?"":t.startsWith("/")?t:`/${t}`}function xt(e,t){const n=nn(t);let i=e||"/";return i.startsWith("/")||(i=`/${i}`),n&&(i===n||i.startsWith(`${n}/`))&&(i=i.slice(n.length)||"/"),i=i.replace(/\/$/,"")||"/",i.startsWith("/")?i:`/${i}`}function Ct(e,t){const n=nn(t),i=e.startsWith("/")?e:`/${e}`;return n?`${n}${i==="/"?"/":i}`:i}const Ni=["learn","community","donate"];function an(e,t){const n=ye(xt(e,t));if(n==="/")return{name:"home"};if(n==="/build")return{name:"build"};if(n==="/download")return{name:"download"};if(n==="/studio")return{name:"studio"};if(n==="/pricing")return{name:"pricing"};const i=Li.find(r=>n===`/legal/${r}`);if(i)return{name:"legal",page:i};if(n==="/blog")return{name:"blog"};if(n==="/demos")return{name:"demos"};const o=n.match(/^\/demos\/([^/]+)$/);if(o)return{name:"demo",slug:decodeURIComponent(o[1])};const l=Ni.find(r=>n===`/${r}`);if(l)return{name:"static-page",page:l};const s=n.match(/^\/articles\/([^/]+)$/);return s?{name:"article",slug:decodeURIComponent(s[1])}:{name:"not-found",path:n}}function Oi(e,t){const n=/^(cloud-test|store-test)\./.test(e)?"https://cloud-test.adaengine.org":"https://cloud.adaengine.org";return new URL("/games",n).href}function Bi(){return`<div class="footer-language">
    <label for="site-language" title="${a("Language")}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>
    </label>
    <span class="footer-language-control">
      <select id="site-language" aria-label="${a("Language")}" data-site-language>
        ${St.map(e=>`<option value="${e}" lang="${e}"${q()===e?" selected":""}>${e==="en"?"English":"Русский"}</option>`).join("")}
      </select>
    </span>
  </div>`}function Ui(e="/"){document.querySelectorAll("[data-site-language]").forEach(t=>{t.dataset.languageReady||(t.dataset.languageReady="true",t.addEventListener("change",()=>{const n=t.value;if(!St.includes(n))return;const i=new URL(window.location.href);i.pathname=Ct(le(xt(i.pathname,e),n),e),_i(n)?i.searchParams.delete("lang"):i.searchParams.set("lang",n),window.location.assign(i.href)}))})}const yt="https://apps.apple.com/app/id6809145006",Xe={version:"1.0.0",url:"https://github.com/AdaEngine/Ada/releases/tag/editor-v1.0.0-20261013",assets:[{name:"AdaEngine-1.0.0-20261013-macOS.zip",url:"https://github.com/AdaEngine/Ada/releases/download/editor-v1.0.0-20261013/AdaEngine-1.0.0-20261013-macOS.zip"}]};function Lt(e){if(typeof e=="string")try{const t=new URL(e);return t.protocol==="https:"&&t.hostname==="github.com"&&!t.username&&!t.password&&["/AdaEngine/Ada/releases/","/AdaEngine/AdaEngine/releases/"].some(n=>t.pathname.startsWith(n))?t.href:void 0}catch{return}}function Gi(e){var s;if(!e||typeof e!="object")return;const t=e,n=Lt(t.html_url);if(t.draft||t.prerelease||typeof t.tag_name!="string"||!n)return;const o=((s=t.tag_name.match(/^editor-v(\d+\.\d+(?:\.\d+)?)-\d+$/))==null?void 0:s[1])??t.tag_name.replace(/^(?:editor-)?v/,"");if(!/^\d+\.\d+(?:\.\d+)?(?:[-.][a-zA-Z0-9]+)*$/.test(o))return;const l=[];if(Array.isArray(t.assets))for(const r of t.assets){if(!r||typeof r!="object")continue;const c=Lt(r.browser_download_url);typeof r.name=="string"&&c&&l.push({name:r.name,url:c})}return{version:o,url:n,assets:l}}function sn(e,t){return t.assets.filter(({name:n})=>/\.(?:sha\d*|sig|asc|blockmap)$/i.test(n)?!1:e==="windows"?/\.(?:exe|msi)$/i.test(n)||/(?:windows|win32|win64).*\.zip$/i.test(n):e==="macos"?/\.(?:dmg|pkg)$/i.test(n)||/(?:macos|mac|darwin|osx).*\.zip$/i.test(n):/\.appimage$/i.test(n)||/linux.*\.(?:zip|tar\.gz|tar\.xz|deb|rpm)$/i.test(n))}function Fi(e){return/(?:arm64|aarch64|apple-silicon)/i.test(e.name)?"Download · ARM64":/(?:x86_64|amd64|x64|intel)/i.test(e.name)?"Download · Intel / AMD":"Download"}function on(e){const t=Array.isArray(e)?e.map(Gi).filter(l=>l!==void 0):[],n=["macos","windows","linux"],i=[...t,Xe],o=(l,s)=>sn(s,l).length>0;return{latest:i.find(l=>n.some(s=>o(l,s)))??Xe,platforms:Object.fromEntries(n.map(l=>[l,i.find(s=>o(s,l))]))}}const wt=on(void 0);async function ji(){try{const e=await fetch("https://api.github.com/repos/AdaEngine/Ada/releases?per_page=20",{headers:{Accept:"application/vnd.github+json"},signal:AbortSignal.timeout(5e3)});if(!e.ok)return wt;const t=await e.json();return on(t)}catch{}return wt}function Z(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{desktop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 21h8m-4-5v5"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',scene:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',code:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/>',agent:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>'}[e]}</svg>`}function Hi(e,t){return`
    <main class="studio-page">
      <section class="studio-hero container content-restriction" aria-labelledby="studio-title">
        <p class="studio-eyebrow"><img src="${t("images/ae_logo~dark.svg")}" alt="" width="22" height="22" /> Ada Studio</p>
        <h1 id="studio-title">${a("Your next game.")}<br /><span>${a("Starts here.")}</span></h1>
        <p class="studio-lead">${a("A home for your ideas, scenes, and code.")}<br class="studio-desktop-break" /> ${a("Create with Ada on your desktop, iPad, or phone.")}</p>
        <nav class="studio-platform-links" aria-label="${a("Explore Ada Studio platforms")}">
          <a href="#desktop-ipad">${Z("desktop")}<span>${a("Desktop / iPad")}</span>${Z("arrow")}</a>
          <a href="#mobile">${Z("phone")}<span>${a("Mobile")}</span>${Z("arrow")}</a>
        </nav>
        <figure class="studio-hero-media">
          <div class="studio-editor-frame">
            <img src="${t("images/studio/desktop-device.png")}" alt="${a("Ada Studio desktop scene workspace, entity hierarchy, and component inspector in a MacBook frame")}" width="1662" height="848" fetchpriority="high" />
          </div>
          <div class="studio-hero-phone studio-phone-frame">
            <img src="${t("images/studio/mobile-projects-device.png")}" alt="${a("Ada Studio mobile project library with a Medieval Arena preview in an iPhone frame")}" width="851" height="1849" />
          </div>
          <figcaption><span>${a("More room to build. More ways to create.")}</span><span>${a("Powered by Ada")}</span></figcaption>
        </figure>
      </section>

      <section id="desktop-ipad" class="studio-section container content-restriction" aria-labelledby="studio-desktop-title">
        <div class="studio-section-heading">
          <p class="studio-eyebrow">${Z("desktop")} ${a("Desktop / iPad")}</p>
          <h2 id="studio-desktop-title">${a("Space for your")}<br /><span>${a("big ideas.")}</span></h2>
          <p>${a("A focused workspace for the whole picture. Shape your scene, find the right file, and keep your code close to the world you’re building.")}</p>
          <div class="studio-actions">
            <a class="studio-button studio-button-primary" href="${e("/download")}">${a("Get Ada Studio")} ${Z("arrow")}</a>
            <a class="studio-text-link" href="${yt}">${a("Get it for iPad")} ${Z("arrow")}</a>
          </div>
        </div>
        <div class="studio-workspace-grid">
          <article class="studio-scene-card">
            <div class="studio-card-copy"><span class="studio-feature-icon">${Z("scene")}</span><h3>${a("Build a world. Make it yours.")}</h3><p>${a("Work with scenes, entities, and components. Turn a collection of assets into the start of something playable.")}</p></div>
            <div class="studio-scene-art"><img src="${t("images/studio/skeletal-garden.png")}" alt="${a("Skeletal Garden: animated robots, textured props, and a wooded landscape rendered by AdaEngine")}" width="2200" height="1520" loading="lazy" /></div>
            <span class="studio-media-label">${a("Skeletal Garden · Made with Ada")}</span>
          </article>
          <div class="studio-workspace-details">
            <article class="studio-code-card">
              <div class="studio-card-copy"><span class="studio-feature-icon">${Z("code")}</span><h3>${a("Your code. Your creative flow.")}</h3><p>${a("Write in Swift and AdaScript. Keep gameplay logic, project files, and tools together.")}</p></div>
              <div class="studio-file-tabs" aria-hidden="true"><span>Player.swift</span><span>game.ada</span></div>
              <pre class="studio-code-sample" aria-label="${a("Swift component example")}"><code><span class="studio-code-purple">@Component</span>
<span class="studio-code-blue">struct</span> Player {
    <span class="studio-code-blue">var</span> speed: <span class="studio-code-mint">Float</span> = <span class="studio-code-peach">240</span>
}</code></pre>
            </article>
            <article class="studio-agent-card"><span class="studio-feature-icon">${Z("agent")}</span><div><h3>${a("A little help. A lot of possibility.")}</h3><p>${a("Work with an AI agent inside your project. Explore an idea, ask about code, and shape your next change.")}</p></div></article>
          </div>
        </div>
        <div class="studio-ipad-note">${Z("desktop")}<p><strong>${a("A bigger canvas. A familiar workspace.")}</strong> ${a("Desktop and iPad put your project at the center, with room for scenes, code, and the tools around them.")}</p></div>
      </section>

      <section id="mobile" class="studio-section studio-mobile-section container content-restriction" aria-labelledby="studio-mobile-title">
        <div class="studio-mobile-copy">
          <p class="studio-eyebrow">${Z("phone")} ${a("Mobile")}</p>
          <h2 id="studio-mobile-title">${a("Small screen.")}<br /><span>${a("Big imagination.")}</span></h2>
          <p class="studio-section-lead">${a("An idea can happen anywhere. Give it a place to grow, right on your phone.")}</p>
          <ol class="studio-mobile-steps">
            <li><span>01</span><div><h3>${a("Start with an idea.")}</h3><p>${a("Describe the game you have in mind. Work with an agent to build it into an Ada project.")}</p></div></li>
            <li><span>02</span><div><h3>${a("Go from build to play.")}</h3><p>${a("Open your game on the same device. Try it, feel it, and find your next idea.")}</p></div></li>
            <li><span>03</span><div><h3>${a("Show what you mean.")}</h3><p>${a("Capture a game frame, mark the part you want to change, and send your feedback to the agent.")}</p></div></li>
          </ol>
          <a class="studio-button studio-button-primary" href="${yt}">${a("Get Ada for iPhone")} ${Z("arrow")}</a>
        </div>
        <figure class="studio-mobile-media">
          <div class="studio-phone-pair">
            <div class="studio-phone-frame studio-phone-build"><img src="${t("images/studio/mobile-build-device.png")}" alt="${a("Ada Studio Mobile Build workspace for Medieval Arena in an iPhone frame")}" width="851" height="1849" loading="lazy" /><span class="studio-phone-caption">${a("Build")}</span></div>
            <div class="studio-phone-frame studio-phone-play"><img src="${t("images/studio/mobile-play-device.png")}" alt="${a("Medieval Arena running in Ada Studio Mobile Play in an iPhone frame")}" width="851" height="1849" loading="lazy" /><span class="studio-phone-caption">${a("Play")}</span></div>
          </div>
          <figcaption>${a("Build and Play in Ada Studio Mobile")}</figcaption>
        </figure>
      </section>

      <section class="studio-final container content-restriction" aria-labelledby="studio-final-title">
        <div class="studio-final-inner">
          <img class="studio-final-logo" src="${t("images/ae_logo~dark.svg")}" alt="" width="64" height="64" loading="lazy" />
          <p class="studio-eyebrow">${a("Make something only you could make.")}</p>
          <h2 id="studio-final-title">${a("An idea is a great start.")}<br />${a("Let’s make it a game.")}</h2>
          <div class="studio-actions">
            <a class="studio-button studio-button-primary" href="${e("/download")}">${a("Get Ada Studio")} ${Z("arrow")}</a>
            <a class="studio-button studio-button-secondary" href="${e("/demos")}">${a("Explore Ada demos")} ${Z("arrow")}</a>
          </div>
          <a class="studio-source-link" href="https://github.com/AdaEngine/AdaEngine/tree/main/Editor">${a("Explore the editor on GitHub ↗")}</a>
        </div>
      </section>
    </main>
  `}const Je=[{id:"lite",name:"Cloud Lite",priceRUB:250,monthlyCredits:250,description:"A little Cloud AI for your first ideas.",action:"Ask about Lite"},{id:"pro",name:"Cloud Pro",priceRUB:500,monthlyCredits:500,description:"Share a playable build. Bring AI into your workflow.",action:"Ask about Pro"},{id:"max",name:"Cloud Max",priceRUB:1e3,monthlyCredits:1e3,description:"More Cloud AI for a busier creative workflow.",action:"Ask about Max"}];function Ne(e,t){return new Intl.NumberFormat(t==="ru"?"ru-RU":"en-US").format(e)}const Oe={version:"2026-10-24",status:"published",country:"RU",operatorName:"ИП Прусаков Владислав Александрович",operatorAddress:"Россия, Ростовская область, г. Ростов-на-Дону, ул. Борко",privacyEmail:"vp@adaengine.org",registrationDetails:"ИНН 610401298115; ОГРНИП 324619600212291; дата регистрации 27.09.2024; регистрирующий орган — Межрайонная ИФНС России № 26 по Ростовской области"},ze="support@adaengine.org";function rn(e,t){const n=o=>`${t.operatorName}, Российская Федерация. Адрес для обращений: ${t.operatorAddress||"уточняется до запуска"}. Регистрационные сведения: ${t.registrationDetails||Oe.registrationDetails}. Контакт: ${o}.`,i={terms:{title:"Условия использования Ada Cloud",sections:[{title:"1. Исполнитель и статус редакции",text:n(ze)+" Редакция от 24 октября 2026 года, действует с момента публикации. Открытие регистрации не означает активацию платных функций: возможность покупки и условия конкретного платёжного канала показываются отдельно до оплаты."},{title:"2. Аккаунт, территория и возраст",text:"Первый коммерческий запуск Ada Cloud предназначен для пользователей в Российской Федерации. Запуск для ЕС готовится отдельно. Регистрация допускается с 14 лет. Пользователь обязан законно пользоваться указанным email и размещаемыми материалами, защищать коды входа и сессии. Для сделок пользователей 14–17 лет учитываются требования закона о согласии законного представителя и предусмотренные законом исключения. Способ подтверждения такого согласия для платной подписки должен быть завершён до открытия соответствующего сценария. Наличие банковской карты само по себе не подтверждает необходимую дееспособность."},{title:"3. Возможности Free и Pro",text:"Free включает аккаунт и синхронизацию поддерживаемых переносимых настроек Ada Editor. Pro позволяет временно публиковать готовые web-билды: один активный билд на аккаунт, до пяти начатых загрузок за скользящие 24 часа, включая обновления. Возобновление той же загрузки не считается новой попыткой. ZIP — до 300 МБ; после распаковки — до 600 МБ и 5 000 файлов. Трафик — 10 ГБ за расчётный месяц, без платного превышения; после исчерпания выдача приостанавливается до следующего периода. МБ = 1 000 000 байт, ГБ = 1 000 000 000 байт. Несколько подписок не увеличивают квоты. Хранение проектов, asset store, выплаты авторам и серверный мультиплеер в эти услуги не входят."},{title:"4. Цена и автоматическое продление",text:"Стоимость Pro — 500 рублей за месяц, без пробного периода. Подписка автоматически продлевается с повторным списанием при наличии согласия пользователя. До оплаты показываются итоговая сумма, период, дата следующего списания, платёжный канал и способ управления подпиской. Подпиской, оформленной через App Store, пользователь управляет средствами Apple; доступность покупки зависит от канала и региона."},{title:"5. Отмена и изменение цены",text:"Отключение автопродления прекращает будущие списания, а Pro сохраняется до конца оплаченного периода, если пользователь не запросил возврат с прекращением подписки. Отказ от использования сохранённых платёжных реквизитов должен быть доступен электронно и учитываться при дальнейших списаниях. Удаление аккаунта и управление подпиской — разные действия; при удалении необходимо обеспечить прекращение будущих списаний в соответствующем канале. Оплаченный период не переоценивается. Увеличенная цена для действующей подписки применяется после явного согласия на будущие списания; одно уведомление или молчание не считается согласием. Пожизненная фиксация цены первой волне пользователей не обещается."},{title:"6. Возврат первой покупки",text:"Дополнительно к установленным законом правам пользователь может обратиться за полным возвратом первой покупки Pro в течение семи дней после оплаты, если он не публиковал билды. Обращения принимаются по контактному email исполнителя. Эта добровольная гарантия не означает запрет иных законных возвратов после семи дней или после публикации игры. Порядок обработки возврата через App Store и выбранного веб-провайдера CloudPayments с расчётами через Т-Банк должен быть раскрыт до открытия платежей."},{title:"7. Возврат при сбое услуги",text:"При сбое услуги пользователь может обратиться в поддержку за возвратом 500 рублей за оплаченный месяц Pro. Это денежный возврат, а не восстановление лимита загрузок. После подтверждённого успешного возврата Pro по возвращённой подписке прекращается и её автопродление отключается; остаток периода по ней не сохраняется. Само обращение или неуспешный возврат не прекращают доступ. Независимая действующая подписка другого канала продолжает учитываться. Для обращения укажите аккаунт, идентификатор покупки и описание проблемы; не отправляйте OTP, пароли или данные карты. Критерии сбоя и процедура обработки по платёжным каналам уточняются до запуска. Эти условия не ограничивают обязательные права на возврат, уменьшение цены и иные предусмотренные законом средства защиты."},{title:"8. Публикации и окончание доступа",text:"Секретная ссылка работает 48 часов, публикация в публичном каталоге — 96 часов с момента успешной проверки и публикации. Любой получивший секретную ссылку может открыть игру без регистрации. Обновление атомарно заменяет проверенный билд, сохраняя ссылку и срок; неуспешное обновление сохраняет прежнюю версию. Смена режима создаёт новую публикацию с отключением прежней. После окончания Pro новые публикации запрещены, существующий билд доживает свой срок, если не удалён, не отозван или не заблокирован. Срок продолжает идти при исчерпании трафика. После истечения доступ закрывается, файлы удаляются фоновой задачей; страница каталога может оставаться с отметкой об окончании тестирования. Сервис не заменяет резервное копирование проекта и не может отозвать файлы, уже скачанные посетителем."},{title:"9. Права автора и продвижение",text:"Все принадлежащие пользователю права на созданные им игры, исходный код и иные материалы сохраняются за пользователем. Размещение игры в Ada Cloud не передаёт оператору исключительные права и не даёт ему права самостоятельно продавать игру. Права третьих лиц на использованные в игре компоненты сохраняются за их правообладателями. Для работы выбранных функций пользователь в пределах своих прав предоставляет оператору неисключительную безвозмездную лицензию на воспроизведение, хранение, техническую обработку и доведение загруженных материалов до посетителей в соответствии с выбранным режимом доступа. Территория технической лицензии — весь мир, срок — период хранения и предоставления доступа к материалам по условиям сервиса; удаление из резервных копий описано отдельно в Политике. Частные проекты и секретные билды не становятся публичными автоматически. Для продвижения Ada допускается использование названия, обложки и скриншотов, которые пользователь сам разместил публично в каталоге. Это не разрешает использовать исходный код игры или раскрывать частные материалы. Рекламная лицензия действует, пока материалы публично размещены пользователем в каталоге. После их удаления оператор прекращает новое рекламное использование; ранее размещённые рекламные копии на подконтрольных оператору ресурсах удаляются по обращению правообладателя, если закон не требует иного. Принятие условий не заменяет отдельное согласие на распространение персональных данных, когда оно требуется."},{title:"9.1. Ассеты и лицензии",text:"Пользователь вправе размещать ассеты — модели, текстуры, изображения, музыку, звуки, шрифты, код и другие материалы — только при наличии необходимых прав. Если ассет принадлежит третьему лицу, его лицензия или иное разрешение правообладателя должны допускать выбранные способы использования: включение в игру, публичный показ, распространение, изменение или коммерческое использование, когда такие действия выполняются. Разрешение использовать ассет внутри игры само по себе не означает права выкладывать его исходные файлы отдельно, распространять или продавать их через Store. При отдельной публикации ассета пользователь указывает применимую лицензию и предоставляет права только в допустимых ею пределах; права получателя определяются этой лицензией. Необходимо сохранять требуемые указания авторства, уведомления об авторских правах, тексты лицензий и выполнять иные условия правообладателя. Размещение в Ada не отменяет ограничений исходной лицензии и не позволяет выдать чужой ассет за собственный. По запросу в связи с обоснованной жалобой пользователь предоставляет подтверждение необходимых прав; доступ к спорным материалам может быть временно ограничен на период проверки."},{title:"10. Правила, жалобы и блокировка",text:"Запрещены незаконные материалы, вредоносные сборки, нарушение чужих прав, мошенничество и обход ограничений сервиса. Не размещайте чужие персональные данные без надлежащего основания. Оператор вправе без предварительного уведомления ограничить доступ к отдельным материалам или функциям либо заблокировать аккаунт при нарушении закона или условий, угрозе безопасности, а также в случаях, предусмотренных законом. При наличии обоснованных признаков нарушения доступ к затронутым материалам или функциям может быть временно ограничен на период проверки; мера должна соответствовать характеру и масштабу риска. Оператор может не раскрывать технические методы обнаружения нарушений, конфиденциальные сведения и персональные данные других лиц, если их раскрытие создаёт риск для безопасности или нарушает закон либо права третьих лиц; это не отменяет предоставления информации, обязательной по закону. Направить жалобу или запросить пересмотр ограничения можно через поддержку. Блокировка не передаёт оператору права на игры и ассеты пользователя и не лишает пользователя обязательных прав на возврат, возмещение и иные способы защиты. Ограничение доступа само по себе не означает отмены автопродления подписки; договор и платежи урегулируются отдельно в установленном законом порядке."},{title:"11. Удаление аккаунта и неактивность",text:"Пользователь может запросить удаление аккаунта и связанных данных, включая билды. Обязательные по закону записи рассматриваются отдельно в Политике обработки персональных данных. Установлена политика удаления после шести месяцев неактивности; аккаунты с действующей подпиской, включая остаток оплаченного периода после отключения продления, сохраняются. До удаления за неактивность необходимо отправить предупреждение по email. Автоматическое удаление за неактивность пока не включено: механизм уведомлений и точное определение активности готовятся. Это не препятствует удалению по явному запросу владельца."},{title:"12. Данные, изменения и обращения",text:"Обработка данных описана в отдельной Политике. Принятие условий не включает рекламную рассылку или необязательную аналитику. Новая редакция имеет отдельную версию; существенные изменения согласуются в необходимых законом случаях. Публикация новой редакции сама по себе не даёт права односторонне ухудшать заключённый договор. Применяется законодательство РФ с сохранением обязательных прав пользователя. Обращение в поддержку не является обязательной досудебной процедурой, если закон её не требует."}]},privacy:{title:"Политика обработки персональных данных",sections:[{title:"1. Оператор и статус",text:n(t.privacyEmail)+" Редакция от 24 октября 2026 года, действует с момента публикации. Функции, ещё не включённые в сервисе, и меры в процессе настройки отмечены отдельно."},{title:"2. Какие данные используются",text:"Для аккаунта — email, внутренний идентификатор, имя, идентификаторы выбранных провайдеров входа и сведения о принятии условий. Для синхронизации настроек — разрешённые переносимые настройки Ada Editor. При включённом Ada Studio Web отдельно сохраняются загруженные пользователем частные проекты: исходные файлы, ресурсы, история изменений и сообщения проекта. Частные проекты не становятся публичными от одного сохранения; публикация выполняется отдельно. Ключи AI-провайдеров и локальные пути компьютера не относятся к переносимым настройкам; не загружайте секреты в файлы или сообщения проекта. Для подписки — идентификаторы транзакций, сумма, валюта, статус и сроки; банковскую карту обрабатывает платёжный провайдер. Для публикаций — билды, страницы, обложки, скриншоты, теги, лайки и жалобы. Для обращений — содержание запроса и необходимые сведения о его обработке."},{title:"3. Цели и основания",text:"Данные, необходимые для запрошенных функций, обрабатываются для заключения и исполнения договора; обязательные записи — для соблюдения применимого закона. Защита аккаунтов и сервиса требует соразмерных мер и соответствующего правового основания. Если для отдельной цели необходимо согласие, оно запрашивается отдельно и конкретно. Ознакомление с политикой не является общим согласием на любые действия. Необязательные маркетинговые рассылки и рекламная аналитика Cloud не включаются принятием условий."},{title:"4. IP и региональная доступность",text:"IP используется для защиты от злоупотреблений и определения страны подключения при региональном запуске. Региональный механизм использует локальную GeoIP-базу; он не требует передачи IP стороннему GeoIP API. Страна подключения не подтверждает гражданство или постоянное проживание. Ограничитель OTP использует псевдонимизированные ключи, технические журналы могут содержать сетевые метаданные. Конкретного поставщика GeoIP-базы и условия её использования необходимо раскрыть перед вводом механизма в production."},{title:"5. Сроки хранения",text:"Принятая политика предусматривает хранение технических журналов в течение одного месяца, резервных копий — двух месяцев. Соответствие настроек этим срокам ещё проверяется; до завершения проверки эти сроки являются целевыми и не заявляются как уже внедрённые. Аккаунт и настройки хранятся до удаления; удаление за шесть месяцев неактивности предусматривает предварительное письмо и исключение для действующей подписки. До готовности уведомлений автоматическое удаление за неактивность не включается. Краткоживущие записи входа и защиты очищаются после окончания их технической необходимости. Доступ к билдам ограничен 48/96 часами; целевой срок физической очистки после истечения — 15 минут при исправной инфраструктуре."},{title:"6. Удаление и резервные копии",text:"При удалении аккаунта удаляются связанные пользовательские данные, включая настройки, публикации и билды. Для резервных копий необходимо обеспечить истечение установленного срока и исключить повторное появление удалённых данных при восстановлении; процедура ещё подлежит проверке до запуска. Финансовые документы и минимальные записи, необходимые для исполнения законных обязанностей или защиты прав, могут иметь отдельное основание хранения. Их категории, сроки и основания должны быть определены и раскрыты до открытия платежей. Удаление аккаунта не означает обещания немедленно уничтожить любые обязательные по закону документы."},{title:"7. Хостинг и получатели",text:"По подтверждению оператора VPS размещён в России; название поставщика и договорные условия обработки ещё уточняются. Объектное хранилище первой конфигурации находится на этом VPS, отдельный внешний S3-провайдер не выбран. Контакт support@adaengine.org работает, но production-транспорт автоматических писем пока не настроен. Заявление на подключение веб-платежей предусматривает CloudPayments и расчёты через Т-Банк. Само заявление не подтверждает активацию эквайринга; состав передаваемых данных и договорные условия должны быть уточнены до начала обработки платежей. Эти сведения не подтверждают сами по себе выполнение всех требований локализации и уведомления Роскомнадзора. До запуска должен быть завершён перечень обработчиков, целей, стран и оснований передачи."},{title:"8. Публичность и иностранные сервисы",text:"Страница публичного каталога, имя автора и опубликованные материалы доступны посетителям; обложки, скриншоты и название могут использоваться для продвижения Ada в пределах условий. Секретная ссылка доступна любому, кому она передана, но не становится публичной рекламной публикацией. Выбранные пользователем Apple/Google и App Store могут задействовать иностранных получателей. Их состав, страны, основания и условия трансграничной передачи проверяются до включения соответствующих интеграций. Первый запуск для РФ сам по себе не исключает применимость иностранного законодательства."},{title:"9. Cookies и устройства",text:"Cloud использует защищённые cookies сессии и обновления токена, sessionStorage для незавершённого входа и PKCE, локальную очередь синхронизации Ada Editor. Эти данные нужны для выбранных функций. Кнопки и шрифт Google размещены на нашем сайте; переход к провайдеру происходит после нажатия кнопки. Основной сайт может получать сведения о релизах через GitHub; фактический перечень сетевых получателей проверяется перед запуском. Отдельное разрешение на необязательную аналитику не подменяется согласием на условия."},{title:"10. Права и контакт",text:`Через аккаунт можно изменить имя, отозвать сессии и запросить удаление. На ${ze} можно направить запрос о данных, исправлении, удалении, прекращении обработки или отзыве отдельного согласия. Для защиты аккаунта может потребоваться соразмерное подтверждение личности; не отправляйте пароль, OTP или данные карты. Обращения рассматриваются в применимые законные сроки. Сохраняется право обратиться в Роскомнадзор, а при применимости GDPR — в соответствующий надзорный орган. Для пользователей 14–17 лет отдельно учитываются права законных представителей и основания обработки.`}]},gdpr:{title:"Права пользователей по GDPR",sections:[{title:"Область применения",text:"Первый коммерческий запуск предназначен для РФ; запуск для ЕС/ЕЭЗ пока не объявлен. Местонахождение оператора в РФ и региональные ограничения сами по себе не исключают GDPR. Его применимость необходимо оценить по статье 3, включая предложение товаров или услуг людям в ЕС/ЕЭЗ и мониторинг их поведения. Этот раздел применяется там, где действует GDPR, и не является сертификатом соответствия."},{title:"Прозрачность и основания",text:"Статьи 12–14 предусматривают раскрытие оператора, целей, оснований, получателей, сроков и прав. Для необходимых функций возможна статья 6(1)(b); для законной обязанности — 6(1)(c); законный интерес требует отдельной оценки по 6(1)(f). Договор не превращает любую обработку в необходимую, а ознакомление с политикой не является согласием на произвольные цели."},{title:"Права пользователя",text:"В применимых пределах можно запросить доступ и копию данных, исправление, удаление, ограничение, переносимость, возразить против обработки и отозвать ранее данное согласие. Общий срок ответа по GDPR — один месяц с предусмотренными законом условиями продления. Автоматическое решение с правовыми или сопоставимыми существенными последствиями не является заявленной функцией этого сервиса. Право на жалобу в компетентный надзорный орган сохраняется."},{title:"Передачи и организационные меры",text:"До запуска требуется определить отношения с обработчиками, договорные меры по статье 28, условия международных передач по главе V, сроки хранения и порядок реагирования на инциденты. При применимости GDPR отдельно оцениваются необходимость представителя в ЕС по статье 27, DPO и иные требования. Ни SCC, ни представитель, ни выбранная страна хранения пока не заявлены как уже оформленные."},{title:"Контакт и язык",text:`Оператор: ${t.operatorName}. Контакт: ${ze}. Контактный ящик подтверждён оператором.`}]}};return i.details={title:"Реквизиты и контакты",sections:[{title:"Исполнитель и оператор персональных данных",text:t.operatorName},{title:"Регистрационные сведения",text:t.registrationDetails||Oe.registrationDetails},{title:"Адрес для обращений",text:t.operatorAddress||Oe.operatorAddress},{title:"Поддержка, подписка и возвраты",text:ze},{title:"Вопросы обработки персональных данных",text:t.privacyEmail},{title:"Оплата",text:"Цены указаны в российских рублях. Для веб-платежей выбран CloudPayments с расчётами через АО «ТБанк». Приём веб-платежей подключается; до его открытия сайт не принимает оплату. При оплате через App Store действуют доступные пользователю способы оплаты Apple."}]},i.offer={title:"Публичная оферта Ada Cloud",sections:[{title:"Предложение заключить договор",text:`${t.operatorName} предлагает заключить договор на предоставление доступа к платным тарифам Ada Cloud на приведённых ниже условиях. Оферта адресована пользователям в Российской Федерации. Акцепт оферты — успешная оплата выбранной подписки после ознакомления с офертой и её принятия. До открытия оплаты договор на платную подписку через сайт не заключается и средства не списываются. Регистрация бесплатного аккаунта сама по себе не является покупкой подписки. Условия использования ниже составляют часть оферты; обработка персональных данных описана в отдельной Политике. Редакция оферты от 29 октября 2026 года.`},{title:"Тарифы Lite, Pro и Max",text:Je.map(o=>`${o.name} — ${Ne(o.priceRUB,"ru")} рублей за месяц, ${Ne(o.monthlyCredits,"ru")} ИИ-кредитов за расчётный месяц на аккаунт.`).join(" ")+" Лимиты публикаций одинаковы для всех платных тарифов и приведены ниже в условиях Pro. На Lite и Max распространяются те же общие условия продления, отмены, возврата первой покупки и окончания доступа, что и на Pro. При сбое услуги возврат за оплаченный месяц определяется стоимостью выбранного тарифа: 250, 500 или 1 000 рублей соответственно. Отдельные платные ИИ-подписки и автоматическая оплата превышения лимита в эти тарифы не входят. Доступность покупки через конкретный канал показывается отдельно; перечень тарифов на сайте сам по себе не означает доступность всех тарифов в App Store."},{title:"ИИ-функции платных тарифов",text:"В каждый платный тариф входит указанный выше общий месячный лимит ИИ-кредитов для поддерживаемых ИИ-функций Ada Studio. Лимит общий для клиентов и устройств пользователя. Доступные инструменты и расход кредитов отображаются в Studio; объём результата зависит от выбранной операции. ИИ-кредиты являются внутренней единицей учёта использования сервиса, а не денежными средствами."},...i.terms.sections]},i[e]??i.privacy}const be=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function ln(e,t){return`<nav class="commercial-legal-links" aria-label="${a("Legal information",t)}">${[["/legal/offer","Public offer"],["/legal/privacy","Privacy Policy"],["/legal/details","Business details"],["/legal/terms","Terms of Use"]].map(([n,i])=>`<a href="${be(e(n))}">${a(i,t)}</a>`).join("")}</nav>`}function Wi(e,t){const n=s=>a(s,t),i=s=>`<ul class="pricing-features">${s.map(r=>`<li><span aria-hidden="true">✓</span>${n(r)}</li>`).join("")}</ul>`,o=Je.map(s=>`${s.name} — ${Ne(s.priceRUB,t)} ₽`).join(", "),l=[["What am I paying for?","Ada Engine is free and open source. Lite, Pro and Max are subscriptions to Ada Cloud services with different monthly AI credit allowances. Publishing limits are the same across all paid plans. Your games and assets remain yours."],["How does billing work?",`${o}. ${n("Prices are per month, with no trial period. Automatic renewal requires your consent. The total, billing period and next charge date are shown before payment.")}`],["Can I cancel my subscription?","You can turn off renewal and keep your paid plan until the end of the paid period. For subscriptions purchased in the App Store, manage renewal through Apple. For web subscriptions, contact support@adaengine.org."],["How do refunds work?","You may request a full refund of your first paid Cloud subscription within seven days if you have not published builds. This extra guarantee does not limit your statutory rights. Contact support@adaengine.org with your account and purchase ID; never send card details."],["What happens when I reach a limit?","There are no automatic overage charges. Publishing traffic pauses when the monthly allowance runs out. Publication time limits continue to run."]];return`<main class="page-shell commercial-page pricing-page">
    <div class="container content-restriction">
      <header class="pricing-hero">
        <p class="commercial-eyebrow">${n("Ada Cloud · Pricing")}</p>
        <h1>${n("Create for free.")}<br><span>${n("Go further with Cloud.")}</span></h1>
        <p class="commercial-lead">${n("The engine is free and open source. Choose a Cloud plan to share playable builds and use Cloud AI in Ada Studio.")}</p>
        <span class="pricing-period">${n("Monthly billing · Prices in RUB")}</span>
      </header>
      <div class="pricing-grid">
        <section class="pricing-card pricing-card-free" aria-labelledby="free-title">
          <h2 id="free-title">Free</h2>
          <p class="pricing-description">${n("Everything you need to start making your game.")}</p>
          <p class="pricing-price">0 ₽ <span>${n("forever")}</span></p>
          <p class="pricing-caption">${n("No subscription required")}</p>
          <a class="pricing-action" href="${be(e("/download"))}">${n("Download Ada")}</a>
          ${i(["Free and open-source Ada Engine","Create games locally with Ada tools","An Ada account and supported editor settings sync","Your games, code and assets remain yours"])}
        </section>
        ${Je.map(s=>`<section class="pricing-card pricing-card-${s.id}" aria-labelledby="${s.id}-title" data-plan="${s.id}">
          <h2 id="${s.id}-title">${s.name}</h2>
          <p class="pricing-description">${n(s.description)}</p>
          <p class="pricing-price">${Ne(s.priceRUB,t)} ₽ <span>${n("/ month")}</span></p>
          <p class="pricing-caption">${n("One account · Monthly subscription")}</p>
          <div class="pricing-credit"><strong>${Ne(s.monthlyCredits,t)}</strong><span>${n("AI credits each month")}<small>${n("Shared across your Studio clients and devices")}</small></span></div>
          <a class="pricing-action${s.id==="pro"?" pricing-action-primary":""}" href="mailto:support@adaengine.org">${n(s.action)}</a>
          ${i(["Everything in Free","Cloud AI within your monthly credit allowance; available tools are shown in Studio","Web build publishing with the limits below"])}
        </section>`).join("")}
      </div>
      <p class="pricing-availability pricing-payment-status">${n("Web payments are being connected. No online purchase is available yet.")}</p>
      <section class="pricing-publishing" aria-labelledby="publishing-title"><div><p class="commercial-eyebrow">${n("Lite · Pro · Max")}</p><h2 id="publishing-title">${n("Publishing included in every paid plan")}</h2><p>${n("Choose your AI allowance. The same publishing limits apply to Lite, Pro and Max.")}</p></div>${i(["One active web build per account","Up to 5 upload attempts per rolling 24 hours","Up to 300 MB per ZIP; 600 MB and 5,000 files unpacked","10 GB of publishing traffic per billing month","48-hour unlisted links or 96-hour public playtests"])}</section>
      <section class="pricing-included" aria-labelledby="pricing-ownership"><span aria-hidden="true">↗</span><div><h2 id="pricing-ownership">${n("Your work stays yours.")}</h2><p>${n("Publishing with Ada Cloud does not transfer ownership of your games, libraries or assets. Third-party licenses still apply.")}</p></div><a href="${be(e("/legal/offer"))}">${n("Read the public offer")} ↗</a></section>
      <section class="pricing-faq" aria-labelledby="pricing-questions"><h2 id="pricing-questions">${n("A few things to know")}</h2><div>${l.map(([s,r])=>`<details><summary>${n(s)}</summary><p>${n(r)}</p></details>`).join("")}</div></section>
      <div class="commercial-contact"><p>${n("Questions about billing or your account?")} <a href="mailto:support@adaengine.org">support@adaengine.org</a></p>${ln(e,t)}</div>
    </div>
  </main>`}function qi(e,t,n){const i=rn(e,Oe);return`<main class="page-shell commercial-page legal-page"><div class="container content-restriction">
    <header class="legal-hero"><a class="commercial-eyebrow" href="${be(t("/pricing"))}">← ${a("Pricing",n)}</a><h1 lang="ru">${be(i.title)}</h1>${n==="en"?'<p class="commercial-lead">These documents are provided in Russian for services offered in Russia.</p>':""}</header>
    ${ln(t,n)}
    <article class="public-legal-document" lang="ru">${i.sections.map(o=>`<section><h2>${be(o.title)}</h2><p>${be(o.text).replace(/\b(?:support|vp)@adaengine\.org\b/g,l=>`<a href="mailto:${l}">${l}</a>`)}</p></section>`).join("")}</article>
    <div class="commercial-contact"><a href="mailto:support@adaengine.org">support@adaengine.org</a> · <a href="${be(t("/pricing"))}">${a("Pricing",n)}</a></div>
  </div></main>`}function zi(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function cn(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw new Error("map is read-only")}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw new Error("set is read-only")}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(t=>{const n=e[t],i=typeof n;(i==="object"||i==="function")&&!Object.isFrozen(n)&&cn(n)}),e}class Nt{constructor(t){t.data===void 0&&(t.data={}),this.data=t.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}}function dn(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function we(e,...t){const n=Object.create(null);for(const i in e)n[i]=e[i];return t.forEach(function(i){for(const o in i)n[o]=i[o]}),n}const Vi="</span>",Ot=e=>!!e.scope,Yi=(e,{prefix:t})=>{if(e.startsWith("language:"))return e.replace("language:","language-");if(e.includes(".")){const n=e.split(".");return[`${t}${n.shift()}`,...n.map((i,o)=>`${i}${"_".repeat(o+1)}`)].join(" ")}return`${t}${e}`};class Ki{constructor(t,n){this.buffer="",this.classPrefix=n.classPrefix,t.walk(this)}addText(t){this.buffer+=dn(t)}openNode(t){if(!Ot(t))return;const n=Yi(t.scope,{prefix:this.classPrefix});this.span(n)}closeNode(t){Ot(t)&&(this.buffer+=Vi)}value(){return this.buffer}span(t){this.buffer+=`<span class="${t}">`}}const Bt=(e={})=>{const t={children:[]};return Object.assign(t,e),t};class $t{constructor(){this.rootNode=Bt(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(t){this.top.children.push(t)}openNode(t){const n=Bt({scope:t});this.add(n),this.stack.push(n)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(t){return this.constructor._walk(t,this.rootNode)}static _walk(t,n){return typeof n=="string"?t.addText(n):n.children&&(t.openNode(n),n.children.forEach(i=>this._walk(t,i)),t.closeNode(n)),t}static _collapse(t){typeof t!="string"&&t.children&&(t.children.every(n=>typeof n=="string")?t.children=[t.children.join("")]:t.children.forEach(n=>{$t._collapse(n)}))}}class Zi extends $t{constructor(t){super(),this.options=t}addText(t){t!==""&&this.add(t)}startScope(t){this.openNode(t)}endScope(){this.closeNode()}__addSublanguage(t,n){const i=t.root;n&&(i.scope=`language:${n}`),this.add(i)}toHTML(){return new Ki(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}}function Be(e){return e?typeof e=="string"?e:e.source:null}function un(e){return Ce("(?=",e,")")}function Xi(e){return Ce("(?:",e,")*")}function Ji(e){return Ce("(?:",e,")?")}function Ce(...e){return e.map(n=>Be(n)).join("")}function Qi(e){const t=e[e.length-1];return typeof t=="object"&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function It(...e){return"("+(Qi(e).capture?"":"?:")+e.map(i=>Be(i)).join("|")+")"}function pn(e){return new RegExp(e.toString()+"|").exec("").length-1}function es(e,t){const n=e&&e.exec(t);return n&&n.index===0}const ts=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function Tt(e,{joinWith:t}){let n=0;return e.map(i=>{n+=1;const o=n;let l=Be(i),s="";for(;l.length>0;){const r=ts.exec(l);if(!r){s+=l;break}s+=l.substring(0,r.index),l=l.substring(r.index+r[0].length),r[0][0]==="\\"&&r[1]?s+="\\"+String(Number(r[1])+o):(s+=r[0],r[0]==="("&&n++)}return s}).map(i=>`(${i})`).join(t)}const ns=/\b\B/,hn="[a-zA-Z]\\w*",Pt="[a-zA-Z_]\\w*",mn="\\b\\d+(\\.\\d+)?",gn="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",fn="\\b(0b[01]+)",as="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",is=(e={})=>{const t=/^#![ ]*\//;return e.binary&&(e.begin=Ce(t,/.*\b/,e.binary,/\b.*/)),we({scope:"meta",begin:t,end:/$/,relevance:0,"on:begin":(n,i)=>{n.index!==0&&i.ignoreMatch()}},e)},Ue={begin:"\\\\[\\s\\S]",relevance:0},ss={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[Ue]},os={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[Ue]},rs={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},at=function(e,t,n={}){const i=we({scope:"comment",begin:e,end:t,contains:[]},n);i.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});const o=It("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return i.contains.push({begin:Ce(/[ ]+/,"(",o,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),i},ls=at("//","$"),cs=at("/\\*","\\*/"),ds=at("#","$"),us={scope:"number",begin:mn,relevance:0},ps={scope:"number",begin:gn,relevance:0},hs={scope:"number",begin:fn,relevance:0},ms={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[Ue,{begin:/\[/,end:/\]/,relevance:0,contains:[Ue]}]},gs={scope:"title",begin:hn,relevance:0},fs={scope:"title",begin:Pt,relevance:0},bs={begin:"\\.\\s*"+Pt,relevance:0},ys=function(e){return Object.assign(e,{"on:begin":(t,n)=>{n.data._beginMatch=t[1]},"on:end":(t,n)=>{n.data._beginMatch!==t[1]&&n.ignoreMatch()}})};var Ve=Object.freeze({__proto__:null,APOS_STRING_MODE:ss,BACKSLASH_ESCAPE:Ue,BINARY_NUMBER_MODE:hs,BINARY_NUMBER_RE:fn,COMMENT:at,C_BLOCK_COMMENT_MODE:cs,C_LINE_COMMENT_MODE:ls,C_NUMBER_MODE:ps,C_NUMBER_RE:gn,END_SAME_AS_BEGIN:ys,HASH_COMMENT_MODE:ds,IDENT_RE:hn,MATCH_NOTHING_RE:ns,METHOD_GUARD:bs,NUMBER_MODE:us,NUMBER_RE:mn,PHRASAL_WORDS_MODE:rs,QUOTE_STRING_MODE:os,REGEXP_MODE:ms,RE_STARTERS_RE:as,SHEBANG:is,TITLE_MODE:gs,UNDERSCORE_IDENT_RE:Pt,UNDERSCORE_TITLE_MODE:fs});function ws(e,t){e.input[e.index-1]==="."&&t.ignoreMatch()}function vs(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function As(e,t){t&&e.beginKeywords&&(e.begin="\\b("+e.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",e.__beforeBegin=ws,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function Ss(e,t){Array.isArray(e.illegal)&&(e.illegal=It(...e.illegal))}function Es(e,t){if(e.match){if(e.begin||e.end)throw new Error("begin & end are not supported with match");e.begin=e.match,delete e.match}}function ks(e,t){e.relevance===void 0&&(e.relevance=1)}const xs=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw new Error("beforeMatch cannot be used with starts");const n=Object.assign({},e);Object.keys(e).forEach(i=>{delete e[i]}),e.keywords=n.keywords,e.begin=Ce(n.beforeMatch,un(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},Cs=["of","and","for","in","not","or","if","then","parent","list","value"],$s="keyword";function bn(e,t,n=$s){const i=Object.create(null);return typeof e=="string"?o(n,e.split(" ")):Array.isArray(e)?o(n,e):Object.keys(e).forEach(function(l){Object.assign(i,bn(e[l],t,l))}),i;function o(l,s){t&&(s=s.map(r=>r.toLowerCase())),s.forEach(function(r){const c=r.split("|");i[c[0]]=[l,Is(c[0],c[1])]})}}function Is(e,t){return t?Number(t):Ts(e)?0:1}function Ts(e){return Cs.includes(e.toLowerCase())}const Ut={},ke=e=>{console.error(e)},Gt=(e,...t)=>{console.log(`WARN: ${e}`,...t)},Te=(e,t)=>{Ut[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),Ut[`${e}/${t}`]=!0)},Qe=new Error;function yn(e,t,{key:n}){let i=0;const o=e[n],l={},s={};for(let r=1;r<=t.length;r++)s[r+i]=o[r],l[r+i]=!0,i+=pn(t[r-1]);e[n]=s,e[n]._emit=l,e[n]._multi=!0}function Ps(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw ke("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),Qe;if(typeof e.beginScope!="object"||e.beginScope===null)throw ke("beginScope must be object"),Qe;yn(e,e.begin,{key:"beginScope"}),e.begin=Tt(e.begin,{joinWith:""})}}function Ms(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw ke("skip, excludeEnd, returnEnd not compatible with endScope: {}"),Qe;if(typeof e.endScope!="object"||e.endScope===null)throw ke("endScope must be object"),Qe;yn(e,e.end,{key:"endScope"}),e.end=Tt(e.end,{joinWith:""})}}function Ds(e){e.scope&&typeof e.scope=="object"&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function Rs(e){Ds(e),typeof e.beginScope=="string"&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope=="string"&&(e.endScope={_wrap:e.endScope}),Ps(e),Ms(e)}function _s(e){function t(s,r){return new RegExp(Be(s),"m"+(e.case_insensitive?"i":"")+(e.unicodeRegex?"u":"")+(r?"g":""))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(r,c){c.position=this.position++,this.matchIndexes[this.matchAt]=c,this.regexes.push([c,r]),this.matchAt+=pn(r)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);const r=this.regexes.map(c=>c[1]);this.matcherRe=t(Tt(r,{joinWith:"|"}),!0),this.lastIndex=0}exec(r){this.matcherRe.lastIndex=this.lastIndex;const c=this.matcherRe.exec(r);if(!c)return null;const d=c.findIndex((h,w)=>w>0&&h!==void 0),u=this.matchIndexes[d];return c.splice(0,d),Object.assign(c,u)}}class i{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(r){if(this.multiRegexes[r])return this.multiRegexes[r];const c=new n;return this.rules.slice(r).forEach(([d,u])=>c.addRule(d,u)),c.compile(),this.multiRegexes[r]=c,c}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(r,c){this.rules.push([r,c]),c.type==="begin"&&this.count++}exec(r){const c=this.getMatcher(this.regexIndex);c.lastIndex=this.lastIndex;let d=c.exec(r);if(this.resumingScanAtSamePosition()&&!(d&&d.index===this.lastIndex)){const u=this.getMatcher(0);u.lastIndex=this.lastIndex+1,d=u.exec(r)}return d&&(this.regexIndex+=d.position+1,this.regexIndex===this.count&&this.considerAll()),d}}function o(s){const r=new i;return s.contains.forEach(c=>r.addRule(c.begin,{rule:c,type:"begin"})),s.terminatorEnd&&r.addRule(s.terminatorEnd,{type:"end"}),s.illegal&&r.addRule(s.illegal,{type:"illegal"}),r}function l(s,r){const c=s;if(s.isCompiled)return c;[vs,Es,Rs,xs].forEach(u=>u(s,r)),e.compilerExtensions.forEach(u=>u(s,r)),s.__beforeBegin=null,[As,Ss,ks].forEach(u=>u(s,r)),s.isCompiled=!0;let d=null;return typeof s.keywords=="object"&&s.keywords.$pattern&&(s.keywords=Object.assign({},s.keywords),d=s.keywords.$pattern,delete s.keywords.$pattern),d=d||/\w+/,s.keywords&&(s.keywords=bn(s.keywords,e.case_insensitive)),c.keywordPatternRe=t(d,!0),r&&(s.begin||(s.begin=/\B|\b/),c.beginRe=t(c.begin),!s.end&&!s.endsWithParent&&(s.end=/\B|\b/),s.end&&(c.endRe=t(c.end)),c.terminatorEnd=Be(c.end)||"",s.endsWithParent&&r.terminatorEnd&&(c.terminatorEnd+=(s.end?"|":"")+r.terminatorEnd)),s.illegal&&(c.illegalRe=t(s.illegal)),s.contains||(s.contains=[]),s.contains=[].concat(...s.contains.map(function(u){return Ls(u==="self"?s:u)})),s.contains.forEach(function(u){l(u,c)}),s.starts&&l(s.starts,r),c.matcher=o(c),c}if(e.compilerExtensions||(e.compilerExtensions=[]),e.contains&&e.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=we(e.classNameAliases||{}),l(e)}function wn(e){return e?e.endsWithParent||wn(e.starts):!1}function Ls(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return we(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:wn(e)?we(e,{starts:e.starts?we(e.starts):null}):Object.isFrozen(e)?we(e):e}var Ns="11.11.1";class Os extends Error{constructor(t,n){super(t),this.name="HTMLInjectionError",this.html=n}}const ut=dn,Ft=we,jt=Symbol("nomatch"),Bs=7,vn=function(e){const t=Object.create(null),n=Object.create(null),i=[];let o=!0;const l="Could not find the language '{}', did you forget to load/include a language module?",s={disableAutodetect:!0,name:"Plain text",contains:[]};let r={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:Zi};function c(p){return r.noHighlightRe.test(p)}function d(p){let b=p.className+" ";b+=p.parentNode?p.parentNode.className:"";const f=r.languageDetectRe.exec(b);if(f){const C=j(f[1]);return C||(Gt(l.replace("{}",f[1])),Gt("Falling back to no-highlight mode for this block.",p)),C?f[1]:"no-highlight"}return b.split(/\s+/).find(C=>c(C)||j(C))}function u(p,b,f){let C="",P="";typeof b=="object"?(C=p,f=b.ignoreIllegals,P=b.language):(Te("10.7.0","highlight(lang, code, ...args) has been deprecated."),Te("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),P=p,C=b),f===void 0&&(f=!0);const B={code:C,language:P};re("before:highlight",B);const F=B.result?B.result:h(B.language,B.code,f);return F.code=B.code,re("after:highlight",F),F}function h(p,b,f,C){const P=Object.create(null);function B(m,y){return m.keywords[y]}function F(){if(!S.keywords){z.addText(U);return}let m=0;S.keywordPatternRe.lastIndex=0;let y=S.keywordPatternRe.exec(U),I="";for(;y;){I+=U.substring(m,y.index);const D=oe.case_insensitive?y[0].toLowerCase():y[0],Y=B(S,D);if(Y){const[he,Xn]=Y;if(z.addText(I),I="",P[D]=(P[D]||0)+1,P[D]<=Bs&&(qe+=Xn),he.startsWith("_"))I+=y[0];else{const Jn=oe.classNameAliases[he]||he;ae(y[0],Jn)}}else I+=y[0];m=S.keywordPatternRe.lastIndex,y=S.keywordPatternRe.exec(U)}I+=U.substring(m),z.addText(I)}function se(){if(U==="")return;let m=null;if(typeof S.subLanguage=="string"){if(!t[S.subLanguage]){z.addText(U);return}m=h(S.subLanguage,U,!0,We[S.subLanguage]),We[S.subLanguage]=m._top}else m=A(U,S.subLanguage.length?S.subLanguage:null);S.relevance>0&&(qe+=m.relevance),z.__addSublanguage(m._emitter,m.language)}function K(){S.subLanguage!=null?se():F(),U=""}function ae(m,y){m!==""&&(z.startScope(y),z.addText(m),z.endScope())}function $e(m,y){let I=1;const D=y.length-1;for(;I<=D;){if(!m._emit[I]){I++;continue}const Y=oe.classNameAliases[m[I]]||m[I],he=y[I];Y?ae(he,Y):(U=he,F(),U=""),I++}}function je(m,y){return m.scope&&typeof m.scope=="string"&&z.openNode(oe.classNameAliases[m.scope]||m.scope),m.beginScope&&(m.beginScope._wrap?(ae(U,oe.classNameAliases[m.beginScope._wrap]||m.beginScope._wrap),U=""):m.beginScope._multi&&($e(m.beginScope,y),U="")),S=Object.create(m,{parent:{value:S}}),S}function Re(m,y,I){let D=es(m.endRe,I);if(D){if(m["on:end"]){const Y=new Nt(m);m["on:end"](y,Y),Y.isMatchIgnored&&(D=!1)}if(D){for(;m.endsParent&&m.parent;)m=m.parent;return m}}if(m.endsWithParent)return Re(m.parent,y,I)}function st(m){return S.matcher.regexIndex===0?(U+=m[0],1):(dt=!0,0)}function ot(m){const y=m[0],I=m.rule,D=new Nt(I),Y=[I.__beforeBegin,I["on:begin"]];for(const he of Y)if(he&&(he(m,D),D.isMatchIgnored))return st(y);return I.skip?U+=y:(I.excludeBegin&&(U+=y),K(),!I.returnBegin&&!I.excludeBegin&&(U=y)),je(I,m),I.returnBegin?0:y.length}function rt(m){const y=m[0],I=b.substring(m.index),D=Re(S,m,I);if(!D)return jt;const Y=S;S.endScope&&S.endScope._wrap?(K(),ae(y,S.endScope._wrap)):S.endScope&&S.endScope._multi?(K(),$e(S.endScope,m)):Y.skip?U+=y:(Y.returnEnd||Y.excludeEnd||(U+=y),K(),Y.excludeEnd&&(U=y));do S.scope&&z.closeNode(),!S.skip&&!S.subLanguage&&(qe+=S.relevance),S=S.parent;while(S!==D.parent);return D.starts&&je(D.starts,m),Y.returnEnd?0:y.length}function lt(){const m=[];for(let y=S;y!==oe;y=y.parent)y.scope&&m.unshift(y.scope);m.forEach(y=>z.openNode(y))}let Ie={};function He(m,y){const I=y&&y[0];if(U+=m,I==null)return K(),0;if(Ie.type==="begin"&&y.type==="end"&&Ie.index===y.index&&I===""){if(U+=b.slice(y.index,y.index+1),!o){const D=new Error(`0 width match regex (${p})`);throw D.languageName=p,D.badRule=Ie.rule,D}return 1}if(Ie=y,y.type==="begin")return ot(y);if(y.type==="illegal"&&!f){const D=new Error('Illegal lexeme "'+I+'" for mode "'+(S.scope||"<unnamed>")+'"');throw D.mode=S,D}else if(y.type==="end"){const D=rt(y);if(D!==jt)return D}if(y.type==="illegal"&&I==="")return U+=`
`,1;if(ct>1e5&&ct>y.index*3)throw new Error("potential infinite loop, way more iterations than matches");return U+=I,I.length}const oe=j(p);if(!oe)throw ke(l.replace("{}",p)),new Error('Unknown language: "'+p+'"');const _=_s(oe);let fe="",S=C||_;const We={},z=new r.__emitter(r);lt();let U="",qe=0,Ee=0,ct=0,dt=!1;try{if(oe.__emitTokens)oe.__emitTokens(b,z);else{for(S.matcher.considerAll();;){ct++,dt?dt=!1:S.matcher.considerAll(),S.matcher.lastIndex=Ee;const m=S.matcher.exec(b);if(!m)break;const y=b.substring(Ee,m.index),I=He(y,m);Ee=m.index+I}He(b.substring(Ee))}return z.finalize(),fe=z.toHTML(),{language:p,value:fe,relevance:qe,illegal:!1,_emitter:z,_top:S}}catch(m){if(m.message&&m.message.includes("Illegal"))return{language:p,value:ut(b),illegal:!0,relevance:0,_illegalBy:{message:m.message,index:Ee,context:b.slice(Ee-100,Ee+100),mode:m.mode,resultSoFar:fe},_emitter:z};if(o)return{language:p,value:ut(b),illegal:!1,relevance:0,errorRaised:m,_emitter:z,_top:S};throw m}}function w(p){const b={value:ut(p),illegal:!1,relevance:0,_top:s,_emitter:new r.__emitter(r)};return b._emitter.addText(p),b}function A(p,b){b=b||r.languages||Object.keys(t);const f=w(p),C=b.filter(j).filter(ne).map(K=>h(K,p,!1));C.unshift(f);const P=C.sort((K,ae)=>{if(K.relevance!==ae.relevance)return ae.relevance-K.relevance;if(K.language&&ae.language){if(j(K.language).supersetOf===ae.language)return 1;if(j(ae.language).supersetOf===K.language)return-1}return 0}),[B,F]=P,se=B;return se.secondBest=F,se}function k(p,b,f){const C=b&&n[b]||f;p.classList.add("hljs"),p.classList.add(`language-${C}`)}function v(p){let b=null;const f=d(p);if(c(f))return;if(re("before:highlightElement",{el:p,language:f}),p.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",p);return}if(p.children.length>0&&(r.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(p)),r.throwUnescapedHTML))throw new Os("One of your code blocks includes unescaped HTML.",p.innerHTML);b=p;const C=b.textContent,P=f?u(C,{language:f,ignoreIllegals:!0}):A(C);p.innerHTML=P.value,p.dataset.highlighted="yes",k(p,f,P.language),p.result={language:P.language,re:P.relevance,relevance:P.relevance},P.secondBest&&(p.secondBest={language:P.secondBest.language,relevance:P.secondBest.relevance}),re("after:highlightElement",{el:p,result:P,text:C})}function g(p){r=Ft(r,p)}const x=()=>{G(),Te("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function $(){G(),Te("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let M=!1;function G(){function p(){G()}if(document.readyState==="loading"){M||window.addEventListener("DOMContentLoaded",p,!1),M=!0;return}document.querySelectorAll(r.cssSelector).forEach(v)}function R(p,b){let f=null;try{f=b(e)}catch(C){if(ke("Language definition for '{}' could not be registered.".replace("{}",p)),o)ke(C);else throw C;f=s}f.name||(f.name=p),t[p]=f,f.rawDefinition=b.bind(null,e),f.aliases&&O(f.aliases,{languageName:p})}function N(p){delete t[p];for(const b of Object.keys(n))n[b]===p&&delete n[b]}function ie(){return Object.keys(t)}function j(p){return p=(p||"").toLowerCase(),t[p]||t[n[p]]}function O(p,{languageName:b}){typeof p=="string"&&(p=[p]),p.forEach(f=>{n[f.toLowerCase()]=b})}function ne(p){const b=j(p);return b&&!b.disableAutodetect}function Ae(p){p["before:highlightBlock"]&&!p["before:highlightElement"]&&(p["before:highlightElement"]=b=>{p["before:highlightBlock"](Object.assign({block:b.el},b))}),p["after:highlightBlock"]&&!p["after:highlightElement"]&&(p["after:highlightElement"]=b=>{p["after:highlightBlock"](Object.assign({block:b.el},b))})}function pe(p){Ae(p),i.push(p)}function ge(p){const b=i.indexOf(p);b!==-1&&i.splice(b,1)}function re(p,b){const f=p;i.forEach(function(C){C[f]&&C[f](b)})}function Se(p){return Te("10.7.0","highlightBlock will be removed entirely in v12.0"),Te("10.7.0","Please use highlightElement now."),v(p)}Object.assign(e,{highlight:u,highlightAuto:A,highlightAll:G,highlightElement:v,highlightBlock:Se,configure:g,initHighlighting:x,initHighlightingOnLoad:$,registerLanguage:R,unregisterLanguage:N,listLanguages:ie,getLanguage:j,registerAliases:O,autoDetection:ne,inherit:Ft,addPlugin:pe,removePlugin:ge}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=Ns,e.regex={concat:Ce,lookahead:un,either:It,optional:Ji,anyNumberOfTimes:Xi};for(const p in Ve)typeof Ve[p]=="object"&&cn(Ve[p]);return Object.assign(e,Ve),e},De=vn({});De.newInstance=()=>vn({});var Us=De;De.HighlightJS=De;De.default=De;const ce=zi(Us);function Gs(e){const t=e.regex,n={},i={begin:/\$\{/,end:/\}/,contains:["self",{begin:/:-/,contains:[n]}]};Object.assign(n,{className:"variable",variants:[{begin:t.concat(/\$[\w\d#@][\w\d_]*/,"(?![\\w\\d])(?![$])")},i]});const o={className:"subst",begin:/\$\(/,end:/\)/,contains:[e.BACKSLASH_ESCAPE]},l=e.inherit(e.COMMENT(),{match:[/(^|\s)/,/#.*$/],scope:{2:"comment"}}),s={begin:/<<-?\s*(?=\w+)/,starts:{contains:[e.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,className:"string"})]}},r={className:"string",begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,n,o]};o.contains.push(r);const c={match:/\\"/},d={className:"string",begin:/'/,end:/'/},u={match:/\\'/},h={begin:/\$?\(\(/,end:/\)\)/,contains:[{begin:/\d+#[0-9a-f]+/,className:"number"},e.NUMBER_MODE,n]},w=["fish","bash","zsh","sh","csh","ksh","tcsh","dash","scsh"],A=e.SHEBANG({binary:`(${w.join("|")})`,relevance:10}),k={className:"function",begin:/\w[\w\d_]*\s*\(\s*\)\s*\{/,returnBegin:!0,contains:[e.inherit(e.TITLE_MODE,{begin:/\w[\w\d_]*/})],relevance:0},v=["if","then","else","elif","fi","time","for","while","until","in","do","done","case","esac","coproc","function","select"],g=["true","false"],x={match:/(\/[a-z._-]+)+/},$=["break","cd","continue","eval","exec","exit","export","getopts","hash","pwd","readonly","return","shift","test","times","trap","umask","unset"],M=["alias","bind","builtin","caller","command","declare","echo","enable","help","let","local","logout","mapfile","printf","read","readarray","source","sudo","type","typeset","ulimit","unalias"],G=["autoload","bg","bindkey","bye","cap","chdir","clone","comparguments","compcall","compctl","compdescribe","compfiles","compgroups","compquote","comptags","comptry","compvalues","dirs","disable","disown","echotc","echoti","emulate","fc","fg","float","functions","getcap","getln","history","integer","jobs","kill","limit","log","noglob","popd","print","pushd","pushln","rehash","sched","setcap","setopt","stat","suspend","ttyctl","unfunction","unhash","unlimit","unsetopt","vared","wait","whence","where","which","zcompile","zformat","zftp","zle","zmodload","zparseopts","zprof","zpty","zregexparse","zsocket","zstyle","ztcp"],R=["chcon","chgrp","chown","chmod","cp","dd","df","dir","dircolors","ln","ls","mkdir","mkfifo","mknod","mktemp","mv","realpath","rm","rmdir","shred","sync","touch","truncate","vdir","b2sum","base32","base64","cat","cksum","comm","csplit","cut","expand","fmt","fold","head","join","md5sum","nl","numfmt","od","paste","ptx","pr","sha1sum","sha224sum","sha256sum","sha384sum","sha512sum","shuf","sort","split","sum","tac","tail","tr","tsort","unexpand","uniq","wc","arch","basename","chroot","date","dirname","du","echo","env","expr","factor","groups","hostid","id","link","logname","nice","nohup","nproc","pathchk","pinky","printenv","printf","pwd","readlink","runcon","seq","sleep","stat","stdbuf","stty","tee","test","timeout","tty","uname","unlink","uptime","users","who","whoami","yes"];return{name:"Bash",aliases:["sh","zsh"],keywords:{$pattern:/\b[a-z][a-z0-9._-]+\b/,keyword:v,literal:g,built_in:[...$,...M,"set","shopt",...G,...R]},contains:[A,e.SHEBANG(),k,h,l,s,x,r,c,d,u,n]}}const Ht="[A-Za-z$_][0-9A-Za-z$_]*",Fs=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],js=["true","false","null","undefined","NaN","Infinity"],An=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Sn=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],En=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],Hs=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","global"],Ws=[].concat(En,An,Sn);function qs(e){const t=e.regex,n=(f,{after:C})=>{const P="</"+f[0].slice(1);return f.input.indexOf(P,C)!==-1},i=Ht,o={begin:"<>",end:"</>"},l=/<[A-Za-z0-9\\._:-]+\s*\/>/,s={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(f,C)=>{const P=f[0].length+f.index,B=f.input[P];if(B==="<"||B===","){C.ignoreMatch();return}B===">"&&(n(f,{after:P})||C.ignoreMatch());let F;const se=f.input.substring(P);if(F=se.match(/^\s*=/)){C.ignoreMatch();return}if((F=se.match(/^\s+extends\s+/))&&F.index===0){C.ignoreMatch();return}}},r={$pattern:Ht,keyword:Fs,literal:js,built_in:Ws,"variable.language":Hs},c="[0-9](_?[0-9])*",d=`\\.(${c})`,u="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",h={className:"number",variants:[{begin:`(\\b(${u})((${d})|\\.)?|(${d}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${d})\\b|\\.)?|(${d})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},w={className:"subst",begin:"\\$\\{",end:"\\}",keywords:r,contains:[]},A={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,w],subLanguage:"xml"}},k={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,w],subLanguage:"css"}},v={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,w],subLanguage:"graphql"}},g={className:"string",begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,w]},$={className:"comment",variants:[e.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:i+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},M=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,A,k,v,g,{match:/\$\d+/},h];w.contains=M.concat({begin:/\{/,end:/\}/,keywords:r,contains:["self"].concat(M)});const G=[].concat($,w.contains),R=G.concat([{begin:/(\s*)\(/,end:/\)/,keywords:r,contains:["self"].concat(G)}]),N={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,contains:R},ie={variants:[{match:[/class/,/\s+/,i,/\s+/,/extends/,/\s+/,t.concat(i,"(",t.concat(/\./,i),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,i],scope:{1:"keyword",3:"title.class"}}]},j={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...An,...Sn]}},O={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},ne={variants:[{match:[/function/,/\s+/,i,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[N],illegal:/%/},Ae={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function pe(f){return t.concat("(?!",f.join("|"),")")}const ge={match:t.concat(/\b/,pe([...En,"super","import"].map(f=>`${f}\\s*\\(`)),i,t.lookahead(/\s*\(/)),className:"title.function",relevance:0},re={begin:t.concat(/\./,t.lookahead(t.concat(i,/(?![0-9A-Za-z$_(])/))),end:i,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},Se={match:[/get|set/,/\s+/,i,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},N]},p="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+e.UNDERSCORE_IDENT_RE+")\\s*=>",b={match:[/const|var|let/,/\s+/,i,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(p)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[N]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:r,exports:{PARAMS_CONTAINS:R,CLASS_REFERENCE:j},illegal:/#(?![$_A-z])/,contains:[e.SHEBANG({label:"shebang",binary:"node",relevance:5}),O,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,A,k,v,g,$,{match:/\$\d+/},h,j,{scope:"attr",match:i+t.lookahead(":"),relevance:0},b,{begin:"("+e.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[$,e.REGEXP_MODE,{className:"function",begin:p,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,contains:R}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:o.begin,end:o.end},{match:l},{begin:s.begin,"on:begin":s.isTrulyOpeningTag,end:s.end}],subLanguage:"xml",contains:[{begin:s.begin,end:s.end,skip:!0,contains:["self"]}]}]},ne,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+e.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[N,e.inherit(e.TITLE_MODE,{begin:i,className:"title.function"})]},{match:/\.\.\./,relevance:0},re,{match:"\\$"+i,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[N]},ge,Ae,ie,Se,{match:/\$[(.]/}]}}function zs(e){const t={className:"attr",begin:/"(\\.|[^\\"\r\n])*"(?=\s*:)/,relevance:1.01},n={match:/[{}[\],:]/,className:"punctuation",relevance:0},i=["true","false","null"],o={scope:"literal",beginKeywords:i.join(" ")};return{name:"JSON",aliases:["jsonc"],keywords:{literal:i},contains:[t,n,e.QUOTE_STRING_MODE,o,e.C_NUMBER_MODE,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE],illegal:"\\S"}}function Vs(e){const t=e.regex,n={begin:/<\/?[A-Za-z_]/,end:">",subLanguage:"xml",relevance:0},i={begin:"^[-\\*]{3,}",end:"$"},o={className:"code",variants:[{begin:"(`{3,})[^`](.|\\n)*?\\1`*[ ]*"},{begin:"(~{3,})[^~](.|\\n)*?\\1~*[ ]*"},{begin:"```",end:"```+[ ]*$"},{begin:"~~~",end:"~~~+[ ]*$"},{begin:"`.+?`"},{begin:"(?=^( {4}|\\t))",contains:[{begin:"^( {4}|\\t)",end:"(\\n)$"}],relevance:0}]},l={className:"bullet",begin:"^[ 	]*([*+-]|(\\d+\\.))(?=\\s+)",end:"\\s+",excludeEnd:!0},s={begin:/^\[[^\n]+\]:/,returnBegin:!0,contains:[{className:"symbol",begin:/\[/,end:/\]/,excludeBegin:!0,excludeEnd:!0},{className:"link",begin:/:\s*/,end:/$/,excludeBegin:!0}]},r=/[A-Za-z][A-Za-z0-9+.-]*/,c={variants:[{begin:/\[.+?\]\[.*?\]/,relevance:0},{begin:/\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,relevance:2},{begin:t.concat(/\[.+?\]\(/,r,/:\/\/.*?\)/),relevance:2},{begin:/\[.+?\]\([./?&#].*?\)/,relevance:1},{begin:/\[.*?\]\(.*?\)/,relevance:0}],returnBegin:!0,contains:[{match:/\[(?=\])/},{className:"string",relevance:0,begin:"\\[",end:"\\]",excludeBegin:!0,returnEnd:!0},{className:"link",relevance:0,begin:"\\]\\(",end:"\\)",excludeBegin:!0,excludeEnd:!0},{className:"symbol",relevance:0,begin:"\\]\\[",end:"\\]",excludeBegin:!0,excludeEnd:!0}]},d={className:"strong",contains:[],variants:[{begin:/_{2}(?!\s)/,end:/_{2}/},{begin:/\*{2}(?!\s)/,end:/\*{2}/}]},u={className:"emphasis",contains:[],variants:[{begin:/\*(?![*\s])/,end:/\*/},{begin:/_(?![_\s])/,end:/_/,relevance:0}]},h=e.inherit(d,{contains:[]}),w=e.inherit(u,{contains:[]});d.contains.push(w),u.contains.push(h);let A=[n,c];return[d,u,h,w].forEach(x=>{x.contains=x.contains.concat(A)}),A=A.concat(d,u),{name:"Markdown",aliases:["md","mkdown","mkd"],contains:[{className:"section",variants:[{begin:"^#{1,6}",end:"$",contains:A},{begin:"(?=^.+?\\n[=-]{2,}$)",contains:[{begin:"^[=-]*$"},{begin:"^",end:"\\n",contains:A}]}]},n,l,d,u,{className:"quote",begin:"^>\\s+",contains:A,end:"$"},o,i,c,s,{scope:"literal",match:/&([a-zA-Z0-9]+|#[0-9]{1,7}|#[Xx][0-9a-fA-F]{1,6});/}]}}function kn(e){return e?typeof e=="string"?e:e.source:null}function _e(e){return L("(?=",e,")")}function L(...e){return e.map(n=>kn(n)).join("")}function Ys(e){const t=e[e.length-1];return typeof t=="object"&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function J(...e){return"("+(Ys(e).capture?"":"?:")+e.map(i=>kn(i)).join("|")+")"}const Mt=e=>L(/\b/,e,/\w$/.test(e)?/\b/:/\B/),Ks=["Protocol","Type"].map(Mt),Wt=["init","self"].map(Mt),Zs=["Any","Self"],pt=["actor","any","associatedtype","async","await",/as\?/,/as!/,"as","borrowing","break","case","catch","class","consume","consuming","continue","convenience","copy","default","defer","deinit","didSet","distributed","do","dynamic","each","else","enum","extension","fallthrough",/fileprivate\(set\)/,"fileprivate","final","for","func","get","guard","if","import","indirect","infix",/init\?/,/init!/,"inout",/internal\(set\)/,"internal","in","is","isolated","nonisolated","lazy","let","macro","mutating","nonmutating",/open\(set\)/,"open","operator","optional","override","package","postfix","precedencegroup","prefix",/private\(set\)/,"private","protocol",/public\(set\)/,"public","repeat","required","rethrows","return","set","some","static","struct","subscript","super","switch","throws","throw",/try\?/,/try!/,"try","typealias",/unowned\(safe\)/,/unowned\(unsafe\)/,"unowned","var","weak","where","while","willSet"],qt=["false","nil","true"],Xs=["assignment","associativity","higherThan","left","lowerThan","none","right"],Js=["#colorLiteral","#column","#dsohandle","#else","#elseif","#endif","#error","#file","#fileID","#fileLiteral","#filePath","#function","#if","#imageLiteral","#keyPath","#line","#selector","#sourceLocation","#warning"],zt=["abs","all","any","assert","assertionFailure","debugPrint","dump","fatalError","getVaList","isKnownUniquelyReferenced","max","min","numericCast","pointwiseMax","pointwiseMin","precondition","preconditionFailure","print","readLine","repeatElement","sequence","stride","swap","swift_unboxFromSwiftValueWithType","transcode","type","unsafeBitCast","unsafeDowncast","withExtendedLifetime","withUnsafeMutablePointer","withUnsafePointer","withVaList","withoutActuallyEscaping","zip"],xn=J(/[/=\-+!*%<>&|^~?]/,/[\u00A1-\u00A7]/,/[\u00A9\u00AB]/,/[\u00AC\u00AE]/,/[\u00B0\u00B1]/,/[\u00B6\u00BB\u00BF\u00D7\u00F7]/,/[\u2016-\u2017]/,/[\u2020-\u2027]/,/[\u2030-\u203E]/,/[\u2041-\u2053]/,/[\u2055-\u205E]/,/[\u2190-\u23FF]/,/[\u2500-\u2775]/,/[\u2794-\u2BFF]/,/[\u2E00-\u2E7F]/,/[\u3001-\u3003]/,/[\u3008-\u3020]/,/[\u3030]/),Cn=J(xn,/[\u0300-\u036F]/,/[\u1DC0-\u1DFF]/,/[\u20D0-\u20FF]/,/[\uFE00-\uFE0F]/,/[\uFE20-\uFE2F]/),ht=L(xn,Cn,"*"),$n=J(/[a-zA-Z_]/,/[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/,/[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/,/[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/,/[\u1E00-\u1FFF]/,/[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/,/[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/,/[\u2C00-\u2DFF\u2E80-\u2FFF]/,/[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/,/[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/,/[\uFE47-\uFEFE\uFF00-\uFFFD]/),et=J($n,/\d/,/[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/),de=L($n,et,"*"),Ye=L(/[A-Z]/,et,"*"),Qs=["attached","autoclosure",L(/convention\(/,J("swift","block","c"),/\)/),"discardableResult","dynamicCallable","dynamicMemberLookup","escaping","freestanding","frozen","GKInspectable","IBAction","IBDesignable","IBInspectable","IBOutlet","IBSegueAction","inlinable","main","nonobjc","NSApplicationMain","NSCopying","NSManaged",L(/objc\(/,de,/\)/),"objc","objcMembers","propertyWrapper","requires_stored_property_inits","resultBuilder","Sendable","testable","UIApplicationMain","unchecked","unknown","usableFromInline","warn_unqualified_access"],eo=["iOS","iOSApplicationExtension","macOS","macOSApplicationExtension","macCatalyst","macCatalystApplicationExtension","watchOS","watchOSApplicationExtension","tvOS","tvOSApplicationExtension","swift"];function to(e){const t={match:/\s+/,relevance:0},n=e.COMMENT("/\\*","\\*/",{contains:["self"]}),i=[e.C_LINE_COMMENT_MODE,n],o={match:[/\./,J(...Ks,...Wt)],className:{2:"keyword"}},l={match:L(/\./,J(...pt)),relevance:0},s=pt.filter(_=>typeof _=="string").concat(["_|0"]),r=pt.filter(_=>typeof _!="string").concat(Zs).map(Mt),c={variants:[{className:"keyword",match:J(...r,...Wt)}]},d={$pattern:J(/\b\w+/,/#\w+/),keyword:s.concat(Js),literal:qt},u=[o,l,c],h={match:L(/\./,J(...zt)),relevance:0},w={className:"built_in",match:L(/\b/,J(...zt),/(?=\()/)},A=[h,w],k={match:/->/,relevance:0},v={className:"operator",relevance:0,variants:[{match:ht},{match:`\\.(\\.|${Cn})+`}]},g=[k,v],x="([0-9]_*)+",$="([0-9a-fA-F]_*)+",M={className:"number",relevance:0,variants:[{match:`\\b(${x})(\\.(${x}))?([eE][+-]?(${x}))?\\b`},{match:`\\b0x(${$})(\\.(${$}))?([pP][+-]?(${x}))?\\b`},{match:/\b0o([0-7]_*)+\b/},{match:/\b0b([01]_*)+\b/}]},G=(_="")=>({className:"subst",variants:[{match:L(/\\/,_,/[0\\tnr"']/)},{match:L(/\\/,_,/u\{[0-9a-fA-F]{1,8}\}/)}]}),R=(_="")=>({className:"subst",match:L(/\\/,_,/[\t ]*(?:[\r\n]|\r\n)/)}),N=(_="")=>({className:"subst",label:"interpol",begin:L(/\\/,_,/\(/),end:/\)/}),ie=(_="")=>({begin:L(_,/"""/),end:L(/"""/,_),contains:[G(_),R(_),N(_)]}),j=(_="")=>({begin:L(_,/"/),end:L(/"/,_),contains:[G(_),N(_)]}),O={className:"string",variants:[ie(),ie("#"),ie("##"),ie("###"),j(),j("#"),j("##"),j("###")]},ne=[e.BACKSLASH_ESCAPE,{begin:/\[/,end:/\]/,relevance:0,contains:[e.BACKSLASH_ESCAPE]}],Ae={begin:/\/[^\s](?=[^/\n]*\/)/,end:/\//,contains:ne},pe=_=>{const fe=L(_,/\//),S=L(/\//,_);return{begin:fe,end:S,contains:[...ne,{scope:"comment",begin:`#(?!.*${S})`,end:/$/}]}},ge={scope:"regexp",variants:[pe("###"),pe("##"),pe("#"),Ae]},re={match:L(/`/,de,/`/)},Se={className:"variable",match:/\$\d+/},p={className:"variable",match:`\\$${et}+`},b=[re,Se,p],f={match:/(@|#(un)?)available/,scope:"keyword",starts:{contains:[{begin:/\(/,end:/\)/,keywords:eo,contains:[...g,M,O]}]}},C={scope:"keyword",match:L(/@/,J(...Qs),_e(J(/\(/,/\s+/)))},P={scope:"meta",match:L(/@/,de)},B=[f,C,P],F={match:_e(/\b[A-Z]/),relevance:0,contains:[{className:"type",match:L(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/,et,"+")},{className:"type",match:Ye,relevance:0},{match:/[?!]+/,relevance:0},{match:/\.\.\./,relevance:0},{match:L(/\s+&\s+/,_e(Ye)),relevance:0}]},se={begin:/</,end:/>/,keywords:d,contains:[...i,...u,...B,k,F]};F.contains.push(se);const K={match:L(de,/\s*:/),keywords:"_|0",relevance:0},ae={begin:/\(/,end:/\)/,relevance:0,keywords:d,contains:["self",K,...i,ge,...u,...A,...g,M,O,...b,...B,F]},$e={begin:/</,end:/>/,keywords:"repeat each",contains:[...i,F]},je={begin:J(_e(L(de,/\s*:/)),_e(L(de,/\s+/,de,/\s*:/))),end:/:/,relevance:0,contains:[{className:"keyword",match:/\b_\b/},{className:"params",match:de}]},Re={begin:/\(/,end:/\)/,keywords:d,contains:[je,...i,...u,...g,M,O,...B,F,ae],endsParent:!0,illegal:/["']/},st={match:[/(func|macro)/,/\s+/,J(re.match,de,ht)],className:{1:"keyword",3:"title.function"},contains:[$e,Re,t],illegal:[/\[/,/%/]},ot={match:[/\b(?:subscript|init[?!]?)/,/\s*(?=[<(])/],className:{1:"keyword"},contains:[$e,Re,t],illegal:/\[|%/},rt={match:[/operator/,/\s+/,ht],className:{1:"keyword",3:"title"}},lt={begin:[/precedencegroup/,/\s+/,Ye],className:{1:"keyword",3:"title"},contains:[F],keywords:[...Xs,...qt],end:/}/},Ie={match:[/class\b/,/\s+/,/func\b/,/\s+/,/\b[A-Za-z_][A-Za-z0-9_]*\b/],scope:{1:"keyword",3:"keyword",5:"title.function"}},He={match:[/class\b/,/\s+/,/var\b/],scope:{1:"keyword",3:"keyword"}},oe={begin:[/(struct|protocol|class|extension|enum|actor)/,/\s+/,de,/\s*/],beginScope:{1:"keyword",3:"title.class"},keywords:d,contains:[$e,...u,{begin:/:/,end:/\{/,keywords:d,contains:[{scope:"title.class.inherited",match:Ye},...u],relevance:0}]};for(const _ of O.variants){const fe=_.contains.find(We=>We.label==="interpol");fe.keywords=d;const S=[...u,...A,...g,M,O,...b];fe.contains=[...S,{begin:/\(/,end:/\)/,contains:["self",...S]}]}return{name:"Swift",keywords:d,contains:[...i,st,ot,Ie,He,oe,rt,lt,{beginKeywords:"import",end:/$/,contains:[...i],relevance:0},ge,...u,...A,...g,M,O,...b,...B,F,ae]}}const tt="[A-Za-z$_][0-9A-Za-z$_]*",In=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],Tn=["true","false","null","undefined","NaN","Infinity"],Pn=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Mn=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],Dn=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],Rn=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","global"],_n=[].concat(Dn,Pn,Mn);function no(e){const t=e.regex,n=(f,{after:C})=>{const P="</"+f[0].slice(1);return f.input.indexOf(P,C)!==-1},i=tt,o={begin:"<>",end:"</>"},l=/<[A-Za-z0-9\\._:-]+\s*\/>/,s={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(f,C)=>{const P=f[0].length+f.index,B=f.input[P];if(B==="<"||B===","){C.ignoreMatch();return}B===">"&&(n(f,{after:P})||C.ignoreMatch());let F;const se=f.input.substring(P);if(F=se.match(/^\s*=/)){C.ignoreMatch();return}if((F=se.match(/^\s+extends\s+/))&&F.index===0){C.ignoreMatch();return}}},r={$pattern:tt,keyword:In,literal:Tn,built_in:_n,"variable.language":Rn},c="[0-9](_?[0-9])*",d=`\\.(${c})`,u="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",h={className:"number",variants:[{begin:`(\\b(${u})((${d})|\\.)?|(${d}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${d})\\b|\\.)?|(${d})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},w={className:"subst",begin:"\\$\\{",end:"\\}",keywords:r,contains:[]},A={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,w],subLanguage:"xml"}},k={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,w],subLanguage:"css"}},v={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,w],subLanguage:"graphql"}},g={className:"string",begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,w]},$={className:"comment",variants:[e.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:i+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},M=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,A,k,v,g,{match:/\$\d+/},h];w.contains=M.concat({begin:/\{/,end:/\}/,keywords:r,contains:["self"].concat(M)});const G=[].concat($,w.contains),R=G.concat([{begin:/(\s*)\(/,end:/\)/,keywords:r,contains:["self"].concat(G)}]),N={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,contains:R},ie={variants:[{match:[/class/,/\s+/,i,/\s+/,/extends/,/\s+/,t.concat(i,"(",t.concat(/\./,i),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,i],scope:{1:"keyword",3:"title.class"}}]},j={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...Pn,...Mn]}},O={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},ne={variants:[{match:[/function/,/\s+/,i,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[N],illegal:/%/},Ae={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function pe(f){return t.concat("(?!",f.join("|"),")")}const ge={match:t.concat(/\b/,pe([...Dn,"super","import"].map(f=>`${f}\\s*\\(`)),i,t.lookahead(/\s*\(/)),className:"title.function",relevance:0},re={begin:t.concat(/\./,t.lookahead(t.concat(i,/(?![0-9A-Za-z$_(])/))),end:i,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},Se={match:[/get|set/,/\s+/,i,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},N]},p="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+e.UNDERSCORE_IDENT_RE+")\\s*=>",b={match:[/const|var|let/,/\s+/,i,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(p)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[N]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:r,exports:{PARAMS_CONTAINS:R,CLASS_REFERENCE:j},illegal:/#(?![$_A-z])/,contains:[e.SHEBANG({label:"shebang",binary:"node",relevance:5}),O,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,A,k,v,g,$,{match:/\$\d+/},h,j,{scope:"attr",match:i+t.lookahead(":"),relevance:0},b,{begin:"("+e.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[$,e.REGEXP_MODE,{className:"function",begin:p,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,contains:R}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:o.begin,end:o.end},{match:l},{begin:s.begin,"on:begin":s.isTrulyOpeningTag,end:s.end}],subLanguage:"xml",contains:[{begin:s.begin,end:s.end,skip:!0,contains:["self"]}]}]},ne,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+e.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[N,e.inherit(e.TITLE_MODE,{begin:i,className:"title.function"})]},{match:/\.\.\./,relevance:0},re,{match:"\\$"+i,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[N]},ge,Ae,ie,Se,{match:/\$[(.]/}]}}function ao(e){const t=e.regex,n=no(e),i=tt,o=["any","void","number","boolean","string","object","never","symbol","bigint","unknown"],l={begin:[/namespace/,/\s+/,e.IDENT_RE],beginScope:{1:"keyword",3:"title.class"}},s={beginKeywords:"interface",end:/\{/,excludeEnd:!0,keywords:{keyword:"interface extends",built_in:o},contains:[n.exports.CLASS_REFERENCE]},r={className:"meta",relevance:10,begin:/^\s*['"]use strict['"]/},c=["type","interface","public","private","protected","implements","declare","abstract","readonly","enum","override","satisfies"],d={$pattern:tt,keyword:In.concat(c),literal:Tn,built_in:_n.concat(o),"variable.language":Rn},u={className:"meta",begin:"@"+i},h=(v,g,x)=>{const $=v.contains.findIndex(M=>M.label===g);if($===-1)throw new Error("can not find mode to replace");v.contains.splice($,1,x)};Object.assign(n.keywords,d),n.exports.PARAMS_CONTAINS.push(u);const w=n.contains.find(v=>v.scope==="attr"),A=Object.assign({},w,{match:t.concat(i,t.lookahead(/\s*\?:/))});n.exports.PARAMS_CONTAINS.push([n.exports.CLASS_REFERENCE,w,A]),n.contains=n.contains.concat([u,l,s,A]),h(n,"shebang",e.SHEBANG()),h(n,"use_strict",r);const k=n.contains.find(v=>v.label==="func.def");return k.relevance=0,Object.assign(n,{name:"TypeScript",aliases:["ts","tsx","mts","cts"]}),n}function io(e){const t=e.regex,n=t.concat(/[\p{L}_]/u,t.optional(/[\p{L}0-9_.-]*:/u),/[\p{L}0-9_.-]*/u),i=/[\p{L}0-9._:-]+/u,o={className:"symbol",begin:/&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/},l={begin:/\s/,contains:[{className:"keyword",begin:/#?[a-z_][a-z1-9_-]+/,illegal:/\n/}]},s=e.inherit(l,{begin:/\(/,end:/\)/}),r=e.inherit(e.APOS_STRING_MODE,{className:"string"}),c=e.inherit(e.QUOTE_STRING_MODE,{className:"string"}),d={endsWithParent:!0,illegal:/</,relevance:0,contains:[{className:"attr",begin:i,relevance:0},{begin:/=\s*/,relevance:0,contains:[{className:"string",endsParent:!0,variants:[{begin:/"/,end:/"/,contains:[o]},{begin:/'/,end:/'/,contains:[o]},{begin:/[^\s"'=<>`]+/}]}]}]};return{name:"HTML, XML",aliases:["html","xhtml","rss","atom","xjb","xsd","xsl","plist","wsf","svg"],case_insensitive:!0,unicodeRegex:!0,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,relevance:10,contains:[l,c,r,s,{begin:/\[/,end:/\]/,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,contains:[l,s,c,r]}]}]},e.COMMENT(/<!--/,/-->/,{relevance:10}),{begin:/<!\[CDATA\[/,end:/\]\]>/,relevance:10},o,{className:"meta",end:/\?>/,variants:[{begin:/<\?xml/,relevance:10,contains:[c]},{begin:/<\?[a-z][a-z0-9]+/}]},{className:"tag",begin:/<style(?=\s|>)/,end:/>/,keywords:{name:"style"},contains:[d],starts:{end:/<\/style>/,returnEnd:!0,subLanguage:["css","xml"]}},{className:"tag",begin:/<script(?=\s|>)/,end:/>/,keywords:{name:"script"},contains:[d],starts:{end:/<\/script>/,returnEnd:!0,subLanguage:["javascript","handlebars","xml"]}},{className:"tag",begin:/<>|<\/>/},{className:"tag",begin:t.concat(/</,t.lookahead(t.concat(n,t.either(/\/>/,/>/,/\s/)))),end:/\/?>/,contains:[{className:"name",begin:n,relevance:0,starts:d}]},{className:"tag",begin:t.concat(/<\//,t.lookahead(t.concat(n,/>/))),contains:[{className:"name",begin:n,relevance:0},{begin:/>/,relevance:0,endsParent:!0}]}]}}function so(e){const t="true false yes no null",n="[\\w#;/?:@&=+$,.~*'()[\\]]+",i={className:"attr",variants:[{begin:/[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/},{begin:/"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/},{begin:/'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/}]},o={className:"template-variable",variants:[{begin:/\{\{/,end:/\}\}/},{begin:/%\{/,end:/\}/}]},l={className:"string",relevance:0,begin:/'/,end:/'/,contains:[{match:/''/,scope:"char.escape",relevance:0}]},s={className:"string",relevance:0,variants:[{begin:/"/,end:/"/},{begin:/\S+/}],contains:[e.BACKSLASH_ESCAPE,o]},r=e.inherit(s,{variants:[{begin:/'/,end:/'/,contains:[{begin:/''/,relevance:0}]},{begin:/"/,end:/"/},{begin:/[^\s,{}[\]]+/}]}),w={className:"number",begin:"\\b"+"[0-9]{4}(-[0-9][0-9]){0,2}"+"([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?"+"(\\.[0-9]*)?"+"([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?"+"\\b"},A={end:",",endsWithParent:!0,excludeEnd:!0,keywords:t,relevance:0},k={begin:/\{/,end:/\}/,contains:[A],illegal:"\\n",relevance:0},v={begin:"\\[",end:"\\]",contains:[A],illegal:"\\n",relevance:0},g=[i,{className:"meta",begin:"^---\\s*$",relevance:10},{className:"string",begin:"[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"},{begin:"<%[%=-]?",end:"[%-]?%>",subLanguage:"ruby",excludeBegin:!0,excludeEnd:!0,relevance:0},{className:"type",begin:"!\\w+!"+n},{className:"type",begin:"!<"+n+">"},{className:"type",begin:"!"+n},{className:"type",begin:"!!"+n},{className:"meta",begin:"&"+e.UNDERSCORE_IDENT_RE+"$"},{className:"meta",begin:"\\*"+e.UNDERSCORE_IDENT_RE+"$"},{className:"bullet",begin:"-(?=[ ]|$)",relevance:0},e.HASH_COMMENT_MODE,{beginKeywords:t,keywords:{literal:t}},w,{className:"number",begin:e.C_NUMBER_RE+"\\b",relevance:0},k,v,l,s],x=[...g];return x.pop(),x.push(r),A.contains=x,{name:"YAML",case_insensitive:!0,aliases:["yml"],contains:g}}ce.registerLanguage("bash",Gs);ce.registerLanguage("adascript",e=>({name:"AdaScript",keywords:{keyword:"var const func class struct enum import from if else for in while repeat switch case default break continue return async await",literal:"true false null",type:"Any Bool Int Float String List Map Range"},contains:[e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,{scope:"meta",begin:/@[A-Za-z_]\w*/},{scope:"property",begin:/\.[A-Za-z_]\w*/},e.C_NUMBER_MODE]}));ce.registerLanguage("javascript",qs);ce.registerLanguage("json",zs);ce.registerLanguage("markdown",Vs);ce.registerLanguage("swift",e=>{const t=to(e);return t.contains=[{scope:"property",begin:/\.[A-Za-z_]\w*/},...t.contains??[]],t});ce.registerLanguage("typescript",ao);ce.registerLanguage("xml",io);ce.registerLanguage("yaml",so);const oo={ada:"adascript",html:"xml",js:"javascript",md:"markdown",sh:"bash",shell:"bash",ts:"typescript",txt:"plaintext",yml:"yaml"};function Ln(e){const t=e.trim().toLowerCase();return oo[t]??t}function Nn(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function On(e){const t=Ln(e);return t?`language-${Nn(t)}`:"language-plaintext"}function Bn(e,t){const n=Ln(t);return!n||n==="plaintext"||!ce.getLanguage(n)?Nn(e):ce.highlight(e,{language:n,ignoreIllegals:!0}).value}function ro(e,t){const n=e.replace(/\r\n?/g,`
`).split(`
`);return n.length>1&&n[n.length-1]===""&&n.pop(),n.map((i,o)=>`<span class="code-line"><span class="code-line-number" aria-hidden="true">${o+1}</span><span class="code-line-content">${Bn(i,t)}</span></span>`).join("")}const lo=`---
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
`,co=`---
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
`,uo=`---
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
`,po=[{name:"Vladislav Prusakov",description:"AdaEngine Founder, iOS Engineer",username:"SpectralDragon",avatar:"authors/spectraldragon.jpg",socials:[{username:"SpectralDragon",social:"github"},{username:"SpectralDragon_",social:"twitter"}]}],ho={},mo=po,go=ho?Object.assign({"./content/articles/introducing-adaengine-0-1-0.md":lo,"./content/articles/introducing-adaengine-1-0-0.md":co,"./content/articles/introducing-adaengine-1-1-0.md":uo}):{};function fo(e){const t=e.replace(/\r\n/g,`
`);if(!t.startsWith(`---
`))return{frontmatter:{},body:t.trim()};const n=t.indexOf(`
---
`,4);if(n===-1)return{frontmatter:{},body:t.trim()};const i=t.slice(4,n),o=t.slice(n+5).trim(),l={};let s=null;for(const r of i.split(`
`)){const c=r.trim();if(!c){s=null;continue}if(c.startsWith("- ")&&s){const w=l[s],A=Vt(c.slice(2).trim()),k=Array.isArray(w)?w:[];k.push(A),l[s]=k;continue}const d=r.indexOf(":");if(d===-1){s=null;continue}const u=r.slice(0,d).trim(),h=r.slice(d+1).trim();if(!h){l[u]=[],s=u;continue}l[u]=Vt(h),s=null}return{frontmatter:l,body:o}}function Vt(e){return e.startsWith("[")&&e.endsWith("]")?e.slice(1,-1).split(",").map(t=>t.trim().replace(/^['"]|['"]$/g,"")).filter(Boolean):e==="true"?!0:e==="false"?!1:e.replace(/^['"]|['"]$/g,"")}function W(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ke(e){return/^(https?:|data:|blob:|\/)/.test(e)?e:`${"/".endsWith("/")?"/":"//"}${e.replace(/^\/+/,"")}`}function Un(e){return/^https?:\/\//.test(e)}function mt(e){return e.trim().replace(/^@/,"").toLowerCase()}function bo(e){var n;if(typeof e.url=="string")return e.url;if(typeof e.profileUrl=="string")return e.profileUrl;const t=(n=e.socials)==null?void 0:n.find(i=>i.social==="github");if(typeof(t==null?void 0:t.url)=="string")return t.url;if(typeof(t==null?void 0:t.username)=="string")return`https://github.com/${t.username.replace(/^@/,"")}`;if(typeof e.username=="string")return`https://github.com/${e.username.replace(/^@/,"")}`}function yo(e,t){if(typeof e!="string"||!e.trim())throw new Error(`Invalid article author in ${t}`);const n=mt(e),i=mo.find(o=>mt(o.username??o.name)===n||mt(o.name)===n);return i?{name:i.name,url:bo(i),avatar:typeof i.avatar=="string"?i.avatar:void 0}:Un(e)?{name:e,url:e}:{name:e}}function wo(e,t){if(!/^(https?:\/\/|\/|\.\/|\.\.\/|[A-Za-z0-9/_-])/.test(t))return Pe(e);const n=W(t),i=Un(t)?' target="_blank" rel="noreferrer"':"";return`<a href="${n}"${i}>${Pe(e)}</a>`}function Pe(e){return W(e).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+)\*/g,"<em>$1</em>")}function vo(e,t){let n=0;for(let i=t;i<e.length;i+=1){const o=e[i];if(o==="("){n+=1;continue}if(o===")"){if(n===0)return i;n-=1}}return-1}function ue(e){let t="",n=0;for(;n<e.length;){const i=e.indexOf("[",n);if(i===-1){t+=Pe(e.slice(n));break}const o=e.indexOf("]",i+1);if(o===-1||e[o+1]!=="("){t+=Pe(e.slice(n,i+1)),n=i+1;continue}const l=o+2,s=vo(e,l);if(s===-1){t+=Pe(e.slice(n,i+1)),n=i+1;continue}t+=Pe(e.slice(n,i)),t+=wo(e.slice(i+1,o),e.slice(l,s)),n=s+1}return t}function Ao(e){const t=e.toLowerCase();return{ada:"AdaScript",adascript:"AdaScript",js:"JavaScript",javascript:"JavaScript",json:"JSON",md:"Markdown",markdown:"Markdown",sh:"Shell",shell:"Shell",swift:"Swift",ts:"TypeScript",typescript:"TypeScript",yaml:"YAML",yml:"YAML"}[t]??(e?e[0].toUpperCase()+e.slice(1):"Code")}function So(e){var o;const t=e.match(/(?:^|\s)(?:title|filename)=["']([^"']+)["']/),n=((o=e.split(/\s+/)[0])==null?void 0:o.replace(/[^\w#+-]/g,""))??"",i=(t==null?void 0:t[1])??e.replace(n,"").trim().replace(/^["']|["']$/g,"");return{language:n,title:i}}function Eo(e,t,n){const i=Ao(t);return`
    <figure class="article-code-block">
      <figcaption>
        <span>${W(n)}</span>
        <span>${W(i)}</span>
      </figcaption>
      <pre><code class="${On(t)}">${Bn(e,t)}</code></pre>
    </figure>
  `}function ko(e){const t=e.match(/^::compare\[([^\]]+)\]\(([^\s)]+)\s+([^\s)]+)\s+"([^"]+)"\s+"([^"]+)"\)$/);if(t){const[,A,k,v,g,x]=t;return`
      <figure class="article-media article-comparison" data-article-comparison>
        <div class="article-comparison-frame" style="--comparison-position:50%">
          <img src="${W(Ke(v))}" alt="${W(x)}" loading="lazy" />
          <img class="article-comparison-before" src="${W(Ke(k))}" alt="${W(g)}" loading="lazy" />
          <span class="article-comparison-label article-comparison-label-before">${W(g)}</span>
          <span class="article-comparison-label article-comparison-label-after">${W(x)}</span>
        </div>
        <input type="range" min="0" max="100" value="50" aria-label="${W(A)}" aria-valuetext="50% ${W(g)}" data-article-comparison-range data-before-label="${W(g)}" />
        <figcaption>${ue(A)}</figcaption>
      </figure>
    `}const n=e.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/),i=e.match(/^::video\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?(?:\s+poster="([^"]+)")?\)$/),o=n??i;if(!o)return null;const[,l,s,r,c]=o,d=Ke(s),u=r||l,h=!!i||/\.(mp4|webm|ogg|mov)$/i.test(s),w=h?`<video controls playsinline preload="metadata"${c?` poster="${W(Ke(c))}"`:""} src="${W(d)}">${W(l)}</video>`:`<img src="${W(d)}" alt="${W(l)}" loading="lazy" role="button" tabindex="0" aria-label="Open image fullscreen" data-article-lightbox-image />`;return`
    <figure class="article-media ${h?"article-media-video":"article-media-image"}">
      ${w}
      ${u?`<figcaption>${ue(u)}</figcaption>`:""}
    </figure>
  `}function xo(e){const t=[];let n=!1;const i=()=>{n&&(t.push("</ul>"),n=!1)};for(const o of e){const l=o.trim();if(!l){i();continue}if(l.startsWith("- ")){n||(t.push("<ul>"),n=!0),t.push(`<li>${ue(l.slice(2))}</li>`);continue}i(),t.push(`<p>${ue(l)}</p>`)}return i(),t.join(`
`)}function Co(e,t,n){const i=["note","tip","warning","danger","info"].includes(e)?e:"note";return`
    <aside class="article-callout article-callout-${i}">
      <span class="article-callout-icon" aria-hidden="true">!</span>
      <div>
        <p class="article-callout-title">${ue(t||{danger:"Important",info:"Info",note:"Note",tip:"Tip",warning:"Warning"}[i])}</p>
        ${xo(n)}
      </div>
    </aside>
  `}function Yt(e,t){const n=e.toLowerCase().replace(/`([^`]+)`/g,"$1").replace(/&[a-z]+;/gi,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"section",i=t.get(n)??0;return t.set(n,i+1),i===0?n:`${n}-${i+1}`}function $o(e){const t=e.split(`
`),n=[],i=[],o=new Map;let l=!1,s=!1,r="",c="",d=[],u=!1,h="note",w="",A=[];const k=()=>{l&&(n.push("</ul>"),l=!1)},v=()=>{s&&(n.push(Eo(d.join(`
`),r,c)),s=!1,r="",c="",d=[])},g=()=>{u&&(n.push(Co(h,w,A)),u=!1,h="note",w="",A=[])};for(const x of t){if(x.startsWith("```")){if(k(),g(),s)v();else{const R=So(x.slice(3).trim());r=R.language,c=R.title,s=!0}continue}if(s){d.push(x);continue}if(x.trim()===":::"){k(),g();continue}if(u){A.push(x);continue}const $=x.trim();if(!$){k();continue}if($.startsWith("- ")){l||(n.push("<ul>"),l=!0),n.push(`<li>${ue($.slice(2))}</li>`);continue}k();const M=$.match(/^:::(note|tip|warning|danger|info)(?:\s+(.+))?$/i);if(M){h=M[1].toLowerCase(),w=M[2]??"",A=[],u=!0;continue}const G=ko($);if(G){n.push(G);continue}if($.startsWith("### ")){const R=$.slice(4),N=Yt(R,o);i.push({id:N,title:R,level:3}),n.push(`<h3 id="${W(N)}">${ue(R)}</h3>`);continue}if($.startsWith("## ")){const R=$.slice(3),N=Yt(R,o);i.push({id:N,title:R,level:2}),n.push(`<h2 id="${W(N)}">${ue(R)}</h2>`);continue}if($.startsWith("# ")){n.push(`<h1>${ue($.slice(2))}</h1>`);continue}n.push(`<p>${ue($)}</p>`)}return k(),v(),g(),{html:n.join(`
`),toc:i}}function Gn(e){return e.replace(/^#.*$/gm,"").replace(/```[\s\S]*?```/g,"").replace(/\[([^\]]+)\]\(([^)]+)\)/g,"$1").replace(/[*`_>#-]/g,"").replace(/\s+/g," ").trim()}function Io(e){return Gn(e).slice(0,180)}function To(e){const t=Gn(e).split(" ").filter(Boolean).length;return Math.max(1,Math.ceil(t/180))}function Po(e,t){const n=e.title,i=e.slug,o=e.description,l=e.date,s=e.author,r=e.tags,c=e.image,d=e.published,u=e.draft,h=e.featured;if(typeof n!="string"||typeof i!="string"||typeof o!="string"||typeof l!="string")throw new Error(`Invalid article frontmatter in ${t}`);return{title:n,slug:i,description:o,date:l,author:yo(s,t),tags:Array.isArray(r)?r.filter(w=>typeof w=="string"):[],image:typeof c=="string"?c:void 0,published:typeof d=="boolean"?d:!0,draft:typeof u=="boolean"?u:!1,featured:typeof h=="boolean"?h:!1}}const ve=Object.entries(go).map(([e,t])=>{const{frontmatter:n,body:i}=fo(t),o=Po(n,e),l=$o(i);return{...o,excerpt:Io(i),html:l.html,readingTime:To(i),toc:l.toc}}).filter(e=>e.published&&!e.draft).sort((e,t)=>new Date(t.date).getTime()-new Date(e.date).getTime());ve.filter(e=>e.featured);function Mo(e){return ve.find(t=>t.slug===e)}const gt={schemaVersion:1,generatedAt:"",repository:"AdaEngine/AdaEngine",commit:null,demos:[]};let Kt=null;const ft=new Map;function Fn(e){return/^(https?:|data:|blob:|\/)/.test(e)?e:`${"/".endsWith("/")?"/":"//"}${e.replace(/^\/+/,"")}`}async function jn(){return Kt??(Kt=fetch(Fn("demos/manifest.json"),{headers:{Accept:"application/json"}}).then(e=>e.ok?e.json():gt).then(e=>({...gt,...e,demos:[...e.demos??[]].map(t=>({...t,title:a(t.title),description:a(t.description),tagTitle:a(t.tagTitle)})).sort((t,n)=>t.tag.localeCompare(n.tag)||t.title.localeCompare(n.title))})).catch(()=>gt)),Kt}async function Do(e){const t=Fn(e.source);return ft.set(t,ft.get(t)??fetch(t).then(n=>{if(!n.ok)throw new Error(`Failed to load ${e.source}`);return n.text()}).catch(()=>"")),ft.get(t)??""}function Ro(e,t){return e.demos.find(n=>n.slug===t)}function _o(e){const t=new Map;for(const n of e){const i=t.get(n.tag)??{tag:n.tag,title:n.tagTitle,demos:[]};i.demos.push(n),t.set(n.tag,i)}return[...t.values()]}const Me="https://adaengine.org",Le="Ada",Q=`${Me}/images/social/ada-preview-v2.png`;function Lo(e,t){return{...e,title:a(e.title,t),description:a(e.description,t),path:le(e.path,t)}}const No={learn:{title:"Learn Ada - Swift Game Engine Tutorials and Examples",description:"Learn Ada with Swift game development guides, ECS fundamentals, rendering notes, physics examples, and links to source code.",path:"/learn",image:Q,type:"website"},community:{title:"Ada Community - Swift Game Development Contributors",description:"Join the Ada community, follow development, discuss Swift game engine ideas, and contribute to the open-source project.",path:"/community",image:Q,type:"website"},donate:{title:"Support Ada - Open-Source Swift Game Engine",description:"Support Ada development through donations, code contributions, examples, bug reports, and documentation improvements.",path:"/donate",image:Q,type:"website"}};function Ge(e){if(/^https?:\/\//.test(e))return e;const t=e.startsWith("/")?e:`/${e}`;return`${Me}${t==="/"?"/":t.replace(/\/$/,"")}`}function Zt(e){if(e.name==="pricing")return{title:"Ada Cloud Pricing — Free, Lite, Pro and Max",description:`Ada Engine is free and open source. Cloud plans: ${Je.map(t=>`${t.name} ${t.priceRUB} RUB/month`).join(", ")}. Publishing is included in every paid plan.`,path:"/pricing",image:Q,type:"website"};if(e.name==="legal"){const t=rn(e.page,Oe);return{title:`${t.title} — Ada`,description:t.sections[0].text,path:`/legal/${e.page}`,image:Q,type:"website"}}return e.name==="home"?{title:"Ada - Open-Source Swift Game Engine",description:"Ada is an open-source game engine for Swift developers, with ECS, 2D and 3D rendering, physics, UI, editor tooling, and WebAssembly demos.",path:"/",image:Q,type:"website"}:e.name==="build"?{title:"Build with Ada",description:"Start a game in Playground, use the Ada Studio CLI, or download Ada Studio for your computer.",path:"/build",image:Q,type:"website"}:e.name==="download"?{title:"Download Ada — Mac, Windows, Linux and iOS",description:"Download Ada for your platform. Find desktop releases, source code and the iOS app on the App Store.",path:"/download",image:Q,type:"website"}:e.name==="studio"?{title:"Ada Studio - Game Creation on Desktop, iPad and Mobile",description:"Meet Ada Studio. Build scenes, write Swift and AdaScript, and work with an AI agent on desktop and iPad. Bring your game ideas to life on mobile.",path:"/studio",image:`${Me}/images/studio/desktop.png`,type:"website"}:e.name==="blog"?{title:"Ada News - Swift Game Engine Updates",description:"Read Ada updates, release notes, engineering deep dives, and Swift game development articles from the project team.",path:"/blog",image:Q,type:"website"}:e.name==="demos"?{title:"Ada Demos - Games and Swift Examples",description:"Play Ada demos in your browser, download games for Windows and explore the Swift source code.",path:"/demos",image:Q,type:"website"}:e.name==="static-page"?No[e.page]:e.name==="demo"?{title:"Ada Demo - Swift WebAssembly Example",description:"This Ada demo page lists a Swift WebAssembly example when the demo is available.",path:`/demos/${e.slug}`,image:Q,type:"website",robots:"noindex, follow"}:e.name==="article"?{title:"Ada Article",description:"This Ada article page is available when the requested article has been published.",path:`/articles/${e.slug}`,image:Q,type:"article",robots:"noindex, follow"}:{title:"Page Not Found - Ada",description:"This Ada page could not be found. Return to the open-source Swift game engine homepage.",path:e.name==="not-found"?e.path:"/",image:Q,type:"website",robots:"noindex, follow"}}function Oo(e,t="en"){return{title:`${e.title} - ${a("Ada News",t)}`,description:e.description,path:le(`/articles/${e.slug}`,t),image:e.image?Ge(e.image):Q,type:"article"}}function Bo(e,t="en"){if(e.download){const n=e.hasBuild&&e.embed?e.browser:void 0;return{title:`${a(e.title,t)} - ${a("Ada Demos",t)} · ${n?"WebGPU · ":""}${e.download.platform}`,description:a((n==null?void 0:n.description)??e.description,t),path:le(`/demos/${e.slug}`,t),image:Ge(e.download.screenshots[0].src),type:"website"}}return{title:`${a(e.title,t)} - ${a("Ada WebAssembly Demo",t)}`,description:`${a(e.description,t)} ${a("View the Swift source and run the WebAssembly build for this Ada demo.",t)}`,path:le(`/demos/${e.slug}`,t),image:Q,type:"website"}}function Uo(e){const t=Ge(e.path),n={"@context":"https://schema.org","@type":"WebSite",name:Le,url:Me,description:"Ada is an open-source Swift game engine for 2D and 3D games, ECS architecture, rendering, physics, UI, and demos."};return e.path==="/"?[n,{"@context":"https://schema.org","@type":"SoftwareSourceCode",name:Le,codeRepository:"https://github.com/AdaEngine/AdaEngine",programmingLanguage:"Swift",license:"https://github.com/AdaEngine/AdaEngine/blob/main/LICENSE",url:t,description:e.description}]:e.type==="article"?[n,{"@context":"https://schema.org","@type":"BlogPosting",headline:e.title,description:e.description,image:e.image,mainEntityOfPage:t,publisher:{"@type":"Organization",name:Le,url:Me}}]:[n,{"@context":"https://schema.org","@type":"WebPage",name:e.title,description:e.description,url:t,isPartOf:{"@type":"WebSite",name:Le,url:Me}}]}const V=document.querySelector("#app")??Go(),xe="/",me=xt(window.location.pathname,xe),bt=new URLSearchParams(window.location.search).get("lang"),Hn=bt==="en"||bt==="ru"?bt:null,Fe=Mi(me,Hn??Ri(),navigator.languages??[navigator.language]);Di(Fe);document.documentElement.lang=Fe;Fe!==kt(me)&&window.location.replace(`${Ct(le(me,Fe),xe)}${window.location.search}${window.location.hash}`);function Go(){throw new Error("Root app container #app was not found")}const Wn="images/main/tilemap.png",Xt=["images/main/tilemap.png","images/main/space_invaders.jpeg","images/main/duck_hunt.png"],qn="AdaEngine/AdaEngine";a("Editor"),a("A native scene editor and Swift-first workspace for building Ada projects."),a("Open Ada Editor"),a("Client"),a("A focused desktop client for project-oriented AI agent sessions and day-to-day work."),a("Open Sloppy Client");const Fo={learn:{title:a("Learn Ada"),lead:a("Master game development in Swift. From your first sprite to advanced Metal rendering techniques."),sections:[{title:a("Documentation"),body:a("Read guides, API notes and examples for the engine core, ECS, renderer, physics and UI systems."),links:[{label:a("Open documentation"),href:"https://docs.adaengine.org/"}]},{title:a("Examples"),body:a("Explore sample projects such as tilemaps, arcade games and Swift-first game prototypes."),links:[{label:a("Browse examples"),href:"https://github.com/AdaEngine/AdaEngine/tree/main/Examples"}]},{title:a("Features"),body:a("Return to the home page feature overview for a quick summary of what Ada can do."),links:[{label:a("View features"),href:`${T("/")}#features`}]}]},community:{title:a("Community"),lead:a("Join Ada discussions, follow development and help the project grow together with other Swift developers."),sections:[{title:a("GitHub Discussions"),body:a("Ask questions, share ideas and discuss engine development directly with the community."),links:[{label:a("Join discussions"),href:"https://github.com/AdaEngine/AdaEngine/discussions"}]},{title:a("Source Code"),body:a("Report issues, contribute fixes and review the current engine implementation on GitHub."),links:[{label:a("Open repository"),href:"https://github.com/AdaEngine/AdaEngine"}]}]},donate:{title:a("Donate"),lead:a("Ada is free and open source forever. Donations help support ongoing development, examples and documentation."),sections:[{title:a("Support the project"),body:a("If Ada is useful to you, consider supporting development through the donation page."),links:[{label:a("Donate on Boosty"),href:"https://boosty.to/adaengine"}]},{title:a("Contribute instead"),body:a("Code contributions, bug reports, examples and documentation improvements are also a great way to help."),links:[{label:a("Contribute on GitHub"),href:"https://github.com/AdaEngine/AdaEngine"}]}]}},Jt=[{title:a("Getting Started"),cards:[{title:a("Get Started"),body:a("Install the engine and create your first window in under 5 minutes."),href:"https://docs.adaengine.org/tutorials/adaengine",icon:"book"},{title:"ECS",body:a("Understand the Entity-Component-System architecture that powers Ada."),href:"https://docs.adaengine.org/adaecs/",icon:"play"},{title:a("2D Physics Tutorial"),body:a("Add rigid bodies, collision shapes, and handle physics callbacks."),href:"https://docs.adaengine.org/adaphysics/",icon:"layout"}]},{title:a("API Reference & Documentation"),cards:[{title:a("Core Framework"),body:a("Math, Collections, and basic Engine systems."),href:"https://docs.adaengine.org/adaengine/"},{title:a("Rendering Pipeline"),body:a("Materials, Shaders, Render Graphs, and Metal integration."),href:"https://docs.adaengine.org/adarender/"},{title:a("Audio System"),body:a("Spatial audio, sound effects, and music streaming."),href:"https://docs.adaengine.org/adaaudio/"}]}],zn=[{title:"GitHub",subtitle:a("Contribute to source code"),href:"https://github.com/AdaEngine/AdaEngine",icon:"images/socials/github.svg"},{title:"Discord",subtitle:a("Live chat & support"),href:"https://discord.gg/JkEPE7nwDu",icon:"images/socials/discord.svg"},{title:"Reddit",subtitle:a("r/AdaEngine discussions"),href:"https://www.reddit.com/r/AdaEngine/",icon:"images/socials/reddit.svg"},{title:"Telegram",subtitle:a("Announcements channel"),href:"https://t.me/adaengine",iconClass:"community-link-icon-telegram",iconMarkup:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M42.2 8.7 35.8 39c-.5 2.1-1.8 2.6-3.6 1.6l-9.9-7.3-4.8 4.6c-.5.5-1 .9-2 .9l.7-10.1L34.6 12c.8-.7-.2-1.1-1.2-.4L10.6 25.9.8 22.8c-2.1-.7-2.2-2.1.4-3.1L39.5 4.9c1.8-.7 3.4.4 2.7 3.8Z"/></svg>'},{title:"X (Twitter)",subtitle:a("Follow @ada_engine"),href:"https://x.com/ada_engine",iconClass:"community-link-icon-x",iconMarkup:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M28.4 20.6 43.1 4h-3.5L26.9 18.4 16.7 4H5l15.5 21.9L5 43.4h3.5L22 28.1l10.8 15.3h11.7L28.4 20.6Zm-4.8 5.4-1.6-2.2L9.6 6.5H15l10 14 1.6 2.2 13 18.2h-5.4L23.6 26Z"/></svg>'}],jo=[{title:"Boosty",subtitle:a("Monthly Sponsorship"),body:a("Become a backer on Boosty to get early access to updates, exclusive tutorials, and your name in the engine credits."),href:"https://boosty.to/adaengine",action:a("Support on Boosty"),icon:"images/icons/ic_boosty.svg",tone:"boosty"},{title:"DonationAlerts",subtitle:a("One-time Donation"),body:a("Prefer to make a one-time contribution? You can support us via DonationAlerts with various payment methods."),href:"https://www.donationalerts.com/r/adaengine",action:a("Donate via DA"),icon:"images/donation_alerts_logo.svg",tone:"donation-alerts"}],Ze=[{title:a("Data Driven"),description:a("Ada build around custom Entity Component System. Simple to use, fast and cache-friendly for your game architecture."),details:a("Ada is built around a custom, data-oriented Entity Component System inspired by modern Swift APIs. Components keep game state small and explicit, while systems operate through typed queries, resources, schedules and macros such as @Component and @System. This makes gameplay code modular, cache-friendly and easier to scale from a tiny prototype to a full scene with input, animation, physics and rendering working together."),code:`@Component
struct Player: Entity { }

struct PlayerSystem: System {
    func update(context: UpdateSceneContext) { }
}`,gif:"images/features/data-driven.gif"},{title:a("2D Renderer"),description:a("Supports real-time 2D rendering for your games and apps. Write custom shaders, materials and render pipelines."),details:a("Ada ships with a high-level 2D rendering stack for sprites, text, tilemaps, cameras and custom materials. The demos cover sprite animation, transparency, lighting, text rendering, WGSL experiments and stress scenes, while the renderer still leaves room for lower-level control when you need custom shaders or pipeline work. It is designed for Swift-first game code where drawing a scene should feel direct, but not boxed in."),image:"images/icons/ic_duck.png",gif:"images/features/2d-renderer.gif"},{title:a("2D Physics"),description:a("Ada supports Box2D v3 physics with parallel calculations, lightweight memory usage and fast simulation."),details:a("The Physics2D plugin integrates Box2D with Ada entities through components such as PhysicsBody2DComponent and Collision2DComponent. Simulation runs on the fixed-update schedule, then syncs transforms back into the scene so gameplay systems can react through the same ECS flow as the rest of the engine. It includes collision events, debug drawing support and world resources for direct access when a game needs deeper physics control."),image:"images/icons/ic_box2d.svg",gif:"images/features/2d-physics.gif"},{title:a("Render Graphs"),description:a("Construct your own render pipeline using powerful render graphs."),details:a("Rendering is organized around RenderGraph resources, nodes, slots, subgraphs and an executor that runs the graph each frame. Core 2D and 3D pipelines are assembled as graphs, and cameras can point at specific render subgraphs for flexible composition. Diagnostics can snapshot nodes, edges, subgraphs and frame records, which makes custom pipelines easier to reason about when you add post-processing, offscreen passes or specialized rendering stages."),image:"images/icons/ic_render_graph.svg",gif:"images/features/render-graphs.gif"},{title:a("Custom UI Engine"),description:a("Create your own UI using a SwiftUI-like approach that fits naturally into Ada scenes."),details:a("AdaUI brings a SwiftUI-like declarative layer into Ada with views, result builders, environment values, layout containers, gestures, animation, text fields, scroll views and navigation primitives. UI can live naturally beside game scenes, and the engine includes tooling such as a 3D AdaUI debug view for inspecting live UI trees. The goal is to make editor panels, HUDs and in-game interfaces feel native to the same Swift codebase as your gameplay."),code:`struct MainView: View {
    @Environment(\\.scene) var scene

    var body: some View {
        Text("Hello, World!")
    }
}`,gif:"images/features/custom-ui.gif"},{title:a("Free and Open Source"),description:a("Ada is 100% free for you. Licensed by MIT. Learn, modify or use without royalties or runtime fees."),details:a("Ada is MIT licensed and developed in the open, with source, tutorials, generated API documentation, demos and build guides available from the repository. You can study the engine internals, modify them for your project, ship without royalties or runtime fees, and contribute fixes, examples or documentation back to the community. The project is still evolving, so the roadmap is visible where the code actually lives."),image:"images/icons/ic_opensource.svg",gif:"images/features/open-source.gif"},{title:"AdaScript",description:a("Write gameplay scripts with AdaScript, powered by the Gravity language runtime and integrated with Ada ECS."),details:a("AdaScript brings the Gravity scripting runtime into Ada for fast gameplay iteration. Scripts declare their component queries and use capability-scoped access to read or update reflected ECS fields, so scripted systems participate in the same scheduling and access rules as native Swift systems. Keep performance-critical code in Swift and move tuning, behaviours and gameplay logic into reloadable scripts."),gif:"images/features/adascript.gif"},{title:a("3D Rendering"),description:a("Build 3D scenes with cameras, materials, lighting, skyboxes and extensible render pipelines."),details:a("Ada’s 3D stack is built around the same render-graph architecture as its core renderer. Compose camera views, materials, meshes, lights, environment settings and skyboxes into a Swift-first scene, then extend the pipeline with your own passes and subgraphs when a project needs custom post-processing or rendering techniques."),gif:"images/features/3d-rendering.gif"},{title:a("3D Physics"),description:a("Simulate rigid bodies, collisions and constraints in 3D with the integrated Box3D physics engine."),details:a("Ada includes a Box3D-backed 3D physics path for rigid body simulation, collision queries and joint constraints. It is designed to work alongside Ada entities and transforms, with a dedicated example target for validating 3D physics scenes. Box3D brings a C17 rigid-body simulation core while Ada keeps the scene-facing API in Swift."),gif:"images/features/3d-physics.gif"}];function E(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ho(e){return/^https?:\/\//.test(e)}function Wo(e){return e.details}function Dt(e){return new Intl.DateTimeFormat(q()==="ru"?"ru-RU":"en-US",{month:"short",day:"numeric",year:"numeric"}).format(new Date(e))}function T(e){if(/^store(?:-test)?\./.test(window.location.hostname)&&/^\/cloud(\/|$)/.test(e))return vt(new URL(e,window.location.hostname.startsWith("store-test.")?"https://cloud-test.adaengine.org":"https://cloud.adaengine.org").href);const t=/^\/(cloud|games|legal|store)(?:\/|[?#]|$)/.test(ye(e)),n=/^(store|cloud)(?:-test)?\./.test(window.location.hostname)?"https://adaengine.org":void 0;if(e=le(e,q()),n&&!t)return vt(new URL(e,n).href);const i=Ct(e,xe);if(Hn){const o=new URL(i,window.location.origin);return o.searchParams.set("lang",q()),`${o.pathname}${o.search}${o.hash}`}return i}function vt(e){const t=new URL(e);return t.pathname=le(t.pathname,q()),q()==="en"&&t.searchParams.set("lang","en"),t.href}function H(e){const t=xe.endsWith("/")?xe:`${xe}/`,n=e.replace(/^\/+/,"");return`${t}${n}`}function X(e,t,n){let i=document.head.querySelector(`meta[${e}="${t}"]`);i||(i=document.createElement("meta"),i.setAttribute(e,t),document.head.appendChild(i)),i.content=n}function qo(e,t){var n;(n=document.head.querySelector(`meta[${e}="${t}"]`))==null||n.remove()}function nt(e){e=Lo(e,q());const t=Ge(e.path);let n=document.head.querySelector('link[rel="canonical"]');n||(n=document.createElement("link"),n.rel="canonical",document.head.appendChild(n)),document.title=e.title,n.href=t;for(const i of document.head.querySelectorAll("link[data-language-alternate]"))i.remove();for(const i of[...St,"x-default"]){const o=document.createElement("link");o.rel="alternate",o.hreflang=i,o.href=Ge(le(e.path,i==="x-default"?"en":i)),o.dataset.languageAlternate="true",document.head.appendChild(o)}X("property","og:locale",q()==="ru"?"ru_RU":"en_US"),X("name","description",e.description),X("property","og:site_name",Le),X("property","og:title",e.title),X("property","og:description",e.description),X("property","og:type",e.type),X("property","og:url",t),X("property","og:image",e.image),X("property","og:image:alt",e.title),X("name","twitter:card","summary_large_image"),X("name","twitter:title",e.title),X("name","twitter:description",e.description),X("name","twitter:image",e.image),X("name","twitter:image:alt",e.title),e.robots?X("name","robots",e.robots):qo("name","robots");for(const i of document.head.querySelectorAll("script[data-seo-structured-data]"))i.remove();for(const i of Uo(e)){const o=document.createElement("script");o.type="application/ld+json",o.dataset.seoStructuredData="true",o.textContent=JSON.stringify(i),document.head.appendChild(o)}}function zo(e){return e<1e3?String(e):e<1e6?`${(e/1e3).toFixed(e<1e4?1:0)}k`:`${(e/1e6).toFixed(1)}m`}async function Vo(){const e=document.querySelector("[data-github-stars]"),t=document.querySelector("[data-github-stars-value]");if(t)try{const n=await fetch(`https://api.github.com/repos/${qn}`,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const i=await n.json();if(typeof i.stargazers_count!="number")return;const o=zo(i.stargazers_count);t.textContent=o,e==null||e.setAttribute("aria-label",`${o} ${a("GitHub stars")}`)}catch{}}function Vn(){return vt(Oi(window.location.hostname))}function ee(){const e=an(window.location.pathname,"/"),t=/^\/store(\/|$)/.test(ye(me))||/^store(?:-test)?\./.test(window.location.hostname)&&ye(me)==="/",n=/^\/(cloud|games)(\/|$)/.test(ye(me))||/^cloud(?:-test)?\./.test(window.location.hostname)&&ye(me)==="/",i=t?"store":n?"cloud":e.name==="static-page"?e.page:e.name==="demo"?"demos":e.name,o=[{label:a("Home"),href:T("/"),active:i==="home"},{label:a("Studio"),href:T("/studio"),active:i==="studio"},{label:a("Pricing"),href:T("/pricing"),active:i==="pricing"},...ve.length?[{label:a("News"),href:T("/blog"),active:i==="blog"}]:[],{label:a("Demos"),href:T("/demos"),active:i==="demos"},{label:a("Learn"),href:T("/learn"),active:i==="learn"},{label:a("Socials"),href:T("/community"),active:i==="community",secondary:!0},{label:a("Store"),href:t?T("/store"):`https://${/^(cloud-test|store-test)\./.test(window.location.hostname)?"store-test":"store"}.adaengine.org${q()==="ru"?"/ru/store":"/store?lang=en"}`,active:t,secondary:!0},{label:"Playground",href:Vn(),active:n,secondary:!0},{label:a("Donate"),href:T("/donate"),active:i==="donate",secondary:!0}];return`
    <header class="header${i==="learn"?" header-learn":""}">
      <section class="container content-restriction header-container">
        <a class="header-logo" href="${T("/")}" aria-label="${a("Ada home")}">
          <picture class="header-logo-picture">
            <source srcset="${H("images/ae_logo~dark.svg")}" media="(prefers-color-scheme: dark)" />
            <img src="${H("images/ae_logo.svg")}" alt="Ada" />
          </picture>
        </a>
        <button class="burger-container" type="button" aria-label="${a("Open menu")}" aria-expanded="false">
          <span id="burger" aria-hidden="true"><span class="bar topBar"></span><span class="bar bottomBar"></span></span>
        </button>
        <nav aria-label="${a("Main navigation")}">
          <ul class="navigation">
            ${o.map(s=>`<li class="navigation-item${"secondary"in s&&s.secondary?" navigation-item-secondary":""}"><a class="navigation-item-link${s.active?" is-active":""}"${s.active?' aria-current="page"':""} href="${s.href}">${s.label}</a></li>`).join("")}
            <li class="navigation-item download-button"><a class="navigation-item-link" href="${T("/build")}"${i==="build"?' aria-current="page"':""}>${a("Build with Ada")}</a></li>
          </ul>
        </nav>
      </section>
    </header>
  `}function Yo(){return`
    <section class="home-introduction" aria-labelledby="home-title">
      <div class="home-section-rail"><span>${a("01 / Introduction")}</span><span>${a("Open source. Endless possibilities.")}</span></div>
      <div class="hero-section">
      <div class="hero-copy">
        <p class="hero-eyebrow"><span class="home-status-dot" aria-hidden="true"></span> ${a("A game engine for Swift developers")}</p>
        <h1 class="ae-header-title" id="home-title">${a("Your ideas.")}<br />${a("Built in")} <span>Swift.</span></h1>
        <p class="hero-subtitle">${a("An open-source engine for the worlds you want to create. Build 2D and 3D games with modern Swift and tools that feel right at home.")}</p>
        <div class="hero-actions">
          <a class="header-buttons" href="${T("/build")}">${a("Build with Ada")}</a>
          <a class="header-buttons-github" href="https://github.com/${qn}" aria-label="${a("Ada on GitHub")}">
            <span class="github-button-label">
              <svg class="github-button-icon" viewBox="0 0 438.549 438.549" aria-hidden="true" focusable="false"><path d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8C295.736 15.166 259.057 5.365 219.27 5.365c-39.78 0-76.47 9.804-110.062 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.853 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.42-1.996 2.474-2.282 3.71-5.14 3.71-8.562 0-.57-.05-5.708-.144-15.417-.098-9.71-.144-18.18-.144-25.406l-6.567 1.136c-4.187.767-9.47 1.092-15.846 1-6.375-.09-12.992-.757-19.843-2-6.854-1.23-13.23-4.085-19.13-8.558-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.9-9.233-8.992-14.56-4.093-5.33-8.232-8.944-12.42-10.847l-1.998-1.43c-1.332-.952-2.568-2.1-3.71-3.43-1.143-1.33-1.998-2.663-2.57-3.997-.57-1.335-.097-2.43 1.428-3.29 1.525-.858 4.28-1.275 8.28-1.275l5.708.853c3.807.763 8.516 3.042 14.133 6.85 5.615 3.807 10.23 8.755 13.847 14.843 4.38 7.807 9.657 13.755 15.846 17.848 6.184 4.093 12.42 6.136 18.7 6.136 6.28 0 11.703-.476 16.273-1.423 4.565-.95 8.848-2.382 12.847-4.284 1.713-12.758 6.377-22.56 13.988-29.41-10.847-1.14-20.6-2.857-29.263-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.98-3.9-12.373-5.852-26.647-5.852-42.825 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.38-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.284 18.794 7.953 23.84 10.995 5.046 3.04 9.09 5.618 12.135 7.708 17.706-4.947 35.977-7.42 54.82-7.42s37.116 2.473 54.822 7.42l10.85-6.85c7.418-4.57 16.18-8.757 26.26-12.564 10.09-3.806 17.803-4.854 23.135-3.14 8.562 21.51 9.325 40.923 2.28 58.24 15.035 16.18 22.558 35.788 22.558 58.818 0 16.178-1.958 30.497-5.853 42.966-3.9 12.47-8.94 22.457-15.125 29.98-6.19 7.52-13.9 13.85-23.13 18.985-9.233 5.14-18.183 8.85-26.84 11.135-8.663 2.286-18.416 4.004-29.264 5.146 9.894 8.563 14.842 22.078 14.842 40.54v60.237c0 3.422 1.19 6.28 3.572 8.562 2.38 2.278 6.136 2.95 11.276 1.994 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.16 41.826-81.126 41.826-128.906-.01-39.77-9.818-76.454-29.414-110.05z"/></svg>
              GitHub
            </span>
            <span class="github-stars" data-github-stars aria-label="${a("Loading GitHub stars")}">
              <svg class="github-star-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 2.6 2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.5l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.6z"/></svg>
              <span data-github-stars-value>...</span>
            </span>
          </a>
          <a class="home-docs-action" href="https://docs.adaengine.org/">${a("Read the docs")} <span aria-hidden="true">↗</span></a>
        </div>
        <div class="home-platforms" aria-label="${a("Available platforms")}"><span>macOS</span><span>iOS</span><span>Windows</span><span>Linux</span><span>Web</span></div>
      </div>
      <figure class="home-editor-preview">
        <div class="home-preview-bar"><span>Ada Editor</span><span>${a("Built to make things")} <span aria-hidden="true">↗</span></span></div>
        <div class="home-editor-image"><img src="${H("images/studio/desktop.png")}" alt="${a("Ada Editor showing a Swift project and source code")}" fetchpriority="high" /></div>
        <figcaption><span>${a("Native tools. Your creative space.")}</span><span>Swift / 2D / 3D</span></figcaption>
      </figure>
      </div>
    </section>
  `}function Ko(e=[]){return e.length?`<ul class="tags">${e.map(t=>`<li>${a(t)}</li>`).join("")}</ul>`:""}function Zo(){return ve.length?`
    <section id="latest-news" class="latest-news home-section" aria-labelledby="home-news-title">
      <div class="home-section-rail"><span>${a("03 / From the team")}</span><a href="${T("/blog")}">${a("All news")} <span aria-hidden="true">↗</span></a></div>
      <div class="home-section-intro"><h2 id="home-news-title">${a("The latest from Ada.")}</h2><p>${a("Updates, ideas and things we’re building.")}</p></div>
      <div class="home-articles-grid">
        ${ve.slice(0,4).map(e=>`
          <article class="home-article-preview">
            <a href="${T(`/articles/${e.slug}`)}">
              <div class="home-news-image"><img src="${H(e.image??Wn)}" alt="${E(e.title)}" loading="lazy" decoding="async" /></div>
              <div class="home-news-copy">
                <div class="home-news-meta"><span>${Dt(e.date)}</span><span>${E(e.author.name)}</span></div>
                <h3>${E(e.title)} <span aria-hidden="true">↗</span></h3>
                <p>${E(e.description)}</p>
                ${Ko(e.tags)}
              </div>
            </a>
          </article>
        `).join("")}
      </div>
    </section>
  `:""}function Yn(e=[]){const t=e[0]??a("News");return`<span class="blog-entry-tag blog-entry-tag-${["release","tutorial","engineering","markdown","frontmatter","vite"].find(i=>t.toLowerCase().includes(i))??"default"}">${E(a(t))}</span>`}function Xo(e,t){return e.image??Xt[t%Xt.length]??Wn}function Jo(){V.innerHTML=`
    ${ee()}
    <main class="page-shell blog-page-shell">
      <section class="container content-restriction blog-page">
        <header class="blog-page-hero">
          <p class="page-eyebrow">${a("01 / Engine news")}</p>
          <h1>${a("Engine News")}</h1>
          <p>${a("Updates, release notes, and engineering deep dives from the Ada team.")}</p>
        </header>
        ${ve.length?`<div class="blog-timeline">
                ${ve.map((e,t)=>`
                      <article class="blog-entry">
                        <aside class="blog-entry-meta" aria-label="${a("Article metadata")}">
                          <time datetime="${e.date}">${Dt(e.date)}</time>
                          ${Yn(e.tags)}
                        </aside>
                        <a class="blog-entry-card" href="${T(`/articles/${e.slug}`)}">
                          <img class="blog-entry-cover" src="${H(Xo(e,t))}" alt="" loading="lazy" />
                          <span class="blog-entry-cover-overlay" aria-hidden="true"></span>
                          <span class="blog-entry-content">
                            <h2>${E(e.title)}</h2>
                            <p>${E(e.description)}</p>
                            <span class="blog-entry-action">${a("Read full article →")}</span>
                          </span>
                        </a>
                      </article>
                    `).join("")}
              </div>`:`<div class="blog-empty">
                <h2>${a("No articles yet")}</h2>
                <p>${a("Fresh Ada updates will appear here soon.")}</p>
              </div>`}
      </section>
    </main>
    ${te()}
  `}function Qo(e){const t=_o(e.demos),n=t.map(i=>`
        <a class="article-toc-link demo-category-link" href="#demo-group-${E(i.tag)}" data-demo-category-link="demo-group-${E(i.tag)}">
          <span>${E(i.title)}</span>
          <small>${i.demos.length}</small>
        </a>
      `).join("");V.innerHTML=`
    ${ee()}
    <main class="page-shell demos-page-shell">
      <section class="container content-restriction demos-page">
        <header class="demos-hero">
          <p class="eyebrow">${a("Games and Swift examples")}</p>
          <h1>${a("Ada Demos")}</h1>
          <p>${a("Play Ada demos in your browser, download games for Windows and explore the Swift source code.")}</p>
        </header>
        ${t.length?`<div class="demos-browse-layout">
                <aside class="demo-category-nav" aria-label="${a("Demo categories")}">
                  <div class="article-toc-panel demo-category-panel">
                    <p class="article-toc-title">${a("Categories")}</p>
                    <nav class="article-toc-list demo-category-list">${n}</nav>
                  </div>
                </aside>
                <div class="demo-groups">
                  ${t.map(i=>`
                        <section class="demo-group" aria-labelledby="demo-group-${E(i.tag)}">
                          <div class="demo-group-heading">
                            <h2 id="demo-group-${E(i.tag)}">${E(i.title)}</h2>
                            <span>${i.demos.length} ${q()==="ru"?"демо":i.demos.length===1?"demo":"demos"}</span>
                          </div>
                          <div class="demo-card-grid">
                            ${i.demos.map(er).join("")}
                          </div>
                        </section>
                      `).join("")}
                </div>
              </div>`:`<div class="demo-empty">
                <h2>${a("No demos published yet")}</h2>
                <p>${a("The website will show demos after the Ada export workflow publishes the first manifest.")}</p>
              </div>`}
      </section>
    </main>
    ${te()}
  `}function Kn(e){return`${Math.ceil(e/1048576)} ${q()==="ru"?"МБ":"MB"}`}function er(e){const t=e.download,n=e.hasBuild&&e.embed,i=t?`${n?"WebGPU · ":""}${t.platform} · ZIP · ${Kn(t.bytes)}`:e.sourcePath,o=a(t?n?"Play in browser":"View game":"Open demo");return`
    <a class="demo-card" href="${T(`/demos/${e.slug}`)}">
      <span class="demo-card-tag">${E(e.tagTitle)}</span>
      <h3>${E(e.title)}</h3>
      <p>${E(e.description)}</p>
      <span class="demo-card-meta">${E(i)}</span>
      ${t||n?`<span class="demo-card-action">${o}</span>`:`<span class="demo-card-action demo-card-action-muted">${a("Source only")}</span>`}
    </a>
  `}function tr(e){if(!e.hasBuild||!e.embed)return e.download?"":`<section class="demo-player demo-player-empty">
      <h2>${a("Build artifact is not available")}</h2>
      <p>${a("This demo is listed in the manifest, but the WebAssembly export was not published.")}</p>
    </section>`;const{browser:t}=e,n=H(e.embed)+(t?`?lang=${q()}`:""),i=t?"autoplay; fullscreen":"fullscreen; gamepad; keyboard-map; clipboard-read; clipboard-write; webgpu"+(e.product==="WebXRRoom"?"; xr-spatial-tracking":"");return`
    <section class="demo-player" aria-label="${E(e.title)} (${a("Embedded demo")})">
      ${t?`<div class="demo-game-guide" id="demo-game-guide">
        <p>${E(a(t.requirements))}</p>
        <ul aria-label="${a("Controls")}">
          ${t.controls.map(({key:o,action:l})=>`<li><kbd>${E(o)}</kbd> ${E(a(l))}</li>`).join("")}
        </ul>
      </div>`:""}
      <button class="demo-player-fullscreen" type="button" aria-label="${a("Open demo fullscreen")}" title="${a("Open fullscreen")}" data-demo-fullscreen>
        <svg class="demo-player-fullscreen-enter-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg class="demo-player-fullscreen-exit-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <iframe title="${E(e.title)}" src="${E(n)}" allow="${i}"${t?' aria-describedby="demo-game-guide"':" allowfullscreen webkitallowfullscreen"}></iframe>
    </section>
  `}function nr(e,t,n){const i=e.screenshots[0];return`
    <section class="demo-release" aria-label="${a("Game download")}">
      <figure class="demo-gallery">
        <a href="${H(i.src)}" target="_blank" rel="noreferrer" data-demo-image>
          <img width="1728" height="972" src="${H(i.src)}" alt="${E(a(i.alt))}" ${n?'loading="lazy"':'fetchpriority="high"'} />
        </a>
        <figcaption>${e.screenshots.map((o,l)=>`
          <button type="button" aria-pressed="${l===0}" data-demo-shot="${l}">${E(a(o.label))}</button>
        `).join("")}</figcaption>
      </figure>
      <div class="demo-install">
        <a class="demo-download-link" href="${E(e.url)}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>
          ${a("Download for")} ${E(e.platform)}
        </a>
        <p class="demo-file-size">ZIP · ${Kn(e.bytes)}</p>
        <p>${E(a(e.requirements))}</p>
        <p>${E(a(e.install))}</p>
        <h2>${a("Controls")}</h2>
        <p>${E(a(e.controls))}</p>
        <a class="demo-source-link" target="_blank" rel="noreferrer" href="${E(t)}/${E(e.projectPath)}">${a("Full project on GitHub")} ↗</a>
      </div>
    </section>
  `}function ar(e){const t=document.querySelector("[data-demo-image]"),n=t==null?void 0:t.querySelector("img");if(!t||!n)return;const i=document.querySelectorAll("[data-demo-shot]");i.forEach((o,l)=>o.addEventListener("click",()=>{const s=e.screenshots[l];t.href=n.src=H(s.src),n.alt=a(s.alt),i.forEach(r=>r.setAttribute("aria-pressed",String(r===o)))}))}async function ir(e){const t=await jn(),n=Ro(t,e);if(!n){it(a("Demo not found"),a("Check the address or return to the demos page."));return}nt(Bo(n,q()));const i=await Do(n),o=n.sourceRepository??t.repository,l=n.sourceRef??t.commit??"main",s=`https://github.com/${o}/blob/${l}/${n.sourcePath}`,r=n.hasBuild&&!!n.embed;V.innerHTML=`
    ${ee()}
    <main class="page-shell demo-detail-shell">
      <article class="container content-restriction demo-detail-page${r&&n.browser?" demo-browser-game":""}">
        <header class="demo-detail-hero">
          <a class="article-back-link" href="${T("/demos")}">${a("Back to Demos")}</a>
          <span class="demo-card-tag">${E(n.tagTitle)}</span>
          <h1>${E(n.title)}</h1>
          <p>${E(n.description)}</p>
          ${n.download?"":`<a class="demo-source-link" href="${s}" target="_blank" rel="noreferrer">${E(n.sourcePath)}</a>`}
        </header>
        ${tr(n)}
        ${n.download?nr(n.download,`https://github.com/${o}/tree/${l}`,r):""}
        <section class="demo-source-section" aria-labelledby="demo-source-title">
          <div class="demo-source-heading">
            <h2 id="demo-source-title">${a("Source")}</h2>
            <a class="demo-source-github-link" href="${s}" target="_blank" rel="noreferrer">
              <svg class="demo-source-github-icon" viewBox="0 0 438.549 438.549" aria-hidden="true" focusable="false"><path d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8C295.736 15.166 259.057 5.365 219.27 5.365c-39.78 0-76.47 9.804-110.062 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.853 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.42-1.996 2.474-2.282 3.71-5.14 3.71-8.562 0-.57-.05-5.708-.144-15.417-.098-9.71-.144-18.18-.144-25.406l-6.567 1.136c-4.187.767-9.47 1.092-15.846 1-6.375-.09-12.992-.757-19.843-2-6.854-1.23-13.23-4.085-19.13-8.558-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.9-9.233-8.992-14.56-4.093-5.33-8.232-8.944-12.42-10.847l-1.998-1.43c-1.332-.952-2.568-2.1-3.71-3.43-1.143-1.33-1.998-2.663-2.57-3.997-.57-1.335-.097-2.43 1.428-3.29 1.525-.858 4.28-1.275 8.28-1.275l5.708.853c3.807.763 8.516 3.042 14.133 6.85 5.615 3.807 10.23 8.755 13.847 14.843 4.38 7.807 9.657 13.755 15.846 17.848 6.184 4.093 12.42 6.136 18.7 6.136 6.28 0 11.703-.476 16.273-1.423 4.565-.95 8.848-2.382 12.847-4.284 1.713-12.758 6.377-22.56 13.988-29.41-10.847-1.14-20.6-2.857-29.263-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.98-3.9-12.373-5.852-26.647-5.852-42.825 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.38-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.284 18.794 7.953 23.84 10.995 5.046 3.04 9.09 5.618 12.135 7.708 17.706-4.947 35.977-7.42 54.82-7.42s37.116 2.473 54.822 7.42l10.85-6.85c7.418-4.57 16.18-8.757 26.26-12.564 10.09-3.806 17.803-4.854 23.135-3.14 8.562 21.51 9.325 40.923 2.28 58.24 15.035 16.18 22.558 35.788 22.558 58.818 0 16.178-1.958 30.497-5.853 42.966-3.9 12.47-8.94 22.457-15.125 29.98-6.19 7.52-13.9 13.85-23.13 18.985-9.233 5.14-18.183 8.85-26.84 11.135-8.663 2.286-18.416 4.004-29.264 5.146 9.894 8.563 14.842 22.078 14.842 40.54v60.237c0 3.422 1.19 6.28 3.572 8.562 2.38 2.278 6.136 2.95 11.276 1.994 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.16 41.826-81.126 41.826-128.906-.01-39.77-9.818-76.454-29.414-110.05z"/></svg>
              <span>${a("Open on GitHub")}</span>
              <svg class="demo-source-external-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
          </div>
          <figure class="article-code-block demo-source-code">
            <figcaption>
              <span>${E(n.sourcePath)}</span>
              <span>Swift</span>
            </figcaption>
            <pre class="code-with-line-numbers"><code class="${On("swift")}">${ro(i,"swift")}</code></pre>
          </figure>
        </section>
      </article>
    </main>
    ${te()}
  `,n.download&&ar(n.download)}function sr(){const e=[...Ze.slice(-3),...Ze.slice(0,-3)];return`
    <section id="features" class="features-container home-section" aria-labelledby="home-features-title">
      <div class="home-section-rail"><span>${a("02 / Capabilities")}</span><span>${a("A complete creative toolkit")}</span></div>
      <div class="home-section-intro"><h2 id="home-features-title">${a("Small details.")}<br />${a("Big possibilities.")}</h2><p>${a("Everything you need to bring a world to life, built around the way you write Swift.")}</p></div>
      <div class="features-grid">
        ${e.map((t,n)=>`
              <button class="engine-info-item-container feature-card feature-card-${n+1}" type="button" data-feature-index="${Ze.indexOf(t)}" data-feature-position="${n+1}" aria-haspopup="dialog">
                ${or(t)}
                <div class="engine-info-item-text">
                  <span class="feature-number">${String(n+1).padStart(2,"0")} / ${a("Engine")}</span>
                  <h3>${t.title}</h3>
                  <p>${t.description}</p>
                </div>
                <span class="feature-card-action">${a("Explore feature")} <span aria-hidden="true">↗</span></span>
              </button>
            `).join("")}
      </div>
    </section>
  `}function or(e){const t=e.gif?H(e.gif):"";return`
    <div class="engine-info-item-content feature-media-slot" data-feature-preview>
      ${t?`<img class="feature-media-gif" src="${t}" alt="" loading="lazy" decoding="async" />`:""}
      <span class="feature-media-loader" aria-label="${a("Loading animated feature preview")}">
        <span class="feature-media-spinner" aria-hidden="true"></span>
        <span>${a("Loading preview")}</span>
      </span>
    </div>
  `}function rr(){return`
    <div class="feature-modal" role="dialog" aria-modal="true" aria-labelledby="feature-modal-title" hidden>
      <div class="feature-modal-backdrop" data-modal-close></div>
      <section class="feature-modal-panel">
        <button class="feature-modal-close" type="button" aria-label="${a("Close feature details")}" title="${a("Close")}" data-modal-close>
          <span class="feature-modal-close-label">${a("Close")}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="feature-modal-layout">
          <div class="feature-modal-visual" id="feature-modal-visual"></div>
          <div class="feature-modal-copy">
            <p class="eyebrow" id="feature-modal-kicker">${a("Feature")}</p>
            <h2 id="feature-modal-title"></h2>
            <p id="feature-modal-description"></p>
          </div>
        </div>
      </section>
    </div>
  `}function lr(){return`
    <nav class="footer-social-links" aria-label="${a("Social links")}">
      <a class="footer-social-link" href="https://github.com/AdaEngine/AdaEngine" target="_blank" rel="noreferrer" aria-label="${a("Ada on GitHub")}"><svg viewBox="0 0 438.549 438.549" aria-hidden="true" focusable="false"><path d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8C295.736 15.166 259.057 5.365 219.27 5.365c-39.78 0-76.47 9.804-110.062 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.853 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.42-1.996 2.474-2.282 3.71-5.14 3.71-8.562 0-.57-.05-5.708-.144-15.417-.098-9.71-.144-18.18-.144-25.406l-6.567 1.136c-4.187.767-9.47 1.092-15.846 1-6.375-.09-12.992-.757-19.843-2-6.854-1.23-13.23-4.085-19.13-8.558-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.9-9.233-8.992-14.56-4.093-5.33-8.232-8.944-12.42-10.847l-1.998-1.43c-1.332-.952-2.568-2.1-3.71-3.43-1.143-1.33-1.998-2.663-2.57-3.997-.57-1.335-.097-2.43 1.428-3.29 1.525-.858 4.28-1.275 8.28-1.275l5.708.853c3.807.763 8.516 3.042 14.133 6.85 5.615 3.807 10.23 8.755 13.847 14.843 4.38 7.807 9.657 13.755 15.846 17.848 6.184 4.093 12.42 6.136 18.7 6.136 6.28 0 11.703-.476 16.273-1.423 4.565-.95 8.848-2.382 12.847-4.284 1.713-12.758 6.377-22.56 13.988-29.41-10.847-1.14-20.6-2.857-29.263-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.98-3.9-12.373-5.852-26.647-5.852-42.825 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.38-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.284 18.794 7.953 23.84 10.995 5.046 3.04 9.09 5.618 12.135 7.708 17.706-4.947 35.977-7.42 54.82-7.42s37.116 2.473 54.822 7.42l10.85-6.85c7.418-4.57 16.18-8.757 26.26-12.564 10.09-3.806 17.803-4.854 23.135-3.14 8.562 21.51 9.325 40.923 2.28 58.24 15.035 16.18 22.558 35.788 22.558 58.818 0 16.178-1.958 30.497-5.853 42.966-3.9 12.47-8.94 22.457-15.125 29.98-6.19 7.52-13.9 13.85-23.13 18.985-9.233 5.14-18.183 8.85-26.84 11.135-8.663 2.286-18.416 4.004-29.264 5.146 9.894 8.563 14.842 22.078 14.842 40.54v60.237c0 3.422 1.19 6.28 3.572 8.562 2.38 2.278 6.136 2.95 11.276 1.994 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.16 41.826-81.126 41.826-128.906-.01-39.77-9.818-76.454-29.414-110.05z"/></svg></a>
      <a class="footer-social-link" href="https://discord.gg/JkEPE7nwDu" target="_blank" rel="noreferrer" aria-label="${a("Ada on Discord")}"><svg viewBox="0 0 127.14 96.36" aria-hidden="true" focusable="false"><path d="M107.7 8.07A105.15 105.15 0 0 0 81.47 0a72.06 72.06 0 0 0-3.36 6.83A97.68 97.68 0 0 0 49 6.83 72.37 72.37 0 0 0 45.64 0a105.89 105.89 0 0 0-26.25 8.09C2.79 32.65-1.71 56.6.54 80.21a105.73 105.73 0 0 0 32.17 16.15 77.7 77.7 0 0 0 6.89-11.11 68.42 68.42 0 0 1-10.85-5.18c.91-.66 1.8-1.34 2.66-2a75.57 75.57 0 0 0 64.32 0c.87.71 1.76 1.39 2.66 2a68.68 68.68 0 0 1-10.87 5.19 77 77 0 0 0 6.89 11.1 105.25 105.25 0 0 0 32.19-16.14c2.64-27.38-4.51-51.11-18.9-72.15ZM42.45 65.69C36.18 65.69 31 60 31 53s5-12.74 11.43-12.74S54 46 53.89 53s-5.05 12.69-11.44 12.69Zm42.24 0C78.41 65.69 73.25 60 73.25 53s5-12.74 11.44-12.74S96.23 46 96.12 53s-5.04 12.69-11.43 12.69Z"/></svg></a>
      <a class="footer-social-link" href="https://x.com/ada_engine" target="_blank" rel="noreferrer" aria-label="${a("Ada on Twitter")}"><svg viewBox="0 0 512 512" aria-hidden="true" focusable="false"><path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"/></svg></a>
      <a class="footer-social-link" href="https://t.me/adaengine" target="_blank" rel="noreferrer" aria-label="${a("Ada on Telegram")}"><svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M42.2 8.7 35.8 39c-.5 2.1-1.8 2.6-3.6 1.6l-9.9-7.3-4.8 4.6c-.5.5-1 .9-2 .9l.7-10.1L34.6 12c.8-.7-.2-1.1-1.2-.4L10.6 25.9.8 22.8c-2.1-.7-2.2-2.1.4-3.1L39.5 4.9c1.8-.7 3.4.4 2.7 3.8Z"/></svg></a>
    </nav>
  `}function te(){return`
    <footer class="footer">
      <div class="footer-dot-field" aria-hidden="true"></div>
      <div class="footer-container">
        <div class="footer-columns">
          <section>
            <h3>Ada</h3>
            <a href="${T("/studio")}">${a("Studio")}</a>
            <a href="${T("/download")}">${a("Download")}</a>
            <a href="${T("/pricing")}">${a("Pricing")}</a>
            <a href="https://github.com/AdaEngine/AdaEngine">${a("Source code")}<span class="footer-external-mark" aria-hidden="true">↗</span></a>
          </section>
          <section>
            <h3>${a("Project")}</h3>
            ${ve.length?`<a href="${T("/blog")}">${a("Blog")}</a>`:""}
            <a href="${T("/learn")}">${a("Learn")}</a>
            <a href="${T("/community")}">${a("Community")}</a>
          </section>
          <section>
            <h3>${a("Information")}</h3>
            <a href="${T("/donate")}">${a("Donate")}</a>
            <a href="https://github.com/AdaEngine/AdaEngine/blob/main/LICENSE">${a("License")}<span class="footer-external-mark" aria-hidden="true">↗</span></a>
            <a href="${T("/legal/offer")}">${a("Public offer")}</a>
            <a href="${T("/legal/privacy")}">${a("Privacy Policy")}</a>
            <a href="${T("/legal/details")}">${a("Business details")}</a>
          </section>
        </div>
        <div class="footer-bottom">
          <p>${a("© 2021-2026 Vladislav Prusakov and contributors. All rights reserved.")}</p>
          ${lr()}
          ${Bi()}
        </div>
        <div class="footer-blueprint-mark" aria-hidden="true">Ada</div>
      </div>
    </footer>
  `}function cr(e){return e?`
    <span class="learn-card-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        ${{book:'<path d="M7 5.5h8.5a2.5 2.5 0 0 1 2.5 2.5v11H9.5A2.5 2.5 0 0 0 7 21.5V5.5Z"/><path d="M7 5.5A2.5 2.5 0 0 1 9.5 3H18v16"/>',play:'<circle cx="12" cy="12" r="9"/><path d="m10.5 8.5 5 3.5-5 3.5v-7Z"/>',layout:'<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M9 5v14"/><path d="M4 10h16"/>'}[e]}
      </svg>
    </span>
  `:""}function dr(){const e=Fo.learn;V.innerHTML=`
    ${ee()}
    <main class="page-shell learn-page-shell">
      <section class="container content-restriction learn-page">
        <header class="learn-hero">
          <p class="page-eyebrow">${a("01 / Learn Ada")}</p>
          <h1>${e.title}</h1>
          <p>${e.lead}</p>
        </header>
        ${Jt.map(t=>{const n=`learn-section-${Jt.indexOf(t)}`;return`
              <section class="learn-section" aria-labelledby="${n}">
                <h2 id="${n}">${t.title}</h2>
                <div class="learn-grid">
                  ${t.cards.map(i=>`
                        <a class="learn-card" href="${i.href}">
                          ${cr(i.icon)}
                          <h3>${i.title}</h3>
                          <p>${i.body}</p>
                        </a>
                      `).join("")}
                </div>
              </section>
            `}).join("")}
      </section>
    </main>
    ${te()}
  `}function ur(e){if(e==="learn"){dr();return}if(e==="community"){hr();return}if(e==="donate"){pr();return}}function pr(){V.innerHTML=`
    ${ee()}
    <main class="page-shell donation-page-shell">
      <section class="container content-restriction donation-page">
        <header class="donation-hero">
          <p class="page-eyebrow">${a("01 / Support the project")}</p>
          <h1>${a("Support Ada")}</h1>
          <p>${a("Ada is an independent open-source project. Your support helps us dedicate more time to development and tooling.")}</p>
        </header>
        <div class="donation-options" aria-label="${a("Donation options")}">
          ${jo.map(e=>`
                <article class="donation-card donation-card-${e.tone}">
                  <span class="donation-card-logo" aria-hidden="true">
                    <img src="${H(e.icon)}" alt="" loading="lazy" />
                  </span>
                  <div class="donation-card-brand">${e.title}</div>
                  <h2>${e.subtitle}</h2>
                  <p>${e.body}</p>
                  <a class="donation-card-action" href="${e.href}" target="_blank" rel="noreferrer">${e.action}</a>
                </article>
              `).join("")}
        </div>
        <section class="donation-contribute" aria-labelledby="donation-contribute-title">
          <h2 id="donation-contribute-title">${a("Code Contributions")}</h2>
          <p>
            ${a("Can't support financially? Code contributions are equally valuable! Check out our")}
            <a href="https://github.com/AdaEngine/AdaEngine/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22good%20first%20issue%22" target="_blank" rel="noreferrer">${a("good first issues")}</a>
            ${a("on GitHub to get started.")}
          </p>
        </section>
      </section>
    </main>
    ${te()}
  `}function hr(){V.innerHTML=`
    ${ee()}
    <main class="page-shell community-page-shell">
      <section class="container content-restriction community-page">
        <header class="community-hero">
          <p class="page-eyebrow">${a("01 / Made together")}</p>
          <h1>${a("Join the Community")}</h1>
          <p>${a("Connect with other developers, share your projects, and contribute to the engine.")}</p>
        </header>
        <div class="community-link-grid" aria-label="${a("Ada community links")}">
          ${zn.map(e=>`
                <a class="community-link-card" href="${e.href}" target="_blank" rel="noreferrer">
                  <span class="community-link-icon ${e.iconClass??""}">
                    ${e.iconMarkup??`<img src="${H(e.icon??"")}" alt="" width="42" height="42" loading="lazy" />`}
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
    ${te()}
  `}function mr(){const e=zn.find(t=>t.title==="Discord");V.innerHTML=`
    <div class="home-page">
      ${ee()}
      <main class="page-shell home-main">
        <div class="container content-restriction">
          ${Yo()}
          
          ${sr()}
          ${Zo()}
          <section class="home-community" aria-labelledby="home-community-title">
            <div class="home-section-rail"><span>${a("04 / Made together")}</span><span>${a("Independent. Open. Community-built.")}</span></div>
            <div class="home-community-content"><div><h2 id="home-community-title">${a("Make something")}<br />${a("of your own.")}</h2><p>${a("Share your work, ask a question, or help shape what comes next.")}</p></div><a class="home-community-action" href="${e.href}">${a("Join the community")} <span aria-hidden="true">↗</span></a></div>
          </section>
        </div>
      </main>
      ${te()}
    </div>
    ${rr()}
  `}function gr(e){const t=Mo(e);if(!t){it(a("Article not found"),a("Check the address or return to the blog."));return}nt(Oo(t,q())),V.innerHTML=`
    ${ee()}
    <main class="page-shell article-page-shell">
      <div class="container article-reading-layout">
        <article class="safe-area-insets article-page">
          <header class="article-hero">
            <a class="article-back-link" href="${T("/blog")}">${a("Back to News")}</a>
            ${Yn(t.tags)}
            <h1 lang="en">${t.title}</h1>
            <div class="article_info">
              ${br(t.author)}
              <span aria-hidden="true">•</span>
              <time datetime="${t.date}">${Dt(t.date)}</time>
              <span aria-hidden="true">•</span>
              <span>${t.readingTime} ${q()==="ru"?"мин чтения":"min read"}</span>
            </div>
            <p class="article-item-description">${t.description}</p>
          </header>
          ${q()==="ru"?`<p class="article-language-note">${a("This article is currently available in English.")}</p>`:""}
          <div class="article-content" lang="en">${t.html}</div>
        </article>
        ${wr(t.toc)}
      </div>
    </main>
    ${fr()}
    ${te()}
  `}function fr(){return`
    <div class="article-image-lightbox" role="dialog" aria-modal="true" aria-label="${a("Fullscreen article image")}" hidden data-article-lightbox>
      <button class="article-image-lightbox-backdrop" type="button" aria-label="${a("Close fullscreen image")}" data-article-lightbox-close></button>
      <figure class="article-image-lightbox-frame">
        <button class="article-image-lightbox-close demo-player-fullscreen" type="button" aria-label="${a("Close fullscreen image")}" title="${a("Close")}" data-article-lightbox-close>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
          </svg>
        </button>
        <img src="" alt="" data-article-lightbox-preview />
        <figcaption data-article-lightbox-caption hidden></figcaption>
      </figure>
    </div>
  `}function br(e){const t=`${q()==="ru"?"Автор:":"By"} ${e.name}`,i=`
    ${e.avatar?`<img class="article-author-avatar" src="${E(yr(e.avatar))}" alt="${E(`${a("Avatar")}: ${e.name}`)}" loading="lazy" />`:""}
    <span class="article-author-label">${E(t)}</span>
  `;return!e.url||!Ho(e.url)?`<span class="article-author">${i}</span>`:`
    <a class="article-author article-author-link" href="${E(e.url)}" target="_blank" rel="author noreferrer">
      ${i}
      <svg class="article-author-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M5 3.5h7.5V11M12.25 3.75 4 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </a>
  `}function yr(e){return/^(https?:|data:|blob:|\/)/.test(e)||e.startsWith("images/")?H(e):H(`images/${e}`)}function Qt(e,t){return e.map(n=>`
        <a class="article-toc-link article-toc-link-level-${n.level}" href="#${n.id}" data-article-toc-link="${n.id}" data-toc-context="${t}">
          <span>${E(n.title)}</span>
        </a>
      `).join("")}function wr(e){var o;if(!e.length)return"";const t=Qt(e,"desktop"),n=Qt(e,"mobile"),i=((o=e[0])==null?void 0:o.title)??a("Start");return`
    <aside class="article-toc" aria-label="${a("On this page")}">
      <div class="article-toc-panel">
        <p class="article-toc-title">${a("On this page")}</p>
        <div class="article-toc-progress" aria-hidden="true">
          <span data-article-progress-fill></span>
        </div>
        <p class="article-toc-progress-label"><span data-article-progress-label>0%</span> ${a("read")}</p>
        <nav class="article-toc-list">${t}</nav>
      </div>
    </aside>
    <div class="article-mobile-reader-nav" data-mobile-reader-nav>
      <button class="article-mobile-reader-button" type="button" data-mobile-toc-toggle aria-expanded="false" aria-controls="article-mobile-toc-sheet" aria-label="${a("Open article sections")}">
        <span class="article-mobile-progress" aria-hidden="true">
          <span data-article-progress-fill></span>
        </span>
        <span class="article-mobile-reader-copy">
          <span data-article-progress-label>0%</span>
          <strong data-current-section>${E(i)}</strong>
        </span>
        <span class="article-mobile-reader-action" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
      <div class="article-mobile-toc-sheet" id="article-mobile-toc-sheet" data-mobile-toc-sheet hidden>
        <div class="article-mobile-toc-header">
          <span>${a("On this page")}</span>
          <span><span data-article-progress-label>0%</span> ${a("read")}</span>
        </div>
        <nav class="article-mobile-toc-list">${n}</nav>
      </div>
    </div>
  `}function it(e=a("Page not found"),t=a("This route does not exist yet.")){V.innerHTML=`
    ${ee()}
    <main class="page-shell">
      <section class="container content-restriction safe-area-insets status-page">
        <p class="page-eyebrow">${a("404 / Page unavailable")}</p>
        <h1>${e}</h1>
        <p>${t}</p>
        <a class="header-buttons" href="${T("/")}">${a("Home")}</a>
      </section>
    </main>
    ${te()}
  `}function vr(){const e=document.querySelector(".article-content"),t=document.querySelector("[data-mobile-reader-nav]"),n=document.querySelector("[data-mobile-toc-toggle]"),i=document.querySelector("[data-mobile-toc-sheet]"),o=Array.from(document.querySelectorAll(".article-content h2[id], .article-content h3[id]")),l=Array.from(document.querySelectorAll("[data-article-toc-link]")),s=Array.from(document.querySelectorAll("[data-article-progress-fill]")),r=Array.from(document.querySelectorAll("[data-article-progress-label]")),c=Array.from(document.querySelectorAll("[data-current-section]"));if(!e||!o.length||!l.length)return;let d,u;const h=v=>{if(!(!n||!i||!t)){if(window.clearTimeout(d),n.setAttribute("aria-expanded",String(v)),v){i.hidden=!1,t.classList.remove("is-closing"),t.classList.add("is-open");return}t.classList.remove("is-open"),t.classList.add("is-closing"),d=window.setTimeout(()=>{i.hidden=!0,t.classList.remove("is-closing")},520)}},w=v=>{const g=document.getElementById(v);g&&(g.scrollIntoView({behavior:"smooth",block:"start"}),h(!1))},A=v=>{const g=v.closest(".article-toc-list, .article-mobile-toc-list");if(!g)return;const x=g.getBoundingClientRect(),$=v.getBoundingClientRect(),M=16,G=$.top<x.top+M,R=$.bottom>x.bottom-M;if(!G&&!R)return;const N=G?$.top-x.top-M:$.bottom-x.bottom+M;g.scrollTo({top:g.scrollTop+N,behavior:"smooth"})};l.forEach(v=>{v.addEventListener("click",g=>{const x=v.dataset.articleTocLink;x&&(g.preventDefault(),history.replaceState(null,"",`${window.location.pathname}${window.location.search}#${x}`),w(x))})}),n==null||n.addEventListener("click",()=>{const v=n.getAttribute("aria-expanded")==="true";h(!v)}),document.addEventListener("keydown",v=>{v.key==="Escape"&&h(!1)}),document.addEventListener("click",v=>{!t||!v.target||t.contains(v.target)||h(!1)});const k=()=>{var j;const v=window.scrollY+Math.min(180,window.innerHeight*.28),g=o.slice().reverse().find(O=>O.getBoundingClientRect().top+window.scrollY<=v)??o[0],x=g.id,$=e.offsetTop,M=e.offsetTop+e.scrollHeight-window.innerHeight,G=M<=$?1:Math.min(1,Math.max(0,(window.scrollY-$)/(M-$))),R=`${Math.round(G*100)}%`,N=((j=g.textContent)==null?void 0:j.trim())||"Start",ie=x!==u;u=x,s.forEach(O=>{O.style.transform=`scaleX(${G})`}),r.forEach(O=>{O.textContent=R}),c.forEach(O=>{O.textContent=N}),l.forEach(O=>{const ne=O.dataset.articleTocLink===x;O.classList.toggle("is-active",ne),O.setAttribute("aria-current",ne?"true":"false"),ne&&ie&&A(O)})};window.addEventListener("scroll",k,{passive:!0}),window.addEventListener("resize",k),k()}function Ar(){const e=Array.from(document.querySelectorAll("[data-demo-category-link]")),t=e.map(l=>{var s;return(s=document.getElementById(l.dataset.demoCategoryLink??""))==null?void 0:s.closest(".demo-group")}).filter(l=>!!l);if(!e.length||!t.length)return;let n;const i=l=>{const s=l.closest(".demo-category-list");if(!s||s.scrollWidth<=s.clientWidth)return;const r=s.getBoundingClientRect(),c=l.getBoundingClientRect(),d=12,u=c.left<r.left+d,h=c.right>r.right-d;if(!u&&!h)return;const w=u?c.left-r.left-d:c.right-r.right+d;s.scrollTo({left:s.scrollLeft+w,behavior:"smooth"})},o=()=>{var d;const l=window.scrollY+Math.min(180,window.innerHeight*.28),r=(d=(t.slice().reverse().find(u=>u.getBoundingClientRect().top+window.scrollY<=l)??t[0]).querySelector("h2[id]"))==null?void 0:d.id,c=r!==n;n=r,e.forEach(u=>{const h=u.dataset.demoCategoryLink===r;u.classList.toggle("is-active",h),h?u.setAttribute("aria-current","location"):u.removeAttribute("aria-current"),h&&c&&i(u)})};e.forEach(l=>{l.addEventListener("click",s=>{const r=l.dataset.demoCategoryLink,c=r?document.getElementById(r):null;!c||!r||(s.preventDefault(),history.replaceState(null,"",`${window.location.pathname}${window.location.search}#${r}`),c.scrollIntoView({behavior:"smooth",block:"start"}))})}),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),o()}function Zn(e){return[{id:"macos",title:"Mac",description:a("The native editor for your Mac. Build with AdaScript and Swift.")},{id:"windows",title:"Windows",description:a("Create Ada games on your Windows PC.")},{id:"linux",title:"Linux",description:a("Build with the open-source engine on Linux.")}].map(({id:n,title:i,description:o})=>{const l=e.platforms[n],s=l?sn(n,l):[];return`<article class="platform-download" aria-labelledby="download-${n}">
      <span class="platform-symbol platform-symbol-image" aria-hidden="true" style="--platform-icon: url('${H(`images/downloads/${n}.svg`)}')"></span>
      <h2 id="download-${n}">${i}</h2><p>${o}</p>
      <div class="platform-download-actions">${l&&s.length?s.map(r=>`<a class="header-buttons" href="${E(r.url)}">${a(Fi(r))} <span>v${E(l.version)}</span></a>`).join(""):`<span class="download-status">${a("Installer coming soon")}</span><a class="download-source-link" href="${E(e.latest.url)}">${a("Get the source code ↗")}</a>`}</div>
    </article>`}).join("")+`<article class="platform-download platform-download-ios" aria-labelledby="download-ios">
    <span class="platform-symbol" aria-hidden="true">▯</span>
    <h2 id="download-ios">iOS</h2><p>${a("Create and run AdaScript projects on iPad.")}</p>
    <div class="platform-download-actions"><a class="app-store-badge" href="${yt}" aria-label="${a("Download on the App Store")}"><img src="${H("images/downloads/app-store.svg")}" alt="${a("Download on the App Store")}" width="120" height="40" /></a></div>
  </article>`}function Sr(){const e=[a("Help me set up Ada Studio for this AI client. Check my OS and look for adastudio, including inside the installed editor. Check adastudio --help before using commands."),a("If Studio is missing, ask before installing anything. Find the official installer for my OS and CPU under Assets at https://github.com/AdaEngine/Ada/releases."),a("Windows x64: download adastudio.exe and run ./adastudio.exe install latest --format json in PowerShell. The installed CLI is adastudio.exe inside installedPath."),a("macOS on Apple silicon or Intel: download adastudio-macos-universal and its .sha256 from the same release. Verify it with shasum -a 256 -c adastudio-macos-universal.sha256, then run chmod +x adastudio-macos-universal and ./adastudio-macos-universal install latest --format json. The installed CLI is Contents/MacOS/adastudio inside the app at installedPath."),a("Linux: download adastudio-linux-x86_64 or adastudio-linux-aarch64 for my CPU and its .sha256 from the same release. With <asset> replaced by that file name, run sha256sum -c <asset>.sha256. After verification, run chmod +x <asset> and ./<asset> install latest --format json. The installed CLI is adastudio inside installedPath."),a("If I request a specific release, use its exact tag in place of latest. If a checksum fails, stop. If there is no compatible installer or Studio archive, explain what is missing and use the CLI guide at https://docs.adaengine.org/adaengine/studiocli/ or the download page at https://adaengine.org/download."),a("Find this client with adastudio mcp configure --list. Replace <client> with its ID and preview adastudio setup <client> --dry-run. Show me the MCP and skill changes. Ask before applying them and tell me if I should restart the client."),a("Create a new AdaScript project in a separate folder. Make a 2D game where the arrow keys move a robot who collects five stars. Show the score and a win screen. Run adastudio validate --project . from the project folder, fix any errors and explain how to play.")].join(`

`);return`
    <ul class="build-agents">
      <li>Claude Code</li><li>Codex</li><li>Grok Build</li><li>Antigravity</li>
    </ul>
    <details class="build-prompt">
      <summary id="prompt-label">${a("Preview prompt")}</summary>
      <textarea readonly rows="7" aria-labelledby="prompt-label">${E(e)}</textarea>
    </details>`}function Er(){const e=V.querySelector(".build-cli"),t=e==null?void 0:e.querySelector("details"),n=e==null?void 0:e.querySelector("textarea"),i=e==null?void 0:e.querySelector("button"),o=e==null?void 0:e.querySelector('[role="status"]');if(!t||!n||!i||!o)return;let l;i.addEventListener("click",async()=>{window.clearTimeout(l);try{await navigator.clipboard.writeText(n.value),o.textContent=a("Copied"),l=window.setTimeout(()=>{o.textContent=""},2500)}catch{t.open=!0,n.focus(),n.select(),o.textContent=a("Copy the selected prompt manually.")}})}function kr(){const e=[{id:"playground",context:a("In your browser"),name:"Playground",description:a("Try a game idea in your browser. Build a scene and play it right away, without installing anything."),artwork:`<img src="${H("images/build/mascots.webp")}" alt="" />`,action:a("Open Playground"),href:Vn(),icon:"M5 12h14m-6-6 6 6-6 6"},{id:"cli",context:a("With an AI agent"),name:"Ada Studio CLI",description:a("Paste the prompt into your agent to connect Ada Studio and build a game where you collect stars."),artwork:'<code class="build-terminal"><span>$ <b>adastudio</b> setup codex</span><span>$ <i></i></span></code>',action:a("CLI guide"),href:"https://docs.adaengine.org/adaengine/studiocli/",icon:"M6 18 18 6M6 6h12v12"},{id:"studio",context:a("On your desktop"),name:"Ada Studio",description:a("Design levels, animate characters and write scripts in one editor. Test your game as you work."),artwork:`<img src="${H("images/build/studio-animation.webp")}" alt="" />`,action:a("Download Ada Studio"),href:T("/download"),icon:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"}];V.innerHTML=`${ee()}
    <main class="page-shell build-page">
      <div class="container build-content">
        <header class="build-hero">
          <img src="${H("images/ae_logo_white.svg")}" width="48" height="34" alt="" />
          <h1>${a("Build with Ada")}</h1>
          <p>${a("Where do you want to start?")}</p>
        </header>
        <div class="build-grid">
          ${e.map(t=>`
            <article class="build-card build-${t.id}">
              <div class="build-art" aria-hidden="true">${t.artwork}</div>
              <div class="build-copy">
                <span>${t.context}</span>
                <h2>${t.name}</h2>
                <p>${t.description}</p>
                ${t.id==="cli"?Sr():""}
                <div class="build-actions">
                  ${t.id==="cli"?`
                    <button class="build-action" type="button">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></svg>
                      ${a("Copy prompt")}
                    </button>`:""}
                  <a class="build-action" href="${E(t.href)}">${t.action}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${t.icon}"/></svg>
                  </a>
                </div>
                ${t.id==="cli"?'<div role="status"></div>':""}
              </div>
            </article>`).join("")}
        </div>
      </div>
    </main>${te()}`,Er()}function xr(){V.innerHTML=`${ee()}
    <main class="page-shell download-page-shell"><section class="container content-restriction download-page">
      <header class="download-hero"><p class="hero-eyebrow">${a("Make something of your own")}</p>
        <h1>${a("Download Ada")}</h1><p>${a("Choose your platform. Start building.")}</p>
        <div class="download-release-links">
          <a class="download-release" href="${T("/articles/introducing-adaengine-1-1-0")}">${a("What's new in 1.1.0")} <span aria-hidden="true">↗</span></a>
          <a class="download-release" data-release-link href="${Xe.url}">${a("Release notes ·")} <span data-download-version>v${Xe.version}</span> ↗</a>
        </div>
      </header>
      <div class="download-grid" data-download-cards>${Zn(wt)}</div>
      <p class="download-footnote">${a("Ada is free and open source. Desktop downloads appear here as installers are released.")}</p>
    </section></main>${te()}`}async function Cr(){const e=document.querySelector("[data-download-cards]");if(!e)return;const t=await ji(),n=t.latest;document.querySelectorAll("[data-download-version]").forEach(i=>{i.textContent=`v${n.version}`}),document.querySelectorAll("[data-release-link]").forEach(i=>{i.href=n.url}),e.innerHTML=Zn(t)}async function $r(){if(Fe!==kt(me))return;V.classList.remove("store-app");const e=ye(me),t=an(window.location.pathname,"/");if(t.name==="pricing"||t.name==="legal"){nt(Zt(t)),V.innerHTML=`${ee()}${t.name==="pricing"?Wi(T,q()):qi(t.page,T,q())}${te()}`;return}if(/^\/store(\/|$)/.test(e)||(window.location.hostname.startsWith("store.")||window.location.hostname.startsWith("store-test."))&&e==="/"){const{renderStore:n}=await _t(async()=>{const{renderStore:i}=await import("./store-CcuAqImW.js");return{renderStore:i}},__vite__mapDeps([0,1,2]));await n(V,ee,At,te);return}if(/^\/(cloud|games)(\/|$)/.test(e)||/^cloud(?:-test)?\./.test(window.location.hostname)&&e==="/"){const{renderCloud:n}=await _t(async()=>{const{renderCloud:i}=await import("./cloud-BWUD9GSq.js");return{renderCloud:i}},__vite__mapDeps([3,1,4]));await n(V,ee,At,void 0,te);return}if(nt(Zt(t)),t.name==="studio"){V.innerHTML=`${ee()}${Hi(T,H)}${te()}`;return}if(t.name==="build"){kr();return}if(t.name==="download"){xr();return}if(t.name==="home"){mr();return}if(t.name==="blog"){Jo();return}if(t.name==="demos"){Qo(await jn());return}if(t.name==="demo"){await ir(t.slug);return}if(t.name==="static-page"){ur(t.page);return}if(t.name==="article"){gr(t.slug);return}it()}function At(){Ui(xe);const e=document.querySelector(".header"),t=document.querySelector(".burger-container");if(!e||e.dataset.navigationReady==="true")return;e.dataset.navigationReady="true";let n,i;const o=l=>{if(!(!e||!t)){if(window.clearTimeout(n),window.clearTimeout(i),e.classList.toggle("menu-opened",l),document.body.classList.toggle("menu-opened",l),t.setAttribute("aria-expanded",String(l)),t.setAttribute("aria-label",a(l?"Close menu":"Open menu")),l){e.classList.remove("menu-closing"),e.classList.add("menu-opening"),n=window.setTimeout(()=>{e.classList.remove("menu-opening")},620);return}e.classList.remove("menu-opening"),e.classList.add("menu-closing"),i=window.setTimeout(()=>{e.classList.remove("menu-closing")},760)}};t==null||t.addEventListener("click",()=>{o(!(e!=null&&e.classList.contains("menu-opened")))}),document.querySelectorAll(".navigation-item-link").forEach(l=>{l.addEventListener("click",()=>{o(!1)})})}function Ir(){At(),en();const e=document.querySelector(".feature-modal"),t=document.querySelector("#feature-modal-title"),n=document.querySelector("#feature-modal-description"),i=document.querySelector("#feature-modal-kicker"),o=document.querySelector("#feature-modal-visual"),l=()=>{e&&(e.hidden=!0,document.body.classList.remove("modal-opened"))};document.querySelectorAll("[data-feature-index]").forEach(s=>{s.addEventListener("click",()=>{const r=Number(s.dataset.featureIndex),c=Ze[r];!c||!e||!t||!n||!i||!o||(t.textContent=c.title,n.textContent=Wo(c),i.textContent=`${a("Feature")} ${String(Number(s.dataset.featurePosition)||r+1).padStart(2,"0")}`,e.hidden=!1,document.body.classList.add("modal-opened"),o.innerHTML=Pr(c),en())})}),document.querySelectorAll("[data-modal-close]").forEach(s=>s.addEventListener("click",l)),document.addEventListener("keydown",s=>{s.key==="Escape"&&l()}),Lr(),Tr(),Rr(),_r(),Ar(),vr(),Dr(),Mr()}function en(){document.querySelectorAll("[data-feature-preview]:not([data-preview-listeners-ready])").forEach(e=>{const t=e.querySelector(".feature-media-gif");if(!t)return;e.dataset.previewListenersReady="true";const n=()=>e.classList.add("is-loaded");t.addEventListener("load",n,{once:!0}),t.addEventListener("error",()=>e.classList.add("has-load-error"),{once:!0}),t.complete&&t.naturalWidth>0&&n()})}function Tr(){const e=document.querySelector("[data-hero-gif-src]"),t=e==null?void 0:e.dataset.heroGifSrc;if(!e||!t)return;const n=new Image;n.onload=()=>{var r;n.className="hero-gif",n.alt="",n.decoding="async",(r=e.querySelector(".ae-logo-header"))==null||r.replaceWith(n);const i=document.createElement("canvas");i.width=1,i.height=1;const o=i.getContext("2d",{willReadFrequently:!0});if(!o)return;let l={red:34,green:148,blue:255};const s=()=>{try{o.clearRect(0,0,1,1),o.drawImage(n,0,0,1,1);const[c,d,u,h]=o.getImageData(0,0,1,1).data;h>0&&c+d+u>8&&(l={red:Math.round(l.red*.7+c*.3),green:Math.round(l.green*.7+d*.3),blue:Math.round(l.blue*.7+u*.3)},e.style.setProperty("--hero-ambient",`${l.red} ${l.green} ${l.blue}`),e.classList.add("has-ambient-light"))}catch{}window.setTimeout(s,600)};s()},n.src=t}function Pr(e){const t=e.gif?H(e.gif):"";return`
    <div class="feature-modal-media feature-media-slot" data-feature-preview>
      ${t?`<img class="feature-media-gif" src="${t}" alt="" decoding="async" />`:""}
      <span class="feature-media-loader" aria-label="${a("Loading animated feature preview")}">
        <span class="feature-media-spinner" aria-hidden="true"></span>
        <span>${a("Loading preview")}</span>
      </span>
    </div>
  `}function Mr(){document.querySelectorAll("[data-article-comparison-range]").forEach(e=>{var n;const t=(n=e.closest("[data-article-comparison]"))==null?void 0:n.querySelector(".article-comparison-frame");t&&e.addEventListener("input",()=>{t.style.setProperty("--comparison-position",`${e.value}%`),e.setAttribute("aria-valuetext",`${e.value}% ${e.dataset.beforeLabel}`)})})}function Dr(){const e=document.querySelector("[data-article-lightbox]"),t=e==null?void 0:e.querySelector("[data-article-lightbox-preview]"),n=e==null?void 0:e.querySelector("[data-article-lightbox-caption]"),i=e==null?void 0:e.querySelector(".article-image-lightbox-close");let o=null;if(!e||!t||!n)return;const l=()=>{e.hidden=!0,t.removeAttribute("src"),document.body.classList.remove("article-lightbox-open"),o instanceof HTMLElement&&o.focus()},s=r=>{var u,h;const c=r.closest("figure"),d=((h=(u=c==null?void 0:c.querySelector("figcaption"))==null?void 0:u.textContent)==null?void 0:h.trim())??"";o=document.activeElement,t.src=r.currentSrc||r.src,t.alt=r.alt,n.textContent=d,n.hidden=!d,e.hidden=!1,document.body.classList.add("article-lightbox-open"),i==null||i.focus()};document.querySelectorAll("[data-article-lightbox-image]").forEach(r=>{r.addEventListener("click",()=>s(r)),r.addEventListener("keydown",c=>{c.key!=="Enter"&&c.key!==" "||(c.preventDefault(),s(r))})}),e.querySelectorAll("[data-article-lightbox-close]").forEach(r=>{r.addEventListener("click",l)}),document.addEventListener("keydown",r=>{r.key==="Escape"&&!e.hidden&&l()})}function Rr(){const e=document.querySelector(".demo-player:not(.demo-player-empty)"),t=e==null?void 0:e.querySelector("[data-demo-fullscreen]");if(!e||!t)return;const n=e.closest(".demo-browser-game")?e.querySelector("iframe"):null,i=document,o=e,l=document.fullscreenEnabled||i.webkitFullscreenEnabled||typeof e.requestFullscreen=="function"||typeof o.webkitRequestFullscreen=="function",s=()=>document.fullscreenElement??i.webkitFullscreenElement??null,r=()=>s()===e;let c=!1;const d=()=>{c=!0,e.classList.add("is-viewport-fullscreen"),document.body.classList.add("demo-viewport-fullscreen-open"),k()},u=()=>{c=!1,e.classList.remove("is-viewport-fullscreen"),document.body.classList.remove("demo-viewport-fullscreen-open"),k()},h=async()=>l?typeof e.requestFullscreen=="function"?(await e.requestFullscreen(),!0):typeof o.webkitRequestFullscreen=="function"?(await o.webkitRequestFullscreen(),!0):!1:!1,w=async()=>{try{if(await h())return}catch(g){console.warn("Native fullscreen is unavailable, using viewport fullscreen fallback",g)}d()},A=async()=>{var g;if(c){u();return}if(typeof document.exitFullscreen=="function"){await document.exitFullscreen();return}await((g=i.webkitExitFullscreen)==null?void 0:g.call(i))},k=()=>{const g=r()||c;e.classList.toggle("is-fullscreen",g),t.setAttribute("aria-label",a(g?"Exit demo fullscreen":"Open demo fullscreen")),t.title=a(g?"Exit fullscreen":"Open fullscreen")};t.addEventListener("click",async()=>{try{if(r()||c){await A();return}await w(),n==null||n.focus({preventScroll:!0})}catch(g){console.error("Failed to toggle demo fullscreen",g)}}),document.addEventListener("fullscreenchange",k),document.addEventListener("webkitfullscreenchange",k);const v=g=>{g.key==="Escape"&&c&&u()};document.addEventListener("keydown",v),n==null||n.addEventListener("load",()=>{var g;(g=n.contentDocument)==null||g.addEventListener("keydown",v)}),k()}function _r(){const e=document.querySelector(".demo-player:not(.demo-player-empty)"),t=e==null?void 0:e.querySelector("iframe");if(!e||!t||e.closest(".demo-browser-game"))return;const n=document.createElement("canvas");n.width=1,n.height=1;const i=n.getContext("2d",{willReadFrequently:!0});if(!i)return;let o=0,l=0,s={red:34,green:211,blue:238};const r=(u,h,w)=>{s={red:Math.round(s.red*.7+u*.3),green:Math.round(s.green*.7+h*.3),blue:Math.round(s.blue*.7+w*.3)},e.style.setProperty("--demo-ambient",`${s.red} ${s.green} ${s.blue}`),e.classList.add("has-ambient-light")},c=u=>{if(u.origin!==window.location.origin)return;const h=u.data;if(!h||typeof h!="object"||h.type!=="ada-demo-ambient"||!Array.isArray(h.color)||h.color.length<3)return;const[w,A,k]=h.color.map(Number);[w,A,k].every(Number.isFinite)&&r(w,A,k)},d=()=>{var u;try{const h=(u=t.contentDocument)==null?void 0:u.querySelector("canvas");if(!h||h.width<=0||h.height<=0){l+=1,o=window.setTimeout(d,l<120?250:1e3);return}const w=Math.max(0,Math.floor(h.width*.5)),A=Math.max(0,Math.floor(h.height*.42));i.clearRect(0,0,1,1),i.drawImage(h,w,A,1,1,0,0,1,1);const[k,v,g,x]=i.getImageData(0,0,1,1).data;x>0&&k+v+g>8&&r(k,v,g),l=0,o=window.setTimeout(d,450)}catch{l+=1,o=window.setTimeout(d,l<12?450:1200)}};t.addEventListener("load",()=>{window.clearTimeout(o),l=0,o=window.setTimeout(d,500)}),window.addEventListener("message",c),o=window.setTimeout(d,500)}function Lr(){const e=document.querySelector(".showcase-carousel"),t=Array.from(document.querySelectorAll(".showcase-slide")),n=Array.from(document.querySelectorAll(".showcase-carousel-dot"));if(!e||t.length<2)return;let i=0,o;const l=r=>{i=(r+t.length)%t.length,t.forEach((c,d)=>{const u=d===i;c.classList.toggle("is-active",u),c.setAttribute("aria-hidden",String(!u)),c.querySelectorAll("a").forEach(h=>{h.tabIndex=u?0:-1})}),n.forEach((c,d)=>{c.classList.toggle("is-active",d===i),c.setAttribute("aria-current",d===i?"true":"false")})},s=()=>{window.clearInterval(o),o=window.setInterval(()=>{l(i+1)},5e3)};n.forEach((r,c)=>{r.addEventListener("click",()=>{l(c),s()})}),e.addEventListener("mouseenter",()=>window.clearInterval(o)),e.addEventListener("mouseleave",s),e.addEventListener("focusin",()=>window.clearInterval(o)),e.addEventListener("focusout",s),l(0),s()}$r().catch(e=>{console.error(e),it(a("Page failed to load"),a("Refresh the page or try again in a moment."))}).then(()=>{try{Ir()}catch(e){console.error("Failed to initialize page interactions",e)}Vo(),Cr()});export{Or as a,le as b,Je as c,Oe as d,Ne as f,q as g,rn as l,Nr as m,Oi as p,a as t,ye as w};
