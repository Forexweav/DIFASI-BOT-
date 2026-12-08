const apply = require("../lib/imageProcessor");
module["exports"] = async _0x4df1bd => {
  const _0x178f28 = {
      'nMJaz': function (_0x3dfa1d, _0xca1e59) {
        return _0x3dfa1d(_0xca1e59);
      },
      'tJThM': function (_0x5b6f4b, _0xf94bd) {
        return _0x5b6f4b(_0xf94bd);
      },
      'FPrTb': function (_0x3af520, _0x45c169) {
        return _0x3af520 < _0x45c169;
      },
      'noWXT': function (_0x5c5bf2, _0x87dbdc) {
        return _0x5c5bf2(_0x87dbdc);
      },
      'RhVJK': "\u274C Invalid dimensions.",
      'ETTmF': function (_0x3b421f, _0x47f388, _0x2c45a3) {
        return _0x3b421f(_0x47f388, _0x2c45a3);
      }
    },
    {
      args: _0x41e645,
      reply: _0x2dcd04,
      prefix: _0x54cea8,
      command: _0x5ebac6
    } = _0x4df1bd;
  if (!_0x41e645[0]) return _0x178f28["nMJaz"](_0x2dcd04, "Usage: " + _0x54cea8 + _0x5ebac6 + " <width> [height]");
  const _0x4d7be2 = _0x178f28["nMJaz"](parseInt, _0x41e645[0]),
    _0x5624d6 = _0x41e645[1] ? _0x178f28["tJThM"](parseInt, _0x41e645[1]) : _0x4d7be2;
  if (_0x178f28["nMJaz"](isNaN, _0x4d7be2) || _0x178f28["tJThM"](isNaN, _0x5624d6) || _0x178f28["FPrTb"](_0x4d7be2, 1) || _0x178f28["FPrTb"](_0x5624d6, 1)) return _0x178f28["noWXT"](_0x2dcd04, _0x178f28["RhVJK"]);
  await _0x178f28["ETTmF"](apply, _0x4df1bd, async _0x59e68c => _0x59e68c["resize"](_0x4d7be2, _0x5624d6, {
    'fit': "inside"
  }));
};
