const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module["exports"] = async _0x45d410 => {
  const _0x268d1b = {
      'UNhsH': function (_0x51a53a, _0x3eb20a) {
        return _0x51a53a(_0x3eb20a);
      },
      'irYSU': "\u274C This command can only be used in groups!",
      'jMDmA': function (_0x2fda27, _0x4cc5fc, _0x231bee, _0x2f45fc) {
        return _0x2fda27(_0x4cc5fc, _0x231bee, _0x2f45fc);
      },
      'GQSMc': function (_0x42bf00, _0x270283) {
        return _0x42bf00 && _0x270283;
      },
      'LaIcv': function (_0x3e944a, _0x3a2195) {
        return _0x3e944a(_0x3a2195);
      },
      'bijlo': "\u274C Only admins can use this command!",
      'WJRAw': function (_0x27b594, _0x5ad999, _0xa3687a) {
        return _0x27b594(_0x5ad999, _0xa3687a);
      },
      'rtKYT': "\u274C I need to be an admin to get the invite link!",
      'AoweZ': function (_0x4c126a, _0x234213) {
        return _0x4c126a + _0x234213;
      },
      'SCzsp': "https://chat.whatsapp.com/",
      'FzIDv': function (_0x54ab7a, _0x19ed06) {
        return _0x54ab7a(_0x19ed06);
      },
      'xyvBr': function (_0x4e6d6f, _0x195a79) {
        return _0x4e6d6f + _0x195a79;
      },
      'JJmVl': function (_0x1a5981, _0x1ac5c8) {
        return _0x1a5981 + _0x1ac5c8;
      },
      'LbsDH': function (_0x484f0e, _0x2f34f5) {
        return _0x484f0e + _0x2f34f5;
      },
      'IYbSu': function (_0x4243b6, _0x2cc042) {
        return _0x4243b6 + _0x2cc042;
      },
      'cFYch': function (_0x2b81b3, _0x280a5e) {
        return _0x2b81b3 + _0x280a5e;
      },
      'FGWIi': "\uD83D\uDD17 *GROUP INVITE LINK*\n",
      'MzvPQ': "\uD83D\uDCDB *Group:* ",
      'hHWwm': "\uD83D\uDD17 ",
      'kgXEW': "\u26A0\uFE0F _Share carefully \u2014 anyone with this link can join!_\n",
      'pCrlM': function (_0xdd9ef8, _0x4a7e2b) {
        return _0xdd9ef8 + _0x4a7e2b;
      },
      'JKUyI': "\u274C Failed to get invite link: "
    },
    {
      reply: _0x314d80,
      sock: _0x7a644,
      jid: _0x2658ad,
      fromGroup: _0x245d67,
      sender: _0x3bb413,
      isSudo: _0x44e124
    } = _0x45d410;
  if (!_0x245d67) return _0x268d1b["UNhsH"](_0x314d80, _0x268d1b["irYSU"]);
  const _0x34d3ac = await _0x268d1b["jMDmA"](isSenderAdmin, _0x7a644, _0x2658ad, _0x3bb413);
  if (_0x268d1b["GQSMc"](!_0x44e124, !_0x34d3ac)) return _0x268d1b["LaIcv"](_0x314d80, _0x268d1b["bijlo"]);
  const _0x3014f6 = await _0x268d1b["WJRAw"](isBotAdmin, _0x7a644, _0x2658ad);
  if (!_0x3014f6) return _0x268d1b["UNhsH"](_0x314d80, _0x268d1b["rtKYT"]);
  try {
    const _0x239d58 = await _0x7a644["groupInviteCode"](_0x2658ad),
      _0x705058 = _0x268d1b["AoweZ"](_0x268d1b["SCzsp"], _0x239d58),
      _0x189f0c = await _0x7a644["groupMetadata"](_0x2658ad);
    await _0x268d1b["FzIDv"](_0x314d80, _0x268d1b["xyvBr"](_0x268d1b["JJmVl"](_0x268d1b["LbsDH"](_0x268d1b["AoweZ"](_0x268d1b["IYbSu"](_0x268d1b["IYbSu"](_0x268d1b["xyvBr"](_0x268d1b["cFYch"](_0x268d1b["FGWIi"], _0x268d1b["MzvPQ"]), _0x189f0c["subject"]), '\x0a'), _0x268d1b["hHWwm"]), _0x705058), '\x0a'), _0x268d1b["kgXEW"]), ''));
  } catch (_0x1eeec3) {
    await _0x268d1b["LaIcv"](_0x314d80, _0x268d1b["pCrlM"](_0x268d1b["JKUyI"], _0x1eeec3["message"]));
  }
};
