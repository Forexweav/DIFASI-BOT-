const {
  setBlacklistAction,
  getStatus,
  VALID_ACTIONS
} = require("../lib/anticallhelper");
module["exports"] = async _0x4397af => {
  const _0x56689d = {
      'UEJgy': function (_0x5f3334, _0x56cebc) {
        return _0x5f3334(_0x56cebc);
      },
      'wNStV': "\u274C *ACCESS DENIED*",
      'cLNGW': function (_0x1b38a8) {
        return _0x1b38a8();
      },
      'EhmZE': function (_0x372b82, _0x36826d) {
        return _0x372b82 + _0x36826d;
      },
      'GiKtn': function (_0x1a661e, _0x66b392) {
        return _0x1a661e + _0x66b392;
      },
      'vRPxK': function (_0x37e83e, _0x3549ae) {
        return _0x37e83e + _0x3549ae;
      },
      'jmIZj': function (_0x16854f, _0x488076) {
        return _0x16854f + _0x488076;
      },
      'lTdJQ': "\u26AB *BLACKLIST ACTION*\n",
      'jQUVF': "Choose one:\n",
      'sfPux': "*.anticall blacklistmode msg* \u2014 reject + message\n",
      'sObvK': "*.anticall blacklistmode decline* \u2014 silent reject\n",
      'KDFZz': "*.anticall blacklistmode block* \u2014 reject + block",
      'mbbap': function (_0x1d7d3e, _0x3c8839) {
        return _0x1d7d3e(_0x3c8839);
      },
      'qbAgk': "\u274C Failed to save.",
      'OZeUu': function (_0x156764, _0x54a72d) {
        return _0x156764(_0x54a72d);
      }
    },
    {
      reply: _0x56ab49,
      args: _0x3f0da7,
      isSudo: _0x26781d
    } = _0x4397af;
  if (!_0x26781d) return _0x56689d["UEJgy"](_0x56ab49, _0x56689d["wNStV"]);
  const _0x4750e6 = (_0x3f0da7[0] || '')["toLowerCase"]();
  if (!_0x4750e6) {
    const _0xe5f544 = _0x56689d["cLNGW"](getStatus);
    return _0x56689d["UEJgy"](_0x56ab49, _0x56689d["EhmZE"](_0x56689d["EhmZE"](_0x56689d["GiKtn"](_0x56689d["vRPxK"](_0x56689d["jmIZj"](_0x56689d["lTdJQ"], "Current: *" + _0xe5f544["blacklistAction"] + "*\n\n"), _0x56689d["jQUVF"]), _0x56689d["sfPux"]), _0x56689d["sObvK"]), _0x56689d["KDFZz"]));
  }
  if (!VALID_ACTIONS["includes"](_0x4750e6)) return _0x56689d["UEJgy"](_0x56ab49, "\u274C Invalid. Choose from: " + VALID_ACTIONS["join"](',\x20'));
  const _0x38eb8c = _0x56689d["UEJgy"](setBlacklistAction, _0x4750e6);
  if (!_0x38eb8c) return _0x56689d["mbbap"](_0x56ab49, _0x56689d["qbAgk"]);
  return _0x56689d["OZeUu"](_0x56ab49, "\u2705 Blacklist action \u2192 *" + _0x4750e6["toUpperCase"]() + '*');
};
