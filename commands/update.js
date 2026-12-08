const https = require("https"),
  config = require("../config"),
  defaults = require("../defaults"),
  OWNER = "blessboydach",
  REPO = "greenwater";
module["exports"] = async _0x67bdbf => {
  const _0x33f011 = {
      'voZfi': function (_0x1f7664, _0xdfc669) {
        return _0x1f7664(_0xdfc669);
      },
      'eIWGN': "\u274C *Master Bot Only:* Update is restricted to the master bot.",
      'YOEGB': "\u274C Command restricted to Owner/Sudo only!",
      'asUkW': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'NzGiC': "\u23F3 Checking for updates...",
      'CrZNx': function (_0x36d9b9, _0x2a6135) {
        return _0x36d9b9(_0x2a6135);
      },
      'OGurc': function (_0x3b5af5, _0x174810) {
        return _0x3b5af5 === _0x174810;
      },
      'JWSIY': "No commits found",
      'AYUju': function (_0x401215, _0x464327) {
        return _0x401215 - _0x464327;
      },
      'FrsiE': function (_0x32df7b, _0xef12df) {
        return _0x32df7b * _0xef12df;
      },
      'FBSnc': function (_0x15ebb4, _0x492c6f) {
        return _0x15ebb4 > _0x492c6f;
      },
      'VQumq': "System is up to date \u2705",
      'etyxw': function (_0x26080d, _0x463bdd) {
        return _0x26080d > _0x463bdd;
      },
      'wREiy': function (_0x59b937, _0x284ebd) {
        return _0x59b937(_0x284ebd);
      },
      'EpIuC': function (_0x4d0b08, _0x4669f3) {
        return _0x4d0b08 + _0x4669f3;
      },
      'gDdar': function (_0x5a1395, _0x39c3e3) {
        return _0x5a1395 + _0x39c3e3;
      },
      'YUrwk': "\u2747\uFE0F ",
      'fjgbX': " is restarting to apply updates...\n",
      'QMGRD': "\u23F3 Please wait a few seconds.",
      'OADUn': function (_0x1558ef, _0x55e020, _0x4b3bef) {
        return _0x1558ef(_0x55e020, _0x4b3bef);
      },
      'cyzXt': "\u274C Failed: "
    },
    {
      sock: _0x566f5b,
      msg: _0x4a4091,
      jid: _0x41a277,
      reply: _0x5506e9,
      isSudo: _0x6ab047,
      isMaster: _0x227a57
    } = _0x67bdbf;
  if (!_0x227a57) return _0x33f011["voZfi"](_0x5506e9, _0x33f011["eIWGN"]);
  if (!_0x6ab047) return _0x33f011["voZfi"](_0x5506e9, _0x33f011["YOEGB"]);
  const _0x1cca72 = config["botName"] || defaults["botName"] || _0x33f011["asUkW"],
    _0x5425c0 = await _0x566f5b["sendMessage"](_0x41a277, {
      'text': _0x33f011["NzGiC"]
    }, {
      'quoted': _0x4a4091
    });
  try {
    const _0x1a6db0 = await _0x33f011["CrZNx"](fetchJSON, "https://api.github.com/repos/blessboydach/greenwater/commits");
    if (!Array["isArray"](_0x1a6db0) || _0x33f011["OGurc"](_0x1a6db0["length"], 0)) throw new Error(_0x33f011["JWSIY"]);
    const _0x22810c = new Date(_0x1a6db0[0]["commit"]["author"]["date"])["getTime"](),
      _0x492a5b = _0x33f011["AYUju"](Date["now"](), _0x33f011["FrsiE"](process["uptime"](), 1000));
    if (_0x33f011["FBSnc"](_0x492a5b, _0x22810c)) return _0x566f5b["sendMessage"](_0x41a277, {
      'text': _0x33f011["VQumq"],
      'edit': _0x5425c0["key"]
    });
    let _0x426e76 = 0;
    for (const _0x43e909 of _0x1a6db0) {
      const _0x1e0026 = new Date(_0x43e909["commit"]["author"]["date"])["getTime"]();
      if (_0x33f011["etyxw"](_0x1e0026, _0x492a5b)) _0x426e76++;else break;
    }
    await _0x566f5b["sendMessage"](_0x41a277, {
      'text': "\u26A0\uFE0F 0 update(s) found",
      'edit': _0x5425c0["key"]
    }), await _0x33f011["wREiy"](_0x5506e9, _0x33f011["EpIuC"](_0x33f011["EpIuC"](_0x33f011["gDdar"](_0x33f011["YUrwk"], _0x1cca72), _0x33f011["fjgbX"]), _0x33f011["QMGRD"])), _0x33f011["OADUn"](setTimeout, () => process["exit"](1), 5000);
  } catch (_0x59bc77) {
    await _0x566f5b["sendMessage"](_0x41a277, {
      'text': _0x33f011["EpIuC"](_0x33f011["cyzXt"], _0x59bc77["message"]),
      'edit': _0x5425c0["key"]
    });
  }
};
const fetchJSON = _0x1102b6 => {
  const _0x2ca5c3 = {
    'UAqpk': function (_0x4e1ad9, _0x179b76) {
      return _0x4e1ad9(_0x179b76);
    },
    'rfAQP': function (_0x2e0f3f, _0x291700) {
      return _0x2e0f3f(_0x291700);
    },
    'hLTdk': "Invalid JSON",
    'BmloG': function (_0x55f86e, _0x2d89a7) {
      return _0x55f86e !== _0x2d89a7;
    },
    'tGCSd': function (_0x5e0a33, _0x132703) {
      return _0x5e0a33(_0x132703);
    },
    'jecKV': function (_0x30146a, _0x4214a2) {
      return _0x30146a + _0x4214a2;
    },
    'wfyIk': "HTTP ",
    'hdOKs': "data",
    'QNvuO': "end",
    'hafrE': "VanguardMD",
    'LUUWT': "error"
  };
  return new Promise((_0x3b1f1f, _0x46f315) => {
    const _0x102249 = {
      'oJaXq': function (_0xbd32e1, _0x24bef6) {
        return _0x2ca5c3["UAqpk"](_0xbd32e1, _0x24bef6);
      },
      'kHSHk': function (_0x1a0307, _0x4c6a97) {
        return _0x2ca5c3["rfAQP"](_0x1a0307, _0x4c6a97);
      },
      'CYxQR': _0x2ca5c3["hLTdk"],
      'BytCS': function (_0x3dd3cc, _0x8edc98) {
        return _0x2ca5c3["BmloG"](_0x3dd3cc, _0x8edc98);
      },
      'oJcDo': function (_0x48bb13, _0x5af249) {
        return _0x2ca5c3["tGCSd"](_0x48bb13, _0x5af249);
      },
      'qaMQX': function (_0x1a9b24, _0x2298e0) {
        return _0x2ca5c3["jecKV"](_0x1a9b24, _0x2298e0);
      },
      'Uigcs': _0x2ca5c3["wfyIk"],
      'QOHxN': _0x2ca5c3["hdOKs"],
      'hxYTA': _0x2ca5c3["QNvuO"]
    };
    https["get"](_0x1102b6, {
      'headers': {
        'User-Agent': _0x2ca5c3["hafrE"]
      }
    }, _0x5ee77b => {
      const _0x28255b = {
        'DJdhq': function (_0x10f560, _0x4557a7) {
          return _0x102249["oJaXq"](_0x10f560, _0x4557a7);
        },
        'sPSVu': function (_0x144a84, _0x475548) {
          return _0x102249["kHSHk"](_0x144a84, _0x475548);
        },
        'JxpEk': _0x102249["CYxQR"]
      };
      if (_0x102249["BytCS"](_0x5ee77b["statusCode"], 200)) return _0x102249["oJcDo"](_0x46f315, new Error(_0x102249["qaMQX"](_0x102249["Uigcs"], _0x5ee77b["statusCode"])));
      let _0x588652 = '';
      _0x5ee77b['on'](_0x102249["QOHxN"], _0x286a0e => _0x588652 += _0x286a0e), _0x5ee77b['on'](_0x102249["hxYTA"], () => {
        try {
          _0x28255b["DJdhq"](_0x3b1f1f, JSON["parse"](_0x588652));
        } catch {
          _0x28255b["sPSVu"](_0x46f315, new Error(_0x28255b["JxpEk"]));
        }
      });
    })['on'](_0x2ca5c3["LUUWT"], _0x46f315);
  });
};
