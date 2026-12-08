const {
    resolveTarget
  } = require("../lib/resolveTarget"),
  {
    remGSudo
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x18236d => {
  const _0x150e9c = {
      'DHPMV': function (_0x6760ca, _0xc7e491) {
        return _0x6760ca && _0xc7e491;
      },
      'aShUD': "\u274C *Owner and sudo only*",
      'NzzTh': function (_0x5674bb, _0x8fdd4a, _0x55718c, _0x5ab65d, _0x5f4bdf, _0x1b4c65) {
        return _0x5674bb(_0x8fdd4a, _0x55718c, _0x5ab65d, _0x5f4bdf, _0x1b4c65);
      },
      'xWgxe': "\u274C *No target!* Tag or reply to a user.",
      'FCoul': function (_0x1d00b6, _0x533ba3) {
        return _0x1d00b6 + _0x533ba3;
      },
      'fyoVT': "@s.whatsapp.net",
      'QAobb': function (_0x564652, _0x4ee298) {
        return _0x564652 === _0x4ee298;
      },
      'HMDsh': "\u274C *Cannot remove dev*",
      'VXxWG': function (_0x1cfd63, _0x3a0bd1) {
        return _0x1cfd63(_0x3a0bd1);
      }
    },
    {
      sock: _0x4d9147,
      jid: _0x35c4cc,
      args: _0x10830d,
      quoted: _0xe81776,
      msg: _0x2247af,
      isOwner: _0x3e29d4,
      isSudo: _0x30126a
    } = _0x18236d;
  if (_0x150e9c["DHPMV"](!_0x3e29d4, !_0x30126a)) return _0x4d9147["sendMessage"](_0x35c4cc, {
    'text': _0x150e9c["aShUD"]
  }, {
    'quoted': _0x2247af
  });
  const _0x2c2eb6 = await _0x150e9c["NzzTh"](resolveTarget, _0x10830d, _0xe81776, _0x2247af, _0x4d9147, _0x35c4cc);
  if (!_0x2c2eb6["num"]) return _0x4d9147["sendMessage"](_0x35c4cc, {
    'text': _0x150e9c["xWgxe"]
  }, {
    'quoted': _0x2247af
  });
  const _0x4c1e26 = _0x2c2eb6["num"],
    _0xba2dc8 = _0x2c2eb6["displayJid"] || _0x150e9c["FCoul"](_0x4c1e26, _0x150e9c["fyoVT"]);
  if (_0x150e9c["QAobb"](_0x4c1e26, DEV)) return _0x4d9147["sendMessage"](_0x35c4cc, {
    'text': _0x150e9c["HMDsh"]
  }, {
    'quoted': _0x2247af
  });
  const _0x72aa51 = _0x150e9c["VXxWG"](remGSudo, _0x4c1e26);
  if (!_0x72aa51) return _0x4d9147["sendMessage"](_0x35c4cc, {
    'text': "\u26A0\uFE0F @" + _0x4c1e26 + " not in group sudo",
    'mentions': [_0xba2dc8]
  }, {
    'quoted': _0x2247af
  });
  return _0x4d9147["sendMessage"](_0x35c4cc, {
    'text': "\u2705 @" + _0x4c1e26 + " removed from group sudo",
    'mentions': [_0xba2dc8]
  }, {
    'quoted': _0x2247af
  });
};
