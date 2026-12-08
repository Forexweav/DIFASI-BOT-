const {
    formatUptime
  } = require("../lib/utils"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x2667af => {
  const _0x256d78 = {
      'mOLmK': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'EfbGk': function (_0x415ff9, _0x3bfdda) {
        return _0x415ff9(_0x3bfdda);
      },
      'OUmjk': "\u23F3 _Checking..._",
      'CzLKt': function (_0x4e86d5, _0x560049) {
        return _0x4e86d5 - _0x560049;
      },
      'cfkly': function (_0x5a8f07, _0x5f5c2d) {
        return _0x5a8f07 + _0x5f5c2d;
      },
      'DrTit': function (_0x5742a3, _0x116038) {
        return _0x5742a3 + _0x116038;
      },
      'mheHw': function (_0x51a6a7, _0x332eed) {
        return _0x51a6a7 + _0x332eed;
      },
      'ONOyf': function (_0x432150, _0x375192) {
        return _0x432150 + _0x375192;
      },
      'FAnwz': function (_0x40f677, _0x16e1c6) {
        return _0x40f677 + _0x16e1c6;
      },
      'jeFVO': "\uD83D\uDD39 *Speed:* ",
      'yidLy': " ms \uD83D\uDD38\n",
      'pEwtd': "\uD83D\uDD38 *Alive For:* ",
      'ntIsZ': " \uD83D\uDFE2\n",
      'DvAPK': "> _",
      'qGFCt': " is on Fire \uD83D\uDD25_"
    },
    {
      sock: _0x377935,
      jid: _0x2d1c9d,
      msg: _0x357f91
    } = _0x2667af,
    _0x5c5447 = config["botName"] || defaults["botName"] || _0x256d78["mOLmK"],
    _0x2a1509 = _0x256d78["EfbGk"](formatUptime, process["uptime"]()),
    _0x4771fc = Date["now"](),
    _0xe751ea = await _0x377935["sendMessage"](_0x2d1c9d, {
      'text': _0x256d78["OUmjk"]
    }, {
      'quoted': _0x357f91
    }),
    _0x5d6235 = _0x256d78["CzLKt"](Date["now"](), _0x4771fc);
  await _0x377935["sendMessage"](_0x2d1c9d, {
    'text': _0x256d78["cfkly"](_0x256d78["cfkly"](_0x256d78["cfkly"](_0x256d78["DrTit"](_0x256d78["mheHw"](_0x256d78["DrTit"](_0x256d78["ONOyf"](_0x256d78["FAnwz"](_0x256d78["jeFVO"], _0x5d6235), _0x256d78["yidLy"]), _0x256d78["pEwtd"]), _0x2a1509), _0x256d78["ntIsZ"]), _0x256d78["DvAPK"]), _0x5c5447), _0x256d78["qGFCt"]),
    'edit': _0xe751ea["key"]
  });
};
