const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x28c83b => {
  const _0x993693 = {
      'NKSYI': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'scLxP': "\uD83D\uDD38 checking !\uD83D\uDD39",
      'vMoAa': function (_0x53bfd6, _0x39e7c6) {
        return _0x53bfd6 - _0x39e7c6;
      },
      'TEUWw': function (_0x11f5f6, _0x25efbb) {
        return _0x11f5f6 + _0x25efbb;
      },
      'ZtNKx': function (_0x45c7c9, _0x329049) {
        return _0x45c7c9 + _0x329049;
      },
      'RNxax': function (_0x21a021, _0x5686ff) {
        return _0x21a021 + _0x5686ff;
      },
      'gpOQe': "\uD83D\uDD38 *",
      'NkZCm': "* \uD83D\uDD39\n\u26A1\uFE0F *Bot Speed:* ",
      'oqcDa': " ms"
    },
    {
      sock: _0x52fca5,
      jid: _0x4e0f7b,
      msg: _0x54da32
    } = _0x28c83b,
    _0x385187 = config["botName"] || defaults["botName"] || _0x993693["NKSYI"],
    _0x3107ce = Date["now"](),
    _0x136c87 = await _0x52fca5["sendMessage"](_0x4e0f7b, {
      'text': _0x993693["scLxP"]
    }, {
      'quoted': _0x54da32
    }),
    _0x19da21 = _0x993693["vMoAa"](Date["now"](), _0x3107ce);
  await _0x52fca5["sendMessage"](_0x4e0f7b, {
    'text': _0x993693["TEUWw"](_0x993693["TEUWw"](_0x993693["ZtNKx"](_0x993693["RNxax"](_0x993693["gpOQe"], _0x385187), _0x993693["NkZCm"]), _0x19da21), _0x993693["oqcDa"]),
    'edit': _0x136c87["key"]
  });
};
