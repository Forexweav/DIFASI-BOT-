'use strict';

const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  defaults = require("../defaults"),
  {
    sendHtml
  } = require("../lib/botHtml"),
  CATS_PATH = path["resolve"](__dirname, '..', "lib", "menu", "categories.json"),
  HUES = [185, 305, 95, 25, 270, 350, 160, 45, 215, 320, 130, 285];
function readCategories() {
  const _0x5d4a45 = {
    'Efskf': "utf8",
    'sujmi': "empty",
    'YuMaw': "[MENU8] categories.json read failed:",
    'OKcjA': "\uD83D\uDCE6 GENERAL",
    'eMfKc': "menu",
    'ttXaF': "help"
  };
  try {
    const _0x55ddfa = fs["readFileSync"](CATS_PATH, _0x5d4a45["Efskf"]),
      _0x255dbd = JSON["parse"](_0x55ddfa);
    if (!Array["isArray"](_0x255dbd) || !_0x255dbd["length"]) throw new Error(_0x5d4a45["sujmi"]);
    return _0x255dbd;
  } catch (_0x215cf0) {
    return console["error"](_0x5d4a45["YuMaw"], _0x215cf0["message"]), [{
      'name': _0x5d4a45["OKcjA"],
      'commands': [_0x5d4a45["eMfKc"], _0x5d4a45["ttXaF"]]
    }];
  }
}
function readBotImage() {
  const _0x2446ed = {
      'WBkSV': "botimage.jpg",
      'WlxxF': "botimage.jpeg",
      'vBKhE': "botimage.png",
      'syQwM': "image/jpeg",
      'zsIzi': "assets",
      'kBBJK': ".png",
      'GEDYX': "image/png",
      'gfYxP': "[MENU8] bot image not found, using fallback",
      'HVEbQ': function (_0x4e737b, _0x1b4ccf) {
        return _0x4e737b + _0x1b4ccf;
      },
      'dAeol': function (_0x444a2d, _0x36316e) {
        return _0x444a2d + _0x36316e;
      },
      'QkYdg': "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">",
      'ikqjm': "<rect fill=\"#0a1428\" width=\"100\" height=\"100\"/>",
      'rKuqi': "<text x=\"50\" y=\"60\" font-size=\"44\" text-anchor=\"middle\" ",
      'xqbcX': "fill=\"#00e5ff\" font-family=\"Arial\" font-weight=\"900\">V</text></svg>",
      'pMZEn': "data:image/svg+xml;base64,",
      'kuHRk': "base64",
      'rCKKR': function (_0x4ba6c3, _0x2fc346) {
        return _0x4ba6c3 + _0x2fc346;
      },
      'IqUge': function (_0x3cb6ec, _0x382c14) {
        return _0x3cb6ec + _0x382c14;
      },
      'PDeeu': function (_0x4c6841, _0x2d0b05) {
        return _0x4c6841 + _0x2d0b05;
      },
      'QtWMM': "data:",
      'ZferE': ";base64,"
    },
    _0x35448b = [_0x2446ed["WBkSV"], _0x2446ed["WlxxF"], _0x2446ed["vBKhE"]];
  let _0x5d0480 = null,
    _0x44994e = _0x2446ed["syQwM"];
  for (const _0x436d37 of _0x35448b) {
    try {
      const _0x373467 = path["resolve"](__dirname, '..', _0x2446ed["zsIzi"], _0x436d37);
      _0x5d0480 = fs["readFileSync"](_0x373467);
      if (_0x436d37["endsWith"](_0x2446ed["kBBJK"])) _0x44994e = _0x2446ed["GEDYX"];
      if (_0x5d0480["length"]) break;
    } catch (_0x4fe392) {}
  }
  if (!_0x5d0480 || !_0x5d0480["length"]) {
    console["error"](_0x2446ed["gfYxP"]);
    const _0x1496e5 = _0x2446ed["HVEbQ"](_0x2446ed["HVEbQ"](_0x2446ed["dAeol"](_0x2446ed["QkYdg"], _0x2446ed["ikqjm"]), _0x2446ed["rKuqi"]), _0x2446ed["xqbcX"]);
    return _0x2446ed["HVEbQ"](_0x2446ed["pMZEn"], Buffer["from"](_0x1496e5)["toString"](_0x2446ed["kuHRk"]));
  }
  return _0x2446ed["rCKKR"](_0x2446ed["IqUge"](_0x2446ed["PDeeu"](_0x2446ed["QtWMM"], _0x44994e), _0x2446ed["ZferE"]), _0x5d0480["toString"](_0x2446ed["kuHRk"]));
}
function buildSlides(_0x4d29c9) {
  const _0x936aec = {
    'mKvfO': function (_0x458154, _0x30d752) {
      return _0x458154 % _0x30d752;
    },
    'vqGsy': function (_0x3c6168, _0x4e48e9) {
      return _0x3c6168(_0x4e48e9);
    },
    'aRfxb': "CATEGORY",
    'XgjKX': function (_0x4e9b73, _0x3c0c6f) {
      return _0x4e9b73 + _0x3c0c6f;
    },
    'CSbGx': function (_0x55c780, _0x15846c) {
      return _0x55c780 + _0x15846c;
    },
    'floBn': function (_0xac7ebb, _0x4e1e35) {
      return _0xac7ebb + _0x4e1e35;
    },
    'etSDn': function (_0x2be138, _0x2ed365) {
      return _0x2be138 + _0x2ed365;
    },
    'jVzhu': function (_0x14289a, _0x245222) {
      return _0x14289a + _0x245222;
    },
    'bURrv': "--accent:hsl(",
    'jVJWy': ",100%,60%);",
    'dnKBv': "--accent-dim:hsla(",
    'hEnOF': ",100%,60%,0.12);",
    'rIkhC': "--accent-glow:hsla(",
    'ocAuw': ",100%,60%,0.55);",
    'SMdHZ': function (_0x5642fc, _0x3e4f61) {
      return _0x5642fc + _0x3e4f61;
    },
    'mAEHW': function (_0x3cba37, _0x5dd386) {
      return _0x3cba37 + _0x5dd386;
    },
    'SdNzY': function (_0xb7533f, _0xd6acd) {
      return _0xb7533f + _0xd6acd;
    },
    'tgOqR': function (_0x7848b4, _0x4ecdb2) {
      return _0x7848b4 + _0x4ecdb2;
    },
    'XUaxN': function (_0x135f68, _0x525524) {
      return _0x135f68 + _0x525524;
    },
    'CufEn': function (_0x2d759d, _0x1ed008) {
      return _0x2d759d + _0x1ed008;
    },
    'qIjGI': "<div class=\"slide\" data-hue=\"",
    'VnLJi': "\" style=\"",
    'BxxKr': "<div class=\"cat-head\">",
    'vpPut': "<span class=\"cat-emoji\">",
    'nTdEL': "</span>",
    'QkqQv': "<span class=\"cat-name\">",
    'hvIYM': "<span class=\"cat-badge\">",
    'IFoNV': "</div>",
    'raaSs': "<div class=\"cmd-grid\">"
  };
  return _0x4d29c9["map"]((_0x3ebe89, _0x42515d) => {
    const _0x29bc0c = HUES[_0x936aec["mKvfO"](_0x42515d, HUES["length"])],
      _0x2b593b = _0x936aec["vqGsy"](String, _0x3ebe89["name"] || '')["trim"]()["split"](/\s+/),
      _0x97a7d9 = _0x2b593b[0] || '•',
      _0x213afa = _0x2b593b["slice"](1)["join"]('\x20') || _0x2b593b[0] || _0x936aec["aRfxb"],
      _0x4f7964 = Array["isArray"](_0x3ebe89["commands"]) ? _0x3ebe89["commands"] : [],
      _0x46ba6c = _0x4f7964["map"](_0x58823a => "<span class=\"cmd\">" + _0x58823a + "</span>")["join"](''),
      _0x1fde15 = _0x936aec["XgjKX"](_0x936aec["CSbGx"](_0x936aec["floBn"](_0x936aec["floBn"](_0x936aec["floBn"](_0x936aec["CSbGx"](_0x936aec["etSDn"](_0x936aec["jVzhu"](_0x936aec["bURrv"], _0x29bc0c), _0x936aec["jVJWy"]), _0x936aec["dnKBv"]), _0x29bc0c), _0x936aec["hEnOF"]), _0x936aec["rIkhC"]), _0x29bc0c), _0x936aec["ocAuw"]);
    return _0x936aec["etSDn"](_0x936aec["CSbGx"](_0x936aec["SMdHZ"](_0x936aec["mAEHW"](_0x936aec["etSDn"](_0x936aec["etSDn"](_0x936aec["CSbGx"](_0x936aec["SdNzY"](_0x936aec["XgjKX"](_0x936aec["etSDn"](_0x936aec["etSDn"](_0x936aec["tgOqR"](_0x936aec["XgjKX"](_0x936aec["CSbGx"](_0x936aec["SMdHZ"](_0x936aec["XUaxN"](_0x936aec["mAEHW"](_0x936aec["CufEn"](_0x936aec["SdNzY"](_0x936aec["qIjGI"], _0x29bc0c), _0x936aec["VnLJi"]), _0x1fde15), '\x22>'), _0x936aec["BxxKr"]), _0x936aec["vpPut"]), _0x97a7d9), _0x936aec["nTdEL"]), _0x936aec["QkqQv"]), _0x213afa), _0x936aec["nTdEL"]), _0x936aec["hvIYM"]), _0x4f7964["length"]), _0x936aec["nTdEL"]), _0x936aec["IFoNV"]), _0x936aec["raaSs"]), _0x46ba6c), _0x936aec["IFoNV"]), _0x936aec["IFoNV"]);
  })["join"]('');
}
function buildHtml(_0x4658ed, _0x170c4f, _0x3973b9, _0x39add1) {
  const _0x2eddbb = {
      'xzBZn': function (_0x3d300a, _0x3a49cb) {
        return _0x3d300a(_0x3a49cb);
      }
    },
    _0x482c7e = _0x4658ed["reduce"]((_0x38bc1c, _0x39a051) => _0x38bc1c + (_0x39a051["commands"]?.["length"] || 0), 0),
    _0x16b6bf = _0x4658ed["length"],
    _0x32112e = _0x2eddbb["xzBZn"](buildSlides, _0x4658ed);
  return "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover\">\n<style>\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\nhtml,body{position:fixed;inset:0;width:100%;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#0a1428 0%,#05070d 55%,#000 100%);color:#e6f1ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;touch-action:manipulation}\n\n:root{\n  --accent:#00e5ff;\n  --accent-dim:rgba(0,229,255,0.12);\n  --accent-glow:rgba(0,229,255,0.55);\n  --muted:#64748b;\n}\n\n/* GRID LAYOUT FIXES COLLAPSE */\n.app{\n  position:relative;\n  display:grid;\n  grid-template-rows:auto minmax(0,1fr) auto;\n  width:100%;height:100%;\n  padding:16px 12px 12px;\n}\n.app::before{\n  content:'';position:absolute;inset:0;pointer-events:none;\n  background-image:\n    linear-gradient(rgba(0,229,255,.05) 1px,transparent 1px),\n    linear-gradient(90deg,rgba(0,229,255,.05) 1px,transparent 1px);\n  background-size:32px 32px;\n  -webkit-mask:radial-gradient(ellipse at 50% 28%,black 30%,transparent 78%);\n          mask:radial-gradient(ellipse at 50% 28%,black 30%,transparent 78%);\n}\n\n/* ---------- HEADER ---------- */\n.header{display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:12px;position:relative;z-index:2}\n.avatar-wrap{position:relative;width:72px;height:72px;display:flex;align-items:center;justify-content:center}\n\n.radar{\n  position:absolute;top:50%;left:50%;\n  width:104px;height:104px;margin:-52px 0 0 -52px;\n  border-radius:50%;pointer-events:none;\n  background:conic-gradient(from 0deg,transparent 0deg,var(--accent) 90deg,transparent 90deg);\n  animation:spin 3s linear infinite;opacity:.75;\n}\n.avatar-wrap::before,.avatar-wrap::after{\n  content:'';position:absolute;top:50%;left:50%;border-radius:50%;\n  border:1px solid var(--accent);pointer-events:none;\n}\n.avatar-wrap::before{width:88px;height:88px;margin:-44px 0 0 -44px;opacity:.25}\n.avatar-wrap::after {width:104px;height:104px;margin:-52px 0 0 -52px;opacity:.15}\n\n.avatar{\n  position:relative;z-index:1;width:72px;height:72px;border-radius:50%;\n  object-fit:cover;border:2px solid var(--accent);\n  animation:breathe 3s ease-in-out infinite;\n}\n\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes breathe{\n  0%,100%{box-shadow:0 0 16px var(--accent-glow),inset 0 0 16px var(--accent-glow);transform:scale(1)}\n  50%{box-shadow:0 0 28px var(--accent-glow),0 0 44px var(--accent-glow),inset 0 0 24px var(--accent-glow);transform:scale(1.03)}\n}\n\n.bot-name{\n  font-size:20px;font-weight:900;letter-spacing:3px;text-transform:uppercase;\n  background:linear-gradient(90deg,var(--accent) 0%,#ffffff 50%,var(--accent) 100%);\n  background-size:200% 100%;\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n  animation:shine 4s linear infinite;margin-top:2px;\n}\n@keyframes shine{to{background-position:200% 0}}\n\n.bot-meta{font-size:9px;letter-spacing:2px;color:var(--muted);text-transform:uppercase;font-weight:700;margin-top:2px}\n.bot-meta b{color:var(--accent);text-shadow:0 0 8px var(--accent-glow);font-weight:900}\n\n/* ---------- CAROUSEL ---------- */\n.carousel{\n  display:flex;\n  overflow-x:auto;overflow-y:hidden;\n  scroll-snap-type:x mandatory;\n  -webkit-overflow-scrolling:touch;\n  scrollbar-width:none;\n  margin:0 -4px;\n  height:100%;min-height:0;\n}\n.carousel::-webkit-scrollbar{display:none}\n\n.slide{\n  flex:0 0 100%;scroll-snap-align:start;\n  padding:16px;border-radius:18px;\n  margin:0 4px;\n  border:1.5px solid var(--accent);\n  background:linear-gradient(180deg,var(--accent-dim) 0%,rgba(5,7,13,.9) 60%);\n  display:flex;flex-direction:column;\n  height:100%;box-sizing:border-box;\n  animation:slideBreathe 4s ease-in-out infinite;\n  position:relative;overflow:hidden;\n}\n.slide::before{\n  content:'';position:absolute;top:-1px;left:20%;right:20%;height:1px;\n  background:var(--accent);box-shadow:0 0 12px var(--accent-glow);\n  animation:beamSlide 3s ease-in-out infinite;\n}\n@keyframes slideBreathe{\n  0%,100%{box-shadow:0 0 16px var(--accent-glow),inset 0 0 16px var(--accent-dim)}\n  50%    {box-shadow:0 0 30px var(--accent-glow),0 0 48px var(--accent-glow),inset 0 0 22px var(--accent-dim)}\n}\n@keyframes beamSlide{\n  0%,100%{left:20%;right:20%;opacity:.4}\n  50%    {left:8%;right:8%;opacity:1}\n}\n\n.cat-head{display:flex;align-items:center;gap:10px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--accent-dim)}\n.cat-emoji{font-size:22px;filter:drop-shadow(0 0 6px var(--accent))}\n.cat-name{\n  flex:1;font-size:14px;font-weight:900;letter-spacing:2px;\n  text-transform:uppercase;color:var(--accent);\n  text-shadow:0 0 10px var(--accent-glow);\n  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n}\n.cat-badge{\n  padding:3px 10px;border-radius:12px;\n  background:var(--accent-dim);border:1px solid var(--accent);\n  color:var(--accent);font-size:10px;font-weight:900;\n  text-shadow:0 0 6px var(--accent-glow);\n}\n\n.cmd-grid{\n  flex:1;overflow-y:auto;overflow-x:hidden;\n  display:flex;flex-wrap:wrap;gap:5px;align-content:flex-start;\n  padding-right:4px;\n  scrollbar-width:thin;scrollbar-color:var(--accent) transparent;\n}\n.cmd-grid::-webkit-scrollbar{width:3px}\n.cmd-grid::-webkit-scrollbar-thumb{background:var(--accent);border-radius:3px}\n\n.cmd{\n  padding:5px 9px;border-radius:8px;\n  background:rgba(255,255,255,.03);\n  border:1px solid rgba(255,255,255,.07);\n  color:#cbd5e1;\n  font-size:10px;font-weight:600;\n  font-family:'Courier New',monospace;letter-spacing:.5px;\n  transition:all .2s;\n}\n.cmd:active{background:var(--accent-dim);border-color:var(--accent);color:var(--accent)}\n\n/* ---------- NAV ---------- */\n.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 4px 4px;position:relative;z-index:2}\n.nav-btn{\n  width:46px;height:46px;border-radius:50%;flex-shrink:0;\n  background:rgba(255,255,255,.04);\n  border:1.5px solid var(--accent);\n  color:var(--accent);font-size:22px;font-weight:900;\n  display:flex;align-items:center;justify-content:center;\n  cursor:pointer;transition:all .2s;\n  box-shadow:0 0 14px var(--accent-glow);\n  text-shadow:0 0 10px var(--accent-glow);\n}\n.nav-btn:active{transform:scale(.9);box-shadow:0 0 22px var(--accent-glow)}\n.nav-btn:disabled{opacity:.28;box-shadow:none}\n\n.counter{flex:1;text-align:center;font-size:13px;letter-spacing:1.5px;color:var(--muted);font-weight:700}\n.counter b{color:var(--accent);font-size:17px;text-shadow:0 0 10px var(--accent-glow);font-weight:900}\n.counter span{opacity:.6;margin:0 4px}\n\n/* ---------- PROGRESS ---------- */\n.progress{height:2px;background:rgba(255,255,255,.06);border-radius:2px;overflow:hidden;margin:6px 4px 0}\n.progress-bar{\n  height:100%;width:0%;\n  background:linear-gradient(90deg,var(--accent),#fff);\n  box-shadow:0 0 10px var(--accent-glow);\n  transition:width .3s ease;\n}\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <header class=\"header\">\n    <div class=\"avatar-wrap\">\n      <div class=\"radar\"></div>\n      <img class=\"avatar\" src=\"" + _0x39add1 + "\" alt=\"\">\n    </div>\n    <h1 class=\"bot-name\">" + _0x170c4f + "</h1>\n    <p class=\"bot-meta\"><b>" + _0x16b6bf + "</b> CATEGORIES &middot; <b>" + _0x482c7e + "</b> COMMANDS &middot; PREFIX <b>" + _0x3973b9["toUpperCase"]() + "</b></p>\n  </header>\n\n  <div class=\"carousel\" id=\"carousel\">" + _0x32112e + "</div>\n\n  <div class=\"nav\">\n    <button class=\"nav-btn\" id=\"prev\" aria-label=\"previous\">&#8249;</button>\n    <div class=\"counter\"><b id=\"cur\">1</b><span>/</span>" + _0x16b6bf + "</div>\n    <button class=\"nav-btn\" id=\"next\" aria-label=\"next\">&#8250;</button>\n  </div>\n  <div class=\"progress\"><div class=\"progress-bar\" id=\"bar\"></div></div>\n</div>\n\n<script>\n(function(){\n  var root      = document.documentElement;\n  var carousel  = document.getElementById('carousel');\n  var slides    = Array.prototype.slice.call(document.querySelectorAll('.slide'));\n  var prevBtn   = document.getElementById('prev');\n  var nextBtn   = document.getElementById('next');\n  var curEl     = document.getElementById('cur');\n  var barEl     = document.getElementById('bar');\n  var total     = slides.length;\n  var active    = 0;\n\n  function applyAccent(hue){\n    root.style.setProperty('--accent',      'hsl(' + hue + ',100%,60%)');\n    root.style.setProperty('--accent-dim',  'hsla(' + hue + ',100%,60%,0.12)');\n    root.style.setProperty('--accent-glow', 'hsla(' + hue + ',100%,60%,0.55)');\n  }\n\n  function slideOffset(i){\n    return slides[i].offsetLeft - slides[0].offsetLeft;\n  }\n\n  function updateActive(i){\n    if (i < 0) i = 0;\n    if (i > total - 1) i = total - 1;\n    active = i;\n    curEl.textContent = i + 1;\n    prevBtn.disabled  = (i === 0);\n    nextBtn.disabled  = (i === total - 1);\n    barEl.style.width = ((i + 1) / total * 100) + '%';\n    var hue = parseInt(slides[i].dataset.hue || '185', 10);\n    applyAccent(hue);\n  }\n\n  function goTo(i){\n    if (i < 0) i = 0;\n    if (i > total - 1) i = total - 1;\n    carousel.scrollTo({ left: slideOffset(i), behavior: 'smooth' });\n  }\n\n  carousel.addEventListener('scroll', function(){\n    var best = 0, bestDist = Infinity;\n    for (var k = 0; k < total; k++){\n      var d = Math.abs(slideOffset(k) - carousel.scrollLeft);\n      if (d < bestDist){ bestDist = d; best = k; }\n    }\n    if (best !== active) updateActive(best);\n  }, { passive: true });\n\n  prevBtn.addEventListener('click', function(){ goTo(active - 1); });\n  nextBtn.addEventListener('click', function(){ goTo(active + 1); });\n\n  window.addEventListener('resize', function(){\n    carousel.scrollTo({ left: slideOffset(active), behavior: 'auto' });\n  });\n\n  window.addEventListener('keydown', function(e){\n    if (e.key === 'ArrowLeft')  { goTo(active - 1); e.preventDefault(); }\n    if (e.key === 'ArrowRight') { goTo(active + 1); e.preventDefault(); }\n  });\n\n  // Delay slightly so the WebView correctly calculates slide widths\n  setTimeout(function(){\n    updateActive(0);\n    goTo(0);\n  }, 100);\n})();\n</script>\n</body>\n</html>";
}
module["exports"] = async _0x4e8140 => {
  const _0xae7026 = {
      'NAduq': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'gOkjY': function (_0x495e39, _0x59414e) {
        return _0x495e39 === _0x59414e;
      },
      'naUHx': "NONE",
      'Rxjcz': function (_0x1c31cd) {
        return _0x1c31cd();
      },
      'WsMRk': function (_0x577171, _0x1e0986, _0x24d2d7, _0x55ae15, _0x15a7c) {
        return _0x577171(_0x1e0986, _0x24d2d7, _0x55ae15, _0x15a7c);
      },
      'ZZGut': function (_0xbb365a, _0x2ab3eb) {
        return _0xbb365a + _0x2ab3eb;
      },
      'eqOhe': " \u2014 MENU",
      'PXJSU': "[MENU8]",
      'hLVgz': function (_0x11074e, _0x2ded94) {
        return _0x11074e(_0x2ded94);
      },
      'mqXEv': "Failed to open menu: "
    },
    {
      sock: _0x36cbde,
      msg: _0x54f3cd,
      reply: _0x3b8873
    } = _0x4e8140;
  try {
    const _0x73a8d5 = config["botName"] || defaults["botName"] || _0xae7026["NAduq"];
    let _0x27d49e = config["prefix"] || defaults["prefix"] || '.';
    if (!_0x27d49e || _0xae7026["gOkjY"](_0x27d49e, _0xae7026["naUHx"])) _0x27d49e = _0xae7026["naUHx"];
    const _0x5add81 = _0xae7026["Rxjcz"](readCategories),
      _0x5a1033 = _0xae7026["Rxjcz"](readBotImage),
      _0x3548d4 = _0xae7026["WsMRk"](buildHtml, _0x5add81, _0x73a8d5, _0x27d49e, _0x5a1033);
    await _0xae7026["WsMRk"](sendHtml, _0x36cbde, _0x54f3cd["key"], _0x3548d4, _0xae7026["ZZGut"](_0x73a8d5, _0xae7026["eqOhe"]));
  } catch (_0x557002) {
    console["error"](_0xae7026["PXJSU"], _0x557002), await _0xae7026["hLVgz"](_0x3b8873, _0xae7026["ZZGut"](_0xae7026["mqXEv"], _0x557002["message"]));
  }
};
