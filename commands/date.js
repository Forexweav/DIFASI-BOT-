'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x3af034) {
  const _0x49da58 = {
    'ULxPy': function (_0x5ae834, _0x3cbec4) {
      return _0x5ae834 === _0x3cbec4;
    },
    'hRzrg': "none",
    'qiOEH': function (_0x3b77d6, _0x4f5f39) {
      return _0x3b77d6 === _0x4f5f39;
    },
    'gNCVE': function (_0x2297a1, _0x4b2048) {
      return _0x2297a1 == _0x4b2048;
    }
  };
  return _0x49da58["ULxPy"](_0x3af034, _0x49da58["hRzrg"]) || _0x49da58["qiOEH"](_0x3af034, '') || _0x49da58["gNCVE"](_0x3af034, null) ? '' : _0x3af034;
}
module["exports"] = async _0x3ebdd8 => {
  const _0x3d52ad = {
      'xoFSf': function (_0x267e7b, _0x13815f) {
        return _0x267e7b(_0x13815f);
      },
      'bPVrX': function (_0x9612b3, _0x13abb2) {
        return _0x9612b3 + _0x13abb2;
      }
    },
    {
      args: _0x5e47fd,
      senderNum: _0x51122b,
      prefix: _0x2ecb5a,
      reply: _0x92f5d0
    } = _0x3ebdd8,
    _0xb649b3 = _0x3d52ad["xoFSf"](displayPrefix, _0x2ecb5a),
    _0x45c05e = _0xb649b3 + "tzsearch",
    _0x205057 = _0xb649b3 + "timezones";
  if (_0x5e47fd["length"]) {
    const _0x5c10bf = _0x5e47fd["join"]('\x20')["trim"](),
      _0x1145c2 = tzMgr["isValidTz"](_0x5c10bf) ? _0x5c10bf : tzMgr["suggest"](_0x5c10bf, 1)[0] || null;
    if (!_0x1145c2) return _0x3d52ad["xoFSf"](_0x92f5d0, _0x3d52ad["bPVrX"](_0x3d52ad["bPVrX"]("\u274C Zone not found: *" + _0x5c10bf + "*\n\n", "\u2022 `" + _0x45c05e + '\x20' + _0x5c10bf + "` \u2014 search\n"), "\u2022 `" + _0x205057 + "` \u2014 full list"));
    return _0x3d52ad["xoFSf"](_0x92f5d0, "\uD83D\uDCC5 *" + _0x1145c2 + "*\n\n" + tzMgr["formatDate"](_0x1145c2));
  }
  const _0x21ba88 = tzMgr["getTzOrDefault"](_0x51122b);
  return _0x3d52ad["xoFSf"](_0x92f5d0, "\uD83D\uDCC5 *Today*\n\n" + tzMgr["formatDate"](_0x21ba88) + "\n\n_" + _0x21ba88 + '_');
};
