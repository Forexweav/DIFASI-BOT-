'use strict';

const {
    saveGroupSettings,
    getGroupSettings,
    isBotAdmin,
    isSenderAdmin
  } = require("../lib/utils"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  {
    runEnforcement
  } = require("../lib/enforceRunner"),
  KEY = "antidocument",
  TITLE = "\uD83D\uDCC4 ANTI DOCUMENT",
  REASON = "Sending documents is not allowed here";
module["exports"] = async _0x598294 => {
  const _0x52daf1 = {
      'Ykmju': function (_0x525405, _0x1df844) {
        return _0x525405(_0x1df844);
      },
      'KNcnV': "\u274C This command can only be used in groups!",
      'IQtcG': "\u274C Only sudo/owner can use this command!",
      'dkuVM': function (_0x1bfc7a, _0x4184b3, _0x1ff9e3) {
        return _0x1bfc7a(_0x4184b3, _0x1ff9e3);
      },
      'MwtZE': function (_0x504161, _0x20414b) {
        return _0x504161 + _0x20414b;
      },
      'kJWjF': function (_0x58e399, _0x445a86) {
        return _0x58e399 + _0x445a86;
      },
      'ZNUwC': "\uD83D\uDCC4 *ANTI DOCUMENT*\n",
      'fwojT': "\u274C *I need to be an admin first!*\n",
      'xPMKj': "_Make me an admin before enabling_\n",
      'dpUgB': function (_0x5458c, _0x391898) {
        return _0x5458c(_0x391898);
      },
      'tlcdQ': function (_0x233ad0, _0x3d8a84, _0x17ae07, _0x1a99e4) {
        return _0x233ad0(_0x3d8a84, _0x17ae07, _0x1a99e4);
      },
      'hSNln': function (_0x4458f5, _0x2d5b40) {
        return _0x4458f5(_0x2d5b40);
      },
      'OTyqe': function (_0x29d32f, _0x1b54d6) {
        return _0x29d32f + _0x1b54d6;
      },
      'EAttl': function (_0x1d6421, _0x1ef344) {
        return _0x1d6421 + _0x1ef344;
      },
      'bOTJH': function (_0x43ca47, _0x41eeed) {
        return _0x43ca47 + _0x41eeed;
      },
      'NpLtI': function (_0x585439, _0x3de620) {
        return _0x585439 + _0x3de620;
      },
      'PowEk': function (_0x1bb804, _0x374878) {
        return _0x1bb804 + _0x374878;
      },
      'aUEgk': function (_0x4fed5a, _0x26783a) {
        return _0x4fed5a + _0x26783a;
      },
      'Plvkl': function (_0x77e2d3, _0x5e7170) {
        return _0x77e2d3 + _0x5e7170;
      },
      'SAFjQ': function (_0x41b3f1, _0x47fe5e) {
        return _0x41b3f1 + _0x47fe5e;
      },
      'DOLpp': "*Actions:* warn, delete, remove, kick\n",
      'fctJD': "\uD83D\uDCCD *Current:* ",
      'PCyqm': "ON \u2705",
      'vinsA': "OFF \u274C",
      'zHBTK': "\u2699\uFE0F *Action:* ",
      'RncYt': "Action",
      'GzCTc': "warn",
      'vSYYu': "_Example: .antidocument kick | .antidocument off_\n",
      'dusQY': function (_0x3148d8, _0x2f8d00) {
        return _0x3148d8 + _0x2f8d00;
      },
      'oKmXA': function (_0x197cc8, _0x33fa8b) {
        return _0x197cc8(_0x33fa8b);
      },
      'SbYzC': function (_0x540fd9, _0x13b5ab) {
        return _0x540fd9 + _0x13b5ab;
      },
      'CMBAw': "_Documents from non-admins will be ",
      'UFmXs': "_Anti-document disabled_\n"
    },
    {
      reply: _0x4ddf2f,
      jid: _0x2d5117,
      fromGroup: _0x4b3ccb,
      args: _0x4470f8,
      isSudo: _0x3cddcb,
      sock: _0x4c250c
    } = _0x598294;
  if (!_0x4b3ccb) return _0x52daf1["Ykmju"](_0x4ddf2f, _0x52daf1["KNcnV"]);
  if (!_0x3cddcb) return _0x52daf1["Ykmju"](_0x4ddf2f, _0x52daf1["IQtcG"]);
  const _0x17fc38 = await _0x52daf1["dkuVM"](isBotAdmin, _0x4c250c, _0x2d5117);
  if (!_0x17fc38) return _0x52daf1["Ykmju"](_0x4ddf2f, _0x52daf1["MwtZE"](_0x52daf1["kJWjF"](_0x52daf1["ZNUwC"], _0x52daf1["fwojT"]), _0x52daf1["xPMKj"]));
  const _0x4046fc = _0x52daf1["dpUgB"](getGroupSettings, _0x2d5117),
    _0x1762a7 = _0x52daf1["tlcdQ"](parseEnforcerArgs, _0x4470f8, _0x4046fc, KEY);
  if (_0x1762a7["error"]) return _0x52daf1["hSNln"](_0x4ddf2f, _0x52daf1["OTyqe"](_0x52daf1["EAttl"](_0x52daf1["bOTJH"](_0x52daf1["MwtZE"](_0x52daf1["kJWjF"](_0x52daf1["NpLtI"](_0x52daf1["PowEk"](_0x52daf1["aUEgk"](_0x52daf1["Plvkl"](_0x52daf1["SAFjQ"](_0x52daf1["ZNUwC"], _0x1762a7["replyText"]), '\x0a'), _0x52daf1["DOLpp"]), _0x52daf1["fctJD"]), _0x4046fc[KEY] ? _0x52daf1["PCyqm"] : _0x52daf1["vinsA"]), '\x0a'), _0x52daf1["zHBTK"]), _0x4046fc[_0x52daf1["SAFjQ"](KEY, _0x52daf1["RncYt"])] || _0x52daf1["GzCTc"]), '\x0a'), _0x52daf1["vSYYu"]));
  _0x52daf1["dkuVM"](saveGroupSettings, _0x2d5117, {
    [KEY]: _0x1762a7["enabled"],
    [_0x52daf1["dusQY"](KEY, _0x52daf1["RncYt"])]: _0x1762a7["action"]
  }), await _0x52daf1["oKmXA"](_0x4ddf2f, _0x52daf1["SbYzC"](_0x52daf1["OTyqe"](_0x52daf1["kJWjF"](_0x52daf1["ZNUwC"], _0x1762a7["replyText"]), '\x0a'), _0x1762a7["enabled"] ? _0x52daf1["OTyqe"](_0x52daf1["PowEk"](_0x52daf1["CMBAw"], _0x52daf1["oKmXA"](actionWord, _0x1762a7["action"])), '_\x0a') : _0x52daf1["UFmXs"]));
}, module["exports"]["enforce"] = async (_0x3ea73b, _0x393f14, _0x2cbbaf, _0x36171d) => {
  const _0x598b51 = {
    'oJjoX': function (_0x50642f, _0x12464c, _0x389b76) {
      return _0x50642f(_0x12464c, _0x389b76);
    },
    'czlRt': function (_0x4da6cb, _0x3dfd9d) {
      return _0x4da6cb(_0x3dfd9d);
    },
    'XhsSy': function (_0x3016e0, _0x2b06d0, _0x41f2a9, _0x113b8e) {
      return _0x3016e0(_0x2b06d0, _0x41f2a9, _0x113b8e);
    },
    'yAZaF': function (_0x4ac05d, _0x417144) {
      return _0x4ac05d + _0x417144;
    },
    'xmudq': "Action",
    'ybsZP': "warn",
    'zaoka': function (_0x1ae816, _0x47f554, _0x57a8d4, _0x36b7f8, _0x2267dd, _0x4647d1, _0xabe318, _0x15dd95) {
      return _0x1ae816(_0x47f554, _0x57a8d4, _0x36b7f8, _0x2267dd, _0x4647d1, _0xabe318, _0x15dd95);
    }
  };
  try {
    if (!(await _0x598b51["oJjoX"](isBotAdmin, _0x3ea73b, _0x2cbbaf))) return;
    const _0x1a7737 = _0x598b51["czlRt"](getGroupSettings, _0x2cbbaf);
    if (!_0x1a7737[KEY]) return;
    const _0x56d548 = _0x393f14["message"];
    if (!_0x56d548 || !_0x56d548["documentMessage"]) return;
    if (await _0x598b51["XhsSy"](isSenderAdmin, _0x3ea73b, _0x2cbbaf, _0x36171d)) return;
    const _0x8bfac4 = _0x1a7737[_0x598b51["yAZaF"](KEY, _0x598b51["xmudq"])] || _0x598b51["ybsZP"];
    await _0x598b51["zaoka"](runEnforcement, _0x3ea73b, _0x393f14, _0x2cbbaf, _0x36171d, _0x8bfac4, TITLE, REASON);
  } catch (_0x71cf30) {}
};
function actionWord(_0x208f98) {
  const _0x5917f4 = {
    'GPDlO': function (_0x25baa5, _0x3b2c6f) {
      return _0x25baa5 === _0x3b2c6f;
    },
    'cizRU': "warn",
    'cNlNI': "deleted and warned",
    'duCBg': "delete",
    'oOHHC': "deleted silently",
    'IyQGt': "kick",
    'gptHq': "silently kicked",
    'Jsknc': "remove",
    'YFvZn': "deleted and user removed"
  };
  return _0x5917f4["GPDlO"](_0x208f98, _0x5917f4["cizRU"]) ? _0x5917f4["cNlNI"] : _0x5917f4["GPDlO"](_0x208f98, _0x5917f4["duCBg"]) ? _0x5917f4["oOHHC"] : _0x5917f4["GPDlO"](_0x208f98, _0x5917f4["IyQGt"]) ? _0x5917f4["gptHq"] : _0x5917f4["GPDlO"](_0x208f98, _0x5917f4["Jsknc"]) ? _0x5917f4["YFvZn"] : _0x5917f4["cNlNI"];
}
