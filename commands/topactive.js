const {
    isActive,
    getTopActive,
    cleanNum
  } = require("../lib/activeHelper"),
  MEDALS = ['🥇', '🥈', '🥉', '🏅', "\uD83C\uDF96\uFE0F"];
module["exports"] = async _0x520cf2 => {
  const _0x2c4141 = {
      'IlYCX': function (_0x2b2f4a, _0x8277f0) {
        return _0x2b2f4a(_0x8277f0);
      },
      'HsqwD': function (_0x183c92, _0x16d97c) {
        return _0x183c92(_0x16d97c);
      },
      'EBgIT': "\u274C This command can only be used in groups!",
      'NNLmH': "\u23F8\uFE0F *Active counter is OFF*\nUse `.active on` to enable tracking first.",
      'wGqCC': function (_0x4a6768, _0x17c18b, _0x34f9e5) {
        return _0x4a6768(_0x17c18b, _0x34f9e5);
      },
      'lLuCJ': function (_0x12c4cb, _0x233232) {
        return _0x12c4cb === _0x233232;
      },
      'aPiPc': "\uD83D\uDCCA No data yet. Messages will be counted from now on!",
      'ThESu': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83C\uDFC6 *TOP ACTIVE MEMBERS*\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n"
    },
    {
      reply: _0x323bbd,
      jid: _0x5ad493,
      fromGroup: _0x93a76d
    } = _0x520cf2;
  if (!_0x93a76d) return _0x2c4141["HsqwD"](_0x323bbd, _0x2c4141["EBgIT"]);
  if (!_0x2c4141["IlYCX"](isActive, _0x5ad493)) return _0x2c4141["IlYCX"](_0x323bbd, _0x2c4141["NNLmH"]);
  const _0x4caa9d = _0x2c4141["wGqCC"](getTopActive, _0x5ad493, 5);
  if (_0x2c4141["lLuCJ"](_0x4caa9d["length"], 0)) return _0x2c4141["HsqwD"](_0x323bbd, _0x2c4141["aPiPc"]);
  let _0x460e06 = _0x2c4141["ThESu"];
  const _0x4b716e = [];
  _0x4caa9d["forEach"]((_0x9d0f24, _0x509245) => {
    const _0x3f479c = MEDALS[_0x509245] || '🏅',
      _0x53ef73 = _0x2c4141["IlYCX"](cleanNum, _0x9d0f24["num"]);
    _0x4b716e["push"](_0x9d0f24["jid"]), _0x460e06 += _0x3f479c + '\x20@' + _0x53ef73 + " \u2014 \uD83D\uDCAC" + _0x9d0f24["count"] + " msgs\n";
  }), await _0x2c4141["HsqwD"](_0x323bbd, {
    'text': _0x460e06,
    'mentions': _0x4b716e
  });
};
