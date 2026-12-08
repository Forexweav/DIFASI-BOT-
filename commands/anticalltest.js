const {
  getMessage,
  formatMessage
} = require("../lib/anticallhelper");
module["exports"] = async _0x28eb1b => {
  const _0x41af4a = {
      'rYUgV': function (_0x3132f0, _0x40613a) {
        return _0x3132f0(_0x40613a);
      },
      'BNfaj': function (_0x233fa9, _0x2c61c9) {
        return _0x233fa9 + _0x2c61c9;
      },
      'BaMVR': "\u274C *ACCESS DENIED*\n",
      'awZNZ': "\uD83D\uDD12 Owner/Sudo only command.\n",
      'YEgHd': "voice",
      'RYTLT': "video",
      'OuJZJ': function (_0x499dcf, _0x3647fc) {
        return _0x499dcf(_0x3647fc);
      },
      'qQBNw': function (_0x137777, _0x54c97f) {
        return _0x137777 + _0x54c97f;
      },
      'GTRHi': function (_0x21129c, _0xbefe9e) {
        return _0x21129c + _0xbefe9e;
      },
      'acbTv': "\u274C *INVALID TYPE*\n",
      'LTmJI': "Use: voice or video\n",
      'IAERB': "Example: .anticalltest video\n",
      'HskZT': function (_0x35cfae) {
        return _0x35cfae();
      },
      'NgZks': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'GLWTO': function (_0x4a10de, _0x2ecda8, _0x46d5c5) {
        return _0x4a10de(_0x2ecda8, _0x46d5c5);
      },
      'vubIr': "en-KE",
      'mWnEh': "Africa/Nairobi",
      'acLyt': function (_0x419f4d, _0x3bcae0) {
        return _0x419f4d(_0x3bcae0);
      },
      'OkZDJ': function (_0x4b616f, _0x179eed) {
        return _0x4b616f + _0x179eed;
      },
      'Wtwhu': function (_0x41259c, _0x3aa2ec) {
        return _0x41259c + _0x3aa2ec;
      },
      'RaDqZ': function (_0x760f01, _0x5a357e) {
        return _0x760f01 + _0x5a357e;
      },
      'BbyAu': function (_0x422b41, _0x3fb125) {
        return _0x422b41 + _0x3fb125;
      },
      'zkFhB': "\uD83E\uDDEA *ANTI-CALL TEST*\n",
      'IvoHZ': "\uD83D\uDCAC *Message Preview:*\n"
    },
    {
      reply: _0x39fca3,
      isSudo: _0x48bb0f,
      sock: _0x3665f8,
      sender: _0x24c0da
    } = _0x28eb1b;
  if (!_0x48bb0f) return _0x41af4a["rYUgV"](_0x39fca3, _0x41af4a["BNfaj"](_0x41af4a["BNfaj"](_0x41af4a["BaMVR"], _0x41af4a["awZNZ"]), ''));
  const _0xf0a62 = _0x28eb1b["args"][0]?.["toLowerCase"]() || _0x41af4a["YEgHd"];
  if (![_0x41af4a["YEgHd"], _0x41af4a["RYTLT"]]["includes"](_0xf0a62)) return _0x41af4a["OuJZJ"](_0x39fca3, _0x41af4a["BNfaj"](_0x41af4a["qQBNw"](_0x41af4a["GTRHi"](_0x41af4a["acbTv"], _0x41af4a["LTmJI"]), _0x41af4a["IAERB"]), ''));
  const _0x10174b = _0x41af4a["HskZT"](getMessage),
    _0x3bbaa1 = _0x3665f8["user"]?.["name"] || _0x41af4a["NgZks"],
    _0x44843e = _0x41af4a["GLWTO"](formatMessage, _0x10174b, {
      'caller': _0x24c0da["split"]('@')[0],
      'me': _0x3bbaa1,
      'calltype': _0xf0a62,
      'time': new Date()["toLocaleString"](_0x41af4a["vubIr"], {
        'timeZone': _0x41af4a["mWnEh"],
        'hour12': !![]
      })
    });
  return _0x41af4a["acLyt"](_0x39fca3, _0x41af4a["BNfaj"](_0x41af4a["OkZDJ"](_0x41af4a["Wtwhu"](_0x41af4a["BNfaj"](_0x41af4a["RaDqZ"](_0x41af4a["BbyAu"](_0x41af4a["zkFhB"], "\uD83D\uDCDE *Test Type:* " + _0xf0a62["toUpperCase"]() + '\x0a'), "\uD83D\uDC64 *Simulated Caller:* @" + _0x24c0da["split"]('@')[0] + '\x0a'), _0x41af4a["IvoHZ"]), _0x44843e), '\x0a'), ''));
};
