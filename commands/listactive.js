const {
  isActive,
  getAllParticipantsRanked,
  cleanNum
} = require("../lib/activeHelper");
module["exports"] = async _0x598d23 => {
  const _0x350216 = {
      'pAnKz': function (_0x1e84d8, _0x2eb641) {
        return _0x1e84d8 + _0x2eb641;
      },
      'lYfrT': function (_0x3575b8, _0x25e1fb) {
        return _0x3575b8(_0x25e1fb);
      },
      'fWwnx': function (_0x71fdfe, _0xf69dcd) {
        return _0x71fdfe(_0xf69dcd);
      },
      'QFCLk': "\u274C This command can only be used in groups!",
      'pSGoL': function (_0x18f045, _0x4528e8) {
        return _0x18f045(_0x4528e8);
      },
      'tLBHW': "\u23F8\uFE0F *Active counter is OFF*\nUse `.active on` to enable tracking first.",
      'svrRB': function (_0x5c3580, _0x4cd306, _0x2666b6) {
        return _0x5c3580(_0x4cd306, _0x2666b6);
      },
      'WjtPT': function (_0x38ef2d, _0x551a24) {
        return _0x38ef2d === _0x551a24;
      },
      'KSizr': "\uD83D\uDCCA No data yet. Messages will be counted from now on!",
      'HzkOx': function (_0x5159e0, _0x5383f1) {
        return _0x5159e0 + _0x5383f1;
      },
      'kBEPz': function (_0x226d43, _0x15230a) {
        return _0x226d43 + _0x15230a;
      },
      'yWHHP': "\n\uD83D\uDCCA *ACTIVE USERS*\n",
      'WqXUF': function (_0x2f8b7c, _0x1498fd) {
        return _0x2f8b7c(_0x1498fd);
      }
    },
    {
      reply: _0x4a04a2,
      sock: _0x43d55d,
      jid: _0x3e70ad,
      fromGroup: _0x4bc816
    } = _0x598d23;
  if (!_0x4bc816) return _0x350216["fWwnx"](_0x4a04a2, _0x350216["QFCLk"]);
  if (!_0x350216["pSGoL"](isActive, _0x3e70ad)) return _0x350216["pSGoL"](_0x4a04a2, _0x350216["tLBHW"]);
  const _0x17c5c4 = await _0x350216["svrRB"](getAllParticipantsRanked, _0x43d55d, _0x3e70ad);
  if (_0x350216["WjtPT"](_0x17c5c4["length"], 0)) return _0x350216["fWwnx"](_0x4a04a2, _0x350216["KSizr"]);
  let _0x3231ee = _0x350216["HzkOx"](_0x350216["kBEPz"](_0x350216["yWHHP"], _0x3e70ad["split"]('@')[0]), '\x0a\x0a');
  const _0x1f27f1 = [];
  _0x17c5c4["forEach"]((_0x3e0c33, _0x169652) => {
    const _0x2513fc = _0x350216["pAnKz"](_0x169652, 1),
      _0x75d4b9 = _0x3e0c33["inactive"] ? '⚪' : '🔹',
      _0x599520 = _0x3e0c33["count"] || 0,
      _0x3b310b = _0x350216["lYfrT"](cleanNum, _0x3e0c33["num"]);
    _0x1f27f1["push"](_0x3e0c33["jid"]), _0x3231ee += _0x2513fc + '.\x20' + _0x75d4b9 + '\x20@' + _0x3b310b + " \uD83D\uDCAC" + _0x599520 + " msgs\n";
  }), await _0x350216["WqXUF"](_0x4a04a2, {
    'text': _0x3231ee,
    'mentions': _0x1f27f1
  });
};
