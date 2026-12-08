const {
    formatUptime
  } = require("../lib/utils"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x27f5ed => {
  const _0x450d66 = {
      'SYmZi': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'UieYf': function (_0x33e00f, _0x43c29e) {
        return _0x33e00f(_0x43c29e);
      },
      'QWTRn': "\u23F3 _Checking..._",
      'gDWwU': function (_0x19d9aa, _0x34cb1a) {
        return _0x19d9aa - _0x34cb1a;
      },
      'JCfIT': function (_0x4c4fdc, _0x55755a) {
        return _0x4c4fdc + _0x55755a;
      },
      'PcFpd': function (_0x142cc2, _0x270169) {
        return _0x142cc2 + _0x270169;
      },
      'qIGCk': function (_0x1a153f, _0x280dd4) {
        return _0x1a153f + _0x280dd4;
      },
      'VHCvq': function (_0x2305a8, _0x5bb8c6) {
        return _0x2305a8 + _0x5bb8c6;
      },
      'eFAVH': function (_0x3c48d2, _0x3cb4e1) {
        return _0x3c48d2 + _0x3cb4e1;
      },
      'DQGlz': "\uD83D\uDD39 *Speed:* ",
      'zFvAw': " ms \uD83D\uDD38\n",
      'lGCZC': "\uD83D\uDD38 *Running For:* ",
      'fKSTA': " \uD83D\uDFE2\n",
      'nZOOb': "> _",
      'jOWhM': " is on Fire \uD83D\uDD25_"
    },
    {
      sock: _0x41025c,
      jid: _0x532045,
      msg: _0x1ad5f6
    } = _0x27f5ed,
    _0x145dfa = config["botName"] || defaults["botName"] || _0x450d66["SYmZi"],
    _0x19a300 = _0x450d66["UieYf"](formatUptime, process["uptime"]()),
    _0x22320f = Date["now"](),
    _0x496da3 = await _0x41025c["sendMessage"](_0x532045, {
      'text': _0x450d66["QWTRn"]
    }, {
      'quoted': _0x1ad5f6
    }),
    _0x1637ff = _0x450d66["gDWwU"](Date["now"](), _0x22320f);
  await _0x41025c["sendMessage"](_0x532045, {
    'text': _0x450d66["JCfIT"](_0x450d66["PcFpd"](_0x450d66["PcFpd"](_0x450d66["PcFpd"](_0x450d66["JCfIT"](_0x450d66["qIGCk"](_0x450d66["VHCvq"](_0x450d66["eFAVH"](_0x450d66["DQGlz"], _0x1637ff), _0x450d66["zFvAw"]), _0x450d66["lGCZC"]), _0x19a300), _0x450d66["fKSTA"]), _0x450d66["nZOOb"]), _0x145dfa), _0x450d66["jOWhM"]),
    'edit': _0x496da3["key"]
  });
};
