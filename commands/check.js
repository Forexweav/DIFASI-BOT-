const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x4b264d => {
  const _0x5aa509 = {
      'uLVFV': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'wZvUL': "\uD83D\uDD38 Calculating !\uD83D\uDD39",
      'FunMp': function (_0x12bac0, _0x23b5e1) {
        return _0x12bac0 - _0x23b5e1;
      },
      'GsyCl': function (_0x1eb280, _0x45ae86) {
        return _0x1eb280 + _0x45ae86;
      },
      'tvcEH': function (_0x46cfcc, _0x249077) {
        return _0x46cfcc + _0x249077;
      },
      'UNgdr': function (_0x31c796, _0x2ae6de) {
        return _0x31c796 + _0x2ae6de;
      },
      'YtQVr': function (_0xd410a3, _0x1a0b66) {
        return _0xd410a3 + _0x1a0b66;
      },
      'PoBkw': "\uD83D\uDD38 *",
      'uMTnb': "* \uD83D\uDD39\n\u26A1\uFE0F *Result Speed:* ",
      'WniJz': " ms"
    },
    {
      sock: _0x4a9659,
      jid: _0x335c1b,
      msg: _0x332f9e
    } = _0x4b264d,
    _0x183326 = config["botName"] || defaults["botName"] || _0x5aa509["uLVFV"],
    _0x3b6d9d = Date["now"](),
    _0x2a12a9 = await _0x4a9659["sendMessage"](_0x335c1b, {
      'text': _0x5aa509["wZvUL"]
    }, {
      'quoted': _0x332f9e
    }),
    _0x5d248a = _0x5aa509["FunMp"](Date["now"](), _0x3b6d9d);
  await _0x4a9659["sendMessage"](_0x335c1b, {
    'text': _0x5aa509["GsyCl"](_0x5aa509["tvcEH"](_0x5aa509["UNgdr"](_0x5aa509["YtQVr"](_0x5aa509["PoBkw"], _0x183326), _0x5aa509["uMTnb"]), _0x5d248a), _0x5aa509["WniJz"]),
    'edit': _0x2a12a9["key"]
  });
};
