const {
  readData,
  randItem,
  jidToNum
} = require("../lib/utils");
module["exports"] = async _0x2c7975 => {
  const _0x120466 = {
      'DBJoh': function (_0xb82cd0, _0x3f85bb) {
        return _0xb82cd0(_0x3f85bb);
      },
      'mUHqh': "\u274C Please mention or reply to someone to compliment!\n_Example: .compliment @user_",
      'COPVx': function (_0x57590a, _0x36a789) {
        return _0x57590a(_0x36a789);
      },
      'BKPGt': "compliments.json",
      'ciXbQ': function (_0x277de2, _0x5343dc) {
        return _0x277de2(_0x5343dc);
      },
      'btTEY': "\u274C No compliments found!",
      'zGuSn': function (_0x3c2b1b, _0x4ddba8) {
        return _0x3c2b1b(_0x4ddba8);
      },
      'nxHnW': function (_0x49fc1e, _0x1b4efb) {
        return _0x49fc1e(_0x1b4efb);
      },
      'Tenhy': function (_0x3b2716, _0x364b85) {
        return _0x3b2716 + _0x364b85;
      },
      'EOlWe': function (_0x2b68e0, _0x3ad516) {
        return _0x2b68e0 + _0x3ad516;
      },
      'mlPWZ': function (_0x2fafac, _0x991097) {
        return _0x2fafac + _0x991097;
      },
      'giILh': function (_0x467645, _0x22886a) {
        return _0x467645 + _0x22886a;
      },
      'wGjQd': function (_0x4e916a, _0x3d32d7) {
        return _0x4e916a + _0x3d32d7;
      },
      'wpSfZ': "\uD83D\uDC99 *COMPLIMENT*\n",
      'XUNEL': " says to @"
    },
    {
      reply: _0x867466,
      mentions: _0x14beb8,
      quoted: _0x1a541b,
      sender: _0x354c14
    } = _0x2c7975;
  let _0x4970c4 = _0x14beb8?.[0] || null;
  if (!_0x4970c4 && _0x1a541b?.["sender"]) _0x4970c4 = _0x1a541b["sender"];
  if (!_0x4970c4) return _0x120466["DBJoh"](_0x867466, _0x120466["mUHqh"]);
  const _0x496460 = _0x120466["COPVx"](readData, _0x120466["BKPGt"]);
  if (!_0x496460["length"]) return _0x120466["ciXbQ"](_0x867466, _0x120466["btTEY"]);
  const _0x48bd90 = _0x120466["zGuSn"](randItem, _0x496460),
    _0x3188fe = _0x120466["nxHnW"](jidToNum, _0x4970c4),
    _0x14801d = _0x120466["zGuSn"](jidToNum, _0x354c14);
  await _0x120466["DBJoh"](_0x867466, {
    'text': _0x120466["Tenhy"](_0x120466["EOlWe"](_0x120466["mlPWZ"](_0x120466["EOlWe"](_0x120466["mlPWZ"](_0x120466["giILh"](_0x120466["wGjQd"](_0x120466["Tenhy"](_0x120466["mlPWZ"](_0x120466["wpSfZ"], '@'), _0x14801d), _0x120466["XUNEL"]), _0x3188fe), ':\x0a'), '_'), _0x48bd90), '_\x0a'), ''),
    'mentions': [_0x4970c4, _0x354c14]
  });
};
