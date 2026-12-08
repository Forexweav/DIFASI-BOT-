const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x26797b => {
  const _0x3f1621 = {
      'huXBp': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'HjcfU': "\uD83D\uDD38 Pong !\uD83D\uDD39",
      'SgaXL': function (_0x39c104, _0x17df70) {
        return _0x39c104 - _0x17df70;
      },
      'kAqUd': function (_0x35a80d, _0x270d75) {
        return _0x35a80d + _0x270d75;
      },
      'adTzz': function (_0x2a5b7a, _0xae6122) {
        return _0x2a5b7a + _0xae6122;
      },
      'IZEcQ': "\uD83D\uDD38 *",
      'IyDEY': "* \uD83D\uDD39\n\u26A1\uFE0F *Speed:* ",
      'ObGIY': " ms"
    },
    {
      sock: _0x5f5d5f,
      jid: _0x45dc81,
      msg: _0x50a2d2
    } = _0x26797b,
    _0x56bb4d = config["botName"] || defaults["botName"] || _0x3f1621["huXBp"],
    _0x4366e8 = Date["now"](),
    _0x2893fa = await _0x5f5d5f["sendMessage"](_0x45dc81, {
      'text': _0x3f1621["HjcfU"]
    }, {
      'quoted': _0x50a2d2
    }),
    _0x1217a9 = _0x3f1621["SgaXL"](Date["now"](), _0x4366e8);
  await _0x5f5d5f["sendMessage"](_0x45dc81, {
    'text': _0x3f1621["kAqUd"](_0x3f1621["kAqUd"](_0x3f1621["adTzz"](_0x3f1621["kAqUd"](_0x3f1621["IZEcQ"], _0x56bb4d), _0x3f1621["IyDEY"]), _0x1217a9), _0x3f1621["ObGIY"]),
    'edit': _0x2893fa["key"]
  });
};
