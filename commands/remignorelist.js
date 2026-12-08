const {
  getIgnoreList,
  removeIgnore
} = require("../lib/ignoreStore");
module["exports"] = async _0xa09783 => {
  const _0x5bb032 = {
      'Ulokf': function (_0x84cf86, _0x1bdded) {
        return _0x84cf86(_0x1bdded);
      },
      'FFjdG': "\u274C Owner/sudo only!",
      'OzePS': function (_0x1ac7da) {
        return _0x1ac7da();
      },
      'aeSPy': function (_0x4d0bdc, _0x54112e) {
        return _0x4d0bdc(_0x54112e);
      },
      'UCSxZ': "\u274C Failed to remove from ignore list.",
      'cnalo': function (_0xbe7f0b, _0x17b9af) {
        return _0xbe7f0b(_0x17b9af);
      },
      'pwaKq': function (_0x2586a6, _0x3b46f6) {
        return _0x2586a6 + _0x3b46f6;
      }
    },
    {
      reply: _0x47e927,
      jid: _0x5247df,
      isSudo: _0x4528f4,
      args: _0x2a6692
    } = _0xa09783;
  if (!_0x4528f4) return _0x5bb032["Ulokf"](_0x47e927, _0x5bb032["FFjdG"]);
  const _0x1d62fb = _0x2a6692[0] || _0x5247df;
  if (!_0x5bb032["OzePS"](getIgnoreList)["includes"](_0x1d62fb)) return _0x5bb032["Ulokf"](_0x47e927, "\u26A0\uFE0F _" + _0x1d62fb + " is not in the ignore list!_");
  const _0x13fed4 = _0x5bb032["Ulokf"](removeIgnore, _0x1d62fb);
  if (!_0x13fed4) return _0x5bb032["aeSPy"](_0x47e927, _0x5bb032["UCSxZ"]);
  await _0x5bb032["cnalo"](_0x47e927, _0x5bb032["pwaKq"]("\u2705 *" + _0x1d62fb + "* removed from ignore list\n", " \uD83E\uDD16 Bot is active here again!\n"));
};
