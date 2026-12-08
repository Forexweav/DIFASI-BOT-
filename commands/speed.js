const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x9ace45 => {
  const _0x2d5cdd = {
      'XpaZh': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'LNjAG': "\uD83D\uDD38 Checking !\uD83D\uDD39",
      'lwBuJ': function (_0x38a136, _0x3f8ce2) {
        return _0x38a136 - _0x3f8ce2;
      },
      'nIcYj': function (_0x217322, _0x4b95db) {
        return _0x217322 + _0x4b95db;
      },
      'NdSlj': function (_0x4f92c3, _0x3e63e9) {
        return _0x4f92c3 + _0x3e63e9;
      },
      'SVRUG': function (_0x5f4603, _0x21fd82) {
        return _0x5f4603 + _0x21fd82;
      },
      'sgKSZ': "\uD83D\uDD38 *",
      'dASUX': "* \uD83D\uDD39\n\u26A1\uFE0F *Latency:* ",
      'GlcWw': " ms"
    },
    {
      sock: _0x47e2d0,
      jid: _0x10bf96,
      msg: _0xd77004
    } = _0x9ace45,
    _0x1e7eb8 = config["botName"] || defaults["botName"] || _0x2d5cdd["XpaZh"],
    _0x4a2710 = Date["now"](),
    _0x19ce88 = await _0x47e2d0["sendMessage"](_0x10bf96, {
      'text': _0x2d5cdd["LNjAG"]
    }, {
      'quoted': _0xd77004
    }),
    _0x364665 = _0x2d5cdd["lwBuJ"](Date["now"](), _0x4a2710);
  await _0x47e2d0["sendMessage"](_0x10bf96, {
    'text': _0x2d5cdd["nIcYj"](_0x2d5cdd["nIcYj"](_0x2d5cdd["NdSlj"](_0x2d5cdd["SVRUG"](_0x2d5cdd["sgKSZ"], _0x1e7eb8), _0x2d5cdd["dASUX"]), _0x364665), _0x2d5cdd["GlcWw"]),
    'edit': _0x19ce88["key"]
  });
};
