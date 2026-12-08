const {
    formatUptime
  } = require("../lib/utils"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x26532c => {
  const _0x4a2526 = {
      'dFRcM': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'RXhEL': function (_0xdbbe2d, _0x384f0e) {
        return _0xdbbe2d(_0x384f0e);
      },
      'NwasK': "\u23F3 _Checking..._",
      'twzRW': function (_0x2e899b, _0x50b214) {
        return _0x2e899b - _0x50b214;
      },
      'GnEck': function (_0x493641, _0x14e13c) {
        return _0x493641 + _0x14e13c;
      },
      'OZrlW': function (_0x1d22bf, _0x102895) {
        return _0x1d22bf + _0x102895;
      },
      'Pghfx': function (_0x152977, _0x1000d2) {
        return _0x152977 + _0x1000d2;
      },
      'yAORR': function (_0x16a27a, _0x114683) {
        return _0x16a27a + _0x114683;
      },
      'VzybD': function (_0x16bb99, _0x38a7cf) {
        return _0x16bb99 + _0x38a7cf;
      },
      'RfmSN': "\uD83D\uDD39 *Speed:* ",
      'BpchX': " ms \uD83D\uDD38\n",
      'jOOyi': "\uD83D\uDD38 *Alive For:* ",
      'NLxIo': " \uD83D\uDFE2\n",
      'lQUDV': "> _",
      'VbEpk': " is on Fire \uD83D\uDD25_"
    },
    {
      sock: _0x53b5d9,
      jid: _0x325af9,
      msg: _0x1ee7bd
    } = _0x26532c,
    _0xb5d707 = config["botName"] || defaults["botName"] || _0x4a2526["dFRcM"],
    _0x39e22c = _0x4a2526["RXhEL"](formatUptime, process["uptime"]()),
    _0x389bbe = Date["now"](),
    _0x3f25a5 = await _0x53b5d9["sendMessage"](_0x325af9, {
      'text': _0x4a2526["NwasK"]
    }, {
      'quoted': _0x1ee7bd
    }),
    _0x25b073 = _0x4a2526["twzRW"](Date["now"](), _0x389bbe);
  await _0x53b5d9["sendMessage"](_0x325af9, {
    'text': _0x4a2526["GnEck"](_0x4a2526["GnEck"](_0x4a2526["OZrlW"](_0x4a2526["Pghfx"](_0x4a2526["yAORR"](_0x4a2526["VzybD"](_0x4a2526["GnEck"](_0x4a2526["GnEck"](_0x4a2526["RfmSN"], _0x25b073), _0x4a2526["BpchX"]), _0x4a2526["jOOyi"]), _0x39e22c), _0x4a2526["NLxIo"]), _0x4a2526["lQUDV"]), _0xb5d707), _0x4a2526["VbEpk"]),
    'edit': _0x3f25a5["key"]
  });
};
