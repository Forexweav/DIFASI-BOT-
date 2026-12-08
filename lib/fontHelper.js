const FONT_MAPS = require("./fonts.json");
module["exports"] = async (_0x27b081, _0x27d251) => {
  const _0x3f5729 = {
      'EeBTf': function (_0xaaab0f, _0x1e1c0b) {
        return _0xaaab0f(_0x1e1c0b);
      },
      'oMImw': "The Quick Brown Fox Jumps Over The Lazy Dog 1234567890 Times",
      'qNSDx': function (_0x49a8a0, _0x3e7385) {
        return _0x49a8a0 === _0x3e7385;
      },
      'kSgAq': function (_0x1ca9ac, _0x48f89a, _0xdb51ce) {
        return _0x1ca9ac(_0x48f89a, _0xdb51ce);
      },
      'wPhNO': function (_0x2cdd67, _0x5892ea) {
        return _0x2cdd67 + _0x5892ea;
      }
    },
    {
      sock: _0x46d3cc,
      jid: _0x26da70,
      msg: _0x29a791,
      reply: _0x35732f,
      prefix: _0xcb2154,
      args: _0x4dc22f
    } = _0x27b081,
    _0x3ef1a2 = FONT_MAPS[_0x27d251];
  if (!_0x3ef1a2) return _0x3f5729["EeBTf"](_0x35732f, "\u274CError: Font *" + _0x27d251 + "* not found.");
  const _0x55e0b3 = _0x3f5729["oMImw"],
    _0x33b3d7 = (_0x9c94e1, _0x1169fa) => {
      return [..._0x9c94e1]["map"](_0x2f4fd7 => _0x1169fa[_0x2f4fd7] || _0x2f4fd7)["join"]('');
    };
  if (!_0x4dc22f["length"] || _0x3f5729["qNSDx"](_0x4dc22f["join"]('')["trim"](), '')) {
    const _0xead0d5 = _0x3f5729["kSgAq"](_0x33b3d7, _0x55e0b3, _0x3ef1a2);
    return await _0x46d3cc["sendMessage"](_0x26da70, {
      'text': _0x3f5729["wPhNO"](_0x3f5729["wPhNO"]("\uD83C\uDFA8 *" + _0x27d251["toUpperCase"]() + " Font*\n\n", "Usage: " + _0xcb2154 + _0x27d251 + " <text>\n\n"), "Sample:\n" + _0xead0d5),
      '__noFont': !![]
    }, {
      'quoted': _0x29a791
    });
  }
  const _0x2e3ab8 = _0x4dc22f["join"]('\x20'),
    _0x2172a5 = _0x3f5729["kSgAq"](_0x33b3d7, _0x2e3ab8, _0x3ef1a2);
  await _0x46d3cc["sendMessage"](_0x26da70, {
    'text': _0x2172a5,
    '__noFont': !![]
  }, {
    'quoted': _0x29a791
  });
};
