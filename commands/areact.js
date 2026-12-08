'use strict';

const config = require("../config"),
  defaults = require("../defaults"),
  fs = require('fs'),
  path = require("path"),
  VALID = ["off", "all", "groups", "dms", "custom"],
  HELPER_FILE = path["join"](__dirname, '..', "data", "autoreacthelper.json"),
  DEFAULT_EMOJIS = ['😂', '😭', '❤️', '🥰', '😳', '🙌', '🥲', '😍', '🔥', '💀', '😤', '🙏', '🙄', '🗿', '🙂', '😁', '😘', '😏', '🥵', '🫣', '🤗', '👄', '😎', '🥳', '😕', '😋', '😌', '😩', '😒', '🤔', '👍', '🤧', '🤤', '🫠', '🤭', '😆', '😅', '🤣', '😊', '😇', '🥹', '😉', '😜', '😝', '😛', '🤑', '😠', '😡', '🤬', '😈', '👿', '💯', '🫶', '👏', '🤝', '💪', '🤙', '👌', '✌️', '🤞', '🫰', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💫', '⭐', '🌟', '✨', '🎉', '🎊', '🏆', '🥇', '🎯', '💥', '💢', '💨', '💦', '🌈', '⚡', '🎶', '🎵', '👑', '💎', '🫧', '🧿', '🎀', '🙈', '🙉', '🙊', '🐐', '🦁', '🐯', '🦊', '🦄', '🐉', '🦋', '🌹', '🌺', '🌸', '🍀', '🌙', '☀️', '🌊', "\uD83C\uDFD4\uFE0F", '🤡', '👻', '☠️', '🥶', '🥴', '🤢', '🥸', '🧐', '🤓', '🎭', '🎲', '🎮', '🏅', '🥈', '🥉', '🚀', '🛸', '🌍', '🌎', '🌏', "\uD83D\uDDFA\uFE0F", '🌋', '🌅', '🌄', '🌠', '🌌', '🌃', "\uD83C\uDFD9\uFE0F", '🌆', '🌇', '🌉', '🎆', '🎇', '🏰', '🏯', '🕌', '⛪', '🕍', '🩷', '🩵', '🩶', '🫀', '🫁', '🧠', '👀', "\uD83D\uDC41\uFE0F", '💅', '🫦', '🦷', '🦴', '🐾', '🌿', '🍃', '🌾', '🍁', '🍂', '🌻', '🌼', '🌷', '🌱', '🌵', '🎋', '🎍', '🪴'],
  loadEmojis = () => {
    const _0x4c130c = {
      'njlkH': "utf8"
    };
    try {
      if (fs["existsSync"](HELPER_FILE)) return JSON["parse"](fs["readFileSync"](HELPER_FILE, _0x4c130c["njlkH"]));
    } catch (_0x5616a2) {}
    try {
      fs["mkdirSync"](path["dirname"](HELPER_FILE), {
        'recursive': !![]
      }), fs["writeFileSync"](HELPER_FILE, JSON["stringify"](DEFAULT_EMOJIS, null, 2));
    } catch (_0x1bc896) {}
    return DEFAULT_EMOJIS;
  };
module["exports"] = async _0x30e24c => {
  const _0x37915d = {
      'Jrdnb': function (_0x52c296, _0x5eee7c) {
        return _0x52c296(_0x5eee7c);
      },
      'hmGkb': "\u274C Owner/sudo only!",
      'QeadC': "off",
      'QTNho': function (_0x4ebb2b) {
        return _0x4ebb2b();
      },
      'GFIGi': function (_0xf79af4, _0x12f0af) {
        return _0xf79af4 + _0x12f0af;
      },
      'FlURH': function (_0x5d2ee6, _0x4ee040) {
        return _0x5d2ee6 + _0x4ee040;
      },
      'hroLz': function (_0x2657f6, _0x31bbb5) {
        return _0x2657f6 + _0x31bbb5;
      },
      'wtEJe': function (_0x4a7013, _0x4fb5ce) {
        return _0x4a7013 + _0x4fb5ce;
      },
      'cWCUT': function (_0x2da3c1, _0x21e2ff) {
        return _0x2da3c1 + _0x21e2ff;
      },
      'nlLDp': function (_0x4fc5d4, _0x34d6ae) {
        return _0x4fc5d4 + _0x34d6ae;
      },
      'pdcVN': function (_0x48c65f, _0x10afbc) {
        return _0x48c65f + _0x10afbc;
      },
      'vaVYP': "\u2764\uFE0F *AUTO REACT*\n",
      'hvhbH': "\uD83D\uDCCD *Current:* ",
      'txXOK': function (_0x2f2287, _0x3861bc) {
        return _0x2f2287 + _0x3861bc;
      },
      'ZMLya': function (_0x465c08, _0x5b1d47) {
        return _0x465c08 + _0x5b1d47;
      },
      'FxfNM': "\uD83C\uDFA8 *Custom:* ",
      'NLdgs': "\uD83D\uDCDA *Library:* ",
      'iaUgI': " emojis\n",
      'FKJxC': "*Usage:* .areact <scope>\n",
      'nsHIz': "\u2022 off    \u2014 disabled\n",
      'PofSn': "\u2022 all    \u2014 everywhere\n",
      'zXDxn': "\u2022 groups \u2014 groups only\n",
      'BeDaS': "\u2022 dms    \u2014 DMs only\n",
      'BJZCS': "\u2022 custom \uD83E\uDE77\uD83D\uDE07 \u2014 set custom emojis\n",
      'wAbgA': function (_0x566485, _0xf08d23) {
        return _0x566485 === _0xf08d23;
      },
      'SXUZs': "custom",
      'QfyIH': "\u274C _Provide emojis! Example: .areact custom \uD83E\uDE77\uD83D\uDE07\uD83D\uDE0C_",
      'PgbBP': function (_0x3ca881, _0x45c2d9) {
        return _0x3ca881(_0x45c2d9);
      },
      'ZNYca': "\u274C _No valid emojis found!_",
      'XJbiX': "all",
      'OgoZs': function (_0x38ad23, _0x3bbd2a) {
        return _0x38ad23(_0x3bbd2a);
      },
      'ivNwp': function (_0x29b59e, _0x3b163d) {
        return _0x29b59e + _0x3b163d;
      },
      'XZlTW': function (_0x1fe088, _0x46a7de) {
        return _0x1fe088 + _0x46a7de;
      },
      'pBGgL': "\uD83C\uDFA8 *Custom set!*\n",
      'elafs': "_Auto react enabled with custom emojis_\n",
      'jFeqh': "\u274C *OFF* \u2014 Auto react disabled\n",
      'JxoKP': function (_0x472787, _0x2da77e) {
        return _0x472787 + _0x2da77e;
      },
      'ljqzZ': function (_0x7a6378, _0x1521fa) {
        return _0x7a6378 + _0x1521fa;
      },
      'UMauW': function (_0x538274, _0x35720a) {
        return _0x538274 + _0x35720a;
      },
      'DWBcy': "\u2705 *",
      'BFRkt': "* \u2014 Reacting in ",
      'ZGIxa': "_Using library emojis randomly_\n"
    },
    {
      reply: _0x395a84,
      args: _0xeded7b,
      isSudo: _0x1cbd9e
    } = _0x30e24c;
  if (!_0x1cbd9e) return _0x37915d["Jrdnb"](_0x395a84, _0x37915d["hmGkb"]);
  const _0x242e90 = _0xeded7b[0]?.["toLowerCase"]();
  if (!_0x242e90 || !VALID["includes"](_0x242e90)) {
    const _0x1c140d = config["autoReact"] ?? defaults["autoReact"] ?? _0x37915d["QeadC"],
      _0x516fe7 = config["autoReactCustom"] ?? defaults["autoReactCustom"] ?? [],
      _0xf73350 = _0x37915d["QTNho"](loadEmojis);
    return _0x37915d["Jrdnb"](_0x395a84, _0x37915d["GFIGi"](_0x37915d["FlURH"](_0x37915d["GFIGi"](_0x37915d["GFIGi"](_0x37915d["hroLz"](_0x37915d["FlURH"](_0x37915d["FlURH"](_0x37915d["wtEJe"](_0x37915d["cWCUT"](_0x37915d["cWCUT"](_0x37915d["nlLDp"](_0x37915d["pdcVN"](_0x37915d["nlLDp"](_0x37915d["vaVYP"], _0x37915d["hvhbH"]), _0x1c140d), '\x0a'), _0x516fe7["length"] ? _0x37915d["txXOK"](_0x37915d["ZMLya"](_0x37915d["FxfNM"], _0x516fe7["join"]('\x20')), '\x0a') : ''), _0x37915d["NLdgs"]), _0xf73350["length"]), _0x37915d["iaUgI"]), _0x37915d["FKJxC"]), _0x37915d["nsHIz"]), _0x37915d["PofSn"]), _0x37915d["zXDxn"]), _0x37915d["BeDaS"]), _0x37915d["BJZCS"]));
  }
  if (_0x37915d["wAbgA"](_0x242e90, _0x37915d["SXUZs"])) {
    const _0x5db2c7 = _0xeded7b["slice"](1)["join"]('\x20')["trim"]();
    if (!_0x5db2c7) return _0x37915d["Jrdnb"](_0x395a84, _0x37915d["QfyIH"]);
    const _0x8293ec = [...new Intl["Segmenter"]()["segment"](_0x5db2c7)],
      _0x17706b = _0x8293ec["map"](_0x4f40fb => _0x4f40fb["segment"]["trim"]())["filter"](_0x45da08 => _0x45da08["length"] > 0);
    if (!_0x17706b["length"]) return _0x37915d["PgbBP"](_0x395a84, _0x37915d["ZNYca"]);
    return config["autoReactCustom"] = _0x17706b, config["autoReact"] = _0x37915d["XJbiX"], _0x37915d["OgoZs"](_0x395a84, _0x37915d["nlLDp"](_0x37915d["ivNwp"](_0x37915d["ZMLya"](_0x37915d["XZlTW"](_0x37915d["vaVYP"], _0x37915d["pBGgL"]), _0x17706b["join"]('\x20')), '\x0a'), _0x37915d["elafs"]));
  }
  config["autoReact"] = _0x242e90;
  if (_0x37915d["wAbgA"](_0x242e90, _0x37915d["QeadC"])) config["autoReactCustom"] = [];
  await _0x37915d["Jrdnb"](_0x395a84, _0x37915d["hroLz"](_0x37915d["vaVYP"], _0x37915d["wAbgA"](_0x242e90, _0x37915d["QeadC"]) ? _0x37915d["jFeqh"] : _0x37915d["JxoKP"](_0x37915d["ljqzZ"](_0x37915d["GFIGi"](_0x37915d["UMauW"](_0x37915d["FlURH"](_0x37915d["DWBcy"], _0x242e90["toUpperCase"]()), _0x37915d["BFRkt"]), _0x242e90), '\x0a'), _0x37915d["ZGIxa"])));
};
