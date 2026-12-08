const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
module["exports"] = async _0x2b08d9 => {
  const _0x2a0aee = {
      'VFkUt': function (_0x100559, _0x3b2902) {
        return _0x100559(_0x3b2902);
      },
      'lYqHd': "\u274C This command can only be used in groups!",
      'FnzDF': "\u274C Only owner and sudo users can use this command!",
      'EplzT': function (_0x2c8903, _0x1e16f6, _0x3ebc57) {
        return _0x2c8903(_0x1e16f6, _0x3ebc57);
      },
      'vtlqO': "\u274C I need to be an admin first!",
      'eiCEE': function (_0x449046, _0x26bec1) {
        return _0x449046(_0x26bec1);
      },
      'cmljh': function (_0x1bd91b, _0x3065cc) {
        return _0x1bd91b + _0x3065cc;
      },
      'AIulu': "\u274C Mention or reply to someone!\n",
      'dRWKX': "_Example: .promote @user_",
      'gLSBH': "unknown",
      'fJQuj': function (_0x5708f4, _0x2278d2) {
        return _0x5708f4(_0x2278d2);
      },
      'OjvMy': function (_0x4c72c3, _0x50c7a7) {
        return _0x4c72c3 === _0x50c7a7;
      },
      'yUjyQ': function (_0x41eaae, _0x5635c2) {
        return _0x41eaae === _0x5635c2;
      },
      'lYxxO': function (_0x1c2706, _0x2d4046) {
        return _0x1c2706(_0x2d4046);
      },
      'gABuM': "\uD83D\uDE0C _I am already an Admin \uD83D\uDE0E_",
      'aRIke': function (_0x5eab85, _0x5a398f, _0x1984f4, _0x20caa3) {
        return _0x5eab85(_0x5a398f, _0x1984f4, _0x20caa3);
      },
      'YzXuX': function (_0x2a73ee, _0x3c4029) {
        return _0x2a73ee + _0x3c4029;
      },
      'uZbaB': "\uD83D\uDE0C _@",
      'LYztR': " is already an Admin \uD83D\uDE0E_",
      'cdFFm': "promote",
      'ntXEP': "\u2705 @",
      'qSFBg': " has been promoted successfully!",
      'xcHyh': function (_0x3ba7e0, _0xca483f) {
        return _0x3ba7e0(_0xca483f);
      },
      'OZXUh': "\u274C Failed to promote: "
    },
    {
      reply: _0x1fde7a,
      sock: _0xfafc28,
      jid: _0x36d7fe,
      fromGroup: _0x58b28a,
      mentions: _0x47d610,
      quoted: _0x59c590,
      isSudo: _0x22e2ad,
      botNumber: _0x424130
    } = _0x2b08d9;
  if (!_0x58b28a) return _0x2a0aee["VFkUt"](_0x1fde7a, _0x2a0aee["lYqHd"]);
  if (!_0x22e2ad) return _0x2a0aee["VFkUt"](_0x1fde7a, _0x2a0aee["FnzDF"]);
  const _0x3de543 = await _0x2a0aee["EplzT"](isBotAdmin, _0xfafc28, _0x36d7fe);
  if (!_0x3de543) return _0x2a0aee["VFkUt"](_0x1fde7a, _0x2a0aee["vtlqO"]);
  let _0x1336b3 = _0x47d610?.[0] || null;
  !_0x1336b3 && _0x59c590?.["sender"] && (_0x1336b3 = _0x59c590["sender"]);
  if (!_0x1336b3) return _0x2a0aee["eiCEE"](_0x1fde7a, _0x2a0aee["cmljh"](_0x2a0aee["AIulu"], _0x2a0aee["dRWKX"]));
  const _0x21f574 = _0x424130 || _0xfafc28["user"]?.['id'] || _0x2a0aee["gLSBH"],
    _0x22585e = _0x2a0aee["fJQuj"](jidToNum, _0x1336b3);
  if (_0x2a0aee["OjvMy"](_0x1336b3, _0x21f574) || _0x2a0aee["yUjyQ"](_0x22585e, _0x2a0aee["VFkUt"](jidToNum, _0x21f574))) return _0x2a0aee["lYxxO"](_0x1fde7a, {
    'text': _0x2a0aee["gABuM"],
    'mentions': [_0x21f574]
  });
  const _0x3bfaff = await _0x2a0aee["aRIke"](isSenderAdmin, _0xfafc28, _0x36d7fe, _0x1336b3);
  if (_0x3bfaff) return _0x2a0aee["VFkUt"](_0x1fde7a, {
    'text': _0x2a0aee["cmljh"](_0x2a0aee["YzXuX"](_0x2a0aee["uZbaB"], _0x22585e), _0x2a0aee["LYztR"]),
    'mentions': [_0x1336b3]
  });
  try {
    return await _0xfafc28["groupParticipantsUpdate"](_0x36d7fe, [_0x1336b3], _0x2a0aee["cdFFm"]), _0x2a0aee["eiCEE"](_0x1fde7a, {
      'text': _0x2a0aee["YzXuX"](_0x2a0aee["YzXuX"](_0x2a0aee["ntXEP"], _0x22585e), _0x2a0aee["qSFBg"]),
      'mentions': [_0x1336b3]
    });
  } catch (_0x341b3a) {
    return _0x2a0aee["xcHyh"](_0x1fde7a, _0x2a0aee["cmljh"](_0x2a0aee["OZXUh"], _0x341b3a["message"]));
  }
};
