const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module["exports"] = async _0x56914b => {
  const _0x33d6ca = {
      'HQdaI': function (_0x147916, _0x5d63ff) {
        return _0x147916(_0x5d63ff);
      },
      'nGycp': "\u274C This command can only be used in groups!",
      'VJypo': "\u274C Only sudo/owner can use this command!",
      'vYagc': function (_0x1b8d12, _0x304758, _0x58b890) {
        return _0x1b8d12(_0x304758, _0x58b890);
      },
      'ZszDH': "\u274C I need to be an admin first!",
      'NSMAx': function (_0x26cf94, _0x429e07) {
        return _0x26cf94 === _0x429e07;
      },
      'iLuxl': "admin",
      'VKuXw': "superadmin",
      'Jtvgy': function (_0x117551, _0x4b7bc6) {
        return _0x117551 === _0x4b7bc6;
      },
      'JcKbV': function (_0x1a4037, _0x59c7ce) {
        return _0x1a4037(_0x59c7ce);
      },
      'qPreE': "\u2705 Everyone is already an admin.",
      'VRtHP': "promote",
      'fbdFw': function (_0x5e1c1b, _0x3ce276) {
        return _0x5e1c1b(_0x3ce276);
      },
      'YGUjZ': function (_0x3a0c04, _0x14153e) {
        return _0x3a0c04 + _0x14153e;
      },
      'FbFgO': "\u274C Failed to promote all: "
    },
    {
      sock: _0x42c9d9,
      jid: _0x4958db,
      fromGroup: _0x31be08,
      isSudo: _0x54d15f,
      reply: _0x2e8a07
    } = _0x56914b;
  if (!_0x31be08) return _0x33d6ca["HQdaI"](_0x2e8a07, _0x33d6ca["nGycp"]);
  if (!_0x54d15f) return _0x33d6ca["HQdaI"](_0x2e8a07, _0x33d6ca["VJypo"]);
  const _0x448570 = await _0x33d6ca["vYagc"](isBotAdmin, _0x42c9d9, _0x4958db);
  if (!_0x448570) return _0x33d6ca["HQdaI"](_0x2e8a07, _0x33d6ca["ZszDH"]);
  try {
    const _0x586836 = await _0x42c9d9["groupMetadata"](_0x4958db),
      _0x5cf1cf = _0x586836["participants"];
    let _0x1ac931 = [];
    for (let _0x4e2736 of _0x5cf1cf) {
      const _0x3fde25 = _0x33d6ca["NSMAx"](_0x4e2736["admin"], _0x33d6ca["iLuxl"]) || _0x33d6ca["NSMAx"](_0x4e2736["admin"], _0x33d6ca["VKuXw"]);
      !_0x3fde25 && _0x1ac931["push"](_0x4e2736['id']);
    }
    if (_0x33d6ca["Jtvgy"](_0x1ac931["length"], 0)) return _0x33d6ca["JcKbV"](_0x2e8a07, _0x33d6ca["qPreE"]);
    await _0x42c9d9["groupParticipantsUpdate"](_0x4958db, _0x1ac931, _0x33d6ca["VRtHP"]), await _0x33d6ca["JcKbV"](_0x2e8a07, "\u2705 Successfully promoted *" + _0x1ac931["length"] + "* members.");
  } catch (_0x162abb) {
    await _0x33d6ca["fbdFw"](_0x2e8a07, _0x33d6ca["YGUjZ"](_0x33d6ca["FbFgO"], _0x162abb["message"]));
  }
};
