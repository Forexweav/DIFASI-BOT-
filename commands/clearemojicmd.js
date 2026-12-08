'use strict';

const {
  loadDb,
  saveDb
} = require("../lib/emojiCommand");
module["exports"] = async _0x8ead7a => {
  const _0x86bcb3 = {
      'NHeFz': function (_0x25685a, _0xdd875c) {
        return _0x25685a(_0xdd875c);
      },
      'hJLMn': "\u274C Only owner/sudo!",
      'voxiU': function (_0x2afde7) {
        return _0x2afde7();
      },
      'nxnTz': "\uD83D\uDCED Nothing to clear!",
      'vVLxh': function (_0x5567a0, _0x67fd11) {
        return _0x5567a0(_0x67fd11);
      },
      'qAQkI': function (_0xdef47d, _0x43876c) {
        return _0xdef47d(_0x43876c);
      }
    },
    {
      reply: _0x32234d,
      isSudo: _0xc316c4
    } = _0x8ead7a;
  if (!_0xc316c4) return _0x86bcb3["NHeFz"](_0x32234d, _0x86bcb3["hJLMn"]);
  const _0x47402e = _0x86bcb3["voxiU"](loadDb),
    _0x40d80a = Object["keys"](_0x47402e)["length"];
  if (!_0x40d80a) return _0x86bcb3["NHeFz"](_0x32234d, _0x86bcb3["nxnTz"]);
  for (const _0x5dcbd6 of Object["keys"](_0x47402e)) delete _0x47402e[_0x5dcbd6];
  return _0x86bcb3["vVLxh"](saveDb, _0x47402e), _0x86bcb3["qAQkI"](_0x32234d, "\u2705 Cleared *" + _0x40d80a + "* emoji command(s)!");
};
