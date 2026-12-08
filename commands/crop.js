const apply = require("../lib/imageProcessor");
module["exports"] = async _0x496734 => {
  const _0x9788ec = {
      'WqDah': function (_0x1abae2, _0x520e2b) {
        return _0x1abae2(_0x520e2b);
      },
      'GjDAH': function (_0x2c9fea, _0x4855a0) {
        return _0x2c9fea(_0x4855a0);
      },
      'zXbCR': function (_0x3f3243, _0x455d83) {
        return _0x3f3243(_0x455d83);
      },
      'EBVWH': function (_0xe1362e, _0x17c0e3) {
        return _0xe1362e < _0x17c0e3;
      },
      'oiFJT': function (_0x1f6789, _0x20cb1d) {
        return _0x1f6789 < _0x20cb1d;
      },
      'bBGFm': "\u274C Invalid dimensions.",
      'ZyEQP': function (_0x44fb25, _0x45a2b7, _0xa4f5) {
        return _0x44fb25(_0x45a2b7, _0xa4f5);
      }
    },
    {
      args: _0x378e81,
      reply: _0x29860e,
      prefix: _0x4153ea,
      command: _0x2f455d
    } = _0x496734;
  if (!_0x378e81[0] || !_0x378e81[1]) return _0x9788ec["WqDah"](_0x29860e, "Usage: " + _0x4153ea + _0x2f455d + " <width> <height>");
  const _0x985124 = _0x9788ec["WqDah"](parseInt, _0x378e81[0]),
    _0x43d15e = _0x9788ec["GjDAH"](parseInt, _0x378e81[1]);
  if (_0x9788ec["WqDah"](isNaN, _0x985124) || _0x9788ec["zXbCR"](isNaN, _0x43d15e) || _0x9788ec["EBVWH"](_0x985124, 1) || _0x9788ec["oiFJT"](_0x43d15e, 1)) return _0x9788ec["GjDAH"](_0x29860e, _0x9788ec["bBGFm"]);
  await _0x9788ec["ZyEQP"](apply, _0x496734, async _0x4eef83 => _0x4eef83["resize"](_0x985124, _0x43d15e, {
    'fit': "cover"
  }));
};
