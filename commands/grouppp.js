'use strict';

module["exports"] = async _0x436920 => {
  const _0x6215e = {
      'reUzM': "@g.us",
      'bTxIe': function (_0x100407, _0x35932b) {
        return _0x100407(_0x35932b);
      },
      'OVDIg': "\u274C This command can only be used in groups",
      'IBgjE': "image",
      'RmmLK': "\u274C This group does not have a profile picture set.",
      'uUKRH': "\uD83D\uDDBC\uFE0F *Group Icon*",
      'MUiwr': "[GROUPPP]",
      'RmLdS': function (_0x309914, _0x87c747) {
        return _0x309914(_0x87c747);
      },
      'wTNKp': "\u274C Failed to fetch group icon. It may not exist or the bot needs admin rights."
    },
    {
      sock: _0x12e586,
      msg: _0x523cac,
      jid: _0x30f1ec,
      fromGroup: _0x2d77e5,
      reply: _0x6f75c7
    } = _0x436920;
  if (!_0x2d77e5 && !_0x30f1ec["endsWith"](_0x6215e["reUzM"])) return _0x6215e["bTxIe"](_0x6f75c7, _0x6215e["OVDIg"]);
  try {
    const _0x3a2427 = await _0x12e586["profilePictureUrl"](_0x30f1ec, _0x6215e["IBgjE"]);
    if (!_0x3a2427) return _0x6215e["bTxIe"](_0x6f75c7, _0x6215e["RmmLK"]);
    await _0x12e586["sendMessage"](_0x30f1ec, {
      'image': {
        'url': _0x3a2427
      },
      'caption': _0x6215e["uUKRH"]
    }, {
      'quoted': _0x523cac
    });
  } catch (_0x2fbe89) {
    return console["error"](_0x6215e["MUiwr"], _0x2fbe89["message"]), _0x6215e["RmLdS"](_0x6f75c7, _0x6215e["wTNKp"]);
  }
};
