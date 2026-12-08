const {
    resolveTarget
  } = require("../lib/resolveTarget"),
  {
    addGBan,
    matchGBan
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x109672 => {
  const _0x73e380 = {
      'QRZEG': function (_0x7fb948, _0x2329cb) {
        return _0x7fb948 && _0x2329cb;
      },
      'xxlqg': function (_0x4763f1, _0x20c6b2) {
        return _0x4763f1(_0x20c6b2);
      },
      'nuoRZ': "\u274C *owner and sudo!*",
      'VwTOk': function (_0x25d0f5, _0x3c34e4, _0x42098d, _0x49af75, _0x4caeb8, _0x29137c) {
        return _0x25d0f5(_0x3c34e4, _0x42098d, _0x49af75, _0x4caeb8, _0x29137c);
      },
      'xelLy': function (_0x1e1754, _0x30422e) {
        return _0x1e1754(_0x30422e);
      },
      'wosCo': "\u274C *Cannot resolve linked device.*\n_Type number directly: .addgban 256XXXXXXXXX_",
      'RXtzx': "\u274C *No target!* Tag, reply, or provide a number.",
      'aSSlY': function (_0x4ebd0c, _0x3bf48d) {
        return _0x4ebd0c === _0x3bf48d;
      },
      'yqYKn': "\u274C Failed : Cannot Define Properties of Ctx vanguard.js 417",
      'xDKiG': function (_0x312431, _0x2ac3fc) {
        return _0x312431 + _0x2ac3fc;
      },
      'QwHlI': "@s.whatsapp.net",
      'rrbQT': function (_0x39eb28, _0x2983b0) {
        return _0x39eb28(_0x2983b0);
      },
      'EprZT': function (_0x308334, _0x7423ff) {
        return _0x308334 + _0x7423ff;
      },
      'zYLkn': function (_0x155603, _0x2eaf8d) {
        return _0x155603 + _0x2eaf8d;
      },
      'ALYqh': "\u26A0\uFE0F *+",
      'pfPfw': " is already group banned!*",
      'JNuWi': function (_0x4ad1ec, _0x3a0931) {
        return _0x4ad1ec + _0x3a0931;
      },
      'SonWJ': function (_0x50d740, _0x34ec5c) {
        return _0x50d740 + _0x34ec5c;
      },
      'CIHkW': function (_0xa330ff, _0x7759b) {
        return _0xa330ff + _0x7759b;
      },
      'Qqntm': function (_0x21c355, _0x1d2365) {
        return _0x21c355 + _0x1d2365;
      },
      'rpPvR': "\uD83D\uDD28 *GROUP BANNED*\n",
      'OaNSg': "\uD83D\uDC64 *+",
      'noVlR': "\uD83D\uDEAB Blocked *in groups only*\n",
      'TufzQ': "\u2705 Still works in DMs\n"
    },
    {
      reply: _0x196ac9,
      args: _0x3c19b1,
      quoted: _0xf24405,
      msg: _0x20eca,
      sock: _0x6d6238,
      jid: _0x233494,
      isOwner: _0x52f415,
      isSudo: _0x1f0122
    } = _0x109672;
  if (_0x73e380["QRZEG"](!_0x52f415, !_0x1f0122)) return _0x73e380["xxlqg"](_0x196ac9, _0x73e380["nuoRZ"]);
  const _0x255c77 = await _0x73e380["VwTOk"](resolveTarget, _0x3c19b1, _0xf24405, _0x20eca, _0x6d6238, _0x233494);
  if (_0x255c77["wasLid"]) return _0x73e380["xelLy"](_0x196ac9, _0x73e380["wosCo"]);
  if (!_0x255c77["num"]) return _0x73e380["xxlqg"](_0x196ac9, _0x73e380["RXtzx"]);
  const _0x5510a3 = _0x255c77["num"];
  if (_0x73e380["aSSlY"](_0x5510a3, DEV)) return _0x73e380["xelLy"](_0x196ac9, _0x73e380["yqYKn"]);
  if (_0x73e380["xxlqg"](matchGBan, _0x73e380["xDKiG"](_0x5510a3, _0x73e380["QwHlI"]))) return _0x73e380["rrbQT"](_0x196ac9, _0x73e380["EprZT"](_0x73e380["zYLkn"](_0x73e380["ALYqh"], _0x5510a3), _0x73e380["pfPfw"]));
  const _0x2f8e06 = _0x73e380["xelLy"](addGBan, _0x5510a3);
  if (!_0x2f8e06) return _0x73e380["rrbQT"](_0x196ac9, _0x73e380["JNuWi"](_0x73e380["SonWJ"](_0x73e380["ALYqh"], _0x5510a3), _0x73e380["pfPfw"]));
  await _0x73e380["rrbQT"](_0x196ac9, _0x73e380["JNuWi"](_0x73e380["CIHkW"](_0x73e380["EprZT"](_0x73e380["xDKiG"](_0x73e380["Qqntm"](_0x73e380["SonWJ"](_0x73e380["rpPvR"], _0x73e380["OaNSg"]), _0x5510a3), '*\x0a'), _0x73e380["noVlR"]), _0x73e380["TufzQ"]), ''));
};
