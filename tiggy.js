/* TIGGY — the friendly tiger cub. Original character for Little English Adventure.
   Tiggy.svg() / Tiggy.svgStatic(state) / Tiggy.mount(el) -> { set(state), say(on), el, state }
   Parts carry class names t-<part> (and data-part) so several Tiggys can live on one page. */
(function () {
  var OUT = '#3B2F2A', OR = '#F28A2E', OR2 = '#F9A955', STR = '#5A3A22', CREAM = '#FFF1DC',
      PINK = '#F27E95', BLUSH = '#F9A7B0', EARIN = '#F9BDB9';
  var uid = 0;

  function parts(p) {
    // p = id prefix for defs
    var s = '';
    s += '<defs>' +
      '<radialGradient id="' + p + 'gH" cx="42%" cy="30%" r="75%"><stop offset="0" stop-color="' + OR2 + '"/><stop offset="1" stop-color="' + OR + '"/></radialGradient>' +
      '<radialGradient id="' + p + 'gB" cx="45%" cy="30%" r="80%"><stop offset="0" stop-color="' + OR2 + '"/><stop offset="1" stop-color="#EC7E22"/></radialGradient>' +
      '</defs>';
    // ground shadow (not part of the bouncing body)
    s += '<ellipse class="t-shadow" data-part="shadow" cx="100" cy="212" rx="48" ry="6" fill="rgba(59,47,42,.14)"/>';
    s += '<g class="t-all" data-part="all">';
    // tail
    s += '<g class="t-tail" data-part="tail">' +
      '<path d="M134 190 C 165 197, 187 180, 183 154 C 180 138, 166 134, 162 146" fill="none" stroke="' + OUT + '" stroke-width="20" stroke-linecap="round"/>' +
      '<path d="M134 190 C 165 197, 187 180, 183 154 C 180 138, 166 134, 162 146" fill="none" stroke="' + OR + '" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M134 190 C 165 197, 187 180, 183 154 C 180 138, 166 134, 162 146" fill="none" stroke="' + STR + '" stroke-width="14" stroke-dasharray="5 15" stroke-dashoffset="-14"/>' +
      '<path d="M168 138 C 164 139, 161 142, 162 146" fill="none" stroke="' + STR + '" stroke-width="14" stroke-linecap="round"/>' +
      '</g>';
    // feet
    s += '<g class="t-feet" data-part="feet">' +
      '<ellipse cx="78" cy="202" rx="18" ry="12" fill="' + OR + '" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="122" cy="202" rx="18" ry="12" fill="' + OR + '" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="78" cy="205" rx="9" ry="5" fill="' + CREAM + '"/><ellipse cx="122" cy="205" rx="9" ry="5" fill="' + CREAM + '"/>' +
      '</g>';
    // body
    s += '<g class="t-body" data-part="body">' +
      '<ellipse cx="100" cy="166" rx="47" ry="41" fill="url(#' + p + 'gB)" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="100" cy="174" rx="28" ry="27" fill="' + CREAM + '"/>' +
      '<g fill="none" stroke="' + STR + '" stroke-width="5" stroke-linecap="round">' +
      '<path d="M57 158 q10 3 14 11"/><path d="M58 178 q9 1 12 8"/>' +
      '<path d="M143 158 q-10 3 -14 11"/><path d="M142 178 q-9 1 -12 8"/></g>' +
      '</g>';
    // head
    s += '<g class="t-head" data-part="head">' +
      // ears
      '<g class="t-earL" data-part="earL"><path d="M40 70 C 28 42, 40 20, 60 26 C 73 30, 80 45, 77 57 Z" fill="' + OR + '" stroke="' + OUT + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M48 62 C 42 45, 49 35, 59 38 C 67 41, 70 49, 68 55 Z" fill="' + EARIN + '"/></g>' +
      '<g class="t-earR" data-part="earR"><path d="M160 70 C 172 42, 160 20, 140 26 C 127 30, 120 45, 123 57 Z" fill="' + OR + '" stroke="' + OUT + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M152 62 C 158 45, 151 35, 141 38 C 133 41, 130 49, 132 55 Z" fill="' + EARIN + '"/></g>' +
      // face
      '<ellipse cx="100" cy="90" rx="68" ry="57" fill="url(#' + p + 'gH)" stroke="' + OUT + '" stroke-width="3"/>' +
      '<ellipse cx="86" cy="52" rx="26" ry="9" fill="#FFC27A" opacity=".45"/>' +
      '<g fill="none" stroke="' + STR + '" stroke-width="6" stroke-linecap="round">' +
      '<path d="M100 35 v13"/><path d="M85 38 q5 7 3 13"/><path d="M115 38 q-5 7 -3 13"/></g>' +
      '<g fill="none" stroke="' + STR + '" stroke-width="5" stroke-linecap="round">' +
      '<path d="M33 82 q12 1 19 8"/><path d="M34 99 q11 -1 17 3"/>' +
      '<path d="M167 82 q-12 1 -19 8"/><path d="M166 99 q-11 -1 -17 3"/></g>' +
      '<ellipse cx="100" cy="121" rx="31" ry="21" fill="' + CREAM + '"/>' +
      '<ellipse cx="57" cy="111" rx="10" ry="6" fill="' + BLUSH + '" opacity=".7"/>' +
      '<ellipse cx="143" cy="111" rx="10" ry="6" fill="' + BLUSH + '" opacity=".7"/>' +
      // eyes (open)
      '<g class="t-eyes" data-part="eyes">' +
        '<ellipse cx="76" cy="88" rx="15" ry="17.5" fill="#fff" stroke="' + OUT + '" stroke-width="3"/>' +
        '<ellipse cx="124" cy="88" rx="15" ry="17.5" fill="#fff" stroke="' + OUT + '" stroke-width="3"/>' +
        '<g class="t-pupils" data-part="pupils">' +
          '<ellipse cx="78" cy="91" rx="10" ry="12" fill="#2A1E18"/><ellipse cx="122" cy="91" rx="10" ry="12" fill="#2A1E18"/>' +
          '<circle cx="82" cy="85" r="4.3" fill="#fff"/><circle cx="126" cy="85" r="4.3" fill="#fff"/>' +
          '<circle cx="74" cy="96" r="2" fill="#fff"/><circle cx="118" cy="96" r="2" fill="#fff"/>' +
        '</g>' +
      '</g>' +
      '<g class="t-eyesClosed" data-part="eyesClosed" fill="none" stroke="' + OUT + '" stroke-width="4" stroke-linecap="round">' +
        '<path d="M62 91 q14 10 28 0"/><path d="M110 91 q14 10 28 0"/></g>' +
      '<g class="t-eyesHappy" data-part="eyesHappy" fill="none" stroke="' + OUT + '" stroke-width="4.5" stroke-linecap="round">' +
        '<path d="M63 95 q13 -15 26 0"/><path d="M111 95 q13 -15 26 0"/></g>' +
      // nose
      '<path d="M91 106 q9 -5 18 0 q-2 8 -9 10 q-7 -2 -9 -10 z" fill="' + PINK + '" stroke="' + OUT + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="97" cy="107" rx="3" ry="1.6" fill="#fff" opacity=".8"/>' +
      // mouths
      '<g class="t-mouthSmile" data-part="mouthSmile" fill="none" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M100 116 v4"/><path d="M89 120 q5.5 7 11 0 q5.5 7 11 0"/></g>' +
      '<g class="t-mouthOpen" data-part="mouthOpen">' +
        '<path d="M100 116 v3" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M87 120 q13 3 26 0 q-1 17 -13 17 q-12 0 -13 -17 z" fill="#8E3B3B" stroke="' + OUT + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<ellipse cx="100" cy="131" rx="7" ry="4.5" fill="#F48A9B"/></g>' +
      '<g class="t-mouthO" data-part="mouthO">' +
        '<path d="M100 116 v3" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="126" rx="5.5" ry="6.5" fill="#8E3B3B" stroke="' + OUT + '" stroke-width="2.5"/></g>' +
      '</g>';
    // arms (in front)
    s += '<g class="t-armL" data-part="armL">' +
      '<path d="M66 150 L 62 176" stroke="' + OUT + '" stroke-width="24" stroke-linecap="round"/>' +
      '<path d="M66 150 L 62 176" stroke="' + OR + '" stroke-width="18" stroke-linecap="round"/>' +
      '<path d="M58 160 l10 2" stroke="' + STR + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="62" cy="181" r="12.5" fill="' + OR + '" stroke="' + OUT + '" stroke-width="3"/>' +
      '<path d="M57 188 v-4 M62 189 v-4 M67 188 v-4" stroke="' + OUT + '" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="62" cy="179" rx="5.5" ry="4" fill="' + CREAM + '" opacity=".9"/></g>';
    s += '<g class="t-armR" data-part="armR">' +
      '<path d="M134 150 L 138 176" stroke="' + OUT + '" stroke-width="24" stroke-linecap="round"/>' +
      '<path d="M134 150 L 138 176" stroke="' + OR + '" stroke-width="18" stroke-linecap="round"/>' +
      '<path d="M142 160 l-10 2" stroke="' + STR + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="138" cy="181" r="12.5" fill="' + OR + '" stroke="' + OUT + '" stroke-width="3"/>' +
      '<path d="M133 188 v-4 M138 189 v-4 M143 188 v-4" stroke="' + OUT + '" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="138" cy="179" rx="5.5" ry="4" fill="' + CREAM + '" opacity=".9"/></g>';
    s += '</g>'; // t-all
    // props
    s += '<g class="t-zzz" data-part="zzz" font-family="Nunito, Trebuchet MS, sans-serif" font-weight="900" fill="#7C8FE0" stroke="#fff" stroke-width="1.5" paint-order="stroke">' +
      '<text class="z1" x="150" y="44" font-size="18">z</text><text class="z2" x="163" y="28" font-size="24">Z</text><text class="z3" x="178" y="12" font-size="14">z</text></g>';
    s += '<g class="t-think" data-part="think" fill="#fff" stroke="' + OUT + '" stroke-width="2.5">' +
      '<circle class="d1" cx="30" cy="62" r="4"/><circle class="d2" cx="20" cy="45" r="6"/><circle class="d3" cx="18" cy="22" r="10"/>' +
      '<text x="18" y="27" font-size="13" font-family="Nunito, sans-serif" font-weight="900" text-anchor="middle" fill="' + OUT + '" stroke="none">?</text></g>';
    s += '<g class="t-bang" data-part="bang" font-family="Nunito, Trebuchet MS, sans-serif" font-weight="900">' +
      '<text x="172" y="58" font-size="38" text-anchor="middle" fill="#F6A04D" stroke="' + OUT + '" stroke-width="2.5" paint-order="stroke">!</text>' +
      '<path d="M158 32 l-6 -6 M174 22 l2 -8 M188 32 l7 -4" stroke="#F6A04D" stroke-width="3" stroke-linecap="round"/></g>';
    s += '<g class="t-waves" data-part="waves" fill="none" stroke="#5FB7E8" stroke-width="4" stroke-linecap="round">' +
      '<path class="w1" d="M174 98 q7 9 0 18"/><path class="w2" d="M183 91 q12 16 0 32"/></g>';
    s += '<g class="t-heart" data-part="heart"><path d="M30 112 c-6 -8 -18 -2 -12 8 l12 11 l12 -11 c6 -10 -6 -16 -12 -8z" fill="#F27E95" stroke="' + OUT + '" stroke-width="2.5" stroke-linejoin="round"/></g>';
    s += '<g class="t-sparkle" data-part="sparkle" fill="#FFD45C" stroke="' + OUT + '" stroke-width="1.5">' +
      star(22, 120, 9) + star(182, 104, 8) + star(30, 30, 7) + star(170, 22, 10) + star(14, 176, 6) + star(190, 176, 6) + '</g>';
    return s;
  }
  function star(x, y, r) {
    var i = r * 0.35;
    return '<path class="sp" d="M' + x + ' ' + (y - r) + ' Q' + (x + i) + ' ' + (y - i) + ' ' + (x + r) + ' ' + y +
      ' Q' + (x + i) + ' ' + (y + i) + ' ' + x + ' ' + (y + r) + ' Q' + (x - i) + ' ' + (y + i) + ' ' + (x - r) + ' ' + y +
      ' Q' + (x - i) + ' ' + (y - i) + ' ' + x + ' ' + (y - r) + 'Z"/>';
  }

  function svg() {
    uid++;
    return '<svg class="tiggy-svg" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tiggy">' + parts('tg' + uid + '_') + '</svg>';
  }

  // ---- Static poses (for stickers / thumbnails) ----------------------------
  var POSE = {
    idle:        { },
    happy:       { all: 'translate(0 -4)', armL: 'rotate(30 66 150)', armR: 'rotate(-30 134 150)', eyes: 'happy', mouth: 'open' },
    thinking:    { head: 'rotate(-7 100 140)', armR: 'rotate(118 134 150)', pupils: 'translate(-3 -4)', show: ['think'] },
    helping:     { head: 'rotate(5 100 140)', armL: 'rotate(128 66 150)', mouth: 'open', show: ['heart'] },
    listening:   { head: 'rotate(8 100 140)', armR: 'rotate(-150 134 150)', pupils: 'translate(3 0)', show: ['waves'] },
    pointing:    { all: 'rotate(3 100 210)', armR: 'rotate(-86 134 150)', pupils: 'translate(4 0)', mouth: 'open' },
    'pointing-left': { all: 'rotate(-3 100 210)', armL: 'rotate(86 66 150)', pupils: 'translate(-4 0)', mouth: 'open' },
    celebration: { all: 'translate(0 -10)', armL: 'rotate(158 66 150)', armR: 'rotate(-158 134 150)', eyes: 'happy', mouth: 'open', show: ['sparkle'] },
    sleeping:    { head: 'rotate(8 100 140) translate(0 4)', eyes: 'closed', mouth: 'o', show: ['zzz'] },
    dancing:     { all: 'rotate(-8 100 210)', armL: 'rotate(150 66 150)', armR: 'rotate(-40 134 150)', eyes: 'happy', mouth: 'open' },
    curious:     { all: 'rotate(4 100 210)', eyesScale: true, mouth: 'o', show: ['bang'] }
  };

  function svgStatic(state) {
    var p = POSE[state] || POSE.idle;
    uid++;
    var s = parts('tgs' + uid + '_');
    function tr(cls, t) {
      if (!t) return;
      s = s.replace('class="' + cls + '"', 'class="' + cls + '" transform="' + t + '"');
    }
    tr('t-all', p.all); tr('t-head', p.head); tr('t-armL', p.armL); tr('t-armR', p.armR); tr('t-pupils', p.pupils);
    if (p.eyesScale) tr('t-eyes', 'translate(100 88) scale(1.12) translate(-100 -88)');
    var hide = ['t-heart', 't-zzz', 't-think', 't-bang', 't-waves', 't-sparkle', 't-eyesClosed', 't-eyesHappy', 't-mouthOpen', 't-mouthO'];
    if (p.eyes === 'happy') { hide.push('t-eyes'); hide.splice(hide.indexOf('t-eyesHappy'), 1); }
    if (p.eyes === 'closed') { hide.push('t-eyes'); hide.splice(hide.indexOf('t-eyesClosed'), 1); }
    if (p.mouth === 'open') { hide.push('t-mouthSmile'); hide.splice(hide.indexOf('t-mouthOpen'), 1); }
    if (p.mouth === 'o') { hide.push('t-mouthSmile'); hide.splice(hide.indexOf('t-mouthO'), 1); }
    (p.show || []).forEach(function (n) { var k = hide.indexOf('t-' + n); if (k >= 0) hide.splice(k, 1); });
    hide.forEach(function (c) { s = s.replace('class="' + c + '"', 'class="' + c + '" display="none"'); });
    return '<svg class="tiggy-static" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tiggy">' + s + '</svg>';
  }

  // ---- CSS -----------------------------------------------------------------
  var CSS = [
    '.tiggy{position:relative;--spd:1}',
    'body.calm .tiggy{--spd:1.8}',
    '.tiggy svg{width:100%;height:100%;display:block;overflow:visible}',
    '.tiggy svg *{transform-box:view-box}',
    '.tiggy .t-all{transform-origin:100px 210px;transition:transform .35s}',
    '.tiggy .t-head{transform-origin:100px 140px;transition:transform .35s}',
    '.tiggy .t-armL{transform-origin:66px 150px;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}',
    '.tiggy .t-armR{transform-origin:134px 150px;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}',
    '.tiggy .t-tail{transform-origin:136px 188px;animation:tg-tail calc(2.4s*var(--spd)) ease-in-out infinite}',
    '.tiggy .t-body{transform-origin:100px 206px;animation:tg-breathe calc(3s*var(--spd)) ease-in-out infinite}',
    '.tiggy .t-eyes{transform-origin:100px 88px;animation:tg-blink calc(4.6s*var(--spd)) infinite}',
    '.tiggy .t-pupils{transition:transform .3s}',
    '.tiggy .t-earL{transform-origin:62px 60px}.tiggy .t-earR{transform-origin:138px 60px}',
    '.tiggy .t-shadow{transform-origin:100px 212px}',
    // hidden by default
    '.tiggy .t-eyesClosed,.tiggy .t-eyesHappy,.tiggy .t-mouthOpen,.tiggy .t-mouthO,.tiggy .t-zzz,.tiggy .t-think,.tiggy .t-bang,.tiggy .t-waves,.tiggy .t-sparkle,.tiggy .t-heart{display:none}',
    // idle
    '.tiggy.t-idle .t-head{animation:tg-bob calc(3s*var(--spd)) ease-in-out infinite}',
    // happy
    '.t-happy .t-all{animation:tg-bounce calc(.6s*var(--spd)) ease-in-out infinite}',
    '.t-happy .t-shadow{animation:tg-shadow calc(.6s*var(--spd)) ease-in-out infinite}',
    '.t-happy .t-armL{transform:rotate(35deg)}.t-happy .t-armR{transform:rotate(-35deg)}',
    '.t-happy .t-eyes,.t-celebration .t-eyes,.t-dancing .t-eyes{display:none}',
    '.t-happy .t-eyesHappy,.t-celebration .t-eyesHappy,.t-dancing .t-eyesHappy{display:inline}',
    '.t-happy .t-mouthSmile,.t-celebration .t-mouthSmile,.t-dancing .t-mouthSmile,.t-helping .t-mouthSmile,.t-pointing .t-mouthSmile{display:none}',
    '.t-happy .t-mouthOpen,.t-celebration .t-mouthOpen,.t-dancing .t-mouthOpen,.t-helping .t-mouthOpen,.t-pointing .t-mouthOpen{display:inline}',
    // thinking
    '.t-thinking .t-head{transform:rotate(-7deg)}',
    '.t-thinking .t-armR{transform:rotate(118deg)}',
    '.t-thinking .t-pupils{transform:translate(-3px,-4px)}',
    '.t-thinking .t-think{display:inline}',
    '.t-thinking .t-think .d1{animation:tg-pop calc(1.8s*var(--spd)) infinite}',
    '.t-thinking .t-think .d2{animation:tg-pop calc(1.8s*var(--spd)) .3s infinite}',
    '.t-thinking .t-think .d3{animation:tg-pop calc(1.8s*var(--spd)) .6s infinite}',
    '.t-think circle{transform-origin:center;transform-box:fill-box}',
    // helping
    '.t-helping .t-head{transform:rotate(5deg)}',
    '.t-helping .t-heart{display:inline;transform-box:fill-box;transform-origin:center;animation:tg-pop calc(1.4s*var(--spd)) infinite}',
    '.t-helping .t-armL{transform:rotate(128deg);animation:tg-offer calc(1.4s*var(--spd)) ease-in-out infinite}',
    // listening
    '.t-listening .t-head{transform:rotate(8deg)}',
    '.t-listening .t-armR{transform:rotate(-150deg)}',
    '.t-listening .t-pupils{transform:translate(3px,0)}',
    '.t-listening .t-earR{animation:tg-ear calc(.8s*var(--spd)) ease-in-out infinite}',
    '.t-listening .t-waves{display:inline}',
    '.t-listening .t-waves .w1{animation:tg-fade calc(1.2s*var(--spd)) infinite}',
    '.t-listening .t-waves .w2{animation:tg-fade calc(1.2s*var(--spd)) .4s infinite}',
    // pointing
    '.t-pointing .t-all{transform:rotate(3deg)}',
    '.t-pointing .t-armR{animation:tg-point calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-pointing .t-pupils{transform:translate(4px,0)}',
    '.t-pointing.t-left .t-all{transform:rotate(-3deg)}',
    '.t-pointing.t-left .t-armR{animation:none;transform:none}',
    '.t-pointing.t-left .t-armL{animation:tg-pointL calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-pointing.t-left .t-pupils{transform:translate(-4px,0)}',
    // celebration
    '.t-celebration .t-all{animation:tg-jump calc(.8s*var(--spd)) ease-in-out infinite}',
    '.t-celebration .t-shadow{animation:tg-shadow calc(.8s*var(--spd)) ease-in-out infinite}',
    '.t-celebration .t-armL{transform:rotate(158deg);animation:tg-cheerL calc(.4s*var(--spd)) ease-in-out infinite alternate}',
    '.t-celebration .t-armR{transform:rotate(-158deg);animation:tg-cheerR calc(.4s*var(--spd)) ease-in-out infinite alternate}',
    '.t-celebration .t-sparkle{display:inline}',
    '.t-celebration .t-sparkle .sp{transform-box:fill-box;transform-origin:center;animation:tg-twinkle calc(.9s*var(--spd)) ease-in-out infinite}',
    '.t-celebration .t-sparkle .sp:nth-child(2n){animation-delay:.45s}',
    // sleeping
    '.t-sleeping .t-eyes,.t-sleeping .t-mouthSmile{display:none}',
    '.t-sleeping .t-eyesClosed,.t-sleeping .t-mouthO,.t-sleeping .t-zzz{display:inline}',
    '.t-sleeping .t-head{transform:rotate(8deg) translateY(4px)}',
    '.t-sleeping .t-body{animation-duration:calc(4.5s*var(--spd))}',
    '.t-sleeping .t-tail{animation:none}',
    '.t-sleeping .t-mouthO{transform-origin:100px 126px;animation:tg-snore calc(4.5s*var(--spd)) ease-in-out infinite}',
    '.t-zzz text{transform-box:fill-box;transform-origin:center}',
    '.t-sleeping .t-zzz .z1{animation:tg-z calc(3s*var(--spd)) infinite}',
    '.t-sleeping .t-zzz .z2{animation:tg-z calc(3s*var(--spd)) 1s infinite}',
    '.t-sleeping .t-zzz .z3{animation:tg-z calc(3s*var(--spd)) 2s infinite}',
    // dancing
    '.t-dancing .t-all{animation:tg-sway calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-dancing .t-armL{animation:tg-danceL calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-dancing .t-armR{animation:tg-danceR calc(1s*var(--spd)) ease-in-out infinite}',
    '.t-dancing .t-head{animation:tg-headbob calc(.5s*var(--spd)) ease-in-out infinite}',
    // curious
    '.t-curious .t-all{transform:rotate(4deg)}',
    '.t-curious .t-head{animation:tg-lean calc(1.6s*var(--spd)) ease-in-out infinite}',
    '.t-curious .t-eyes{transform:scale(1.13);animation:none}',
    '.t-curious .t-mouthSmile{display:none}.t-curious .t-mouthO{display:inline}',
    '.t-curious .t-bang{display:inline;transform-origin:172px 46px;animation:tg-bang calc(1.2s*var(--spd)) ease-in-out infinite}',
    '.t-curious .t-earL,.t-curious .t-earR{animation:tg-ear calc(1.2s*var(--spd)) ease-in-out infinite}',
    // talking
    '.tiggy.t-say .t-mouthSmile,.tiggy.t-say .t-mouthO{display:none}',
    '.tiggy.t-say .t-mouthOpen{display:inline;transform-origin:100px 120px;animation:tg-talk .22s ease-in-out infinite alternate}',
    // keyframes
    '@keyframes tg-tail{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(9deg)}}',
    '@keyframes tg-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.015,1.035)}}',
    '@keyframes tg-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}',
    '@keyframes tg-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(2px) rotate(-1deg)}}',
    '@keyframes tg-bounce{0%,100%{transform:translateY(0) scale(1,1)}10%{transform:translateY(0) scale(1.04,.96)}50%{transform:translateY(-14px) scale(.98,1.03)}}',
    '@keyframes tg-shadow{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.75);opacity:.6}}',
    '@keyframes tg-jump{0%,100%{transform:translateY(0) scale(1.05,.95)}45%,55%{transform:translateY(-26px) scale(.97,1.04)}}',
    '@keyframes tg-cheerL{from{transform:rotate(150deg)}to{transform:rotate(170deg)}}',
    '@keyframes tg-cheerR{from{transform:rotate(-150deg)}to{transform:rotate(-170deg)}}',
    '@keyframes tg-twinkle{0%,100%{transform:scale(.6) rotate(0);opacity:.5}50%{transform:scale(1.2) rotate(20deg);opacity:1}}',
    '@keyframes tg-pop{0%,100%{transform:scale(.8);opacity:.6}50%{transform:scale(1.12);opacity:1}}',
    '@keyframes tg-offer{0%,100%{transform:rotate(120deg)}50%{transform:rotate(134deg)}}',
    '@keyframes tg-ear{0%,100%{transform:rotate(0)}50%{transform:rotate(-10deg)}}',
    '@keyframes tg-fade{0%{opacity:0}40%{opacity:1}100%{opacity:0}}',
    '@keyframes tg-point{0%,100%{transform:rotate(-86deg)}50%{transform:rotate(-80deg) translateX(3px)}}',
    '@keyframes tg-pointL{0%,100%{transform:rotate(86deg)}50%{transform:rotate(80deg) translateX(-3px)}}',
    '@keyframes tg-snore{0%,100%{transform:scale(.8)}50%{transform:scale(1.15)}}',
    '@keyframes tg-z{0%{transform:translate(-10px,14px) scale(.5);opacity:0}30%{opacity:1}100%{transform:translate(8px,-10px) scale(1.1);opacity:0}}',
    '@keyframes tg-sway{0%,100%{transform:rotate(-8deg) translateX(-4px)}50%{transform:rotate(8deg) translateX(4px)}}',
    '@keyframes tg-danceL{0%,100%{transform:rotate(150deg)}50%{transform:rotate(30deg)}}',
    '@keyframes tg-danceR{0%,100%{transform:rotate(-30deg)}50%{transform:rotate(-150deg)}}',
    '@keyframes tg-headbob{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}',
    '@keyframes tg-lean{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(3px,3px) rotate(4deg)}}',
    '@keyframes tg-bang{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.15) rotate(8deg)}}',
    '@keyframes tg-talk{from{transform:scaleY(.35)}to{transform:scaleY(1)}}',
    '@media (prefers-reduced-motion:reduce){.tiggy *{animation-duration:3s !important}}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('tiggy-css')) return;
    var st = document.createElement('style');
    st.id = 'tiggy-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  var STATES = ['idle', 'happy', 'thinking', 'helping', 'listening', 'pointing', 'celebration', 'sleeping', 'dancing', 'curious'];

  function mount(el) {
    injectCSS();
    el.innerHTML = svg();
    el.classList.add('tiggy');
    var ctrl = {
      el: el,
      state: 'idle',
      set: function (state) {
        state = state || 'idle';
        var left = false;
        if (state === 'pointing-left') { state = 'pointing'; left = true; }
        if (state === 'pointing-right') state = 'pointing';
        if (STATES.indexOf(state) < 0) state = 'idle';
        STATES.forEach(function (s) { el.classList.remove('t-' + s); });
        el.classList.remove('t-left');
        el.classList.add('t-' + state);
        if (left) el.classList.add('t-left');
        ctrl.state = state;
        return ctrl;
      },
      say: function (on) { el.classList.toggle('t-say', !!on); return ctrl; }
    };
    ctrl.set('idle');
    return ctrl;
  }

  window.Tiggy = { svg: svg, svgStatic: svgStatic, mount: mount, STATES: STATES, injectCSS: injectCSS };
})();
