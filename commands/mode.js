const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x7fba29 => {
  const _0x4efbf6 = {
      'OnwKo': function (_0x56f030, _0x391003) {
        return _0x56f030(_0x391003);
      },
      'jpFzb': "\u274C *Access Denied:* Only Sudo/Owner can change bot modes.",
      'TRbqO': "public",
      'SPYcO': "private",
      'ukTOZ': "groups",
      'UhXsG': "inbox",
      'KPuEu': function (_0x59f9ee, _0xc4bc08) {
        return _0x59f9ee(_0xc4bc08);
      },
      'CXtBf': function (_0x1b93f1, _0xcc38fc) {
        return _0x1b93f1 + _0xcc38fc;
      },
      'VbMKm': function (_0x1b0359, _0x4e6eba) {
        return _0x1b0359 + _0x4e6eba;
      },
      'AxWOG': function (_0x14aefb, _0x16bdfa) {
        return _0x14aefb + _0x16bdfa;
      },
      'sWXuR': function (_0x6162d2, _0x10994c) {
        return _0x6162d2 + _0x10994c;
      },
      'yRauQ': function (_0x562808, _0x3318bc) {
        return _0x562808 + _0x3318bc;
      },
      'QXTbz': function (_0x5cb67a, _0x526fce) {
        return _0x5cb67a + _0x526fce;
      },
      'PfToi': function (_0x4d8e3e, _0x46b0f3) {
        return _0x4d8e3e + _0x46b0f3;
      },
      'uWYtI': function (_0x10a409, _0xc813b3) {
        return _0x10a409 + _0xc813b3;
      },
      'VeunV': function (_0x47af19, _0x3c2665) {
        return _0x47af19 + _0x3c2665;
      },
      'aAZaZ': "\u2699\uFE0F *MODE SWITCH*\n",
      'lawWC': "\uD83D\uDCE5 *",
      'wXdFC': " inbox*\n",
      'LdBge': "\uD83D\uDC65 *",
      'QHVqN': " groups*\n",
      'ufOCQ': "\uD83D\uDD13 *",
      'LYhzG': " public*\n",
      'mcBXV': "\uD83D\uDD12 *",
      'mAoUl': " private*\n",
      'TMWCH': "> Current Mode: *",
      'JGIzr': "Bot is now *Global*. Everyone can use commands.",
      'rGeim': "Bot is now *Personal*. Only Sudo/Owner can use commands.",
      'jCNwV': "Bot will now respond to *Groups only*.",
      'TviZv': "Bot will now respond to *DMs/Inbox only*.",
      'ibGji': function (_0xedef4a, _0x3e7854) {
        return _0xedef4a + _0x3e7854;
      },
      'QMzoG': function (_0x25e1a3, _0x3af9c9) {
        return _0x25e1a3 + _0x3af9c9;
      },
      'lPeYp': function (_0x191888, _0xd48bab) {
        return _0x191888 + _0xd48bab;
      },
      'pbksg': function (_0x18c12f, _0x437b9f) {
        return _0x18c12f + _0x437b9f;
      },
      'dVyrj': " *MODE UPDATED*\n",
      'cSTUA': "\uD83C\uDFF7\uFE0F *New Status:* ",
      'TSTcK': "> *_\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 is on fire \uD83D\uDD25_*"
    },
    {
      reply: _0x27ff6c,
      isSudo: _0x730f70,
      args: _0x45db3b,
      prefix: _0x3cf801,
      command: _0xf90875
    } = _0x7fba29;
  if (!_0x730f70) return _0x4efbf6["OnwKo"](_0x27ff6c, _0x4efbf6["jpFzb"]);
  const _0x1a7e54 = _0x45db3b[0]?.["toLowerCase"]();
  if (!_0x1a7e54 || ![_0x4efbf6["TRbqO"], _0x4efbf6["SPYcO"], _0x4efbf6["ukTOZ"], _0x4efbf6["UhXsG"]]["includes"](_0x1a7e54)) return _0x4efbf6["KPuEu"](_0x27ff6c, _0x4efbf6["CXtBf"](_0x4efbf6["VbMKm"](_0x4efbf6["AxWOG"](_0x4efbf6["VbMKm"](_0x4efbf6["CXtBf"](_0x4efbf6["sWXuR"](_0x4efbf6["CXtBf"](_0x4efbf6["sWXuR"](_0x4efbf6["CXtBf"](_0x4efbf6["yRauQ"](_0x4efbf6["sWXuR"](_0x4efbf6["QXTbz"](_0x4efbf6["QXTbz"](_0x4efbf6["yRauQ"](_0x4efbf6["PfToi"](_0x4efbf6["yRauQ"](_0x4efbf6["PfToi"](_0x4efbf6["uWYtI"](_0x4efbf6["VeunV"](_0x4efbf6["aAZaZ"], _0x4efbf6["lawWC"]), _0x3cf801), _0xf90875), _0x4efbf6["wXdFC"]), _0x4efbf6["LdBge"]), _0x3cf801), _0xf90875), _0x4efbf6["QHVqN"]), _0x4efbf6["ufOCQ"]), _0x3cf801), _0xf90875), _0x4efbf6["LYhzG"]), _0x4efbf6["mcBXV"]), _0x3cf801), _0xf90875), _0x4efbf6["mAoUl"]), _0x4efbf6["TMWCH"]), config["mode"] || defaults["mode"] || _0x4efbf6["TRbqO"]), '*'));
  config["mode"] = _0x1a7e54;
  let _0x424a62 = '⚙️',
    _0x3c35ae = '';
  switch (_0x1a7e54) {
    case _0x4efbf6["TRbqO"]:
      _0x424a62 = '🔓', _0x3c35ae = _0x4efbf6["JGIzr"];
      break;
    case _0x4efbf6["SPYcO"]:
      _0x424a62 = '🔒', _0x3c35ae = _0x4efbf6["rGeim"];
      break;
    case _0x4efbf6["ukTOZ"]:
      _0x424a62 = '👥', _0x3c35ae = _0x4efbf6["jCNwV"];
      break;
    case _0x4efbf6["UhXsG"]:
      _0x424a62 = '📥', _0x3c35ae = _0x4efbf6["TviZv"];
      break;
  }
  await _0x4efbf6["KPuEu"](_0x27ff6c, _0x4efbf6["QXTbz"](_0x4efbf6["ibGji"](_0x4efbf6["QMzoG"](_0x4efbf6["yRauQ"](_0x4efbf6["VbMKm"](_0x4efbf6["lPeYp"](_0x4efbf6["VbMKm"](_0x4efbf6["uWYtI"](_0x4efbf6["pbksg"]('', _0x424a62), _0x4efbf6["dVyrj"]), _0x4efbf6["cSTUA"]), _0x1a7e54["toUpperCase"]()), '\x0a'), '✨\x20'), _0x3c35ae), '\x0a'), _0x4efbf6["TSTcK"]));
};
