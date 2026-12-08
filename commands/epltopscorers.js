'use strict';

const axios = require("axios"),
  API_URL = "https://api.princetechn.com/api/football/epl/scorers?apikey=prince",
  TIMEOUT = 15000;
module["exports"] = async _0x28be90 => {
  const _0x5e1251 = {
      'Sbkii': function (_0x4820b3, _0x312689) {
        return _0x4820b3 === _0x312689;
      },
      'vVGeJ': "N/A",
      'jwOXg': function (_0x1fe85d, _0x4106b7) {
        return _0x1fe85d === _0x4106b7;
      },
      'XKPGN': function (_0x23c086, _0xa52907) {
        return _0x23c086 > _0xa52907;
      },
      'maxSP': "none",
      'fmbPE': function (_0x5bf8b1, _0x4a1028) {
        return _0x5bf8b1 == _0x4a1028;
      },
      'STyvf': function (_0x29f920, _0x1615b5) {
        return _0x29f920(_0x1615b5);
      },
      'neESz': "No scorer data found.",
      'ZwFFB': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'bgpWp': function (_0x22f7f8, _0x353efc, _0x5d6f25) {
        return _0x22f7f8(_0x353efc, _0x5d6f25);
      },
      'efCOw': function (_0x22af46, _0x370873, _0x1298d2) {
        return _0x22af46(_0x370873, _0x1298d2);
      },
      'nglsJ': "[EPL_SCORERS]",
      'luVmC': function (_0x52f82b, _0x237a24) {
        return _0x52f82b(_0x237a24);
      }
    },
    {
      sock: _0x33ba02,
      msg: _0x2c72a5,
      jid: _0xadb5af,
      reply: _0x41eded,
      react: _0x2c6f9f,
      prefix: _0x213c8e,
      command: _0x302de8
    } = _0x28be90,
    _0x45bf44 = _0x5e1251["jwOXg"](_0x213c8e, _0x5e1251["maxSP"]) || _0x5e1251["jwOXg"](_0x213c8e, '') || _0x5e1251["fmbPE"](_0x213c8e, null) ? '' : _0x213c8e,
    _0x1d32c7 = '' + _0x45bf44 + _0x302de8;
  await _0x5e1251["STyvf"](_0x2c6f9f, '⏳');
  try {
    const {
        data: _0xd203f5
      } = await axios["get"](API_URL, {
        'timeout': TIMEOUT
      }),
      _0x10241f = _0xd203f5?.["result"]?.["topScorers"];
    if (!_0x10241f || _0x5e1251["jwOXg"](_0x10241f["length"], 0)) throw new Error(_0x5e1251["neESz"]);
    let _0x3f4c8d = "\u26BD *PREMIER LEAGUE TOP SCORERS*\n\n";
    return _0x10241f["forEach"](_0x33c0ae => {
      const _0x76adb9 = _0x33c0ae["team"]["replace"](/ FC| AFC/g, ''),
        _0xd64358 = _0x5e1251["Sbkii"](_0x33c0ae["assists"], _0x5e1251["vVGeJ"]) ? 0 : _0x33c0ae["assists"],
        _0x34cb49 = _0x5e1251["jwOXg"](_0x33c0ae["penalties"], _0x5e1251["vVGeJ"]) ? 0 : _0x33c0ae["penalties"],
        _0x435e80 = _0x5e1251["XKPGN"](_0x34cb49, 0) ? '\x20(' + _0x34cb49 + " Pen)" : '';
      _0x3f4c8d += '*' + _0x33c0ae["rank"] + ".* " + _0x33c0ae["player"] + _0x435e80 + '\x0a', _0x3f4c8d += "\u2514 \uD83D\uDEE1\uFE0F " + _0x76adb9 + " | \u26BD " + _0x33c0ae["goals"] + " G | \uD83C\uDD70\uFE0F " + _0xd64358 + " A\n\n";
    }), _0x3f4c8d += "> _Powered by " + (_0x28be90["config"]?.["botName"] || _0x5e1251["ZwFFB"]) + '_', await _0x5e1251["STyvf"](_0x2c6f9f, '✅'), _0x5e1251["bgpWp"](setTimeout, () => {
      _0x33ba02["sendMessage"](_0xadb5af, {
        'react': {
          'text': '',
          'key': _0x2c72a5["key"]
        }
      })["catch"](() => {});
    }, 3000), _0x5e1251["efCOw"](_0x41eded, _0x3f4c8d, {
      'quoted': _0x2c72a5
    });
  } catch (_0x502de9) {
    return console["error"](_0x5e1251["nglsJ"], _0x502de9["message"]), await _0x5e1251["STyvf"](_0x2c6f9f, '❌'), _0x5e1251["luVmC"](_0x41eded, "\u274C Failed to fetch top scorers.\n_" + _0x502de9["message"] + '_');
  }
};
