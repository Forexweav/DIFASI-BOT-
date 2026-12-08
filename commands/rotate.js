const apply = require("../lib/imageProcessor");
module["exports"] = async _0x566604 => {
  const _0x32b8cf = {
      'nfDMa': function (_0x2f5675, _0x4a6704) {
        return _0x2f5675(_0x4a6704);
      },
      'uUnMv': function (_0x52d9a2, _0x1c3418) {
        return _0x52d9a2(_0x1c3418);
      },
      'KLDeR': function (_0x19a59d, _0x1a3b13, _0x36df23) {
        return _0x19a59d(_0x1a3b13, _0x36df23);
      }
    },
    {
      args: _0x225850,
      reply: _0xd879c8,
      prefix: _0x41b19d,
      command: _0x58e852
    } = _0x566604,
    _0x3d0052 = _0x32b8cf["nfDMa"](parseInt, _0x225850[0]);
  if (_0x32b8cf["uUnMv"](isNaN, _0x3d0052)) return _0x32b8cf["uUnMv"](_0xd879c8, "Usage: " + _0x41b19d + _0x58e852 + " <degrees> (e.g. 90)");
  await _0x32b8cf["KLDeR"](apply, _0x566604, async _0x11da45 => _0x11da45["rotate"](_0x3d0052));
};
