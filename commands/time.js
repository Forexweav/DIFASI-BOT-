'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x2e5fa8) {
  const _0x1f6823 = {
    'qeRRM': function (_0xf496e3, _0x5301bf) {
      return _0xf496e3 === _0x5301bf;
    },
    'cqmff': "none",
    'bslZQ': function (_0x37a02a, _0x149d07) {
      return _0x37a02a == _0x149d07;
    }
  };
  return _0x1f6823["qeRRM"](_0x2e5fa8, _0x1f6823["cqmff"]) || _0x1f6823["qeRRM"](_0x2e5fa8, '') || _0x1f6823["bslZQ"](_0x2e5fa8, null) ? '' : _0x2e5fa8;
}
module["exports"] = async _0x36f47b => {
  const _0xad94cc = {
      'WZhrq': function (_0x4991f8, _0x41b68e) {
        return _0x4991f8(_0x41b68e);
      },
      'Kfppe': function (_0x39cb14, _0xb3999d) {
        return _0x39cb14 + _0xb3999d;
      },
      'PvEbW': function (_0x3d8186, _0xd7e9aa) {
        return _0x3d8186 + _0xd7e9aa;
      },
      'XhcVJ': function (_0x58723a, _0x108e8b) {
        return _0x58723a(_0x108e8b);
      },
      'xQgVx': function (_0x282727, _0x2aa783) {
        return _0x282727 + _0x2aa783;
      }
    },
    {
      args: _0x5e3b58,
      senderNum: _0x8aae5f,
      prefix: _0x158680,
      reply: _0x527a8e
    } = _0x36f47b,
    _0x24198c = _0xad94cc["WZhrq"](displayPrefix, _0x158680),
    _0x5dfb3f = _0x24198c + "timezones",
    _0x128bd8 = _0x24198c + "tzsearch";
  if (_0x5e3b58["length"]) {
    const _0x9045af = _0x5e3b58["join"]('\x20')["trim"](),
      _0xd9e83e = tzMgr["isValidTz"](_0x9045af) ? _0x9045af : tzMgr["suggest"](_0x9045af, 1)[0] || null;
    if (!_0xd9e83e) return _0xad94cc["WZhrq"](_0x527a8e, _0xad94cc["Kfppe"](_0xad94cc["PvEbW"]("\u274C Zone not found: *" + _0x9045af + "*\n\n", "\u2022 `" + _0x128bd8 + '\x20' + _0x9045af + "` \u2014 search\n"), "\u2022 `" + _0x5dfb3f + "` \u2014 full list"));
    return _0xad94cc["WZhrq"](_0x527a8e, _0xad94cc["PvEbW"](_0xad94cc["Kfppe"](_0xad94cc["Kfppe"]("\uD83D\uDD50 *" + _0xd9e83e + "*\n\n", "Time: *" + tzMgr["formatTime"](_0xd9e83e) + '*\x0a'), "Date: " + tzMgr["formatDate"](_0xd9e83e) + '\x0a'), "Offset: " + tzMgr["currentOffset"](_0xd9e83e)));
  }
  const _0x473a36 = tzMgr["getTzOrDefault"](_0x8aae5f);
  return _0xad94cc["XhcVJ"](_0x527a8e, _0xad94cc["xQgVx"](_0xad94cc["Kfppe"]("\uD83D\uDD50 *Your time*\n\n", '*' + tzMgr["formatTime"](_0x473a36) + '*\x0a'), '_' + _0x473a36 + "  (" + tzMgr["currentOffset"](_0x473a36) + ')_'));
};
