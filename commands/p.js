const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x213bd6 => {
  const _0x1b7ec5 = {
      'MKnsb': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'xBBAL': "\uD83D\uDD38 Pong !\uD83D\uDD39",
      'JmfMI': function (_0x253327, _0x3ea0db) {
        return _0x253327 - _0x3ea0db;
      },
      'XNitd': function (_0x5a6fc7, _0x1acefc) {
        return _0x5a6fc7 + _0x1acefc;
      },
      'fOcbU': function (_0x13593c, _0x1072a3) {
        return _0x13593c + _0x1072a3;
      },
      'zaPUj': "\uD83D\uDD38 *",
      'QLfNn': "* \uD83D\uDD39\n\u26A1\uFE0F *Speed:* ",
      'OukKM': " ms"
    },
    {
      sock: _0x501ed9,
      jid: _0x38b28e,
      msg: _0xa1e84
    } = _0x213bd6,
    _0x32de39 = config["botName"] || defaults["botName"] || _0x1b7ec5["MKnsb"],
    _0x18129e = Date["now"](),
    _0xc8465e = await _0x501ed9["sendMessage"](_0x38b28e, {
      'text': _0x1b7ec5["xBBAL"]
    }, {
      'quoted': _0xa1e84
    }),
    _0x45b513 = _0x1b7ec5["JmfMI"](Date["now"](), _0x18129e);
  await _0x501ed9["sendMessage"](_0x38b28e, {
    'text': _0x1b7ec5["XNitd"](_0x1b7ec5["XNitd"](_0x1b7ec5["fOcbU"](_0x1b7ec5["fOcbU"](_0x1b7ec5["zaPUj"], _0x32de39), _0x1b7ec5["QLfNn"]), _0x45b513), _0x1b7ec5["OukKM"]),
    'edit': _0xc8465e["key"]
  });
};
