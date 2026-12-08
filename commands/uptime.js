const {
    formatUptime
  } = require("../lib/utils"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x388f6a => {
  const _0x301c9c = {
      'mPlfj': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'oLskL': function (_0x325e32, _0x2cd1f9) {
        return _0x325e32(_0x2cd1f9);
      },
      'doOwJ': "\u23F3 _Checking..._",
      'tznQu': function (_0x1c6242, _0x3ee01f) {
        return _0x1c6242 - _0x3ee01f;
      },
      'NEwnp': function (_0x549db9, _0x4138c5) {
        return _0x549db9 + _0x4138c5;
      },
      'geMQY': function (_0x422fb1, _0x51e479) {
        return _0x422fb1 + _0x51e479;
      },
      'sAfSG': function (_0x28c33a, _0x18ba8c) {
        return _0x28c33a + _0x18ba8c;
      },
      'YUIsh': function (_0x56c6b5, _0x80e50c) {
        return _0x56c6b5 + _0x80e50c;
      },
      'pkahu': "\uD83D\uDD39 *Speed:* ",
      'hLbUn': " ms \uD83D\uDD38\n",
      'HWkro': "\uD83D\uDD38 *Alive For:* ",
      'xeerd': " \uD83D\uDFE2\n",
      'juurP': "> _",
      'xqbGO': " is on Fire \uD83D\uDD25_"
    },
    {
      sock: _0x54e37a,
      jid: _0x2e3bdb,
      msg: _0x272ebb
    } = _0x388f6a,
    _0x3eb236 = config["botName"] || defaults["botName"] || _0x301c9c["mPlfj"],
    _0x53a51f = _0x301c9c["oLskL"](formatUptime, process["uptime"]()),
    _0x2b2f9d = Date["now"](),
    _0x12eadd = await _0x54e37a["sendMessage"](_0x2e3bdb, {
      'text': _0x301c9c["doOwJ"]
    }, {
      'quoted': _0x272ebb
    }),
    _0x467a53 = _0x301c9c["tznQu"](Date["now"](), _0x2b2f9d);
  await _0x54e37a["sendMessage"](_0x2e3bdb, {
    'text': _0x301c9c["NEwnp"](_0x301c9c["NEwnp"](_0x301c9c["geMQY"](_0x301c9c["sAfSG"](_0x301c9c["NEwnp"](_0x301c9c["sAfSG"](_0x301c9c["YUIsh"](_0x301c9c["YUIsh"](_0x301c9c["pkahu"], _0x467a53), _0x301c9c["hLbUn"]), _0x301c9c["HWkro"]), _0x53a51f), _0x301c9c["xeerd"]), _0x301c9c["juurP"]), _0x3eb236), _0x301c9c["xqbGO"]),
    'edit': _0x12eadd["key"]
  });
};
