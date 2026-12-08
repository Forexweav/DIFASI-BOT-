const {
  setBlacklistMessage,
  getBlacklistMessage,
  saveAntiCallConfig
} = require("../lib/anticallhelper");
module["exports"] = async _0x6ebc97 => {
  const _0x6ef0f1 = {
      'ScrMF': function (_0x5ede51, _0x3ff740) {
        return _0x5ede51(_0x3ff740);
      },
      'EvBUW': "\u274C *ACCESS DENIED*",
      'MBUyA': function (_0x6971e1, _0x31cd82) {
        return _0x6971e1(_0x31cd82);
      },
      'vZGTy': function (_0xa42caa, _0x55b5c6) {
        return _0xa42caa + _0x55b5c6;
      },
      'NTfKP': function (_0x3ab48a, _0x20d952) {
        return _0x3ab48a + _0x20d952;
      },
      'qJWXn': function (_0x5301b9, _0x43d790) {
        return _0x5301b9 + _0x43d790;
      },
      'WLCQa': "\u26AB *BLACKLIST MESSAGE*\n",
      'RiSSf': function (_0x160581) {
        return _0x160581();
      },
      'jCTJJ': "Set with *.anticall blacklistmsg <text>*\n",
      'sOppf': "Reset with *.anticall blacklistmsg reset*\n",
      'JJdsO': "Variables: {caller}, {me}, {calltype}, {time}",
      'MVLtD': function (_0x4f87b5, _0x2f507c) {
        return _0x4f87b5 === _0x2f507c;
      },
      'Jtlkv': "reset",
      'FjGgD': function (_0xda174f, _0x27bd48) {
        return _0xda174f === _0x27bd48;
      },
      'UncBX': "clear",
      'tjmsg': function (_0xc73713, _0x3e67a1) {
        return _0xc73713 === _0x3e67a1;
      },
      'sjzXT': "default",
      'DpJjY': "\u2705 Blacklist message reset \u2014 will fall back to the main anti-call message.",
      'pmoyW': "\u274C Please provide a message.",
      'QQEue': function (_0x1683c5, _0x266654) {
        return _0x1683c5 > _0x266654;
      },
      'PDLrT': "\u274C Message too long (max 500 chars).",
      'KmjWC': function (_0x35a9de, _0x2034ec) {
        return _0x35a9de(_0x2034ec);
      },
      'XeiOC': function (_0x3a10a3, _0x34d98e) {
        return _0x3a10a3(_0x34d98e);
      },
      'iuaBB': "\u274C Failed to save."
    },
    {
      reply: _0x504be6,
      args: _0x54f6fc,
      isSudo: _0x4d1cba
    } = _0x6ebc97;
  if (!_0x4d1cba) return _0x6ef0f1["ScrMF"](_0x504be6, _0x6ef0f1["EvBUW"]);
  const _0x5978f0 = (_0x54f6fc[0] || '')["toLowerCase"]();
  if (!_0x54f6fc["length"]) return _0x6ef0f1["MBUyA"](_0x504be6, _0x6ef0f1["vZGTy"](_0x6ef0f1["NTfKP"](_0x6ef0f1["qJWXn"](_0x6ef0f1["qJWXn"](_0x6ef0f1["WLCQa"], "Current:\n" + _0x6ef0f1["RiSSf"](getBlacklistMessage) + '\x0a\x0a'), _0x6ef0f1["jCTJJ"]), _0x6ef0f1["sOppf"]), _0x6ef0f1["JJdsO"]));
  if (_0x6ef0f1["MVLtD"](_0x5978f0, _0x6ef0f1["Jtlkv"]) || _0x6ef0f1["FjGgD"](_0x5978f0, _0x6ef0f1["UncBX"]) || _0x6ef0f1["tjmsg"](_0x5978f0, _0x6ef0f1["sjzXT"])) return _0x6ef0f1["MBUyA"](saveAntiCallConfig, {
    'blacklistMessage': ''
  }), _0x6ef0f1["ScrMF"](_0x504be6, _0x6ef0f1["DpJjY"]);
  const _0x574bd4 = _0x54f6fc["join"]('\x20')["trim"]();
  if (!_0x574bd4) return _0x6ef0f1["ScrMF"](_0x504be6, _0x6ef0f1["pmoyW"]);
  if (_0x6ef0f1["QQEue"](_0x574bd4["length"], 500)) return _0x6ef0f1["MBUyA"](_0x504be6, _0x6ef0f1["PDLrT"]);
  const _0x4e463f = _0x6ef0f1["KmjWC"](setBlacklistMessage, _0x574bd4);
  return _0x6ef0f1["XeiOC"](_0x504be6, _0x4e463f ? "\u2705 Blacklist message set.\n\n_Preview:_\n" + _0x574bd4 : _0x6ef0f1["iuaBB"]);
};
