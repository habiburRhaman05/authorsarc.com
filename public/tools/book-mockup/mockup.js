/* Paul's 3D Book Mockup Maker, v1.7 as sent on Jan 2 2027. Its look and words are Paul's; changed for the website: the form saves through our
   server, photos, fonts and three.js are our own files, the preview sticks below the menu, and one heading may wrap on small phones. */
(function () {
  var VERSION = '1.7'; // shown in tiny print at the bottom of the page; goes up with each update

  /* ---------------- SETTINGS: the only part you need to edit ---------------- */
  var SETTINGS = {
    // true = ask for name + email before the first download. false = no form.
    ASK_FOR_EMAIL: true,
    // Text across the preview until someone gives their name and email. The download never has it. '' = no watermark.
    WATERMARK: 'AuthorsARC',
    // Photos of people holding a blank, bright green book. The green gets swapped for the author's cover.
    // "photo" is an image URL. "corners" is optional: where the book's corners sit, as [x, y] fractions of the photo,
    // in the order top left, top right, bottom right, bottom left. Leave it off and the page finds them itself.
    // "cutout" is optional: a transparent PNG of the very same photo, same size, background removed.
    // It turns on the see-through and color backgrounds for that person.
    // Leave "photo" empty to use the built-in picture for that spot (they're stored at the bottom of this file).
    PEOPLE: [
      { name: 'Woman in a navy sweater', photo: '', cutout: '' },
      { name: 'Young man in a coffee shop', photo: '', cutout: '' },
      { name: 'Young woman in a grand library', photo: '', cutout: '' },
      { name: 'Gray-bearded man in the park', photo: '', cutout: '' },
      { name: 'Boy at a magic school', photo: '', cutout: '' },
      { name: 'Girl at a magic school', photo: '', cutout: '' },
      { name: 'Woman at a sunny cafe', photo: '', cutout: '' },
      { name: 'Woman in a cozy bookshop', photo: '', cutout: '' },
      // Add new people to the end of this list.
      { name: 'Hiker by a mountain lake', photo: '', cutout: '' },
      { name: 'Woman in coral glasses cheering', photo: '', cutout: '' },
      { name: 'Man in glasses cheering', photo: '', cutout: '' },
      { name: 'Woman in a cream sweater cheering', photo: '', cutout: '' }
    ],
    // The button people see after they download.
    NEXT_STEP_URL: '/get-started',
    PRIVACY_URL: '/privacy-policy',
    THREE_URL: '/tools/book-mockup/three.module.min.js'
  };
  /* -------------------------------------------------------------------------- */

  var host = document.getElementById('aa-book-mockup');
  if (!host || host.shadowRoot) return;

  // The website around it: form, CRM and counting (src/features/marketing/pages/BookMockup.jsx).
  var SITE = window.AA_MOCKUP;

  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
<style>
:host{display:block;container-type:inline-size;color:#1d1a17;
  --coral:#F15B45;--coral-dark:#B93420;--cream:#FFF9F1;--sand:#F3E7D6;--line:#DCCBB4;--soft:#6a5f54;
  --serif:'Fraunces Variable',Fraunces,Georgia,serif;--sans:'DM Sans Variable','DM Sans',system-ui,sans-serif;
  font:400 16px/1.5 var(--sans);text-align:left}
*{box-sizing:border-box}
[hidden]{display:none!important}
.wrap{max-width:1180px;margin:0 auto;padding:40px 24px 56px}
h1{font:700 clamp(32px,5cqw,52px)/1.08 var(--serif);margin:0 0 12px;text-wrap:balance}
.lede{font-size:19px;max-width:60ch;margin:0 0 28px}
.grid{display:grid;gap:28px}
@container (min-width:860px){.grid{grid-template-columns:minmax(0,1fr) 380px;align-items:start}.left{position:sticky;top:92px}}
.stage{position:relative;width:100%;border-radius:18px;overflow:hidden;border:1px solid var(--line);cursor:grab;touch-action:pan-y;
  margin:0 auto;outline-offset:3px}
.stage:active{cursor:grabbing}
.stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.checker{background:repeating-conic-gradient(#efe6d9 0 25%,#fffdf9 0 50%) 0 0/24px 24px}
#ver{margin:28px 0 0;text-align:right;font-size:11px;line-height:1;color:var(--soft);opacity:.6}
#wm{opacity:.24;pointer-events:none}
.stage.over::after{content:'Drop it right here';position:absolute;inset:0;display:grid;place-items:center;background:#fff9f1e6;
  font:700 28px var(--serif);border:3px dashed var(--coral);border-radius:18px}
.msg{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;color:var(--soft)}
.under{display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;justify-content:space-between;margin-top:12px;color:var(--soft);font-size:15px}
.under label{display:flex;align-items:center;gap:10px}
fieldset{border:0;margin:0 0 22px;padding:0;min-width:0}
legend,.lab{font:600 19px/1.3 var(--serif);padding:0;margin:0 0 9px;display:block}
.hint{font-size:14.5px;color:var(--soft);margin:7px 0 0}
.drop{display:flex;gap:14px;align-items:center;border:2px dashed #c9b394;background:#fff;border-radius:14px;padding:14px;cursor:pointer}
.drop:hover{border-color:var(--coral)}
.drop img{width:46px;height:66px;object-fit:cover;border-radius:3px;background:var(--sand);flex:none}
.blank{width:46px;height:66px;border-radius:3px;background:var(--sand);display:grid;place-items:center;font-size:26px;color:var(--soft);flex:none}
.drop b{display:block;overflow-wrap:anywhere}.drop span span{font-size:14.5px;color:var(--soft)}
label{position:relative}
input[type=file],.f input[type=file]{position:absolute;width:1px;height:1px;padding:0;border:0;margin:0;opacity:0;overflow:hidden}
input[type=file]:focus-visible+*,.chip input:focus-visible+span{outline:3px solid #1d1a17;outline-offset:2px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{position:relative;cursor:pointer}
.chip input{position:absolute;opacity:0;inset:0}
.chip span{display:block;padding:8px 14px;border:1px solid var(--line);border-radius:99px;background:#fff;font-size:15px}
.chip:hover span{border-color:#1d1a17}
.chip input:checked+span{background:#1d1a17;border-color:#1d1a17;color:#fff}
.sw span{width:40px;height:40px;padding:0;border-radius:50%}
.chip.sw input:checked+span{border-color:#1d1a17;box-shadow:0 0 0 2px var(--cream),0 0 0 4px #1d1a17}
.people{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.person{position:relative;cursor:pointer;display:block}
.person input{position:absolute;opacity:0;inset:0}
.person canvas{display:block;width:100%;aspect-ratio:3/4;border-radius:10px;border:1px solid var(--line);background:var(--sand)}
.person:hover canvas{border-color:#1d1a17}
.person input:checked+canvas{box-shadow:0 0 0 2px var(--cream),0 0 0 5px var(--coral)}
.person input:focus-visible+canvas{outline:3px solid #1d1a17;outline-offset:6px}
.person.none{grid-column:1/-1;justify-self:start}
.person.none span{display:block;padding:8px 14px;border:1px solid var(--line);border-radius:99px;background:#fff;font-size:15px}
.person.none input:checked+span{background:#1d1a17;border-color:#1d1a17;color:#fff}
.person.none input:focus-visible+span{outline:3px solid #1d1a17;outline-offset:2px}
details{border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin:0 0 22px;padding:14px 0}
summary{cursor:pointer;font:600 19px/1.3 var(--serif)}
#peopleSet{margin-bottom:0}#peopleSet summary{white-space:nowrap}#peopleSet:not([hidden])+#own{border-top:0}
@container (max-width:400px){#peopleSet summary{white-space:normal}}
.sub{display:block;font:400 14.5px/1.3 var(--sans);color:var(--soft);margin:2px 0 0 18px}
.how{display:flex;align-items:center;gap:6px}.how figure{flex:1;margin:0;min-width:0}.how img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;border:1px solid var(--line);background:var(--sand)}
.how figcaption{text-align:center;font-size:14px;font-weight:600;margin-top:5px}.how>b{font-size:20px;margin-bottom:24px;color:var(--coral-dark)}
.wait{margin:0;background:var(--sand);border-radius:12px;padding:12px 14px;font-size:15.5px}
.step{display:flex;align-items:center;gap:10px;margin:0 0 10px;font:600 18px/1.3 var(--serif)}.step i{flex:none;width:28px;height:28px;border-radius:50%;background:#1d1a17;color:#fff;display:grid;place-items:center;font:600 15px/1 var(--sans)}
.pick2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pick2 label{cursor:pointer}.pick2 input{position:absolute;opacity:0;inset:0}
.pick2 span{display:block;text-align:center;padding:14px 8px;border:1px solid #bda98c;border-radius:12px;background:#fff;font-weight:600}.pick2 input:checked+span{background:#1d1a17;border-color:#1d1a17;color:#fff}.pick2 input:focus-visible+span{outline:3px solid #1d1a17;outline-offset:2px}
.btn.copy{font-size:17px;padding:15px 18px}.copied{margin:10px 0 0;font-weight:600;color:#1f6b3a}.copied span{display:block;font-weight:400;font-size:14.5px;color:var(--soft)}.copied a{color:inherit}.in{margin:14px 0 4px;font-weight:600}
.next{margin:10px 0 0;font-weight:600;font-size:15.5px;color:#1f6b3a}.pick2 input:checked+span::before{content:'\\2713\\00a0'}
.almost{margin-top:12px;background:#fff;border:2px solid var(--coral);border-radius:14px;padding:16px}.almost>b{font:600 19px/1.3 var(--serif)}.almost p{margin:6px 0 12px;font-size:15.5px}.almost .hint{margin:10px 0 0;font-size:14.5px}
.peek{display:inline-flex;vertical-align:middle;margin:-6px 0 -6px 8px}.peek canvas{width:28px;height:28px;box-sizing:content-box;border-radius:50%;border:2px solid var(--cream);margin-left:-12px;background:var(--sand)}.peek canvas:first-child{margin-left:0}
.inner{padding-top:16px;display:grid;gap:14px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.f{display:block;font-size:15px;font-weight:500}
.f input,.f select{display:block;width:100%;margin-top:5px;font:400 16px var(--sans);padding:10px 12px;border:1px solid #bda98c;border-radius:10px;background:#fff;color:#1d1a17;height:46px}
textarea{display:block;width:100%;font:400 15px/1.45 var(--sans);padding:10px 12px;border:1px solid #bda98c;border-radius:10px;background:#fff;color:#1d1a17;resize:vertical}
textarea[readonly]{background:var(--sand)}
.look{margin:0;padding-left:20px;font-size:15px}.look li{margin:3px 0}
.f input[type=color]{padding:5px}
.link{background:none;border:0;padding:0;font:500 15px var(--sans);color:var(--coral-dark);text-decoration:underline;cursor:pointer}
.btn{display:inline-block;font:600 19px/1.2 var(--serif);background:var(--coral);color:#fff;border:1px solid #1d1a17;border-radius:99px;padding:17px 28px;cursor:pointer;text-align:center;text-decoration:none}
.btn:hover{background:#d9452f}.btn[disabled]{opacity:.55;cursor:default}
.btn.full{width:100%}
.btn.ghost{background:transparent;color:#1d1a17}.btn.ghost:hover{background:var(--sand)}
:focus-visible{outline:3px solid #1d1a17;outline-offset:2px}
input[type=range]{accent-color:var(--coral-dark)}
.err{color:#a3230f;font-weight:500;margin:8px 0 0}
dialog{border:0;border-radius:20px;padding:0;width:min(480px,calc(100vw - 32px));max-height:calc(100dvh - 32px);background:var(--cream);color:inherit;overflow:auto}
dialog::backdrop{background:#1d1a17a8}
.dlg{padding:30px 28px;position:relative}
.dlg h3{font:700 29px/1.15 var(--serif);margin:0 36px 10px 0}
.dlg p{margin:0 0 16px}.dlg .f{margin-bottom:14px}
.x{position:absolute;right:16px;top:18px;width:40px;height:40px;border:0;background:none;font-size:26px;line-height:1;cursor:pointer;color:inherit}
.ok{display:flex;gap:10px;font-size:14.5px;line-height:1.45;margin-bottom:18px}.ok input{width:20px;height:20px;flex:none;margin:1px 0 0;accent-color:var(--coral-dark)}
.fine{font-size:14px;color:var(--soft)}.fine a{color:inherit}
.result{display:block;max-width:100%;max-height:260px;margin:0 auto 18px;border-radius:10px;border:1px solid var(--line)}
.hp{position:absolute;left:-9999px}
</style>
<div class="wrap">
  <h1>Let's see that book in 3D.</h1>
  <p class="lede">You already did the hard part. Drop in your cover, spin it around until it makes you grin, and take home a picture you'll actually want to show people.</p>
  <div class="grid">
    <div class="left">
      <div class="stage" id="stage" tabindex="0" role="img" aria-label="3D preview of your book. Drag it, or use the arrow keys, to turn it.">
        <canvas id="bg"></canvas><canvas id="gl"></canvas><canvas id="wm" aria-hidden="true"></canvas>
        <div class="msg" id="msg">Dusting off the bookshelf&hellip;</div>
      </div>
      <p class="hint" id="wmNote" style="text-align:center" hidden>Watermark removed at download</p>
      <div class="under" id="under"><span>Go ahead, grab it and give it a spin.</span>
        <label>Size <input type="range" id="zoom" min="60" max="125" value="100"></label></div>
    </div>
    <div>
      <fieldset>
        <legend>Your front cover</legend>
        <label><input type="file" id="fFront" accept="image/png,image/jpeg,image/webp">
          <span class="drop"><img id="thumb" alt=""><span><b id="coverName">Choose your cover</b><span>JPG or PNG. Just the front here.</span></span></span></label>
        <p class="lab" style="margin-top:18px">Your back cover <span style="font:400 15px var(--sans);color:var(--soft)">(optional)</span></p>
        <label id="backBox"><input type="file" id="fBack" accept="image/png,image/jpeg,image/webp">
          <span class="drop"><img id="backThumb" alt="" hidden><span class="blank" id="backBlank" aria-hidden="true">+</span><span><b id="backName">Choose your back cover</b><span id="backHint">Got one? Let's show off both sides.</span></span></span></label>
        <button class="link" type="button" id="clearBack" style="margin-top:8px" hidden>Remove the back cover</button>
        <p class="err" id="fileErr" role="alert" hidden></p>
        <p class="hint">Your covers stay on your device. We never see them.</p>
      </fieldset>
      <fieldset id="formatSet"><legend>What are we making?</legend><div class="chips" id="format"></div></fieldset>
      <fieldset id="poseSet"><legend>Pick an angle</legend><div class="chips" id="pose"></div></fieldset>
      <details id="more">
        <summary>Spine and book size</summary>
        <div class="inner">
          <label class="f">Book title <input id="title" maxlength="80" autocomplete="off"></label>
          <label class="f">Author name <input id="author" maxlength="60" autocomplete="off"></label>
          <div class="row">
            <label class="f">Page count <input id="pages" type="number" min="24" max="1200" value="280" inputmode="numeric"></label>
            <label class="f">Book size <select id="trim">
              <option value="auto">Match my cover</option><option value="5x8">5 x 8 in</option><option value="5.5x8.5">5.5 x 8.5 in</option>
              <option value="6x9">6 x 9 in</option><option value="7x10">7 x 10 in</option><option value="8.5x8.5">8.5 x 8.5 in</option><option value="8.5x11">8.5 x 11 in</option></select></label>
            <label class="f">Spine color <input id="spineCol" type="color"></label>
            <label class="f">Cover finish <select id="finish"><option value="matte">Matte</option><option value="gloss">Glossy</option></select></label>
          </div>
          <label class="f">Spine image, if you have the real one <input type="file" id="fSpine" accept="image/png,image/jpeg,image/webp"><span class="drop" style="margin-top:5px" id="nSpine">Choose file</span></label>
          <button class="link" type="button" id="clearSpine" style="justify-self:start" hidden>Remove the spine image</button>
        </div>
      </details>
      <fieldset id="pbgSet" hidden><legend>Background</legend><div class="chips" id="pbgs"></div></fieldset>
      <fieldset id="bgSet"><legend>Background</legend><div class="chips" id="bgs"></div></fieldset>
      <details id="peopleSet" hidden>
        <summary>Want somebody to hold it?<span class="peek" id="peek" aria-hidden="true"></span></summary>
        <div class="inner"><div class="people" id="people"></div><div id="nobodyBox"></div></div>
      </details>
      <details id="own">
        <summary>Put yourself in the picture!<span class="sub">or anybody you like</span></summary>
        <div class="inner">
          <div class="how" id="how">
            <figure><img alt="A regular selfie"><figcaption>Your photo</figcaption></figure><b aria-hidden="true">&rarr;</b>
            <figure><img alt="The same man holding a blank bright green book"><figcaption>Green book</figcaption></figure><b aria-hidden="true">&rarr;</b>
            <figure><img alt="The same man holding his own book"><figcaption>Your book!</figcaption></figure>
          </div>
          <p class="wait"><b>Don't upload your selfie here just yet!</b> First, ChatGPT puts a green book in your hands. Then we turn it into yours.</p>
          <div>
            <p class="step"><i>1</i>Who's holding your book?</p>
            <div class="pick2"><label><input type="radio" name="whom" value="me"><span>Me</span></label><label><input type="radio" name="whom" value="other"><span>Somebody else</span></label></div>
            <p class="next" id="meNote" role="status" hidden>You're all set here! Move on to step 2.</p>
            <p class="next" id="otherNote" role="status" hidden>Describe your person below, then move on to step 2.</p>
            <p class="err" id="pickErr" role="alert" hidden>Pick one of these first, so we know what to write for you.</p>
            <div id="otherBox" hidden>
              <label class="f" for="who" style="margin-top:12px">Describe them</label>
              <textarea id="who" rows="3" maxlength="400" style="margin-top:5px" placeholder="A smiling woman with curly brown hair, wearing a blue sweater"></textarea>
              <p class="hint">Using a photo of somebody else? Ask them first.</p>
            </div>
          </div>
          <div>
            <p class="step"><i>2</i>Make your picture in ChatGPT</p>
            <p class="hint" style="margin:0 0 10px">We already wrote the instructions for you. All you do is paste them in ChatGPT.</p>
            <a class="btn full copy" href="https://chatgpt.com/" target="_blank" rel="noopener">Copy My Instructions and Open ChatGPT</a>
            <p class="copied" id="copied" role="status" hidden>Copied! Now paste it into ChatGPT. <span>Didn't open? Go to <a href="https://chatgpt.com/" target="_blank" rel="noopener">chatgpt.com</a>.</span></p>
            <div id="manual" hidden><p class="hint" style="margin:10px 0 5px">Your browser wouldn't let us copy for you. Copy this, then <a href="https://chatgpt.com/" target="_blank" rel="noopener">open ChatGPT</a>.</p><textarea id="prompt" rows="6" readonly aria-label="Your instructions for ChatGPT"></textarea></div>
            <div id="doThis" hidden><p class="in">In ChatGPT:</p><ol class="look"><li id="addPhoto">Add a clear photo of yourself or the person holding your book.</li><li>Paste the instructions and hit send.</li><li>Save the picture it makes, then come back here.</li></ol></div>
          </div>
          <div>
            <p class="step"><i>3</i>Upload your new picture</p>
            <label id="ownBox"><input type="file" id="fOwn" accept="image/png,image/jpeg,image/webp">
              <span class="drop"><img id="ownThumb" alt="" hidden><span class="blank" id="ownBlank" aria-hidden="true">+</span><span><b id="ownName">Choose my picture</b><span id="ownHint">The one with the green book.</span></span></span></label>
            <div class="almost" id="almost" role="alert" hidden>
              <b>Great picture! You just need the green book first.</b>
              <p>Let's do that now. Click below, add this same photo in ChatGPT, and paste. Then bring the new picture back here.</p>
              <a class="btn full copy" href="https://chatgpt.com/" target="_blank" rel="noopener">Copy My Instructions and Open ChatGPT</a>
              <p class="hint">Already have a green book in there? Ask ChatGPT to make it plain, bright green, like a highlighter.</p>
            </div>
            <p class="err" id="ownErr" role="alert" hidden></p>
            <button class="link" type="button" id="clearOwn" style="margin-top:8px" hidden>Remove this person</button>
            <p class="hint">Make sure all four corners of the book show and nothing else is bright green. Your picture stays on your device.</p>
          </div>
        </div>
      </details>
      <fieldset><legend>Where's it going?</legend><div class="chips" id="sizes"></div></fieldset>
      <button class="btn full" id="dl" type="button" disabled>Get My Mockup</button>
      <p class="hint" id="deal" style="text-align:center">It's free, and your download has no watermark.</p>
    </div>
  </div>
  <p id="ver"></p>
</div>
<dialog id="lead" aria-labelledby="leadH"><form class="dlg" id="leadForm" novalidate>
  <button class="x" type="button" data-close aria-label="Close">&times;</button>
  <h3 id="leadH">Looking good! Who's the author?</h3>
  <p>Tell me who you are and your mockup starts downloading. I'll only ask once.</p>
  <label class="f">First name <input id="lName" name="name" autocomplete="given-name" maxlength="80"></label>
  <label class="f">Email <input id="lEmail" name="email" type="email" autocomplete="email" maxlength="160"></label>
  <label class="hp" aria-hidden="true">Website <input id="lHp" tabindex="-1" autocomplete="off"></label>
  <label class="ok"><input type="checkbox" id="lOk"><span>Yes, email me practical publishing and marketing help, new tools and the occasional offer from MGCP, LLC dba AuthorsARC. I can unsubscribe anytime.</span></label>
  <p class="err" id="leadErr" role="alert" hidden></p>
  <button class="btn full" id="leadGo">Download My Mockup</button>
  <p class="fine" style="margin:14px 0 0;text-align:center"><a id="pp" target="_blank" rel="noopener">Privacy Policy</a></p>
</form></dialog>
<dialog id="done" aria-labelledby="doneH"><div class="dlg">
  <button class="x" type="button" data-close aria-label="Close">&times;</button>
  <h3 id="doneH">There it is. Your book!</h3>
  <img class="result" id="result" alt="Your finished 3D book mockup">
  <p>It should be in your downloads. On a phone and don't see it? Press and hold the picture to save it.</p>
  <p>Now it needs somewhere to live. We can build you an author website to put it on.</p>
  <a class="btn full" id="next" target="_top">Build My Author Site</a>
  <button class="btn ghost full" type="button" data-close style="margin-top:10px">Make another one</button>
</div></dialog>`;

  var $ = function (id) { return root.getElementById(id); };
  $('ver').textContent = 'v' + VERSION;
  $('pp').href = SETTINGS.PRIVACY_URL; $('next').href = SETTINGS.NEXT_STEP_URL;

  if (SETTINGS.ASK_FOR_EMAIL) $('deal').textContent += ' I\'ll just ask for your name and email.';

  var POSES = { classic: ['Classic', 32, 9], pages: ['Page side', -32, 9], front: ['Straight on', 0, 4], lying: ['Lying down', 28, 34], back: ['Back cover', 212, 9] };
  var FORMATS = { paperback: 'Paperback', hardcover: 'Hardcover', ereader: 'E-reader', stack: 'Stack', set: 'The whole family' };
  var BGS = { none: ['See-through', null], cover: ['Colors from my cover', 'cover'], cream: ['Cream', '#F6E9D6'], white: ['White', '#FFFFFF'], coral: ['Coral', '#F15B45'], ink: ['Midnight', '#22252F'], custom: ['Pick my own', 'custom'] };
  var SIZES = { square: ['Social post', 2000, 2000], wide: ['Website or ad', 2400, 1350], tall: ['Story or reel', 1350, 2400] };
  var S = { format: 'paperback', pose: 'classic', yaw: 32, elev: 9, zoom: 1, bg: 'cream', custom: '#7FA8A0', size: 'square',
    front: null, spine: null, back: null, spineCol: '#24505A', spineAuto: true, person: null, pbg: 'photo' };
  var PBGS = { photo: 'Keep the photo', none: 'See-through', cover: 'Colors from my cover', cream: 'Cream', white: 'White', coral: 'Coral', ink: 'Midnight' };

  function chips(el, name, map, label, onpick) {
    Object.keys(map).forEach(function (k) {
      var l = document.createElement('label'); l.className = 'chip';
      var i = document.createElement('input'); i.type = 'radio'; i.name = name; i.value = k; i.checked = S[name] === k;
      i.onchange = function () { S[name] = k; onpick(k); };
      if (name === 'pose') i.onclick = function () { S.pose = k; onpick(k); }; // lets people snap back after dragging
      var s = document.createElement('span'); s.textContent = label(map[k]); l.append(i, s); el.append(l);
    });
  }
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  function lum(hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }
  function toHex(r, g, b) { return '#' + [r, g, b].map(function (v) { return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'); }).join(''); }
  function mix(a, b, t) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    return toHex((x >> 16) * (1 - t) + (y >> 16) * t, (x >> 8 & 255) * (1 - t) + (y >> 8 & 255) * t, (x & 255) * (1 - t) + (y & 255) * t); }
  function mainColor(img) { // most common color down the left edge, for the spine
    var c = canvas(4, 64), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, Math.max(1, img.width * .06), img.height, 0, 0, 4, 64);
    var d = g.getImageData(0, 0, 4, 64).data, b = {}, best;
    for (var i = 0; i < d.length; i += 4) { var k = [d[i] >> 5, d[i + 1] >> 5, d[i + 2] >> 5].join(), o = b[k] = b[k] || [0, 0, 0, 0]; o[0] += d[i]; o[1] += d[i + 1]; o[2] += d[i + 2]; o[3]++; if (!best || o[3] > best[3]) best = o; }
    return toHex(best[0] / best[3], best[1] / best[3], best[2] / best[3]);
  }
  function sampleCover() {
    var c = canvas(1200, 1800), g = c.getContext('2d');
    var s = g.createLinearGradient(0, 0, 0, 1800); s.addColorStop(0, '#1F4954'); s.addColorStop(.62, '#2F6B6C'); s.addColorStop(1, '#24505A');
    g.fillStyle = s; g.fillRect(0, 0, 1200, 1800);
    g.fillStyle = '#F4B65F'; g.beginPath(); g.arc(600, 1180, 270, 0, 7); g.fill();
    [['#D9664A', 1230, 70, 0], ['#A8433A', 1370, 60, 2], ['#4C2A33', 1530, 50, 4]].forEach(function (h) {
      g.fillStyle = h[0]; g.beginPath(); g.moveTo(0, 1800);
      for (var x = 0; x <= 1200; x += 10) g.lineTo(x, h[1] + Math.sin(x / 190 + h[3]) * h[2] + Math.sin(x / 83 + h[3]) * 16);
      g.lineTo(1200, 1800); g.fill();
    });
    g.textAlign = 'center'; g.fillStyle = '#FFF3DF';
    g.font = '700 170px "Fraunces Variable",Georgia,serif'; ['Your Book', 'Goes Here'].forEach(function (t, i) { g.fillText(t, 600, 370 + i * 185, 1040); });
    g.font = '400 52px "DM Sans Variable",sans-serif'; g.fillText('Yes, the one you finally finished', 600, 675, 1000);
    g.font = '600 72px "Fraunces Variable",Georgia,serif'; g.fillText('YOUR NAME', 600, 1700, 1000);
    c.isSample = true; return c;
  }

  function readImage(file) {
    return new Promise(function (ok, no) {
      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return no(new Error('That one isn\'t a picture I can open. Save your cover as a JPG or PNG and try again.'));
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight)), c = canvas(im.naturalWidth * k, im.naturalHeight * k), g = c.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); ok(c);
      };
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error('That picture wouldn\'t open. Try saving it again as a JPG or PNG.')); };
      im.src = u;
    });
  }
  function fileErr(t) { $('fileErr').textContent = t || ''; $('fileErr').hidden = !t; }

  var known = SITE.known();
  var T, api; // three.js module, 3D engine

  function setFront(c, name) {
    S.front = c; if (name) $('coverName').textContent = name;
    var t = canvas(92, 132); t.getContext('2d').drawImage(c, 0, 0, 92, 132); $('thumb').src = t.toDataURL();
    if (S.spineAuto) { S.spineCol = mainColor(c); $('spineCol').value = S.spineCol; }
    var r = c.width / c.height;
    fileErr(r > 1.15 ? 'That looks like a full wrap (back, spine and front together). Crop it to just the front and it\'ll look right.' : '');
    thumbs(); refresh();
  }
  function takeFront(file) { if (file) readImage(file).then(function (c) { setFront(c, file.name); }, function (e) { fileErr(e.message); }); }

  function dims() {
    var t = $('trim').value, w, h;
    if (t === 'auto') { h = 9; w = Math.max(5, Math.min(10.5, 9 * S.front.width / S.front.height)); }
    else { t = t.split('x'); w = +t[0]; h = +t[1]; }
    var p = Math.max(24, Math.min(1200, +$('pages').value || 280));
    return { w: w, h: h, t: Math.max(.09, p * 0.002252) + .02 };
  }

  /* ---------- drawing the cover, spine and page textures ---------- */
  function fitted(img, w, h, crease) {
    var H = 2048, W = Math.round(H * w / h), c = canvas(W, H), g = c.getContext('2d');
    var k = Math.max(W / img.width, H / img.height); g.imageSmoothingQuality = 'high';
    g.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k);
    if (crease) { // soft fold beside the spine
      var a = crease * W, z = a * 1.9, s = g.createLinearGradient(0, 0, z, 0);
      s.addColorStop(0, 'rgba(0,0,0,.10)'); s.addColorStop(.25, 'rgba(255,255,255,.07)'); s.addColorStop(.46, 'rgba(0,0,0,.04)');
      s.addColorStop(.54, 'rgba(0,0,0,.30)'); s.addColorStop(.64, 'rgba(255,255,255,.14)'); s.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = s; g.fillRect(0, 0, z, H);
    }
    return c;
  }
  function spineArt(t, h) {
    if (S.spine) return fitted(S.spine, t, h);
    var H = 2048, W = Math.max(24, Math.round(H * t / h)), c = canvas(W, H), g = c.getContext('2d');
    g.fillStyle = S.spineCol; g.fillRect(0, 0, W, H);
    var title = $('title').value.trim() || (S.front.isSample ? 'Your Book Goes Here' : ''), au = $('author').value.trim() || (S.front.isSample ? 'Your Name' : '');
    if (W < 46) return c; // too thin for lettering
    g.fillStyle = lum(S.spineCol) > .58 ? '#1d1a17' : '#FFF8EC'; g.translate(W / 2, 0); g.rotate(Math.PI / 2); g.textBaseline = 'middle';
    var fs = Math.min(W * .5, 120); g.font = '700 ' + fs + 'px "Fraunces Variable",Georgia,serif'; g.fillText(title, 120, 0, H * .58);
    g.textAlign = 'right'; g.font = '500 ' + fs * .66 + 'px "DM Sans Variable",sans-serif'; g.fillText(au, H - 120, 0, H * .27);
    return c;
  }
  function pageArt(across) {
    var c = canvas(across ? 256 : 4, across ? 4 : 256), g = c.getContext('2d'), seed = 7;
    for (var i = 0; i < 256; i++) { seed = (seed * 16807) % 2147483647; var v = (seed % 100) / 100, L = 246 - v * 34;
      g.fillStyle = 'rgb(' + L + ',' + (L - 5) + ',' + (L - 18) + ')'; across ? g.fillRect(i, 0, 1, 4) : g.fillRect(0, i, 4, 1); }
    return c;
  }
  function paintBg(cv, w, h, key) {
    key = key || S.bg;
    cv.width = w; cv.height = h; var g = cv.getContext('2d'), b = BGS[key][1]; if (!b) return;
    if (b === 'custom') b = S.custom; if (b === 'cover') b = mix(mainColor(S.front), '#ffffff', .4);
    var r = g.createRadialGradient(w * .45, h * .4, 0, w * .5, h * .5, Math.hypot(w, h) * .6);
    r.addColorStop(0, key === 'white' ? '#ffffff' : mix(b, '#ffffff', .22)); r.addColorStop(1, key === 'white' ? '#f1f1f1' : mix(b, '#000000', .1));
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  }

  /* ---------- the 3D part ---------- */
  function engine() {
    var renderer = new T.WebGLRenderer({ canvas: $('gl'), alpha: true, antialias: true });
    renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true;
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(22, 1, 1, 400), turn = new T.Group(); scene.add(turn);
    var maxAni = renderer.capabilities.getMaxAnisotropy();

    // a little photo studio made of glowing panels, used for reflections
    var studio = new T.Scene(), box = new T.BoxGeometry();
    function panel(c, x, y, z, sx, sy, sz, side) { var m = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(c, c, c), side: side || T.FrontSide })); m.position.set(x, y, z); m.scale.set(sx, sy, sz); studio.add(m); }
    panel(.62, 0, 0, 0, 20, 20, 20, T.BackSide); panel(3.2, -7, 4, 6, 1, 9, 6); panel(2.2, 0, 9, 0, 12, .5, 12); panel(1.4, 8, 2, 5, 1, 9, 5);
    var pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(studio, .04).texture; scene.environmentIntensity = .72; pm.dispose();

    var sun = new T.DirectionalLight(0xffffff, 1.75); sun.position.set(5, 21, 32); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 90 }); sun.shadow.bias = -.002; sun.shadow.normalBias = .08; sun.shadow.radius = 5;
    sun.target.position.set(0, 4, 0); scene.add(sun, sun.target);

    // floor shadows: squash the book onto the floor, then blur it
    var FLOOR = 60, ortho = new T.OrthographicCamera(-FLOOR / 2, FLOOR / 2, FLOOR / 2, -FLOOR / 2, .1, 200);
    ortho.position.set(0, 100, 0); ortho.up.set(0, 0, -1); ortho.lookAt(0, 0, 0);
    var squash = new T.ShaderMaterial({ side: T.DoubleSide, depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor,
      uniforms: { shear: { value: new T.Vector2() }, fade: { value: 1 }, a: { value: 1 } },
      vertexShader: 'uniform vec2 shear;varying float vh;void main(){vec4 p=modelMatrix*vec4(position,1.);vh=p.y;p.xz+=shear*p.y;p.y=0.;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader: 'uniform float fade,a;varying float vh;void main(){gl_FragColor=vec4(0.,0.,0.,a*(1.-smoothstep(0.,fade,vh)));}' });
    var blur = new T.ShaderMaterial({ depthTest: false, depthWrite: false, blending: T.NoBlending, uniforms: { t: { value: null }, d: { value: new T.Vector2() } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: 'uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float s=0.,w=0.;for(int i=-12;i<=12;i++){float f=float(i)/12.;float k=exp(-4.*f*f);s+=texture2D(t,v+d*f).a*k;w+=k;}gl_FragColor=vec4(0.,0.,0.,s/w);}' });
    var bs = new T.Scene(), quad = new T.Mesh(new T.PlaneGeometry(2, 2), blur); quad.frustumCulled = false; bs.add(quad);
    function rt() { return new T.WebGLRenderTarget(1024, 1024, { type: T.HalfFloatType, depthBuffer: false }); }
    var tmp = rt(), floors = [{ shear: [.55, -.5], fade: 9, a: .34, r: 1.5, y: .004 }, { shear: [0, 0], fade: 1.3, a: .55, r: .5, y: .008 }].map(function (f) {
      f.rt = rt(); f.mesh = new T.Mesh(new T.PlaneGeometry(FLOOR, FLOOR), new T.MeshBasicMaterial({ map: f.rt.texture, transparent: true, depthWrite: false }));
      f.mesh.rotation.x = -Math.PI / 2; f.mesh.position.y = f.y; f.mesh.renderOrder = -1; scene.add(f.mesh); return f; });
    function floorShadows() {
      floors.forEach(function (f) { f.mesh.visible = false; });
      var env = scene.environment; scene.environment = null; renderer.shadowMap.enabled = false;
      floors.forEach(function (f) {
        squash.uniforms.shear.value.set(f.shear[0], f.shear[1]); squash.uniforms.fade.value = f.fade; squash.uniforms.a.value = f.a;
        scene.overrideMaterial = squash; renderer.setRenderTarget(f.rt); renderer.clear(); renderer.render(scene, ortho); scene.overrideMaterial = null;
        [1, .45].forEach(function (k) {
          blur.uniforms.t.value = f.rt.texture; blur.uniforms.d.value.set(f.r * k / FLOOR, 0); renderer.setRenderTarget(tmp); renderer.render(bs, ortho);
          blur.uniforms.t.value = tmp.texture; blur.uniforms.d.value.set(0, f.r * k / FLOOR); renderer.setRenderTarget(f.rt); renderer.render(bs, ortho);
        });
      });
      renderer.setRenderTarget(null); renderer.shadowMap.enabled = true; scene.environment = env;
      floors.forEach(function (f) { f.mesh.visible = true; });
    }

    var trash = [];
    function keep(o) { trash.push(o); return o; }
    function tex(c) { var t = keep(new T.CanvasTexture(c)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAni; return t; }
    function mesh(geo, mat, x, y, z, parent) { var m = new T.Mesh(keep(geo), mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
    function cover(o) { var gloss = $('finish').value === 'gloss'; return keep(new T.MeshPhysicalMaterial(Object.assign({ roughness: gloss ? .34 : .62, clearcoat: gloss ? .7 : 0, clearcoatRoughness: .12 }, o))); }

    function kit(d) { // everything the different book types share
      var pTop = tex(pageArt(false)), pSide = tex(pageArt(true));
      var paper = function (m) { return keep(new T.MeshStandardMaterial({ map: m, roughness: .95 })); }, side = paper(pSide), top = paper(pTop);
      return { plain: cover({ color: S.spineCol }), paper: [side, side, top, top, side, side],
        art: function (img, crease, t) { return cover(img ? { map: tex(fitted(img, d.w, d.h, crease)) } : { color: S.spineCol }); },
        spine: function (t, h) { return cover({ map: tex(spineArt(t, h)) }); } };
    }
    function paperback(d, k) {
      var g = new T.Group(), c = .018; k.pb = k.pb || { f: k.art(S.front, .035), b: k.art(S.back), s: k.spine(d.t, d.h) };
      mesh(new T.BoxGeometry(d.w - .03, d.h - .02, d.t - 2 * c), k.paper, -.005, d.h / 2, 0, g);
      mesh(new T.BoxGeometry(d.w, d.h, c), [k.plain, k.plain, k.plain, k.plain, k.pb.f, k.plain], 0, d.h / 2, d.t / 2 - c / 2, g);
      mesh(new T.BoxGeometry(d.w, d.h, c), [k.plain, k.plain, k.plain, k.plain, k.plain, k.pb.b], 0, d.h / 2, -d.t / 2 + c / 2, g);
      mesh(new T.BoxGeometry(c, d.h, d.t), [k.plain, k.pb.s, k.plain, k.plain, k.plain, k.plain], -d.w / 2 + c / 2 - .001, d.h / 2, 0, g);
      g.size = { w: d.w, h: d.h, t: d.t }; return g;
    }
    function hardcover(d, k) {
      var g = new T.Group(), b = .1, lip = .13, W = d.w + lip, H = d.h + 2 * lip, t = d.t + 2 * b, bulge = Math.min(.16, t * .16);
      var f = k.art(S.front, .055), bk = k.art(S.back), sp = k.spine(t, H), e = k.plain;
      mesh(new T.BoxGeometry(d.w, d.h, d.t), k.paper, -lip / 2, H / 2, 0, g);
      mesh(new T.BoxGeometry(W, H, b), [e, e, e, e, f, e], 0, H / 2, t / 2 - b / 2, g);
      mesh(new T.BoxGeometry(W, H, b), [e, e, e, e, e, bk], 0, H / 2, -t / 2 + b / 2, g);
      var geo = new T.PlaneGeometry(t, H, 32, 1), p = geo.attributes.position, sh = new T.Shape(); sh.moveTo(-t / 2, 0);
      for (var i = 0; i < p.count; i++) p.setZ(i, bulge * (1 - Math.pow(2 * p.getX(i) / t, 2))); geo.computeVertexNormals();
      for (i = 0; i <= 32; i++) { var x = -t / 2 + t * i / 32; sh.lineTo(x, bulge * (1 - Math.pow(2 * x / t, 2))); }
      mesh(geo, sp, -W / 2, H / 2, 0, g).rotation.y = -Math.PI / 2;
      var capM = keep(new T.MeshStandardMaterial({ color: S.spineCol, side: T.DoubleSide, roughness: .7 }));
      [0, H].forEach(function (y) { var cg = new T.ShapeGeometry(sh); cg.rotateX(Math.PI / 2); mesh(cg, capM, -W / 2, y, 0, g).rotation.y = -Math.PI / 2; });
      g.size = { w: W, h: H, t: t }; return g;
    }
    function ereader(d) { return device(d.w * .86, d.h * .86, .42, .8, .42, .3, fitted(S.front, d.w, d.h)); }
    function tablet(d) { return device(d.w * .9, d.h * .9, .34, .34, .5, .26, fitted(S.front, d.w, d.h)); }
    function phone(d) { return device(3.3, 6.9, .05, .05, .5, .32, phoneArt(d)); }
    function phoneArt(d) { // the cover open in a reading app
      var W = 990, H = 2070, c = canvas(W, H), g = c.getContext('2d'), m = 34, base = mainColor(S.front);
      g.fillStyle = '#0c0c0e'; g.beginPath(); g.roundRect(0, 0, W, H, 146); g.fill(); g.save(); g.beginPath(); g.roundRect(m, m, W - 2 * m, H - 2 * m, 112); g.clip();
      var s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, mix(base, '#ffffff', .72)); s.addColorStop(1, mix(base, '#ffffff', .5)); g.fillStyle = s; g.fillRect(0, 0, W, H);
      var a = fitted(S.front, d.w, d.h), w = W - 2 * m - 90, h = w * d.h / d.w, y = (H - h) / 2 - 30;
      g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 50; g.shadowOffsetY = 24; g.imageSmoothingQuality = 'high'; g.drawImage(a, (W - w) / 2, y, w, h); g.shadowColor = 'transparent';
      g.lineCap = 'round'; g.lineWidth = 14; [['rgba(0,0,0,.18)', 1], ['rgba(0,0,0,.6)', .3]].forEach(function (b) { g.strokeStyle = b[0]; g.beginPath(); g.moveTo((W - w) / 2 + 7, y + h + 110); g.lineTo((W - w) / 2 + 7 + (w - 14) * b[1], y + h + 110); g.stroke(); });
      g.restore(); g.fillStyle = '#0c0c0e'; g.beginPath(); g.arc(W / 2, 110, 25, 0, 7); g.fill();
      return c;
    }
    function device(w, h, bz, chin, r, D, art) {
      var W = w + 2 * bz, H = h + bz + chin, bv = .07;
      var q = new T.Shape(), x = -W / 2 + bv, y = bv, X = W / 2 - bv, Y = H - bv;
      q.moveTo(x + r, y); q.lineTo(X - r, y); q.absarc(X - r, y + r, r, -Math.PI / 2, 0); q.lineTo(X, Y - r); q.absarc(X - r, Y - r, r, 0, Math.PI / 2);
      q.lineTo(x + r, Y); q.absarc(x + r, Y - r, r, Math.PI / 2, Math.PI); q.lineTo(x, y + r); q.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
      var g = new T.Group(), body = keep(new T.MeshPhysicalMaterial({ color: '#23242a', roughness: .42 }));
      mesh(new T.ExtrudeGeometry(q, { depth: D - 2 * bv, bevelSize: bv, bevelThickness: bv, bevelSegments: 5, curveSegments: 14 }), body, 0, 0, -D / 2 + bv, g);
      mesh(new T.PlaneGeometry(w, h), keep(new T.MeshBasicMaterial({ map: tex(art), transparent: true, color: 0xf4f4f4 })), 0, chin + h / 2, D / 2 + .004, g).castShadow = false;
      g.size = { w: W, h: H, t: D }; return g;
    }
    function lay(b, deg) { var a = new T.Group(), o = new T.Group(); b.position.y = -b.size.h / 2; a.add(b); a.rotation.x = -Math.PI / 2; o.add(a); o.rotation.y = deg * Math.PI / 180; o.lift = b.size.t / 2; return o; }

    var pts = [];
    function build() {
      trash.forEach(function (o) { o.dispose(); }); trash = []; turn.clear();
      var d = dims(), k = kit(d), f = S.format, b;
      if (f === 'stack') {
        for (var i = 0; i < 3; i++) { b = lay(paperback(d, k), 90 + [2, -5, 4][i]); b.position.y = d.t * (i + .5); turn.add(b); }
        b = paperback(d, k); b.position.set(.2, d.t * 3, 0); b.rotation.y = .5; turn.add(b);
      } else if (f === 'set') {
        b = paperback(d, k); b.position.set(-d.w * .6, 0, -1.2); b.rotation.y = .5; turn.add(b);
        b = tablet(d); b.position.set(d.w * .76, 0, -1.2); b.rotation.y = -.3; turn.add(b);
        b = phone(d); b.position.set(d.w * .08, 0, 3); b.rotation.y = .12; turn.add(b);
      } else {
        b = { paperback: paperback, hardcover: hardcover, ereader: ereader }[f](d, k);
        if (S.pose === 'lying') { b = lay(b, 0); b.position.y = b.lift; }
        turn.add(b);
      }
      turn.rotation.y = 0; turn.updateMatrixWorld(true); pts = [];
      turn.traverse(function (m) { if (!m.isMesh) return; m.geometry.computeBoundingBox(); var q = m.geometry.boundingBox;
        for (var i = 0; i < 8; i++) pts.push(new T.Vector3(i & 1 ? q.max.x : q.min.x, i & 2 ? q.max.y : q.min.y, i & 4 ? q.max.z : q.min.z).applyMatrix4(m.matrixWorld)); });
    }
    function frame(aspect) { // point the camera so the whole book fits, whatever the shape of the picture
      var e = S.elev * Math.PI / 180, dir = new T.Vector3(0, Math.sin(e), Math.cos(e)), at = new T.Vector3(0, 4, 0), dist = 50, v = new T.Vector3(), up = new T.Vector3(0, Math.cos(e), -Math.sin(e));
      turn.rotation.y = S.yaw * Math.PI / 180; turn.updateMatrixWorld(true); cam.aspect = aspect; cam.updateProjectionMatrix();
      var th = Math.tan(cam.fov * Math.PI / 360);
      for (var n = 0; n < 7; n++) {
        cam.position.copy(at).addScaledVector(dir, dist); cam.lookAt(at); cam.updateMatrixWorld(true);
        var x0 = 9, x1 = -9, y0 = 9, y1 = -9;
        pts.forEach(function (p) { v.copy(p).applyMatrix4(turn.matrixWorld).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); });
        at.x += (x0 + x1) / 2 * dist * th * aspect; at.addScaledVector(up, (y0 + y1) / 2 * dist * th);
        dist *= Math.max((x1 - x0) / 2, (y1 - y0) / 2) / (.76 * S.zoom);
      }
      cam.position.copy(at).addScaledVector(dir, dist); cam.lookAt(at);
    }
    function draw(w, h, ratio) { renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); frame(w / h); floorShadows(); renderer.render(scene, cam); }
    return { build: build, draw: draw, canvas: renderer.domElement };
  }

  /* ---------- real people holding the book ---------- */
  var people = [];
  function solve8(m) { // small equation solver, used to tilt the cover into the photo
    for (var c = 0; c < 8; c++) { var b = c, i, j; for (i = c; i < 8; i++) if (Math.abs(m[i][c]) > Math.abs(m[b][c])) b = i; var t = m[c]; m[c] = m[b]; m[b] = t;
      for (i = 0; i < 8; i++) if (i !== c) { var f = m[i][c] / m[c][c]; for (j = c; j < 9; j++) m[i][j] -= f * m[c][j]; } }
    return m.map(function (q, i) { return q[8] / q[i]; });
  }
  // Find the green book in any picture: keep the biggest green shape, then line up its four longest sides.
  // Working from the sides means a finger over one corner doesn't throw it off.
  function findBook(img) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, k = Math.min(1, 900 / Math.max(iw, ih)), c = canvas(iw * k, ih * k), W = c.width, H = c.height, g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, W, H); var p = g.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H), st = new Int32Array(W * H), best = [], i, x, y, j;
    for (i = 0; i < m.length; i++) m[i] = p[i * 4 + 3] > 200 && p[i * 4 + 1] - Math.max(p[i * 4], p[i * 4 + 2]) > 60 ? 1 : 0;
    for (i = 0; i < m.length; i++) if (m[i] === 1) { var n = 0, h = 0; st[n++] = i; m[i] = 2;
      while (h < n) { j = st[h++]; x = j % W; if (x && m[j - 1] === 1) { m[j - 1] = 2; st[n++] = j - 1; } if (x < W - 1 && m[j + 1] === 1) { m[j + 1] = 2; st[n++] = j + 1; } if (j >= W && m[j - W] === 1) { m[j - W] = 2; st[n++] = j - W; } if (j < W * (H - 1) && m[j + W] === 1) { m[j + W] = 2; st[n++] = j + W; } }
      if (n > best.length) best = st.slice(0, n); }
    if (best.length < W * H * .012) throw new Error('nogreen');
    var on = new Uint8Array(W * H), lo = {}, hi = {}; best.forEach(function (j) { on[j] = 1; var x = j % W, y = (j - x) / W; if (!(y in lo) || x < lo[y]) lo[y] = x; if (!(y in hi) || x > hi[y]) hi[y] = x; });
    var P = []; Object.keys(lo).forEach(function (y) { y = +y; P.push([lo[y], y], [lo[y], y + 1], [hi[y] + 1, y], [hi[y] + 1, y + 1]); });
    P.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var half = function (pts) { var h = []; pts.forEach(function (q) { while (h.length > 1) { var a = h[h.length - 2], b = h[h.length - 1]; if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) <= 0) h.pop(); else break; } h.push(q); }); h.pop(); return h; };
    var hull = half(P).concat(half(P.slice().reverse())), E = hull.map(function (a, i) { var b = hull[(i + 1) % hull.length]; return { a: a, b: b, l: Math.hypot(b[0] - a[0], b[1] - a[1]), t: Math.atan2(b[1] - a[1], b[0] - a[0]) }; });
    var gap = function (a, b) { return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))); }, L = [];
    for (var z = 0; z < 4; z++) { var top = 0, pick = null;
      E.forEach(function (e) { if (L.some(function (l) { return gap(l.t, e.t) < .6; })) return; var near = E.filter(function (f) { return gap(f.t, e.t) < .07; }), sum = near.reduce(function (s, f) { return s + f.l; }, 0); if (sum > top) { top = sum; pick = near; } });
      if (!pick) throw new Error('shape');
      var dx = 0, dy = 0, mx = 0, my = 0; pick.forEach(function (f) { dx += f.b[0] - f.a[0]; dy += f.b[1] - f.a[1]; mx += (f.a[0] + f.b[0]) / 2 * f.l; my += (f.a[1] + f.b[1]) / 2 * f.l; });
      L.push({ t: Math.atan2(dy, dx), x: mx / top, y: my / top }); }
    L.sort(function (a, b) { return a.t - b.t; });
    var q = L.map(function (a, i) { var b = L[(i + 1) % 4], d = Math.cos(a.t) * Math.sin(b.t) - Math.sin(a.t) * Math.cos(b.t), s = ((b.x - a.x) * Math.sin(b.t) - (b.y - a.y) * Math.cos(b.t)) / d; return [a.x + Math.cos(a.t) * s, a.y + Math.sin(a.t) * s]; });
    var f = 0; q.forEach(function (v, i) { if (v[0] + v[1] < q[f][0] + q[f][1]) f = i; }); q = q.slice(f).concat(q.slice(0, f));
    var area = 0, cx = 0, cy = 0; q.forEach(function (a, i) { var b = q[(i + 1) % 4]; area += (a[0] * b[1] - b[0] * a[1]) / 2; cx += a[0] / 4; cy += a[1] / 4; });
    if (!(area > 0) || best.length / area < .6 || best.length / area > 1.15) throw new Error('shape');
    var hid = q.filter(function (v) { var x = Math.round(v[0] + (cx - v[0]) * .05), y = Math.round(v[1] + (cy - v[1]) * .05); return x < 0 || y < 0 || x >= W || y >= H || !on[y * W + x]; }).length;
    return { corners: q.map(function (v) { return [v[0] / W, v[1] / H]; }), hidden: hid };
  }
  function readPhoto(img, maxSide, corners) { // also works out where the book sits
    corners = corners || findBook(img).corners;
    var k = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight)), c = canvas(img.naturalWidth * k, img.naturalHeight * k), g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height);
    var W = c.width, H = c.height, d = g.getImageData(0, 0, W, H), p = d.data, q, i, x, y;
    var green = function (i) { return p[i + 1] - Math.max(p[i], p[i + 2]); };
    q = corners.map(function (v) { return [v[0] * W, v[1] * H]; });
    // the green's usual brightness, so folds and shadows on the blank book carry over to the cover
    var lums = [], cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    for (var n = 0; n < 900; n++) { var a = q[n % 4], z = (n % 30) / 34, w = q[(n + 1) % 4], e = (n / 900); x = Math.round(cx + ((a[0] * (1 - e) + w[0] * e) - cx) * z); y = Math.round(cy + ((a[1] * (1 - e) + w[1] * e) - cy) * z); i = (y * W + x) * 4; if (green(i) > 70) lums.push(p[i + 1]); }
    lums.sort(function (a, b) { return a - b; });
    var src = [[0, 0], [1, 0], [1, 1], [0, 1]], m = [];
    q.forEach(function (v, n) { var u = src[n]; m.push([v[0], v[1], 1, 0, 0, 0, -v[0] * u[0], -v[1] * u[0], u[0]], [0, 0, 0, v[0], v[1], 1, -v[0] * u[1], -v[1] * u[1], u[1]]); });
    return { W: W, H: H, d: d, q: q, map: solve8(m), lum: lums[Math.floor(lums.length * .6)] || 200, cx: cx / W, left: Math.min(q[0][0], q[3][0]) / W, right: Math.max(q[1][0], q[2][0]) / W, bottom: Math.max(q[2][1], q[3][1]) / H };
  }
  function hold(ph, cover) { // swap the green for the cover, leaving fingers and shadows alone
    var W = ph.W, H = ph.H, q = ph.q, len = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    var cw = Math.ceil(Math.max(len(q[0], q[1]), len(q[3], q[2]))) + 2, ch = Math.ceil(Math.max(len(q[0], q[3]), len(q[1], q[2]))) + 2;
    var step = cover, half; while (step.width > cw * 2 && step.height > ch * 2) { half = canvas(step.width / 2, step.height / 2); half.getContext('2d').drawImage(step, 0, 0, half.width, half.height); step = half; }
    var cc = canvas(cw, ch), cg = cc.getContext('2d', { willReadFrequently: true }), k = Math.max(cw / cover.width, ch / cover.height), tw = cover.width * k, th = cover.height * k;
    if (Math.max(tw / cw, th / ch) < 1.12) { tw = cw; th = ch; } // close enough in shape: show the whole cover, trimmed nowhere
    cg.imageSmoothingQuality = 'high'; cg.drawImage(step, (cw - tw) / 2, (ch - th) / 2, tw, th);
    var s = cg.getImageData(0, 0, cw, ch).data, out = canvas(W, H), og = out.getContext('2d'), o = og.createImageData(W, H), p = o.data, h = ph.map; p.set(ph.d.data);
    var xs = q.map(function (v) { return v[0]; }), ys = q.map(function (v) { return v[1]; }), pad = Math.max(cw, ch) * .05;
    var x0 = Math.max(0, Math.floor(Math.min.apply(0, xs) - pad)), x1 = Math.min(W, Math.ceil(Math.max.apply(0, xs) + pad)), y0 = Math.max(0, Math.floor(Math.min.apply(0, ys) - pad)), y1 = Math.min(H, Math.ceil(Math.max.apply(0, ys) + pad));
    for (var y = y0; y < y1; y++) for (var x = x0; x < x1; x++) {
      var i = (y * W + x) * 4, R = p[i], G = p[i + 1], B = p[i + 2], mx = Math.max(R, B), a = Math.max(0, Math.min(1, (G - mx - 14) / 56)); if (G <= mx + 3) continue;
      if (!a) { p[i + 1] = mx; continue; } // wipe the last bit of green glow off the edges
      var z = h[6] * x + h[7] * y + 1, u = Math.max(0, Math.min(.9999, (h[0] * x + h[1] * y + h[2]) / z)) * (cw - 1), v = Math.max(0, Math.min(.9999, (h[3] * x + h[4] * y + h[5]) / z)) * (ch - 1);
      var ix = u | 0, iy = v | 0, fx = u - ix, fy = v - iy, j = (iy * cw + ix) * 4, r = cw * 4, sh = Math.max(.45, Math.min(1.12, G / ph.lum)); if (a < 1) sh = Math.min(1, Math.max(sh, .8));
      for (var c = 0; c < 3; c++) {
        var t = (s[j + c] * (1 - fx) + s[j + 4 + c] * fx) * (1 - fy) + (s[j + r + c] * (1 - fx) + s[j + r + 4 + c] * fx) * fy;
        var keep = c === 1 ? Math.min(G, (R + B) / 2 * 1.04) : p[i + c]; p[i + c] = t * sh * a + keep * (1 - a);
      }
    }
    og.putImageData(o, 0, 0); return out;
  }
  function trim(P, ph, pic) { // the finished picture, cut to the person's outline
    var c = canvas(ph.W, ph.H), g = c.getContext('2d'), q = ph.q, mx = (q[0][0] + q[2][0]) / 2, my = (q[0][1] + q[2][1]) / 2; g.imageSmoothingQuality = 'high'; g.drawImage(P.cut, 0, 0, c.width, c.height);
    g.beginPath(); q.forEach(function (v) { g.lineTo(mx + (v[0] - mx) * 1.08, my + (v[1] - my) * 1.05); }); g.clip(); // only the book area comes from the finished picture
    g.globalCompositeOperation = 'source-atop'; g.drawImage(pic, 0, 0); return c;
  }
  function soften(P, ph, pic, to, w, h) { // a blurry backdrop made from the photo with the person taken out, to fill space around a wide pose
    var n = 64, a = canvas(n, n * ph.H / ph.W), g = a.getContext('2d'), i, x, y; g.imageSmoothingQuality = 'high'; g.drawImage(pic, 0, 0, a.width, a.height);
    g.globalCompositeOperation = 'destination-out'; for (x = -2; x <= 2; x++) for (y = -2; y <= 2; y++) g.drawImage(P.cut, x, y, a.width, a.height);
    var small = [a]; while (small[0].width > 3) { var b = canvas(small[0].width / 2, small[0].height / 2), c = b.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(small[0], 0, 0, b.width, b.height); small.unshift(b); }
    var full = canvas(a.width, a.height), f = full.getContext('2d'); f.imageSmoothingQuality = 'high'; // coarse colors first, so the hole fills in smoothly
    small.forEach(function (s, i) { for (var t = i ? 1 : 12; t--;) f.drawImage(s, 0, 0, full.width, full.height); });
    var k = Math.max(w / full.width, h / full.height), sw = w / k, sh = h / k, z = canvas(sw * .5, sh * .5); z.getContext('2d').drawImage(full, (full.width - sw) / 2, 0, sw, sh, 0, 0, z.width, z.height);
    for (i = 0; i < 4; i++) { var u = canvas(z.width * 2, z.height * 2), v = u.getContext('2d'); v.imageSmoothingQuality = 'high'; v.drawImage(z, 0, 0, u.width, u.height); z = u; }
    g = to.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(z, 0, 0, w, h);
  }
  function compose(P, ph, pic, to, w, h, key) { // frame the shot so the face and the book both stay in
    var need = P.need && (w / h < .8 ? P.need[1] : P.need[0]), mid = (ph.left + ph.right) / 2, c = need ? (need[0] + need[1]) / 2 : Math.abs(mid - .5) > .1 ? (mid + .5) / 2 : mid;
    to.width = w; to.height = h; var g = to.getContext('2d'), base = P.base || 1, cutMode = P.cut && key !== 'photo', k = Math.max(w / ph.W, h / ph.H), sw = w / k, sh = h / k;
    g.imageSmoothingQuality = 'high';
    if (!cutMode && !(P.cut && need && (need[1] - need[0]) * ph.W > sw + 4)) {
      var lo = ph.right * ph.W + 6 - sw, hi = ph.left * ph.W - 6, x = c * ph.W - sw / 2; if (!need && lo < hi) x = Math.max(lo, Math.min(hi, x));
      return g.drawImage(pic, Math.max(0, Math.min(ph.W - sw, x)), Math.max(0, Math.min(ph.H - sh, (ph.bottom + .01) * ph.H - sh)), sw, sh, 0, 0, w, h);
    }
    if (cutMode) paintBg(to, w, h, key); else soften(P, ph, pic, to, w, h);
    g.imageSmoothingQuality = 'high'; k = h / (ph.H * base); if (need) k = Math.min(k, w / ((need[1] - need[0]) * ph.W));
    if (ph.alone !== pic) { ph.alonePic = trim(P, ph, pic); ph.alone = pic; }
    g.drawImage(ph.alonePic, 0, 0, ph.W, ph.H * base, w / 2 - c * ph.W * k, h - ph.H * base * k, ph.W * k, ph.H * base * k);
  }
  function personPic(P, to, w, h) { compose(P, P.big, P.pic, to, w, h, P.clear && S.pbg === 'photo' ? 'none' : S.pbg); }
  function toBook() { if (!S.person) return; $('nobody').querySelector('input').checked = true; choosePerson(null); }
  function peek() { // a few tiny faces on the closed drop-down
    var box = $('peek'); box.textContent = '';
    [[1, 47], [6, 33], [3, 14]].forEach(function (f) { var P = people[f[0]]; if (!P) return; var c = canvas(72, 72), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(P.thumb, f[1], 2, 104, 104, 0, 0, 72, 72); box.append(c); });
  }
  function thumbs() { people.forEach(function (P) { compose(P, P.small, hold(P.small, S.front), P.thumb, 180, 240, P.clear ? 'none' : 'photo'); }); peek(); }
  function held() { var P = S.person; if (P.cover !== S.front) { P.big = P.big || readPhoto(P.img, 2400, P.corners); P.pic = hold(P.big, S.front); P.cover = S.front; } return P; }
  function choosePerson(P) {
    S.person = P; var on = !!P, many = S.format === 'stack' || S.format === 'set';
    ['bgSet', 'under'].forEach(function (i) { $(i).hidden = on; }); $('poseSet').hidden = many; $('gl').hidden = on;
    // with a person showing, no 3D choice is lit up, and picking one brings the 3D book back
    ['format', 'pose'].forEach(function (n) { root.querySelectorAll('input[name=' + n + ']').forEach(function (i) { i.checked = !on && i.value === S[n]; }); }); $('pbgSet').hidden = !(on && P.cut);
    $('pbgs').firstChild.hidden = on && !!P.clear; // no original background to keep
    root.querySelectorAll('input[name=pbg]').forEach(function (i) { i.checked = i.value === (on && P.clear && S.pbg === 'photo' ? 'none' : S.pbg); }); paint();
  }
  function addTile(P) {
    var l = document.createElement('label'), i = document.createElement('input'); l.className = P ? 'person' : 'person none'; i.type = 'radio'; i.name = 'person'; i.checked = P ? S.person === P : !S.person; i.onchange = function () { choosePerson(P); };
    if (P) { P.tile = l; P.thumb = canvas(180, 240); i.setAttribute('aria-label', P.name + ' holding your book'); l.append(i, P.thumb); } else { l.id = 'nobody'; var s = document.createElement('span'); s.textContent = 'Nobody, just the book'; l.append(i, s); }
    (P ? $('people') : $('nobodyBox')).append(l); return i;
  }
  /* ---------- bring your own person ---------- */
  var mine = null, WHO = 'a friendly woman in her 40s with curly brown hair and a navy sweater', ME = 'the person in the photo I attached, keeping their face, hair and age exactly the same';
  function whom() { var i = root.querySelector('input[name=whom]:checked'); return i ? i.value : ''; }
  function writePrompt() {
    var w = whom() === 'me' ? ME : ($('who').value.trim().replace(/[.\s]+$/, '') || WHO);
    if (whom() !== 'me') w = w.charAt(0).toLowerCase() + w.slice(1);
    $('prompt').value = 'Realistic photo of ' + w + '.\n\nThe person is smiling at the camera, shown from the waist up, holding one closed paperback book upright in front of their chest with both hands.\n\n' +
      'The front cover faces the camera and is completely blank, flat, solid bright green (#00FF00), with no text, glare or pattern. All four corners of the book are fully visible and not covered. Only their fingers wrap over the left and right side edges, near the middle.\n\n' +
      'Warm, softly blurred home library background. Nothing else in the picture is green. Horizontal photo with space above the head, highest resolution.';
  }
  function setWhom() { var me = whom() === 'me', other = whom() === 'other'; $('otherBox').hidden = $('otherNote').hidden = !other; $('meNote').hidden = !me; $('doThis').hidden = !me && !other; $('pickErr').hidden = true; $('addPhoto').hidden = !me; $('copied').hidden = true; writePrompt(); }
  root.querySelectorAll('input[name=whom]').forEach(function (i) { i.onchange = setWhom; });
  $('who').oninput = writePrompt; setWhom();
  function copyNow(text) { // has to finish before ChatGPT opens, so it uses the quick, old-school way
    var t = document.createElement('textarea'), ok = false; t.value = text; t.readOnly = true; t.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;font-size:16px'; document.body.append(t);
    t.focus({ preventScroll: true }); t.select(); t.setSelectionRange(0, text.length); try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); return ok;
  }
  root.querySelectorAll('.copy').forEach(function (a) {
    a.onclick = function (e) {
      if ($('almost').contains(a)) { root.querySelector('input[name=whom][value=me]').checked = true; setWhom(); } // they gave us a selfie, so it's them
      if (!whom()) { e.preventDefault(); $('pickErr').hidden = false; root.querySelector('.pick2').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      var ok = copyNow($('prompt').value); $('copied').hidden = !ok; $('manual').hidden = ok; if (ok) return;
      e.preventDefault(); $('prompt').focus(); $('prompt').select(); // couldn't copy: show the words instead
    };
  });
  function ownErr(t) { $('almost').hidden = true; $('ownErr').textContent = t || ''; $('ownErr').hidden = !t; }
  function dropMine() { if (!mine) return; if (S.person === mine) { $('nobody').querySelector('input').checked = true; choosePerson(null); } mine.tile.remove(); people.splice(people.indexOf(mine), 1); mine = null; }
  function takeOwn(file) {
    if (!file) return; ownErr();
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return ownErr('That one isn\'t a picture I can open. Save it as a JPG or PNG and try again.');
    var u = URL.createObjectURL(file);
    loadImg(u).then(function (im) {
      var f, P; try { f = findBook(im); P = { name: 'Your person', file: file.name, corners: f.corners, img: im, small: readPhoto(im, 480, f.corners) }; }
      catch (e) { if (e.message === 'nogreen') { ownErr(); $('almost').hidden = false; $('almost').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; } return ownErr('I can see some green, but I can\'t make out the book\'s shape. Make sure it\'s closed, facing the camera, and all four corners show.'); }
      var d = P.small.d.data, w = P.small.W, h = P.small.H, see = 0; for (var i = 3; i < d.length; i += 4) if (d[i] < 20) see++;
      if (see > w * h * .08) { P.cut = im; P.clear = true; } // it came with the background already removed
      dropMine(); mine = P; people.push(P); addTile(P).checked = true; thumbs(); choosePerson(P); $('peopleSet').open = true;
      $('ownThumb').src = P.thumb.toDataURL(); $('ownThumb').hidden = $('clearOwn').hidden = false; $('ownBlank').hidden = true; $('ownName').textContent = file.name; $('ownHint').textContent = 'There you are! Holding your own book.';
      if (f.hidden) ownErr('Heads up: it looks like a corner of the book is covered. If the cover looks crooked, ask ChatGPT for one with all four corners showing.');
    }, function () { ownErr('That picture wouldn\'t open. Try saving it again as a JPG or PNG.'); });
  }
  $('fOwn').onchange = function () { takeOwn(this.files[0]); this.value = ''; };
  $('clearOwn').onclick = function () { dropMine(); ownErr(); $('ownThumb').hidden = this.hidden = true; $('ownBlank').hidden = false; $('ownName').textContent = 'Choose my picture'; $('ownHint').textContent = 'The one with the green book.'; };
  function loadImg(u) { return new Promise(function (ok, no) { var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { ok(im); }; im.onerror = no; im.src = u; }); }
  function loadPeople() {
    chips($('pbgs'), 'pbg', PBGS, String, function () { paint(); });
    (window.AA_BOOK_STEPS || []).forEach(function (u, n) { $('how').querySelectorAll('img')[n].src = u; });
    var built = window.AA_BOOK_PEOPLE || [];
    Promise.all(SETTINGS.PEOPLE.map(function (c, n) {
      if (!c.photo && built[n]) c = { name: c.name, photo: built[n][0], cutout: built[n][1], corners: built[n][2], base: built[n][3], need: built[n][4] };
      if (!c.photo) return null;
      return new Promise(function (ok) {
        var im = new Image(); im.crossOrigin = 'anonymous';
        im.onload = function () { try { var P = { name: c.name, base: c.base, need: c.need, corners: c.corners, img: im, small: readPhoto(im, 480, c.corners) };
          if (c.cutout) loadImg(c.cutout).then(function (k) { P.cut = k; ok(P); }, function () { console.error('Book mockup maker: the cutout for ' + c.name + ' would not load.'); ok(P); }); else ok(P); } catch (e) { console.error('Book mockup maker, photo for ' + c.name + ':', e); ok(null); } };
        im.onerror = function () { console.error('Book mockup maker: the photo for ' + c.name + ' would not load. Its host has to allow other sites to use it (CORS).'); ok(null); };
        im.src = c.photo;
      });
    })).then(function (all) {
      people = all.filter(Boolean).concat(people); // keep one they've already added
      people.concat(null).forEach(function (P) { if (!P || !P.tile) addTile(P); });
      thumbs(); $('peopleSet').hidden = false;
    });
  }

  var dirty = false, rebuild = false;
  function paint(full) { rebuild = rebuild || full; if (dirty) return; dirty = true; requestAnimationFrame(function () { dirty = false; if (!api) return; if (rebuild) { api.build(); rebuild = false; } preview(); }); }
  function refresh() { paint(true); }
  function watermark(w, h, r) { // sits on top of the preview only, never in the download
    var c = $('wm'), t = SETTINGS.WATERMARK, show = !!t && SETTINGS.ASK_FOR_EMAIL && !known; c.hidden = $('wmNote').hidden = !show; if (!show) return;
    c.width = Math.round(w * r); c.height = Math.round(h * r); var g = c.getContext('2d'), f = Math.max(22, Math.min(w, h) * .068); g.scale(r, r);
    g.font = '700 ' + f + 'px "Fraunces Variable",Fraunces,Georgia,serif'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.lineJoin = 'round';
    g.translate(w / 2, h / 2); g.rotate(-Math.PI / 7);
    var dx = g.measureText(t).width + f * 1.5, dy = f * 2.9, R = Math.hypot(w, h) / 2, n = Math.ceil(R / dy), m = Math.ceil(R / dx) + 1;
    for (var y = -n; y <= n; y++) for (var x = -m; x <= m; x++) { var X = (x + (y % 2 ? .5 : 0)) * dx, Y = y * dy; g.lineWidth = f * .07; g.strokeStyle = '#4a4038'; g.strokeText(t, X, Y); g.fillStyle = '#ffffff'; g.fillText(t, X, Y); }
  }
  function preview() {
    var z = SIZES[S.size], st = $('stage'); st.style.aspectRatio = z[1] + '/' + z[2]; st.style.maxWidth = z[2] > z[1] ? '420px' : 'none'; st.classList.toggle('checker', S.bg === 'none');
    var w = st.clientWidth, h = st.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return;
    watermark(w, h, r);
    if (S.person) { var P = held(); st.classList.toggle('checker', !!P.cut && (S.pbg === 'none' || (P.clear && S.pbg === 'photo'))); personPic(P, $('bg'), Math.round(w * r), Math.round(h * r)); return; }
    paintBg($('bg'), w, h); api.draw(w, h, r);
  }
  function exportPng() {
    var z = SIZES[S.size], out = canvas(z[1], z[2]);
    if (S.person) { // don't blow a photo up so far that it goes soft
      var P = held(), k = Math.min(1, 1.6 / Math.max(z[1] / P.big.W, z[2] / P.big.H)); personPic(P, out, Math.round(z[1] * k), Math.round(z[2] * k));
    } else { paintBg(out, z[1], z[2]); api.draw(z[1], z[2], 1); out.getContext('2d').drawImage(api.canvas, 0, 0); preview(); }
    return new Promise(function (ok, no) { out.toBlob(function (b) { b ? ok(b) : no(new Error('empty')); }, 'image/png'); });
  }

  /* ---------- controls ---------- */
  chips($('format'), 'format', FORMATS, String, function (k) {
    toBook(); var many = k === 'stack' || k === 'set'; $('poseSet').hidden = many;
    if (many) { S.yaw = 0; S.elev = k === 'stack' ? 12 : 8; } else { S.yaw = POSES[S.pose][1]; S.elev = POSES[S.pose][2]; }
    refresh();
  });
  chips($('pose'), 'pose', POSES, function (p) { return p[0]; }, function (k) { toBook(); S.yaw = POSES[k][1]; S.elev = POSES[k][2]; refresh(); });
  chips($('sizes'), 'size', SIZES, function (z) { return z[0]; }, function () { paint(); });
  var picker = document.createElement('input'); picker.type = 'color'; picker.value = S.custom; picker.setAttribute('aria-label', 'Background color'); picker.style.cssText = 'width:52px;height:40px;padding:2px;border:1px solid #bda98c;border-radius:10px;background:#fff'; picker.hidden = true;
  picker.oninput = function () { S.custom = picker.value; paint(); };
  chips($('bgs'), 'bg', BGS, function (b) { return b[0]; }, function (k) { picker.hidden = k !== 'custom'; paint(); }); $('bgs').append(picker);

  $('fFront').onchange = function () { takeFront(this.files[0]); this.value = ''; };
  function setBack(c, name) {
    S.back = c; $('backThumb').hidden = $('clearBack').hidden = !c; $('backBlank').hidden = !!c;
    if (c) { var t = canvas(92, 132); t.getContext('2d').drawImage(c, 0, 0, 92, 132); $('backThumb').src = t.toDataURL(); }
    $('backName').textContent = c ? name : 'Choose your back cover';
    $('backHint').textContent = c ? 'Pick the "Back cover" angle to see it.' : 'Got one? Let\'s show off both sides.';
    fileErr(c && c.width / c.height > 1.15 ? 'That back cover looks like a full wrap (back, spine and front together). Crop it to just the back and it\'ll look right.' : '');
    refresh();
  }
  function takeBack(f) { if (f) readImage(f).then(function (c) { setBack(c, f.name); }, function (e) { fileErr(e.message); }); }
  $('fBack').onchange = function () { takeBack(this.files[0]); this.value = ''; };
  $('clearBack').onclick = function () { setBack(null); };
  $('fSpine').onchange = function () { var f = this.files[0]; this.value = ''; if (f) readImage(f).then(function (c) { toBook(); S.spine = c; $('nSpine').textContent = f.name; $('clearSpine').hidden = false; fileErr(); refresh(); }, function (e) { fileErr(e.message); }); };
  $('clearSpine').onclick = function () { S.spine = null; $('nSpine').textContent = 'Choose file'; this.hidden = true; refresh(); };
  ['title', 'author', 'pages', 'trim', 'finish'].forEach(function (i) { $(i).addEventListener('input', refresh); });
  ['pages', 'trim', 'finish'].forEach(function (i) { $(i).addEventListener('input', toBook); });
  $('spineCol').oninput = function () { toBook(); S.spineCol = this.value; S.spineAuto = false; refresh(); };
  $('zoom').oninput = function () { S.zoom = this.value / 100; paint(); };

  var st = $('stage'), drag = null;
  function spin(dx, dy) { if (S.person) return; S.yaw += dx; S.elev = Math.max(1, Math.min(75, S.elev + dy)); paint(); }
  st.onpointerdown = function (e) { drag = [e.clientX, e.clientY]; st.setPointerCapture(e.pointerId); };
  st.onpointermove = function (e) { if (!drag) return; spin((e.clientX - drag[0]) * .45, (e.clientY - drag[1]) * .3); drag = [e.clientX, e.clientY]; };
  st.onpointerup = st.onpointercancel = function () { drag = null; };
  st.onkeydown = function (e) { var m = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key]; if (m) { e.preventDefault(); spin(m[0], m[1]); } };
  var main = root.querySelector('.grid');
  main.ondragover = function (e) { e.preventDefault(); st.classList.add('over'); };
  main.ondragleave = function (e) { if (!main.contains(e.relatedTarget)) st.classList.remove('over'); };
  main.ondrop = function (e) { e.preventDefault(); st.classList.remove('over'); var f = e.dataTransfer.files[0]; $('ownBox').contains(e.target) ? takeOwn(f) : $('backBox').contains(e.target) ? takeBack(f) : takeFront(f); };
  root.querySelectorAll('[data-close]').forEach(function (b) { b.onclick = function () { b.closest('dialog').close(); }; });

  /* ---------- lead form + download ---------- */
  function book() { return { bookTitle: $('title').value.trim(), authorName: $('author').value.trim() }; }
  function askLead() { var v = SITE.visitor(); $('lName').value = $('lName').value || v.name || ''; $('lEmail').value = $('lEmail').value || v.email || ''; $('lead').showModal(); }
  function fileName() { // date-time-AuthorsARC-name.png, so every download is different and carries our name
    var d = new Date(), z = function (n) { return String(n).padStart(2, '0'); };
    var tidy = function (t) { return (t || '').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/['\u2019]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, ''); };
    var title = $('title').value.trim().replace(/\./g, ' '), own = S.person && S.person === mine ? tidy(mine.file) || 'my-picture' : '';
    return [d.getFullYear(), z(d.getMonth() + 1), z(d.getDate())].join('-') + '-' + z(d.getHours()) + z(d.getMinutes()) + z(d.getSeconds()) + '-AuthorsARC-' + (own || (tidy(title) ? tidy(title) + '-' : '') + '3D-Book-Mockup') + '.png';
  }
  var lastUrl;
  function deliver() {
    $('dl').disabled = true;
    return SITE.count(book()).then(exportPng).then(function (blob) {
      if (lastUrl) URL.revokeObjectURL(lastUrl); lastUrl = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = lastUrl;
      a.download = fileName();
      document.body.appendChild(a); a.click(); a.remove();
      $('result').src = lastUrl; $('done').showModal();
    }).catch(function (e) {
      if (e.status === 401) { known = false; paint(); return askLead(); }
      fileErr(e.status ? e.message : 'Hmm, the picture didn\'t come out that time. Give the button one more click.');
    }).then(function () { $('dl').disabled = false; });
  }
  $('dl').onclick = function () { fileErr(); if (SETTINGS.ASK_FOR_EMAIL && !known) askLead(); else deliver(); };
  $('leadForm').onsubmit = function (e) {
    e.preventDefault(); var n = $('lName').value.trim(), m = $('lEmail').value.trim(), bad = !n ? 'I need a name to put with that book.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m) ? 'That email doesn\'t look quite right. Mind checking it?' : '';
    $('leadErr').textContent = bad; $('leadErr').hidden = !bad; if (bad) { $(n ? 'lEmail' : 'lName').focus(); return; }
    var go = $('leadGo'); go.disabled = true;
    var fail = function (t) { go.disabled = false; $('leadErr').textContent = t; $('leadErr').hidden = false; };
    if ($('lHp').value) { $('lHp').value = ''; return fail('That didn\'t go through. Please try once more.'); } // only a robot fills that field
    SITE.lead(Object.assign({ name: n, email: m, consent: $('lOk').checked }, book())).then(function () {
      known = true; paint(); go.disabled = false; $('lead').close(); return deliver();
    }, function (x) { fail(x.status ? x.message : 'I couldn\'t reach our server. Check your connection and try again.'); });
  };

  /* ---------- start ---------- */
  import(SETTINGS.THREE_URL).then(function (m) {
    T = m;
    var wait = document.fonts ? Promise.all(['700 40px "Fraunces Variable"', '400 40px "DM Sans Variable"'].map(function (f) { return document.fonts.load(f); })) : Promise.resolve();
    return Promise.race([wait.catch(function () {}), new Promise(function (r) { setTimeout(r, 2500); })]);
  }).then(function () {
    api = engine(); $('msg').hidden = true; $('dl').disabled = false;
    setFront(S.front || sampleCover()); loadPeople();
    new ResizeObserver(function () { paint(); }).observe(st);
  }).catch(function (e) {
    console.error('Book mockup maker:', e);
    $('msg').textContent = 'The 3D part couldn\'t start in this browser. Try refreshing, or open this page in Chrome, Safari or Edge.';
  });
})();
/* Built-in people photos: [photo, cutout, book corners, how far down the cutout goes, what has to stay in square and tall pictures]. Nothing to edit down here. */
window.AA_BOOK_STEPS = ['1-selfie', '2-green-book', '3-your-book'].map(function (n) { return '/tools/book-mockup/steps/' + n + '.webp'; });
window.AA_BOOK_PEOPLE = [
  ['/tools/book-mockup/people/01-photo.webp',
   '/tools/book-mockup/people/01-cutout.webp',
   [[0.4255, 0.568], [0.5984, 0.5683], [0.5969, 0.8974], [0.424, 0.8989]]],
  ['/tools/book-mockup/people/02-photo.webp',
   '/tools/book-mockup/people/02-cutout.webp',
   [[0.3954, 0.428], [0.5664, 0.4261], [0.5695, 0.8097], [0.4, 0.8095]]],
  ['/tools/book-mockup/people/03-photo.webp',
   '/tools/book-mockup/people/03-cutout.webp',
   [[0.412, 0.5467], [0.5751, 0.5452], [0.5759, 0.8758], [0.4154, 0.8789]]],
  ['/tools/book-mockup/people/04-photo.webp',
   '/tools/book-mockup/people/04-cutout.webp',
   [[0.4033, 0.4613], [0.5971, 0.4597], [0.5991, 0.8852], [0.4074, 0.8887]]],
  ['/tools/book-mockup/people/05-photo.webp',
   '/tools/book-mockup/people/05-cutout.webp',
   null, .903],
  ['/tools/book-mockup/people/06-photo.webp',
   '/tools/book-mockup/people/06-cutout.webp',
   null, 0.956],
  ['/tools/book-mockup/people/07-photo.webp',
   '/tools/book-mockup/people/07-cutout.webp',
   null, 1],
  ['/tools/book-mockup/people/08-photo.webp',
   '/tools/book-mockup/people/08-cutout.webp',
   null, 1],
  ['/tools/book-mockup/people/09-photo.webp',
   '/tools/book-mockup/people/09-cutout.webp',
   null, 1],
  ['/tools/book-mockup/people/10-photo.webp',
   '/tools/book-mockup/people/10-cutout.webp',
   null, .942, [[.12, .785], [.115, .68]]],
  ['/tools/book-mockup/people/11-photo.webp',
   '/tools/book-mockup/people/11-cutout.webp',
   null, .969, [[.2, .94], [.42, .945]]],
  ['/tools/book-mockup/people/12-photo.webp',
   '/tools/book-mockup/people/12-cutout.webp',
   null, 1, [[.16, .865], [.3, .855]]]
];
