const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
module["exports"] = async _0x161577 => {
  const _0x56d5fc = {
      'qZuHi': function (_0x5da2f7, _0x38003d) {
        return _0x5da2f7(_0x38003d);
      },
      'VLzFf': "\u274C This command can only be used in groups!",
      'wgtPG': function (_0x3f6183, _0x2d3e) {
        return _0x3f6183(_0x2d3e);
      },
      'XAUDJ': "\u274C Only owner and sudo users can use this command!",
      'rydUH': function (_0x31a990, _0x22c0f0, _0x5114ad) {
        return _0x31a990(_0x22c0f0, _0x5114ad);
      },
      'jxTIY': function (_0x243eeb, _0x272057) {
        return _0x243eeb + _0x272057;
      },
      'AIBAB': "\u2B07\uFE0F *DEMOTE*\n",
      'aAvHJ': "\u274C *I need to be an admin first!*\n",
      'qFBBL': "\u274C Mention or reply to someone!\n_Example: .demote @user_",
      'UqsUI': "unknown",
      'rKHbD': function (_0x12a001, _0x4074b3) {
        return _0x12a001 === _0x4074b3;
      },
      'urFdy': "\uD83D\uDE0C _I am not an Admin here_",
      'dXWsM': function (_0x3f5b17, _0xbd0cb0, _0xf4a020, _0x488ce9) {
        return _0x3f5b17(_0xbd0cb0, _0xf4a020, _0x488ce9);
      },
      'UxxHF': "\uD83D\uDE0C _@",
      'MUjZn': " is not even an admin!_",
      'Eqybl': "demote",
      'hZSyg': function (_0x6a584e, _0x47a830) {
        return _0x6a584e + _0x47a830;
      },
      'xFMZl': function (_0x3e723c, _0xd25f31) {
        return _0x3e723c + _0xd25f31;
      },
      'rAuUc': function (_0x123c91, _0x3685d8) {
        return _0x123c91 + _0x3685d8;
      },
      'uakfR': "\u2B07\uFE0F *DEMOTED*\n",
      'ryZDv': "\u2705 @",
      'qpniw': " has been demoted!\n",
      'mcnnZ': function (_0x26e4bf, _0x465b35) {
        return _0x26e4bf(_0x465b35);
      },
      'asvjr': function (_0x2498ae, _0x376a49) {
        return _0x2498ae + _0x376a49;
      },
      'utjVm': "\u274C Failed to demote: "
    },
    {
      reply: _0x3aab3d,
      sock: _0x11c7a6,
      jid: _0x507abc,
      fromGroup: _0x185354,
      sender: _0x370b67,
      mentions: _0x2d5ca3,
      quoted: _0x2a43ab,
      isSudo: _0x50daf7,
      botNumber: _0x1b733d
    } = _0x161577;
  if (!_0x185354) return _0x56d5fc["qZuHi"](_0x3aab3d, _0x56d5fc["VLzFf"]);
  if (!_0x50daf7) return _0x56d5fc["wgtPG"](_0x3aab3d, _0x56d5fc["XAUDJ"]);
  const _0x58ef1f = await _0x56d5fc["rydUH"](isBotAdmin, _0x11c7a6, _0x507abc);
  if (!_0x58ef1f) return _0x56d5fc["wgtPG"](_0x3aab3d, _0x56d5fc["jxTIY"](_0x56d5fc["jxTIY"](_0x56d5fc["AIBAB"], _0x56d5fc["aAvHJ"]), ''));
  let _0x138a74 = _0x2d5ca3?.[0] || null;
  if (!_0x138a74 && _0x2a43ab?.["sender"]) _0x138a74 = _0x2a43ab["sender"];
  if (!_0x138a74) return _0x56d5fc["qZuHi"](_0x3aab3d, _0x56d5fc["qFBBL"]);
  const _0x4f2daa = _0x1b733d || _0x11c7a6["user"]?.['id'] || _0x56d5fc["UqsUI"],
    _0x410400 = _0x56d5fc["qZuHi"](jidToNum, _0x138a74);
  if (_0x56d5fc["rKHbD"](_0x138a74, _0x4f2daa) || _0x56d5fc["rKHbD"](_0x410400, _0x56d5fc["wgtPG"](jidToNum, _0x4f2daa))) return _0x56d5fc["wgtPG"](_0x3aab3d, {
    'text': _0x56d5fc["urFdy"],
    'mentions': [_0x4f2daa]
  });
  const _0x25b7c6 = await _0x56d5fc["dXWsM"](isSenderAdmin, _0x11c7a6, _0x507abc, _0x138a74);
  if (!_0x25b7c6) return _0x56d5fc["wgtPG"](_0x3aab3d, {
    'text': _0x56d5fc["jxTIY"](_0x56d5fc["jxTIY"](_0x56d5fc["UxxHF"], _0x410400), _0x56d5fc["MUjZn"]),
    'mentions': [_0x138a74]
  });
  try {
    return await _0x11c7a6["groupParticipantsUpdate"](_0x507abc, [_0x138a74], _0x56d5fc["Eqybl"]), _0x56d5fc["wgtPG"](_0x3aab3d, {
      'text': _0x56d5fc["jxTIY"](_0x56d5fc["hZSyg"](_0x56d5fc["xFMZl"](_0x56d5fc["rAuUc"](_0x56d5fc["uakfR"], _0x56d5fc["ryZDv"]), _0x410400), _0x56d5fc["qpniw"]), ''),
      'mentions': [_0x138a74]
    });
  } catch (_0x61e2) {
    return _0x56d5fc["mcnnZ"](_0x3aab3d, _0x56d5fc["asvjr"](_0x56d5fc["utjVm"], _0x61e2["message"]));
  }
};
