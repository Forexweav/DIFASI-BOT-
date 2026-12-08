'use strict';

const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  defaults = require("../defaults"),
  {
    sendHtml
  } = require("../lib/botHtml"),
  CATS_PATH = path["resolve"](__dirname, '..', "lib", "menu", "categories.json"),
  IMG_PATH = path["resolve"](__dirname, '..', "assets", "botimage.jpeg"),
  HUES = [185, 305, 95, 25, 270, 350, 160, 45, 215, 320, 130, 285];
function readCategories() {
  const _0x17f637 = {
    'gJvlX': "utf8",
    'GjMsL': "empty",
    'TfFhL': "[MENU8] categories.json read failed:",
    'zkvsk': "\uD83D\uDCE6 GENERAL",
    'DtVub': "menu",
    'jJkzV': "help"
  };
  try {
    const _0x5abbb3 = fs["readFileSync"](CATS_PATH, _0x17f637["gJvlX"]),
      _0x21309e = JSON["parse"](_0x5abbb3);
    if (!Array["isArray"](_0x21309e) || !_0x21309e["length"]) throw new Error(_0x17f637["GjMsL"]);
    return _0x21309e;
  } catch (_0x4006a5) {
    return console["error"](_0x17f637["TfFhL"], _0x4006a5["message"]), [{
      'name': _0x17f637["zkvsk"],
      'commands': [_0x17f637["DtVub"], _0x17f637["jJkzV"]]
    }];
  }
}
function readBotImage() {
  const _0x6e4f6c = {
    'NfjTl': "empty image",
    'akRof': function (_0x519b71, _0x274584) {
      return _0x519b71 >= _0x274584;
    },
    'IjURG': function (_0x5a36cb, _0x315ea2) {
      return _0x5a36cb === _0x315ea2;
    },
    'xBqzV': function (_0x3df0db, _0xa1f3b8) {
      return _0x3df0db === _0xa1f3b8;
    },
    'rxAZE': "image/png",
    'jRfwq': "image/jpeg",
    'ejdzu': function (_0x577645, _0x15c673) {
      return _0x577645 + _0x15c673;
    },
    'wdzGc': "data:",
    'cwpmO': ";base64,",
    'XMNIw': "base64",
    'tnWIH': "[MENU8] bot image read failed:",
    'qxeys': function (_0x28f883, _0x33c68f) {
      return _0x28f883 + _0x33c68f;
    },
    'OBRem': "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\">",
    'HUaYX': "<rect fill=\"#0a1428\" width=\"100\" height=\"100\"/>",
    'CuXvX': "<text x=\"50\" y=\"60\" font-size=\"44\" text-anchor=\"middle\" ",
    'UNmAY': "fill=\"#00e5ff\" font-family=\"Arial\" font-weight=\"900\">V</text></svg>",
    'EmmwH': "data:image/svg+xml;base64,"
  };
  try {
    const _0x367b3d = fs["readFileSync"](IMG_PATH);
    if (!_0x367b3d["length"]) throw new Error(_0x6e4f6c["NfjTl"]);
    const _0x3e4929 = _0x6e4f6c["akRof"](_0x367b3d["length"], 4) && _0x6e4f6c["IjURG"](_0x367b3d[0], 137) && _0x6e4f6c["IjURG"](_0x367b3d[1], 80) && _0x6e4f6c["IjURG"](_0x367b3d[2], 78) && _0x6e4f6c["xBqzV"](_0x367b3d[3], 71),
      _0x539eeb = _0x3e4929 ? _0x6e4f6c["rxAZE"] : _0x6e4f6c["jRfwq"];
    return _0x6e4f6c["ejdzu"](_0x6e4f6c["ejdzu"](_0x6e4f6c["ejdzu"](_0x6e4f6c["wdzGc"], _0x539eeb), _0x6e4f6c["cwpmO"]), _0x367b3d["toString"](_0x6e4f6c["XMNIw"]));
  } catch (_0xd81cbf) {
    console["error"](_0x6e4f6c["tnWIH"], _0xd81cbf["message"]);
    const _0x2037b7 = _0x6e4f6c["ejdzu"](_0x6e4f6c["ejdzu"](_0x6e4f6c["qxeys"](_0x6e4f6c["OBRem"], _0x6e4f6c["HUaYX"]), _0x6e4f6c["CuXvX"]), _0x6e4f6c["UNmAY"]);
    return _0x6e4f6c["qxeys"](_0x6e4f6c["EmmwH"], Buffer["from"](_0x2037b7)["toString"](_0x6e4f6c["XMNIw"]));
  }
}
function buildSlides(_0x1f6a3f) {
  const _0x331b38 = {
    'nfIBX': function (_0x5b4b47, _0x4d75f8) {
      return _0x5b4b47 % _0x4d75f8;
    },
    'wqJcT': function (_0x646ff8, _0x5215d3) {
      return _0x646ff8(_0x5215d3);
    },
    'bsXUT': "CATEGORY",
    'abwMu': function (_0x800fc9, _0x5d2945) {
      return _0x800fc9 + _0x5d2945;
    },
    'CtQHe': function (_0x270914, _0x33e47e) {
      return _0x270914 + _0x33e47e;
    },
    'QEZTh': function (_0x38cc34, _0x517e39) {
      return _0x38cc34 + _0x517e39;
    },
    'aAApl': function (_0x3e962b, _0x4a9016) {
      return _0x3e962b + _0x4a9016;
    },
    'lFhLG': function (_0x2e70d2, _0x3caaad) {
      return _0x2e70d2 + _0x3caaad;
    },
    'DOEOG': function (_0x3e8263, _0x7fd204) {
      return _0x3e8263 + _0x7fd204;
    },
    'unMAw': function (_0x263784, _0x44b338) {
      return _0x263784 + _0x44b338;
    },
    'QkzbP': "--accent:hsl(",
    'WXGrs': ",100%,60%);",
    'ofXse': "--accent-dim:hsla(",
    'qbjbX': ",100%,60%,0.12);",
    'ANTGg': "--accent-glow:hsla(",
    'URrFy': ",100%,60%,0.55);",
    'efJgC': function (_0x9a4bc5, _0x3b825c) {
      return _0x9a4bc5 + _0x3b825c;
    },
    'rnPNC': function (_0x46dc3b, _0xda966b) {
      return _0x46dc3b + _0xda966b;
    },
    'GRzXV': function (_0x2779ee, _0x3713d5) {
      return _0x2779ee + _0x3713d5;
    },
    'lRaWq': function (_0x10d16d, _0x51f6ab) {
      return _0x10d16d + _0x51f6ab;
    },
    'yKpLm': function (_0x2de11d, _0x4f5a29) {
      return _0x2de11d + _0x4f5a29;
    },
    'VrYVt': function (_0x2041bd, _0x3fd889) {
      return _0x2041bd + _0x3fd889;
    },
    'tGeIE': function (_0x2ae5e1, _0x48a11d) {
      return _0x2ae5e1 + _0x48a11d;
    },
    'IlgJs': function (_0x434e00, _0x5c901e) {
      return _0x434e00 + _0x5c901e;
    },
    'Oskmi': function (_0x320cb8, _0x3562a3) {
      return _0x320cb8 + _0x3562a3;
    },
    'uXQCH': function (_0x2555b2, _0x2e3a5b) {
      return _0x2555b2 + _0x2e3a5b;
    },
    'VhqKf': function (_0x2f23f3, _0x199c7d) {
      return _0x2f23f3 + _0x199c7d;
    },
    'GETSu': "<div class=\"slide\" data-hue=\"",
    'osrXo': "\" style=\"",
    'hPyMC': "<div class=\"cat-head\">",
    'WABLG': "<span class=\"cat-emoji\">",
    'WHugz': "</span>",
    'NfPdT': "<span class=\"cat-name\">",
    'owzpC': "<span class=\"cat-badge\">",
    'FpQje': "</div>",
    'xMzvP': "<div class=\"cmd-grid\">"
  };
  return _0x1f6a3f["map"]((_0x40781c, _0x4070fd) => {
    const _0x2770ae = HUES[_0x331b38["nfIBX"](_0x4070fd, HUES["length"])],
      _0x4a5d21 = _0x331b38["wqJcT"](String, _0x40781c["name"] || '')["trim"]()["split"](/\s+/),
      _0x3c198f = _0x4a5d21[0] || '•',
      _0x5235c8 = _0x4a5d21["slice"](1)["join"]('\x20') || _0x4a5d21[0] || _0x331b38["bsXUT"],
      _0x5bfe39 = Array["isArray"](_0x40781c["commands"]) ? _0x40781c["commands"] : [],
      _0xf03a37 = _0x5bfe39["map"](_0x1c3e27 => "<span class=\"cmd\">" + _0x1c3e27 + "</span>")["join"](''),
      _0x53250a = _0x331b38["abwMu"](_0x331b38["CtQHe"](_0x331b38["QEZTh"](_0x331b38["aAApl"](_0x331b38["lFhLG"](_0x331b38["DOEOG"](_0x331b38["unMAw"](_0x331b38["lFhLG"](_0x331b38["QkzbP"], _0x2770ae), _0x331b38["WXGrs"]), _0x331b38["ofXse"]), _0x2770ae), _0x331b38["qbjbX"]), _0x331b38["ANTGg"]), _0x2770ae), _0x331b38["URrFy"]);
    return _0x331b38["efJgC"](_0x331b38["rnPNC"](_0x331b38["GRzXV"](_0x331b38["lRaWq"](_0x331b38["abwMu"](_0x331b38["abwMu"](_0x331b38["aAApl"](_0x331b38["yKpLm"](_0x331b38["VrYVt"](_0x331b38["QEZTh"](_0x331b38["tGeIE"](_0x331b38["IlgJs"](_0x331b38["efJgC"](_0x331b38["Oskmi"](_0x331b38["rnPNC"](_0x331b38["lFhLG"](_0x331b38["QEZTh"](_0x331b38["uXQCH"](_0x331b38["VhqKf"](_0x331b38["GETSu"], _0x2770ae), _0x331b38["osrXo"]), _0x53250a), '\x22>'), _0x331b38["hPyMC"]), _0x331b38["WABLG"]), _0x3c198f), _0x331b38["WHugz"]), _0x331b38["NfPdT"]), _0x5235c8), _0x331b38["WHugz"]), _0x331b38["owzpC"]), _0x5bfe39["length"]), _0x331b38["WHugz"]), _0x331b38["FpQje"]), _0x331b38["xMzvP"]), _0xf03a37), _0x331b38["FpQje"]), _0x331b38["FpQje"]);
  })["join"]('');
}
function buildHtml(_0x4732d2, _0x5e6904, _0x577c74, _0x3463c2) {
  const _0x51db6d = {
      'nrOtU': function (_0x4e2210, _0x4d0247) {
        return _0x4e2210(_0x4d0247);
      }
    },
    _0x312331 = _0x4732d2["reduce"]((_0x48f410, _0x4fda67) => _0x48f410 + (_0x4fda67["commands"]?.["length"] || 0), 0),
    _0x3ddd6b = _0x4732d2["length"],
    _0x533cb5 = _0x51db6d["nrOtU"](buildSlides, _0x4732d2);
  return "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover\">\n<style>\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\nhtml,body{position:fixed;inset:0;width:100%;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#0a1428 0%,#05070d 55%,#000 100%);color:#e6f1ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;touch-action:manipulation}\n\n:root{\n  --accent:#00e5ff;\n  --accent-dim:rgba(0,229,255,0.12);\n  --accent-glow:rgba(0,229,255,0.55);\n  --muted:#64748b;\n}\n\n.app{position:relative;display:flex;flex-direction:column;width:100%;height:100%;padding:18px 12px 12px}\n.app::before{\n  content:'';position:absolute;inset:0;pointer-events:none;\n  background-image:\n    linear-gradient(rgba(0,229,255,.05) 1px,transparent 1px),\n    linear-gradient(90deg,rgba(0,229,255,.05) 1px,transparent 1px);\n  background-size:32px 32px;\n  -webkit-mask:radial-gradient(ellipse at 50% 28%,black 30%,transparent 78%);\n          mask:radial-gradient(ellipse at 50% 28%,black 30%,transparent 78%);\n}\n\n/* ---------- HEADER ---------- */\n.header{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:16px;position:relative;z-index:2}\n.avatar-wrap{position:relative;width:96px;height:96px;display:flex;align-items:center;justify-content:center}\n\n.radar{\n  position:absolute;top:50%;left:50%;\n  width:136px;height:136px;margin:-68px 0 0 -68px;\n  border-radius:50%;pointer-events:none;\n  background:conic-gradient(from 0deg,transparent 0deg,var(--accent) 90deg,transparent 90deg);\n  animation:spin 3s linear infinite;opacity:.75;\n}\n.avatar-wrap::before,.avatar-wrap::after{\n  content:'';position:absolute;top:50%;left:50%;border-radius:50%;\n  border:1px solid var(--accent);pointer-events:none;\n}\n.avatar-wrap::before{width:116px;height:116px;margin:-58px 0 0 -58px;opacity:.25}\n.avatar-wrap::after {width:136px;height:136px;margin:-68px 0 0 -68px;opacity:.15}\n\n.avatar{\n  position:relative;z-index:1;width:96px;height:96px;border-radius:50%;\n  object-fit:cover;border:2px solid var(--accent);\n  animation:breathe 3s ease-in-out infinite;\n}\n\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes breathe{\n  0%,100%{box-shadow:0 0 20px var(--accent-glow),inset 0 0 20px var(--accent-glow);transform:scale(1)}\n  50%{box-shadow:0 0 36px var(--accent-glow),0 0 56px var(--accent-glow),inset 0 0 28px var(--accent-glow);transform:scale(1.03)}\n}\n\n.bot-name{\n  font-size:22px;font-weight:900;letter-spacing:3px;text-transform:uppercase;\n  background:linear-gradient(90deg,var(--accent) 0%,#ffffff 50%,var(--accent) 100%);\n  background-size:200% 100%;\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n  animation:shine 4s linear infinite;margin-top:2px;\n}\n@keyframes shine{to{background-position:200% 0}}\n\n.bot-meta{font-size:9px;letter-spacing:2px;color:var(--muted);text-transform:uppercase;font-weight:700}\n.bot-meta b{color:var(--accent);text-shadow:0 0 8px var(--accent-glow);font-weight:900}\n\n/* ---------- CAROUSEL ---------- */\n.carousel{\n  flex:1;display:flex;\n  overflow-x:auto;overflow-y:hidden;\n  scroll-snap-type:x mandatory;\n  -webkit-overflow-scrolling:touch;\n  scrollbar-width:none;\n  margin:0 -4px;\n}\n.carousel::-webkit-scrollbar{display:none}\n\n.slide{\n  flex:0 0 100%;scroll-snap-align:start;\n  padding:16px;border-radius:18px;\n  margin:0 4px;\n  border:1.5px solid var(--accent);\n  background:\n    linear-gradient(180deg,var(--accent-dim) 0%,rgba(5,7,13,.9) 60%);\n  display:flex;flex-direction:column;min-height:0;\n  animation:slideBreathe 4s ease-in-out infinite;\n  position:relative;overflow:hidden;\n}\n.slide::before{\n  content:'';position:absolute;top:-1px;left:20%;right:20%;height:1px;\n  background:var(--accent);box-shadow:0 0 12px var(--accent-glow);\n  animation:beamSlide 3s ease-in-out infinite;\n}\n@keyframes slideBreathe{\n  0%,100%{box-shadow:0 0 20px var(--accent-glow),inset 0 0 20px var(--accent-dim)}\n  50%    {box-shadow:0 0 38px var(--accent-glow),0 0 58px var(--accent-glow),inset 0 0 26px var(--accent-dim)}\n}\n@keyframes beamSlide{\n  0%,100%{left:20%;right:20%;opacity:.4}\n  50%    {left:8%;right:8%;opacity:1}\n}\n\n.cat-head{display:flex;align-items:center;gap:10px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--accent-dim)}\n.cat-emoji{font-size:22px;filter:drop-shadow(0 0 6px var(--accent))}\n.cat-name{\n  flex:1;font-size:14px;font-weight:900;letter-spacing:2px;\n  text-transform:uppercase;color:var(--accent);\n  text-shadow:0 0 10px var(--accent-glow);\n  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n}\n.cat-badge{\n  padding:3px 10px;border-radius:12px;\n  background:var(--accent-dim);border:1px solid var(--accent);\n  color:var(--accent);font-size:10px;font-weight:900;\n  text-shadow:0 0 6px var(--accent-glow);\n}\n\n.cmd-grid{\n  flex:1;overflow-y:auto;overflow-x:hidden;\n  display:flex;flex-wrap:wrap;gap:5px;align-content:flex-start;\n  padding-right:4px;\n  scrollbar-width:thin;scrollbar-color:var(--accent) transparent;\n}\n.cmd-grid::-webkit-scrollbar{width:3px}\n.cmd-grid::-webkit-scrollbar-thumb{background:var(--accent);border-radius:3px}\n\n.cmd{\n  padding:5px 9px;border-radius:8px;\n  background:rgba(255,255,255,.03);\n  border:1px solid rgba(255,255,255,.07);\n  color:#cbd5e1;\n  font-size:10px;font-weight:600;\n  font-family:'Courier New',monospace;letter-spacing:.5px;\n  transition:all .2s;\n}\n.cmd:active{background:var(--accent-dim);border-color:var(--accent);color:var(--accent)}\n\n/* ---------- NAV ---------- */\n.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 4px 4px;position:relative;z-index:2}\n.nav-btn{\n  width:46px;height:46px;border-radius:50%;flex-shrink:0;\n  background:rgba(255,255,255,.04);\n  border:1.5px solid var(--accent);\n  color:var(--accent);font-size:22px;font-weight:900;\n  display:flex;align-items:center;justify-content:center;\n  cursor:pointer;transition:all .2s;\n  box-shadow:0 0 14px var(--accent-glow);\n  text-shadow:0 0 10px var(--accent-glow);\n}\n.nav-btn:active{transform:scale(.9);box-shadow:0 0 22px var(--accent-glow)}\n.nav-btn:disabled{opacity:.28;box-shadow:none}\n\n.counter{flex:1;text-align:center;font-size:13px;letter-spacing:1.5px;color:var(--muted);font-weight:700}\n.counter b{color:var(--accent);font-size:17px;text-shadow:0 0 10px var(--accent-glow);font-weight:900}\n.counter span{opacity:.6;margin:0 4px}\n\n/* ---------- PROGRESS ---------- */\n.progress{height:2px;background:rgba(255,255,255,.06);border-radius:2px;overflow:hidden;margin:8px 4px 0}\n.progress-bar{\n  height:100%;width:0%;\n  background:linear-gradient(90deg,var(--accent),#fff);\n  box-shadow:0 0 10px var(--accent-glow);\n  transition:width .3s ease;\n}\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <header class=\"header\">\n    <div class=\"avatar-wrap\">\n      <div class=\"radar\"></div>\n      <img class=\"avatar\" src=\"" + _0x3463c2 + "\" alt=\"\">\n    </div>\n    <h1 class=\"bot-name\">" + _0x5e6904 + "</h1>\n    <p class=\"bot-meta\"><b>" + _0x3ddd6b + "</b> CATEGORIES &middot; <b>" + _0x312331 + "</b> COMMANDS &middot; PREFIX <b>" + _0x577c74 + "</b></p>\n  </header>\n\n  <div class=\"carousel\" id=\"carousel\">" + _0x533cb5 + "</div>\n\n  <div class=\"nav\">\n    <button class=\"nav-btn\" id=\"prev\" aria-label=\"previous\">&#8249;</button>\n    <div class=\"counter\"><b id=\"cur\">1</b><span>/</span>" + _0x3ddd6b + "</div>\n    <button class=\"nav-btn\" id=\"next\" aria-label=\"next\">&#8250;</button>\n  </div>\n  <div class=\"progress\"><div class=\"progress-bar\" id=\"bar\"></div></div>\n</div>\n\n<script>\n(function(){\n  var root      = document.documentElement;\n  var carousel  = document.getElementById('carousel');\n  var slides    = Array.prototype.slice.call(document.querySelectorAll('.slide'));\n  var prevBtn   = document.getElementById('prev');\n  var nextBtn   = document.getElementById('next');\n  var curEl     = document.getElementById('cur');\n  var barEl     = document.getElementById('bar');\n  var total     = slides.length;\n  var active    = 0;\n\n  function applyAccent(hue){\n    root.style.setProperty('--accent',      'hsl(' + hue + ',100%,60%)');\n    root.style.setProperty('--accent-dim',  'hsla(' + hue + ',100%,60%,0.12)');\n    root.style.setProperty('--accent-glow', 'hsla(' + hue + ',100%,60%,0.55)');\n  }\n\n  function slideOffset(i){\n    return slides[i].offsetLeft - slides[0].offsetLeft;\n  }\n\n  function updateActive(i){\n    if (i < 0) i = 0;\n    if (i > total - 1) i = total - 1;\n    active = i;\n    curEl.textContent = i + 1;\n    prevBtn.disabled  = (i === 0);\n    nextBtn.disabled  = (i === total - 1);\n    barEl.style.width = ((i + 1) / total * 100) + '%';\n    var hue = parseInt(slides[i].dataset.hue || '185', 10);\n    applyAccent(hue);\n  }\n\n  function goTo(i){\n    if (i < 0) i = 0;\n    if (i > total - 1) i = total - 1;\n    carousel.scrollTo({ left: slideOffset(i), behavior: 'smooth' });\n  }\n\n  carousel.addEventListener('scroll', function(){\n    var best = 0, bestDist = Infinity;\n    for (var k = 0; k < total; k++){\n      var d = Math.abs(slideOffset(k) - carousel.scrollLeft);\n      if (d < bestDist){ bestDist = d; best = k; }\n    }\n    if (best !== active) updateActive(best);\n  }, { passive: true });\n\n  prevBtn.addEventListener('click', function(){ goTo(active - 1); });\n  nextBtn.addEventListener('click', function(){ goTo(active + 1); });\n\n  window.addEventListener('resize', function(){\n    carousel.scrollTo({ left: slideOffset(active), behavior: 'auto' });\n  });\n\n  window.addEventListener('keydown', function(e){\n    if (e.key === 'ArrowLeft')  { goTo(active - 1); e.preventDefault(); }\n    if (e.key === 'ArrowRight') { goTo(active + 1); e.preventDefault(); }\n  });\n\n  updateActive(0);\n})();\n</script>\n</body>\n</html>";
}
module["exports"] = async _0x152de8 => {
  const _0x29a4ff = {
      'NvdWl': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'wuxbq': function (_0x43db1e) {
        return _0x43db1e();
      },
      'OOFYG': function (_0x45299f, _0x439c40, _0x3b40b5, _0x24fc62, _0x4df850) {
        return _0x45299f(_0x439c40, _0x3b40b5, _0x24fc62, _0x4df850);
      },
      'NRYDt': function (_0x5d4eac, _0x532862, _0x12f139, _0x5ba299, _0x50eea4) {
        return _0x5d4eac(_0x532862, _0x12f139, _0x5ba299, _0x50eea4);
      },
      'UzyZM': function (_0x28132b, _0x277cf4) {
        return _0x28132b + _0x277cf4;
      },
      'LELUK': " \u2014 MENU",
      'iUJJN': "[MENU8]",
      'rDGCV': function (_0x17bcf9, _0x12903c) {
        return _0x17bcf9(_0x12903c);
      },
      'PaavJ': "Failed to open menu: "
    },
    {
      sock: _0x15b9de,
      msg: _0x5a317d,
      reply: _0x35d96d
    } = _0x152de8;
  try {
    const _0x34c0dc = config["botName"] || defaults["botName"] || _0x29a4ff["NvdWl"],
      _0x489314 = config["prefix"] || defaults["prefix"] || '.',
      _0x172ef4 = _0x29a4ff["wuxbq"](readCategories),
      _0x582d9c = _0x29a4ff["wuxbq"](readBotImage),
      _0x46194e = _0x29a4ff["OOFYG"](buildHtml, _0x172ef4, _0x34c0dc, _0x489314, _0x582d9c);
    await _0x29a4ff["NRYDt"](sendHtml, _0x15b9de, _0x5a317d["key"], _0x46194e, _0x29a4ff["UzyZM"](_0x34c0dc, _0x29a4ff["LELUK"]));
  } catch (_0xdcc8c9) {
    console["error"](_0x29a4ff["iUJJN"], _0xdcc8c9), await _0x29a4ff["rDGCV"](_0x35d96d, _0x29a4ff["UzyZM"](_0x29a4ff["PaavJ"], _0xdcc8c9["message"]));
  }
};
