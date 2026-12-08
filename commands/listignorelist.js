const {
  getIgnoreList
} = require("../lib/ignoreStore");
module["exports"] = async _0x488009 => {
  const _0x57e4ae = {
      'THLRO': function (_0x5f0f48, _0x28ab38) {
        return _0x5f0f48(_0x28ab38);
      },
      'aiBwx': "\u274C Owner/sudo only!",
      'YHpci': function (_0x2b0d4c) {
        return _0x2b0d4c();
      },
      'leHXw': function (_0x542157, _0xeacec0) {
        return _0x542157(_0xeacec0);
      },
      'HAmjl': function (_0xe8f78e, _0x3f9347) {
        return _0xe8f78e + _0x3f9347;
      },
      'pisle': function (_0x2d850f, _0x5cf419) {
        return _0x2d850f + _0x5cf419;
      },
      'OEZxQ': function (_0x13a2ab, _0x146967) {
        return _0x13a2ab + _0x146967;
      },
      'Ewiqy': function (_0x4102ee, _0x4b4dd6) {
        return _0x4102ee + _0x4b4dd6;
      },
      'uMKxa': function (_0x2cab99, _0x8133a5) {
        return _0x2cab99 + _0x8133a5;
      },
      'RkRcz': function (_0x3a34f5, _0x2ec12c) {
        return _0x3a34f5 + _0x2ec12c;
      },
      'qHpzO': function (_0x2d6cab, _0x2ebd82) {
        return _0x2d6cab + _0x2ebd82;
      }
    },
    {
      reply: _0x30ad26,
      isSudo: _0x53cde8
    } = _0x488009;
  if (!_0x53cde8) return _0x57e4ae["THLRO"](_0x30ad26, _0x57e4ae["aiBwx"]);
  const _0x347b97 = _0x57e4ae["YHpci"](getIgnoreList);
  if (!_0x347b97["length"]) return _0x57e4ae["leHXw"](_0x30ad26, _0x57e4ae["HAmjl"](_0x57e4ae["pisle"](_0x57e4ae["HAmjl"](_0x57e4ae["OEZxQ"](_0x57e4ae["Ewiqy"](_0x57e4ae["uMKxa"]('\x0a', "\uD83D\uDD0A *IGNORE LIST*\n"), '\x0a'), '\x0a'), "\u2705 No chats are ignored\n"), "\uD83E\uDD16 Bot is active everywhere\n"), ''));
  const _0xcb9fba = _0x347b97["map"]((_0x4faa6f, _0x53d913) => _0x53d913 + 1 + ". `" + _0x4faa6f + '`')["join"]('\x0a');
  await _0x57e4ae["THLRO"](_0x30ad26, _0x57e4ae["RkRcz"](_0x57e4ae["qHpzO"](_0x57e4ae["OEZxQ"](_0x57e4ae["OEZxQ"](_0x57e4ae["pisle"](_0x57e4ae["OEZxQ"]('\x0a', "\uD83D\uDD07 *IGNORE LIST (" + _0x347b97["length"] + ")*\n"), '\x0a'), '\x0a'), _0xcb9fba + '\x0a'), '\x0a'), "_Use .remignorelist <jid> or .clearignorelist_"));
};
