import{t as e}from"./routing-D595swhm.js";import{r as de}from"./index-BFec9wwn.js";import"./modulepreload-polyfill-B5Qt9EMX.js";function ue(n,o){const w=["ada","three","roblox","godot","unity","unreal"].map(k=>{const Y=o.includes(k);return`<td data-engine="${k}">
      <svg class="mark ${Y?"yes":"no"}" aria-hidden="true"><use href="#${Y?"check":"close"}"/></svg>
      <span class="sr-only">${Y?e("Yes"):e("No")}</span>
    </td>`});return`<tr><th scope="row">${n}</th>${w.join("")}</tr>`}function qe(n){return`
    <section class="chapter" id="engines" aria-labelledby="engines-title">
      <div class="wrap">
        <h2 id="engines-title">${e("How AdaEngine compares")}</h2>
        <table id="engine-table" aria-labelledby="engines-title">
          <thead>
            <tr>
              <td></td>
              <th scope="col" data-engine="ada"><img src="${n("images/ae_logo_white.svg")}" alt="" width="36" height="26">AdaEngine</th>
              <th scope="col" data-engine="three">Three.js</th>
              <th scope="col" data-engine="roblox">Roblox Studio</th>
              <th scope="col" data-engine="godot">Godot</th>
              <th scope="col" data-engine="unity">Unity</th>
              <th scope="col" data-engine="unreal">Unreal Engine</th>
              <th scope="col" id="engine-pair" hidden>
                <label class="engine-picker">
                  <span id="engine-name" aria-hidden="true">Godot</span>
                  <svg aria-hidden="true"><use href="#down"/></svg>
                  <select id="engine-choice" aria-label="${e("Compare AdaEngine with")}" aria-controls="engine-table">
                    <option value="three">Three.js</option>
                    <option value="roblox">Roblox Studio</option>
                    <option value="godot" selected>Godot</option>
                    <option value="unity">Unity</option>
                    <option value="unreal">Unreal Engine</option>
                  </select>
                </label>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">${e("AI in the editor")}</th>
              <td data-engine="ada"><span class="fact violet" lang="en">Agent Mode</span></td>
              <td data-engine="three"><span class="fact gold">${e("External")}</span></td>
              <td data-engine="roblox"><span class="fact violet" lang="en">Assistant</span></td>
              <td data-engine="godot"><span class="fact gold">${e("Add-on")}</span></td>
              <td data-engine="unity"><span class="fact blue">${e("Package")}</span></td>
              <td data-engine="unreal"><span class="fact gold">${e("Plugin")}</span></td>
            </tr>
            <tr>
              <th scope="row">${e("Gameplay code")}</th>
              <td data-engine="ada"><span class="fact coral">Swift</span></td>
              <td data-engine="three"><span class="fact gold">JavaScript</span></td>
              <td data-engine="roblox"><span class="fact blue">Luau</span></td>
              <td data-engine="godot"><span class="fact blue">GDScript</span></td>
              <td data-engine="unity"><span class="fact violet">C#</span></td>
              <td data-engine="unreal"><span class="fact coral">C++</span></td>
            </tr>
            <tr>
              <th scope="row">${e("Scene object")}</th>
              <td data-engine="ada"><span class="fact green">Entity</span></td>
              <td data-engine="three"><span class="fact blue">Object3D</span></td>
              <td data-engine="roblox"><span class="fact violet">Instance</span></td>
              <td data-engine="godot"><span class="fact blue">Node</span></td>
              <td data-engine="unity"><span class="fact green">GameObject</span></td>
              <td data-engine="unreal"><span class="fact green">Actor</span></td>
            </tr>
            ${ue(e("Desktop app export"),["ada","godot","unity","unreal"])}
            ${ue(e("Self-hosted web build"),["ada","three","godot","unity","unreal"])}
            <tr>
              <th scope="row">${e("iPhone editor")}</th>
              <td data-engine="ada"><span class="editor-app native">Ada Studio</span></td>
              <td data-engine="three"><span class="editor-app absent">${e("No")}</span></td>
              <td data-engine="roblox"><span class="editor-app absent">${e("No")}</span></td>
              <td data-engine="godot"><span class="editor-app separate">Xogot</span></td>
              <td data-engine="unity"><span class="editor-app absent">${e("No")}</span></td>
              <td data-engine="unreal"><span class="editor-app absent">${e("No")}</span></td>
            </tr>
            ${ue(e("Android APK export"),["ada","godot","unity","unreal"])}
            ${ue(e("MIT-licensed core"),["ada","three","godot"])}
          </tbody>
        </table>
        <details class="engine-notes">
          <summary><span>${e("How we compared")}</span><svg aria-hidden="true"><use href="#down"/></svg></summary>
          <p>${e("We show one language and one scene object per engine. A check in an export row means you can ship without a third-party wrapper. Web export means you can host the build yourself. For iPhone, we looked for native apps that can edit a scene on the device.")}</p>
          <div class="engine-source" data-engine="ada">
            <h3>AdaEngine</h3>
            <div>
              <p>${e("On iPhone, the agent runs inside Ada Studio. On macOS, Agent Mode connects to external agents via ACP. The Mac app exports AdaScript projects to macOS, Android and the web.")}</p>
              <div class="source-links">
                <a href="${n("articles/introducing-adaengine-1-0-0/")}?lang=en#agent-mode" hreflang="en">Agent Mode</a>
                <a href="${n("articles/introducing-adaengine-1-0-0/")}?lang=en#adascript-a-language-for-game-logic" hreflang="en">Swift &amp; AdaScript</a>
                <a href="${n("articles/introducing-adaengine-1-0-0/")}?lang=en#entity-data-component" hreflang="en">Entity</a>
                <a href="${n("articles/introducing-adaengine-1-0-0/")}?lang=en#studio-on-desktop-and-mobile" hreflang="en">Ada Studio Mobile</a>
                <a href="${n("articles/introducing-adaengine-1-0-0/")}?lang=en#mobile-agents-and-background-tasks" hreflang="en">${e("Agent on iPhone")}</a>
                <a href="${n("articles/introducing-adaengine-1-0-0/")}?lang=en#automation-through-the-cli" hreflang="en">adastudio export</a>
                <a href="https://github.com/AdaEngine/Ada" hreflang="en">MIT</a>
              </div>
            </div>
          </div>
          <div class="engine-source" data-engine="three">
            <h3>Three.js</h3>
            <div>
              <p>${e("Three.js runs in the browser. You can use a coding agent in your IDE. Packaging a desktop app or APK takes a separate wrapper.")}</p>
              <div class="source-links">
                <a href="https://github.com/mrdoob/three.js" hreflang="en">${e("Library")}</a>
                <a href="https://threejs.org/manual/pages/fundamentals.html" hreflang="en">JavaScript</a>
                <a href="https://threejs.org/docs/pages/Object3D.html" hreflang="en">Object3D</a>
                <a href="https://threejs.org/editor/" hreflang="en">${e("Web editor")}</a>
                <a href="https://threejs.org/manual/pages/installation.html" hreflang="en">${e("Building")}</a>
                <a href="https://github.com/mrdoob/three.js/blob/dev/LICENSE" hreflang="en">MIT</a>
              </div>
            </div>
          </div>
          <div class="engine-source" data-engine="roblox">
            <h3>Roblox Studio</h3>
            <div>
              <p>${e("Assistant edits objects and scripts in Roblox Studio on Windows and macOS. Games stay on Roblox, even when played in a browser.")}</p>
              <div class="source-links">
                <a href="https://create.roblox.com/docs/assistant/guide" hreflang="en">Assistant</a>
                <a href="https://create.roblox.com/docs/luau" hreflang="en">Luau</a>
                <a href="https://create.roblox.com/docs/projects/data-model" hreflang="en">Instance</a>
                <a href="https://create.roblox.com/docs/studio/setup" hreflang="en">${e("Editor")}</a>
                <a href="https://create.roblox.com/docs/production/publishing/publish-games-and-places" hreflang="en">${e("Publishing")}</a>
                <a href="https://en.help.roblox.com/hc/en-us/articles/115004647846-Roblox-Terms-of-Use" hreflang="en">${e("Terms")}</a>
                <a href="https://en.help.roblox.com/hc/en-us/articles/56268653893524-Play-Roblox-in-Your-Web-Browser-Web-Play-Beta" hreflang="en">${e("Web Play")}</a>
              </div>
            </div>
          </div>
          <div class="engine-source" data-engine="godot">
            <h3>Godot</h3>
            <div>
              <p>${e("Xogot is an independent editor for Godot projects on iPhone. Godot MCP connects agents through a community add-on. The Godot 4 web build here uses GDScript.")}</p>
              <div class="source-links">
                <a href="https://godotengine.org/asset-library/asset/5470" hreflang="en">Godot MCP</a>
                <a href="https://docs.godotengine.org/en/stable/getting_started/step_by_step/scripting_languages.html" hreflang="en">GDScript &amp; C#</a>
                <a href="https://docs.godotengine.org/en/stable/getting_started/step_by_step/nodes_and_scenes.html" hreflang="en">Node</a>
                <a href="https://xogot.com/ios/" hreflang="en">Xogot</a>
                <a href="https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html" hreflang="en">godot --export-release</a>
                <a href="https://godotengine.org/license/" hreflang="en">MIT</a>
                <a href="https://docs.godotengine.org/en/stable/tutorials/export/index.html" hreflang="en">${e("Platforms")}</a>
                <a href="https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html" hreflang="en">${e("Web")}</a>
              </div>
            </div>
          </div>
          <div class="engine-source" data-engine="unity">
            <h3>Unity</h3>
            <div>
              <p>${e("The Unity AI package includes Assistant. In Agent mode it can edit scenes and assets. The editor runs on Windows, macOS and Linux.")}</p>
              <div class="source-links">
                <a href="https://docs.unity.com/en-us/engine/6000.5/manual/packages-list/packages-all/pack-safe/com-unity-ai-assistant" hreflang="en">Assistant</a>
                <a href="https://docs.unity.com/en-us/engine/6000.5/manual/scripting/get-started/intro-to" hreflang="en">C#</a>
                <a href="https://docs.unity.com/en-us/engine/6000.7/manual/working-with-gameobjects/gameobject-fundamentals/class-game-object" hreflang="en">GameObject</a>
                <a href="https://docs.unity.com/en-us/engine/6000.0/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements" hreflang="en">${e("System requirements")}</a>
                <a href="https://docs.unity.com/en-us/unity-cli/reference/editor-project-commands" hreflang="en">unity build</a>
                <a href="https://unity.com/legal/editor-terms-of-service/software" hreflang="en">${e("Terms")}</a>
                <a href="https://docs.unity.com/en-us/engine/6000.7/script-reference/unityeditor/buildtarget" hreflang="en">${e("Platforms")}</a>
                <a href="https://docs.unity.com/en-us/engine/6000.3/manual/platform-specific/webgl/building-distribution/deploying" hreflang="en">${e("Web")}</a>
              </div>
            </div>
          </div>
          <div class="engine-source" data-engine="unreal">
            <h3>Unreal Engine</h3>
            <div>
              <p>${e("The experimental Unreal MCP plugin connects agents to the editor. WebAssembly builds in Unreal Engine 5.9 require at least one C++ class.")}</p>
              <div class="source-links">
                <a href="https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor" hreflang="en">Unreal MCP</a>
                <a href="https://dev.epicgames.com/documentation/unreal-engine/coding-in-unreal-engine-blueprint-vs-cplusplus" hreflang="en">C++ &amp; Blueprints</a>
                <a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/components-in-unreal-engine" hreflang="en">Actor</a>
                <a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/hardware-and-software-specifications-for-unreal-engine" hreflang="en">${e("System requirements")}</a>
                <a href="https://dev.epicgames.com/documentation/unreal-engine/build-operations-cooking-packaging-deploying-and-running-projects-in-unreal-engine?lang=en-US" hreflang="en">RunUAT BuildCookRun</a>
                <a href="https://www.unrealengine.com/eula/unreal?lang=en-US" hreflang="en">${e("Terms")}</a>
                <a href="https://dev.epicgames.com/documentation/unreal-engine/packaging-android-projects-in-unreal-engine?lang=en-US" hreflang="en">Android</a>
                <a href="https://dev.epicgames.com/documentation/unreal-engine/packaging-your-project-for-webassembly" hreflang="en">WebAssembly</a>
              </div>
            </div>
          </div>
        </details>
      </div>
    </section>
  `}function Ye(n,o,w,k){return`
    <section class="chapter" id="news" aria-labelledby="news-title">
      <div class="wrap">
        <h2 class="chapter-title" id="news-title">${e("Latest news")}</h2>
        <div class="news-layout">
          <article class="spotlight">
            <a class="lead-story" href="${w}" hreflang="en" aria-labelledby="release-title">
              <div class="news-cover" aria-hidden="true">
                <img class="globe" src="${o(de.image)}" width="1440" height="900" alt="" loading="lazy" decoding="async">
                <span class="cover-title">AdaEngine <b>1.2.0</b></span>
                <img class="news-preview robots" src="${w}media/spatial-inspector.jpg" width="2560" height="1392" alt="" loading="lazy" decoding="async">
                <img class="news-preview storm" src="${w}media/storm-pass.jpg" width="1440" height="810" alt="" loading="lazy" decoding="async">
              </div>
              <h3 id="release-title">${e(de.title)}</h3>
            </a>
            <p class="story-summary"><span>${e("AdaEngine now supports OpenXR and WebXR. See how we built")}</span>
              <a class="to-robots" href="${w}#spatial-adaui" hreflang="en">${e("health bars in 3D")}</a>
              <span>${e("and")}</span> <a class="to-storm" href="${w}#movie-maker" hreflang="en">${e("edited Storm Pass")}</a>
              <span>${e("in Ada Studio.")}</span></p>
            <span class="edition">${e(de.label)}</span>
          </article>
          <div class="news-list">
            ${k}
            <a class="more-news" href="${n("/blog")}">${e("All news")}</a>
          </div>
        </div>
      </div>
    </section>
  `}function Ne(n,o){return`
    <section id="games" class="showcase" aria-labelledby="games-title">
      <div class="road">
        <button class="rover" id="rover" aria-label="${e("Make the rover jump")}" type="button">
          <svg viewBox="0 0 104 64" aria-hidden="true">
            <defs>
              <g id="tyre">
                <circle r="10.5" fill="#111215" stroke="#8599a5" stroke-dasharray="3.4 2.1" stroke-width="2.1"/>
                <circle r="7.5" fill="#293642" stroke="#738794" stroke-width="1.2"/>
                <path d="M0-6V6M-5-3 5 3M5-3-5 3" stroke="#738794" stroke-width="2.4"/>
                <circle r="3" fill="#f3a650"/>
              </g>
            </defs>
            <ellipse class="shade" cx="52" cy="61.4" rx="45" ry="2" fill="#43505a"/>
            <g class="spray" fill="#b9dae5">
              <circle cx="17" cy="60" r="2"/><circle cx="16" cy="60" r="1.5"/>
              <circle cx="83" cy="60" r="1.5"/><circle cx="82" cy="60" r="2"/>
            </g>
            <g class="chassis">
              <g class="suspension">
                <path d="m25 29-3-17" stroke="#bcc8cd" stroke-width="2"/><circle class="beacon" cx="22" cy="11" r="3" fill="#ff954a"/>
                <g class="dish">
                  <path d="M41 29V17" stroke="#768591" stroke-width="4"/>
                  <path d="M30 14Q46 27 52 6Z" fill="#bac5c9"/>
                  <path d="m41 13-3-7" stroke="#dae2e6" stroke-width="2"/>
                </g>
                <path d="M49 32V22h17v10" fill="#4a5967"/>
                <rect x="46" y="12" width="27" height="17" rx="6" fill="#dde6e6"/>
                <rect x="52" y="14" width="20" height="13" rx="4" fill="#131b22"/>
                <path class="eyes" d="M58 19v3m9-3v3" stroke="#73ebfc" stroke-width="2.8" stroke-linecap="round"/>
                <rect x="12" y="27" width="79" height="16" rx="5" fill="#e7631c"/>
                <path d="M13 30h76v5H13Z" fill="#ff9a42"/>
                <path d="M20 30h10m4 0h8M70 31h9" stroke="#ffc376" stroke-width="3"/>
                <rect x="8" y="32" width="6" height="6" rx="2" fill="#ff4f38"/>
                <rect x="85" y="30" width="7" height="7" rx="2" fill="#fff5c3"/>
                <path d="M17 40h69l-4 9H20Z" fill="#46525c"/>
              </g>
              <g transform="translate(23 50)"><use class="wheel" href="#tyre"/></g>
              <g transform="translate(51 50)"><use class="wheel" href="#tyre"/></g>
              <g transform="translate(79 50)"><use class="wheel" href="#tyre"/></g>
            </g>
          </svg>
        </button>
      </div>
      <div class="wrap showcase-heading">
        <h2 id="games-title" lang="en">Showcases</h2>
        <div class="arrows">
          <button type="button" id="prev" class="icon" aria-label="${e("Previous game")}"><svg aria-hidden="true"><use href="#arrow"/></svg></button>
          <button type="button" id="next" class="icon" aria-label="${e("Next game")}"><svg aria-hidden="true"><use href="#arrow"/></svg></button>
        </div>
      </div>
      <div class="gallery" id="gallery" role="group" aria-labelledby="games-title">
        <button type="button" class="shot" data-game="medival" data-place="center" aria-haspopup="dialog">
          <img src="${o("showcases/home/medival.png")}" width="1024" height="700" alt="${e("A walled settlement around an altar in a green valley")}" loading="lazy" decoding="async">
          <span class="neighbor">Medival God</span>
          <span class="enlarge"><svg aria-hidden="true"><use href="#expand"/></svg></span>
        </button>
        <button type="button" class="shot" data-game="zerg" data-place="next">
          <img src="${o("showcases/home/zerg.jpg")}" width="1920" height="1080" alt="${e("The Conductor in front of the foundry furnace")}" loading="lazy" decoding="async">
          <span class="neighbor">Zerg Rush</span>
          <span class="enlarge"><svg aria-hidden="true"><use href="#expand"/></svg></span>
        </button>
        <button type="button" class="shot" data-game="norma" data-place="prev">
          <img src="${o("showcases/home/norma.png")}" width="1280" height="720" alt="${e("An operator faces targets at Range 06")}" loading="lazy" decoding="async">
          <span class="neighbor">Норма потерь</span>
          <span class="enlarge"><svg aria-hidden="true"><use href="#expand"/></svg></span>
        </button>
        <div class="game-info">
          <div class="game-copy" aria-live="polite" aria-atomic="true">
            <h3 id="game-title">Medival God</h3>
            <p id="description">${e("Build walls and defend the altar against a siege.")}</p>
          </div>
          <div class="game-actions">
            <button class="watch" id="excerpt" type="button" aria-haspopup="dialog">
              <span class="reel"><svg aria-hidden="true"><use href="#play"/></svg></span>
              <span id="clip-label">${e("Card reveal")}</span>
            </button>
            <a hidden class="plain route" id="play-zerg" href="${n("/demos/zerg-rush")}" aria-label="${e("Play Zerg Rush")}">
              <span>${e("Play")}</span><svg aria-hidden="true"><use href="#arrow"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  `}function Ge(n,o){return`
    <section class="chapter" id="features" aria-labelledby="features-title">
      <div class="wrap">
        <div class="chapter-title">
          <h2 id="features-title">${e("Engine features")}</h2>
          <a class="plain route" href="${n("/demos")}"><span>${e("All examples")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>
        </div>
        <div class="examples">
          <div class="topics" role="tablist" aria-labelledby="features-title" aria-orientation="vertical">
            <button type="button" role="tab" id="light-tab" aria-controls="light-panel" aria-selected="true"><span>${e("3D and lighting")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></button>
            <button type="button" role="tab" id="sprites-tab" aria-controls="sprites-panel" aria-selected="false" tabindex="-1"><span>${e("2D sprites")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></button>
            <button type="button" role="tab" id="map-tab" aria-controls="map-panel" aria-selected="false" tabindex="-1"><span>${e("Tilemaps")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></button>
            <button type="button" role="tab" id="physics-tab" aria-controls="physics-panel" aria-selected="false" tabindex="-1"><span>${e("Physics")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></button>
            <button type="button" role="tab" id="ui-tab" aria-controls="ui-panel" aria-selected="false" tabindex="-1"><span>${e("User interfaces")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></button>
            <button type="button" role="tab" id="script-tab" aria-controls="script-panel" aria-selected="false" tabindex="-1"><span>${e("Swift and AdaScript")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></button>
          </div>
          <div class="example" role="tabpanel" id="light-panel" aria-labelledby="light-tab">
            <div class="sample comparison">
              <img width="1942" height="1256" src="${o("showcases/home/sponza-flying-light.png")}" alt="${e("A stone gallery in Sponza. On the right, light from an extra source bounces off the floor and vaults.")}" loading="lazy" decoding="async">
              <img class="before" width="1942" height="1256" src="${o("showcases/home/sponza-still.png")}" alt="" loading="lazy" decoding="async">
              <span class="compare-name left">${e("13 lights")}</span>
              <span class="compare-name right">${e("14 lights")}</span>
              <div class="divider" aria-hidden="true"><span><svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5m8-10 5 5-5 5"/></svg></span></div>
              <input id="compare" type="range" min="0" max="100" value="44" aria-label="${e("Compare lighting in the Sponza gallery")}">
            </div>
            <div class="explanation">
              <p>${e("Both views of Sponza use path tracing. Drag the divider to see how one more light changes the far doorway.")}</p>
              <a class="route plain" href="https://github.com/AdaEngine/AdaExamples/tree/main/Examples/Technical/Sponza#lighting-and-path-tracing" hreflang="en"><span>${e("Sponza demo code")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>
            </div>
          </div>
          <div class="example" role="tabpanel" id="sprites-panel" aria-labelledby="sprites-tab" hidden>
            <video class="sample" width="640" height="506" controls muted playsinline preload="none" data-poster="${o("showcases/adaengine-1-0-0/sprite-rendering.png")}" src="${o("showcases/adaengine-1-0-0/sprite-rendering.mp4")}" aria-label="${e("Rendering sprites in AdaEngine")}"></video>
            <div class="explanation">
              <p>${e("The engine draws sprites in layers. In the demo, hold the left mouse button to add more bouncing bunnies.")}</p>
              <a class="route plain" href="${n("/demos/bunnies-stress-example")}"><span>${e("Bunny stress test")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>
            </div>
          </div>
          <div class="example" role="tabpanel" id="map-panel" aria-labelledby="map-tab" hidden>
            <div class="sample level">
              <img id="tile-editor" width="3456" height="2168" src="${o("showcases/adaengine-1-0-0/tilemap-editor.png")}" alt="${e("Walls and floor of Medieval Arena in the tile editor")}" loading="lazy" decoding="async">
              <img id="tile-game" width="1920" height="1344" src="${o("showcases/adaengine-1-0-0/medieval-arena.png")}" alt="${e("A knight inside the arena in the running game")}" loading="lazy" decoding="async" aria-hidden="true">
              <button type="button" class="map-switch">${e("Show in game")}</button>
            </div>
            <div class="explanation">
              <p>${e("Compare the arena tiles in the editor and in the game. Open the LDtk demo and move the camera with WASD.")}</p>
              <a class="route plain" href="${n("/demos/ldtk-tilemap-example")}"><span>${e("LDtk map demo")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>
            </div>
          </div>
          <div class="example" role="tabpanel" id="physics-panel" aria-labelledby="physics-tab" hidden>
            <video class="sample" width="1280" height="1104" controls muted playsinline preload="none" data-poster="${o("showcases/adaengine-1-0-0/physics-3d.png")}" src="${o("showcases/adaengine-1-0-0/physics-3d.mp4")}" aria-label="${e("Balls and cubes colliding on a 3D platform")}"></video>
            <div class="explanation">
              <p>${e("Box2D and Box3D handle motion and collisions. In the sample, one system sends a collision event and another receives it.")}</p>
              <a class="route plain" href="${n("/demos/simple-collide-event-example")}"><span>${e("Collision event code")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>
            </div>
          </div>
          <div class="example" role="tabpanel" id="ui-panel" aria-labelledby="ui-tab" hidden>
            <video class="sample" width="640" height="360" controls muted playsinline preload="none" data-poster="${o("showcases/adaengine-1-0-0/adaui-kanban.png")}" src="${o("showcases/adaengine-1-0-0/adaui-kanban.mp4")}" aria-label="${e("Moving cards between columns with AdaUI")}"></video>
            <div class="explanation">
              <p>${e("Use AdaUI for a health bar or a task board. Open the demo and click the arrow on a card to move it to the next column.")}</p>
              <a class="route plain" href="${n("/demos/kanban-board-example")}"><span>${e("Kanban board demo")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>
            </div>
          </div>
          <div class="example" role="tabpanel" id="script-panel" aria-labelledby="script-tab" hidden>
            <video class="sample" width="640" height="360" controls muted playsinline preload="none" data-poster="${o("showcases/home/adascript.jpg")}" src="${o("showcases/home/adascript.mp4")}" aria-label="${e("AdaScript code next to a running game")}"></video>
            <div class="explanation">
              <p>${e("Write character behavior in Swift or use AdaScript inside the editor. In this example a player component handles movement.")}</p>
              <a class="route plain" href="${n("/demos/scriptable-component-example")}"><span>${e("Player controls in Swift")}</span><svg aria-hidden="true"><use href="#arrow"/></svg></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}const a=n=>document.querySelector(n),oe=n=>Array.from(document.querySelectorAll(n)),ce=matchMedia("(prefers-reduced-motion: reduce)"),z=()=>{var n;return!ce.matches&&!((n=navigator.connection)!=null&&n.saveData)};function Re(){return e("The video could not play. Showing a still from the project.")}function me(n,o){n.setAttribute("aria-label",o),n.title=o}function Ue(n,o){var se;const w=a("#inspect"),k=a("#studio-image"),Y=a("#games"),L=oe(".shot"),b=a("#rover"),T=a("#viewer"),$=a("#still"),m=a("#clip"),S=a("#status"),y=a(".media-view"),ee=document.documentElement,H=(se=history.state)==null?void 0:se.showcase;let A=Math.max(0,L.findIndex(t=>t.dataset.game===(H==null?void 0:H.game)));const B={medival:{name:"Medival God",description:e("Build walls and defend the altar against a siege."),title:e("Card reveal")},norma:{name:"Норма потерь",description:e("Clear the obstacle course at Range 06."),title:e("Obstacle course")},zerg:{name:"Zerg Rush",description:e("Fire to the beat and dodge the Conductor’s volleys."),title:e("Foundry battle")}};function O(){b.classList.remove("wave","hop","drive"),me(b,z()?e("Make the rover jump"):e("Change the rover’s pose"))}const N=a(".road");let G=!window.IntersectionObserver,X=0,V=0;function Q(t){const c=N.clientWidth-b.offsetWidth,p=!G&&z()?-.16:[.22,.52,.81][A];b.style.setProperty("--car",Math.round(c*p)+"px"),t&&z()&&(b.classList.add("drive"),clearTimeout(V),V=window.setTimeout(()=>b.classList.remove("drive"),1530))}function te(){if(!z()){b.classList.toggle("wave");return}clearTimeout(X),b.classList.remove("hop"),b.offsetHeight,b.classList.add("hop"),X=window.setTimeout(()=>b.classList.remove("hop"),1030)}b.addEventListener("click",te),window.IntersectionObserver&&new IntersectionObserver(c=>{const p=c[c.length-1].isIntersecting;ee.classList.toggle("on-road",p),p&&!G&&(G=!0,Q(!0))},{threshold:[0,.35]}).observe(N);const s=a("#gallery"),r=a(".game-info");function d(t,c=!0){A=(t+L.length)%L.length;const p=L[A].dataset.game;for(const[E,C]of L.entries()){const R=E===A?"center":E===(A+1)%L.length?"next":"prev";R!=="center"&&C.dataset.place!==R&&C.dataset.place!=="center"&&c&&z()&&(C.classList.add("cross"),requestAnimationFrame(()=>requestAnimationFrame(()=>C.classList.remove("cross")))),C.dataset.place=R,C.tabIndex=R==="center"?0:-1,R==="center"?C.setAttribute("aria-haspopup","dialog"):C.removeAttribute("aria-haspopup");const he=R==="center"?e("Enlarge screenshot"):e("Show");me(C,he+" · "+B[C.dataset.game].name)}a("#game-title").textContent=B[p].name,a("#description").textContent=B[p].description,p!=="zerg"&&document.activeElement===a("#play-zerg")&&a("#excerpt").focus({preventScroll:!0}),a("#play-zerg").hidden=p!=="zerg",a("#clip-label").textContent=B[p].title,me(a("#excerpt"),B[p].title+" · "+B[p].name),c&&z()&&(r.classList.remove("change"),r.offsetWidth,r.classList.add("change")),Q(c)}a("#prev").addEventListener("click",()=>d(A-1)),a("#next").addEventListener("click",()=>d(A+1)),Y.addEventListener("keydown",t=>{!["ArrowLeft","ArrowRight"].includes(t.key)||t.altKey||t.metaKey||t.ctrlKey||(t.preventDefault(),d(A+(t.key==="ArrowLeft"?-1:1)),t.target.closest(".shot")&&L[A].focus({preventScroll:!0}))});let l=null,f=0;s.addEventListener("pointerdown",t=>{t.isPrimary&&t.pointerType!=="mouse"&&t.target.closest(".shot")&&(l={x:t.clientX,y:t.clientY,id:t.pointerId})}),s.addEventListener("pointercancel",()=>{l=null}),s.addEventListener("pointerup",t=>{if(!l||l.id!==t.pointerId)return;const c=t.clientX-l.x,p=t.clientY-l.y;l=null,!(Math.abs(c)<38||Math.abs(p)>Math.abs(c)*.65)&&(f=performance.now()+400,d(A+(c<0?1:-1)))});let h,P;const j=a("#zoom");function ae(t){if(y.classList.toggle("full",t),j.querySelector("use").setAttribute("href",t?"#fit":"#expand"),me(j,t?e("Fit to window"):e("Zoom in")),!t)y.scrollLeft=0,y.scrollTop=0;else{const c=P===k?.692:.5;y.scrollLeft=y.scrollWidth*c-y.clientWidth/2,y.scrollTop=(y.scrollHeight-y.clientHeight)/2}}function U(t){S.hidden=!t,S.textContent=t}function M(t,c,p){h=c,P=p,ae(!1),U(""),a("#media-title").textContent=t,T.showModal(),o()}function ie(t){m.hidden=!0,$.hidden=!1,j.hidden=!1,$.alt=t.alt||e("A rover crosses a flooded valley in the rain"),$.width=t.naturalWidth||t.width,$.height=t.naturalHeight||t.height,$.style.setProperty("--original",(t.naturalWidth||t.width)+"px"),$.src=t.currentSrc||t.src,y.tabIndex=0}function ne(t,c){const p=t.querySelector("img");M(c,t,p),ie(p)}function re(){!T.open||m.hidden||(m.pause(),ie(P),U(Re()))}function le(t,c,p,E){M(c,p,E),$.hidden=!0,j.hidden=!0,y.removeAttribute("tabindex"),U(e("Loading video…")),m.hidden=!1,m.setAttribute("aria-label",c),m.width=E.width,m.height=E.height,m.poster=E.currentSrc||E.src,m.src=n(t==="film"?de.path+"media/storm-pass.mp4":"showcases/home/"+t+".mp4"),m.play().catch(C=>{C.name==="NotAllowedError"?U(""):C.name!=="AbortError"&&re()})}m.addEventListener("loadedmetadata",()=>{m.width=m.videoWidth,m.height=m.videoHeight}),m.addEventListener("canplay",()=>{m.hidden||U("")}),m.addEventListener("error",re),$.addEventListener("error",()=>{!T.open||$.hidden||($.hidden=j.hidden=!0,U(e("The screenshot could not load")))}),j.addEventListener("click",()=>ae(!y.classList.contains("full"))),a("#dismiss").addEventListener("click",()=>T.close()),T.addEventListener("click",t=>{t.target===T&&T.close()}),T.addEventListener("close",()=>{m.pause(),m.hidden=!0,$.hidden=!0,m.removeAttribute("src"),m.load(),h==null||h.focus({preventScroll:!0}),o()}),w.addEventListener("click",()=>ne(w,e("Storm Pass in Ada Studio"))),a("#watch").addEventListener("click",()=>le("film","Storm Pass",a("#watch"),a(".film-plane img"))),L.forEach((t,c)=>t.addEventListener("click",p=>{p.detail>0&&performance.now()<f||(A===c?ne(t,B[t.dataset.game].name):d(c))})),a("#excerpt").addEventListener("click",()=>{const t=L[A],c=t.dataset.game;le(c,B[c].name+" · "+B[c].title,a("#excerpt"),t.querySelector("img"))});for(const t of oe(".shot img, .screen img")){let c=function(){var E;t.hidden=!0;const p=document.createElement("span");p.className="error-label",p.textContent=e("The screenshot could not load"),(E=t.parentElement)==null||E.prepend(p)};t.complete&&!t.naturalWidth?c():t.addEventListener("error",c,{once:!0})}return O(),d(A,!1),{parkRover:Q,resetMotion:O}}function _e(n){var Le,Me;const o=document.documentElement,w=a(".story"),k=a(".stage"),Y=a(".header"),L=a(".hero"),b=a(".intro"),T=a(".landscape"),$=a(".film-plane"),m=a(".scrim"),S=a("#crossing"),y=a(".editor"),ee=a(".workspace"),H=a("#studio"),A=a(".descend"),B=a(".screen-space"),O=a("#inspect"),N=a("#studio-image"),[G,X,V,Q]=N.dataset.viewport.split(" ").map(Number),te=[a(".editor-title"),a(".editor-note")],s=a("#news"),r=a("#viewer"),d=a("#clip"),l=a("#water"),f=l.getContext("2d");let h=z(),P,j=!0,ae=!1,U,M=!1,ie=0,ne=!1,re=0;const le=(i,g=0,v=1)=>Math.min(v,Math.max(g,i));function se(i,g,v){const u=le((i-g)/(v-g));return u*u*(3-2*u)}function t(){const i=h&&j&&!r.open&&!document.hidden;if(U!==i){if(U=i,!i){S.pause(),fe();return}ae||(S.hasAttribute("src")||(S.src=n("showcases/home/ford.mp4")),S.play().catch(g=>{g.name!=="AbortError"&&U&&(ae=!0,S.classList.remove("ready"))}))}}S.addEventListener("playing",()=>S.classList.add("ready")),S.addEventListener("error",()=>{S.classList.remove("ready"),ae=!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&r.open&&d.pause(),t()});function c(i){const g=w.getBoundingClientRect(),v=H.getBoundingClientRect().top,u=s.getBoundingClientRect().top,Z=v<-g.top,q=M;if(h=i&&!ce.matches,h&&(ae=!1),Se.resetMotion(),o.dataset.motion=h?"on":"off",p(),g.top<0&&q!==M){let W=w.offsetTop;u<=innerHeight*.8?W=scrollY+s.getBoundingClientRect().top-u:Z&&(W=scrollY+H.getBoundingClientRect().top-Math.min(0,v)),window.scrollTo({top:W,behavior:"instant"})}E()}ce.addEventListener("change",()=>c(z()));function p(){if(M=h&&innerHeight>=550,o.classList.toggle("pan",M),M){const F=getComputedStyle(y),ve=y.clientHeight-parseFloat(F.paddingTop)-parseFloat(F.paddingBottom);(ee.offsetHeight>ve+1||L.offsetHeight>innerHeight+2)&&(M=!1,o.classList.remove("pan"))}H.style.top=M?"":b.offsetHeight+"px";const i=k.getBoundingClientRect(),g=B.getBoundingClientRect(),v=b.clientWidth,u=b.clientHeight,Z=g.width/Number(N.getAttribute("width")),q=g.height/Number(N.getAttribute("height")),W={x:g.x-i.x+G*Z,y:g.y-i.y+X*q,w:V*Z,h:Q*q};M&&(O.style.transformOrigin=`${(G+V/2)*Z}px ${(X+Q/2)*q}px`);const _=W.w&&W.h?Math.max(v/W.w,u/W.h)*1.005:1,I=Math.max(v,u*16/9),x=I*9/16,J=v<u?.8:.64;P={w:v,h:u,scene:W,zoom:_,filmWidth:I,filmHeight:x,focus:J,range:Math.max(1,w.offsetHeight-k.offsetHeight)},$.style.width=I+"px",$.style.height=x+"px";const D=Math.min(1.5,window.devicePixelRatio||1);if(l.width=Math.round(v*D),l.height=Math.round(u*D),f==null||f.setTransform(D,0,0,D,0,0),!M){for(const F of[L,m,T,$,O,...te])F.removeAttribute("style");b.inert=y.inert=!1,k.classList.remove("at-start","arrived")}E(),Se.parkRover(!1)}function E(){if(ie=0,!(P!=null&&P.w)||!P.h)return;const i=w.getBoundingClientRect().top,{w:g,h:v,scene:u,zoom:Z,range:q,filmWidth:W,filmHeight:_,focus:I}=P,x=le(-i/q),J=M?x>.98:y.getBoundingClientRect().top<5;if(Y.classList.toggle("solid",-i>v*.09),j=M?x<.865:i+v>0,t(),ne&&J&&(ne=!1,y.inert=!1,a("#studio-title").focus({preventScroll:!0})),!M)return;const D=se(x,.075,.9),F=se(x,.005,.28),ve=se(x,.62,.865),be=1+(Z-1)*(1-D),Ce=g/2+(u.x+u.w/2-g/2)*D,Te=v/2+(u.y+u.h/2-v/2)*D,we=u.w*be,ye=u.h*be,pe=Ce-we/2,ge=Te-ye/2,Be=Math.max(pe,0),Pe=Math.max(ge,0),Ie=Math.min(pe+we,g)-Be,je=Math.min(ge+ye,v)-Pe,xe=Math.max(Ie/W,je/_),We=Be+(Ie-W*xe)*I,De=Pe+(je-_*xe)*.57,ze=Ce-u.x-u.w/2,He=Te-u.y-u.h/2,Oe=[ge,g-pe-we,v-ge-ye,pe].map($e=>Math.max($e,0).toFixed(2)+"px").join(" ");T.style.clipPath="inset("+Oe+")",T.style.opacity=String(1-ve),$.style.transform="translate3d("+We+"px,"+De+"px,0) scale("+xe+")",O.style.transform="translate3d("+ze+"px,"+He+"px,0) scale("+be+")",L.style.opacity=String(1-F),L.style.transform="translateY("+-26*F+"px)",m.style.opacity=String(1-F);for(const $e of te)$e.style.opacity=String(se(x,.69,.95));b.inert=x>.22,y.inert=x<.78,k.classList.toggle("at-start",x<.07),k.classList.toggle("arrived",x>.87),x>.045&&fe()}function C(){ie||(ie=requestAnimationFrame(E))}for(const i of oe('a[href="#studio"]'))i.addEventListener("click",()=>{ne=!0,C()});window.addEventListener("scrollend",()=>{ne=!1}),document.addEventListener("keydown",i=>{var u;if(i.key!=="Tab"||!M)return;const g=i.target===A&&!i.shiftKey,v=(i.target===O||((u=i.target)==null?void 0:u.id)==="studio-title")&&i.shiftKey;!g&&!v||(i.preventDefault(),(g?H:w).scrollIntoView({behavior:"instant",block:"start"}),E(),(g?O:A).focus({preventScroll:!0}))}),window.addEventListener("scroll",C,{passive:!0}),window.addEventListener("resize",()=>{cancelAnimationFrame(re),re=requestAnimationFrame(p)},{passive:!0}),window.addEventListener("pageshow",p);const R=[];let K=0,he=0;function fe(){!R.length&&!K||(cancelAnimationFrame(K),K=0,R.length=0,f==null||f.clearRect(0,0,l.width,l.height))}function Ae(i){if(K=0,!f||!h||!j)return fe();f.clearRect(0,0,P.w,P.h);for(let g=R.length-1;g>=0;g--){const{x:v,y:u,start:Z,size:q,splash:W}=R[g],_=(i-Z)/930;if(_>=1){R.splice(g,1);continue}if(W&&_<.48){f.fillStyle="rgba(217,243,250,.9)";for(let I=0;I<8;I++){const x=_/(.32+.05*(I%4));if(x<=0||x>=1)continue;const J=Math.cos(2.4*I)*q*.49,D=(.19+.085*(I%3))*q;f.beginPath(),f.ellipse(v+x*J,u-4*D*x*(1-x),1.5-x,2.7-x*2,0,0,2*Math.PI),f.fill()}}for(let I=0;I<3;I++){const x=_-I*.15;if(x<=0)continue;const J=(1-Math.pow(1-x,2))*q,D=(1-_)**1.4*.62;f.beginPath(),f.ellipse(v,u,J,.24*J,0,0,Math.PI*2),f.strokeStyle="rgba(207,239,250,"+D+")",f.lineWidth=1.15,f.stroke()}}R.length&&(K=requestAnimationFrame(Ae))}function ke(i){if(!h||!j||!f||scrollY>20||i.target.closest("a,button"))return;const g=performance.now();if(i.type==="pointermove"&&(i.pointerType==="touch"||g-he<80))return;const v=i.clientY/P.h;if(v<.68||v>.99)return;i.type==="pointerdown"&&S.ended&&S.play().catch(()=>{}),he=g;const u=(21+(v-.67)*96)*(i.type==="pointerdown"?1.72:1);R.push({x:i.clientX,y:i.clientY,start:g,size:u,splash:i.type==="pointerdown"}),K||(K=requestAnimationFrame(Ae))}b.addEventListener("pointermove",ke,{passive:!0}),b.addEventListener("pointerdown",ke,{passive:!0});const Se=Ue(n,t);h&&(b.classList.add("arrive"),setTimeout(()=>b.classList.remove("arrive"),1100)),o.dataset.motion=h?"on":"off",p();const Ee=(Me=(Le=history.state)==null?void 0:Le.showcase)==null?void 0:Me.scrollY;if(window.scrollY===0&&Number.isFinite(Ee))window.scrollTo({top:Ee,behavior:"instant"}),E();else if(window.scrollY===0&&location.hash){const i=document.getElementById(location.hash.slice(1));i!=null&&i.closest("main")&&(i.scrollIntoView({behavior:"instant",block:"start"}),E())}}function Xe(){var te;const n=(te=history.state)==null?void 0:te.showcase,o=a(".header"),w=a("#engine-choice"),k=a("#engine-pair"),Y=matchMedia("(width < 62rem)"),L=oe('#engines [data-engine]:not([data-engine="ada"])');[...w.options].some(s=>s.value===(n==null?void 0:n.engine))&&(w.value=n.engine);function b(){var d;const s=Y.matches,r=((d=w.selectedOptions[0])==null?void 0:d.textContent)??w.value;k.hidden=!s,k.setAttribute("aria-label",r),a("#engine-name").textContent=r;for(const l of L)l.hidden=s&&(l.tagName==="TH"||l.dataset.engine!==w.value)}if(w.addEventListener("change",()=>{var s,r;if(b(),!!z())for(const d of L)d.hidden||d.tagName!=="TD"||(r=(s=d.firstElementChild)==null?void 0:s.animate)==null||r.call(s,[{opacity:.35,transform:"translateX(6px)"},{opacity:1,transform:"none"}],{duration:210,delay:d.parentElement.rowIndex*18,easing:"ease-out",fill:"backwards"})}),Y.addEventListener("change",b),window.addEventListener("pageshow",b),b(),z()&&window.IntersectionObserver){const s=new IntersectionObserver(r=>{for(const{target:d,isIntersecting:l}of r){if(!l||(s.unobserve(d),!z()))continue;d.querySelectorAll("td:not([hidden]) .mark").forEach((h,P)=>{var j;return(j=h.animate)==null?void 0:j.call(h,[{strokeDasharray:"24",strokeDashoffset:"24"},{strokeDasharray:"24",strokeDashoffset:"0"}],{duration:360,delay:P*36,easing:"ease-out",fill:"backwards"})})}});for(const r of oe("#engine-table tbody tr"))r.querySelector(".mark")&&s.observe(r)}const T=a(".engine-notes");n!=null&&n.notes&&(T.open=!0);const $=oe('.topics [role="tab"]'),m=a(".examples"),S=matchMedia("(max-width: 760px)"),y=a("#compare"),ee=a(".comparison"),H=a(".map-switch"),A=()=>a(".topics").setAttribute("aria-orientation",S.matches?"horizontal":"vertical");A(),S.addEventListener("change",A);function B(s,r){if(s.getAttribute("aria-selected")!=="true")for(const d of $){const l=d===s,f=document.getElementById(d.getAttribute("aria-controls")),h=f.querySelector("video");if(d.setAttribute("aria-selected",String(l)),d.tabIndex=l?0:-1,f.hidden=!l,!!h){if(!l){h.pause();continue}!h.hasAttribute("poster")&&h.dataset.poster&&h.setAttribute("poster",h.dataset.poster),z()&&r&&!h.error&&(h.ended&&(h.currentTime=0),h.play().catch(()=>{}))}}}for(const[s,r]of $.entries())r.addEventListener("click",()=>B(r,!0)),r.addEventListener("keydown",d=>{const l={Home:0,End:$.length-1,ArrowLeft:s-1,ArrowRight:s+1};if(S.matches||Object.assign(l,{ArrowUp:s-1,ArrowDown:s+1}),!(d.key in l))return;d.preventDefault();const f=$[(l[d.key]+$.length)%$.length];B(f,!1),f.focus();const h=f.getBoundingClientRect();(h.top<o.getBoundingClientRect().bottom+8||h.bottom>innerHeight-8)&&f.scrollIntoView({block:"nearest",behavior:"instant"})});const O=()=>m.querySelectorAll("video").forEach(s=>s.pause());document.addEventListener("visibilitychange",()=>{document.hidden&&O()}),ce.addEventListener("change",()=>{ce.matches&&O()});const N=window.IntersectionObserver?new IntersectionObserver(s=>{for(const r of s)r.isIntersecting||r.target.pause()}):null;for(const s of m.querySelectorAll("video"))N==null||N.observe(s),s.addEventListener("error",()=>{const r=document.createElement("p");r.setAttribute("role","status"),r.textContent=Re(),s.controls=!1,s.after(r)},{once:!0});for(const s of m.querySelectorAll("img")){let r=function(){const d=s.parentElement;if(d.classList.contains("missing"))return;d.classList.add("missing");const l=document.createElement("span");l.setAttribute("role","status"),l.textContent=e("The screenshot could not load"),d.append(l)};s.addEventListener("error",r,{once:!0}),s.complete&&!s.naturalWidth&&r()}function G(){const s=y.valueAsNumber;ee.style.setProperty("--split",s+"%"),y.setAttribute("aria-valuetext",s+"% · "+e("13 lights")+", "+(100-s)+"% · "+e("14 lights")),ee.classList.toggle("all-after",s<32),ee.classList.toggle("all-before",s>68)}const X=a(".level");function V(s){X.classList.toggle("in-game",s),a("#tile-editor").setAttribute("aria-hidden",String(s)),a("#tile-game").setAttribute("aria-hidden",String(!s)),H.textContent=s?e("Show the tile editor"):e("Show in game")}H.addEventListener("click",()=>V(!X.classList.contains("in-game"))),y.addEventListener("input",G);const Q=$.find(s=>s.id===(n==null?void 0:n.tab));Q&&B(Q,!1),n!=null&&n.inGame&&V(!0),Number.isFinite(n==null?void 0:n.divider)&&(y.valueAsNumber=n.divider),G(),window.addEventListener("pageshow",G),document.addEventListener("click",s=>{var l;const r=s.target.closest('a[href]:not([href^="#"])');if(!r||r.target==="_blank"||s.defaultPrevented)return;const d={engine:w.value,notes:T.open,scrollY:window.scrollY,game:a('.shot[data-place="center"]').dataset.game,tab:(l=m.querySelector('[aria-selected="true"]'))==null?void 0:l.id,inGame:X.classList.contains("in-game"),divider:y.valueAsNumber};try{history.replaceState({...history.state,showcase:d},"")}catch{}})}function Ke(n,o,w){const k=o(de.path);return`
  <svg class="definitions" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="play" viewBox="0 0 24 24"><path d="M7 4.7a1 1 0 0 1 1.5-.85l12 7.3a1 1 0 0 1 0 1.7l-12 7.3A1 1 0 0 1 7 19.3Z" fill="currentColor" stroke="none"/></symbol>
    <symbol id="arrow" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></symbol>
    <symbol id="down" viewBox="0 0 24 24"><path d="M5 9.5 12 16l7-6.5"/></symbol>
    <symbol id="download" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></symbol>
    <symbol id="expand" viewBox="0 0 24 24"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></symbol>
    <symbol id="fit" viewBox="0 0 24 24"><path d="M4 10h6V4m4 0v6h6m0 4h-6v6m-4 0v-6H4"/></symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
    <symbol id="check" viewBox="0 0 24 24"><path d="m4 12.5 5 5L20 6.5"/></symbol>
  </svg>
  <main>
    <section class="story" id="top" aria-labelledby="headline">
      <div class="stage">
        <div class="intro">
          <div class="landscape" aria-hidden="true">
            <div class="film-plane">
              <img src="${o("showcases/home/crossing.jpg")}" width="1440" height="810" alt="" fetchpriority="high">
              <video id="crossing" width="1536" height="864" muted playsinline preload="none" disablepictureinpicture></video>
            </div>
          </div>
          <div class="scrim" aria-hidden="true"></div>
          <div class="gulls" aria-hidden="true">
            <svg viewBox="0 0 42 21" width="36" height="18">
              <path class="wing" d="M21 13Q12 2 0 4Q13 6 21 17Q31 7 42 5Q30 4 21 13"/>
              <path d="M16 13q4-1 6 0l4 4-5-1Z"/>
            </svg>
            <svg viewBox="0 0 42 21" width="24" height="12">
              <path class="wing" d="M21 13Q12 2 0 4Q13 6 21 17Q31 7 42 5Q30 4 21 13"/>
              <path d="M16 13q4-1 6 0l4 4-5-1Z"/>
            </svg>
            <svg viewBox="0 0 42 21" width="30" height="15">
              <path class="wing" d="M21 13Q12 2 0 4Q13 6 21 17Q31 7 42 5Q30 4 21 13"/>
              <path d="M16 13q4-1 6 0l4 4-5-1Z"/>
            </svg>
          </div>
          <canvas id="water" width="1440" height="810" aria-hidden="true"></canvas>
          <div class="wrap hero">
            <div class="copy">
              <h1 id="headline"><span>${e("Build 2D & 3D games")}</span> <span>${e("with AI agents")}</span></h1>
              <p><span>${e("AdaEngine is open source and written in Swift. Ask an agent to light a scene and run it in Ada Studio.")}</span></p>
              <div class="hero-actions">
                <a class="primary" href="${n("/build")}">${e("Build with Ada")}</a>
                <a class="plain release-link" href="${k}#movie-maker" hreflang="en">
                  <span>${e("Making the film")}</span><svg aria-hidden="true"><use href="#arrow"/></svg>
                </a>
              </div>
            </div>
            <div class="hero-foot">
              <button type="button" id="watch" class="watch" aria-haspopup="dialog">
                <span class="reel"><svg aria-hidden="true"><use href="#play"/></svg></span>
                <span class="film-caption"><strong>Storm Pass</strong><span><span>${e("Watch film")}</span> · 0:16</span></span>
              </button>
              <a class="descend" href="#studio"><span>${e("Behind the scene")}</span>
                <svg aria-hidden="true"><use href="#down"/></svg>
              </a>
            </div>
          </div>
        </div>

        <section class="editor" aria-labelledby="studio-title">
          <div class="workspace">
            <div class="editor-title">
              <h2 id="studio-title" tabindex="-1">${e("You control every frame.")}</h2>
            </div>
            <div class="screen-space">
              <button class="screen" id="inspect" type="button" aria-haspopup="dialog" aria-label="${e("Enlarge Ada Studio screenshot")}">
                <img id="studio-image" src="${o("showcases/home/studio.png")}" width="3840" height="2088" data-viewport="760 189 2580 1451"
                     alt="${e("A rover crosses the river in Storm Pass. Ada Studio shows the Ford camera settings and the animation timeline.")}" decoding="async">
                <span class="enlarge"><svg aria-hidden="true"><use href="#expand"/></svg></span>
              </button>
            </div>
            <div class="editor-note">
              <p>${e("Storm Pass tech demo")}</p>
              <a class="primary" href="${n("/download")}">
                <svg aria-hidden="true"><use href="#download"/></svg><span>${e("Download Ada Studio")}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
      <div class="studio-stop" id="studio" aria-hidden="true"></div>
    </section>
    ${Ye(n,o,k,w)}
    ${Ne(n,o)}
    ${qe(o)}
    ${Ge(n,o)}
  </main>
  <dialog id="viewer" aria-labelledby="media-title">
    <div class="dialog-body">
      <header class="dialog-bar">
        <h2 id="media-title">Storm Pass</h2>
        <button id="zoom" class="icon" type="button" hidden><svg aria-hidden="true"><use href="#expand"/></svg></button>
        <button id="dismiss" class="icon" type="button" aria-label="${e("Close")}" autofocus><svg aria-hidden="true"><use href="#close"/></svg></button>
      </header>
      <div class="media-view">
        <img id="still" width="1600" height="870" alt="" hidden>
        <video id="clip" width="1280" height="720" controls muted playsinline preload="none" hidden></video>
      </div>
      <p class="status" id="status" aria-live="polite" hidden></p>
    </div>
  </dialog>
  `}function Je(n){_e(n),Xe()}export{Ke as renderHomeContent,Je as setupHome};
