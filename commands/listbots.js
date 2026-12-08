module["exports"] = async _0x21e572 => {
  const _0x1c198c = {
      'kTKSt': function (_0x460a75, _0x46e720) {
        return _0x460a75(_0x46e720);
      },
      'tsCal': "\u274C Command Restricted To Master bot only.",
      'KoWfB': "\u274C Command Restricted To Master owner only.",
      'iKbOQ': function (_0x3dc2ca, _0x4ad420) {
        return _0x3dc2ca(_0x4ad420);
      },
      'UVOaR': "\u26A0\uFE0FNo sub-bots connected Yet\uD83D\uDE07.",
      'XEuKQ': function (_0x2dd3e8, _0x4c6c5d) {
        return _0x2dd3e8(_0x4c6c5d);
      }
    },
    {
      reply: _0x3743c6,
      isMaster: _0x3fe012,
      isOwner: _0x5d0e96,
      manager: _0x524e51
    } = _0x21e572;
  if (!_0x3fe012) return _0x1c198c["kTKSt"](_0x3743c6, _0x1c198c["tsCal"]);
  if (!_0x5d0e96) return _0x1c198c["kTKSt"](_0x3743c6, _0x1c198c["KoWfB"]);
  const _0x38b518 = _0x524e51["listBots"]();
  if (!_0x38b518["length"]) return _0x1c198c["iKbOQ"](_0x3743c6, _0x1c198c["UVOaR"]);
  const _0x4f7b1b = await Promise["all"](_0x38b518["map"](async _0xc8a1bf => {
    const _0xc092d7 = _0x524e51["bots"]["get"](_0xc8a1bf),
      _0x15b3a8 = _0xc092d7?.["config"]?.["ownerNumber"] || '?';
    return '•\x20' + _0xc8a1bf + " \u2014 +" + _0x15b3a8;
  }));
  return _0x1c198c["XEuKQ"](_0x3743c6, _0x4f7b1b["join"]('\x0a'));
};
