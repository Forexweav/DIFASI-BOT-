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
  KEY = "antivideo",
  TITLE = "\uD83C\uDFA5 ANTI VIDEO",
  REASON = "Sending videos is not allowed here";
module["exports"] = async _0x5bc9ad => {
  const _0x15bfff = {
      'TmgXe': function (_0x361115, _0xe9c290) {
        return _0x361115(_0xe9c290);
      },
      'EmEPE': "\u274C This command can only be used in groups!",
      'QzypI': "\u274C Only sudo/owner can use this command!",
      'ziELT': function (_0x865857, _0xf78b9c, _0x5ce1d8) {
        return _0x865857(_0xf78b9c, _0x5ce1d8);
      },
      'hSrKY': function (_0x302b8e, _0x2939cd) {
        return _0x302b8e + _0x2939cd;
      },
      'pyHec': "\uD83C\uDFA5 *ANTI VIDEO*\n",
      'lerCa': "\u274C *I need to be an admin first!*\n",
      'jYkqW': "_Make me an admin before enabling_\n",
      'cHFQH': function (_0x4e2d0b, _0x1fc356) {
        return _0x4e2d0b(_0x1fc356);
      },
      'LCNOE': function (_0x552793, _0x172f48, _0x17ce3c, _0x357210) {
        return _0x552793(_0x172f48, _0x17ce3c, _0x357210);
      },
      'CowvT': function (_0x47c995, _0x880494) {
        return _0x47c995(_0x880494);
      },
      'pzlcE': function (_0x45c224, _0x3387fa) {
        return _0x45c224 + _0x3387fa;
      },
      'nxZkb': function (_0xb28e13, _0x353c49) {
        return _0xb28e13 + _0x353c49;
      },
      'vgHWs': "*Actions:* warn, delete, remove, kick\n",
      'FESww': "\uD83D\uDCCD *Current:* ",
      'FYWHk': "ON \u2705",
      'Hdcqo': "OFF \u274C",
      'kRuXp': "\u2699\uFE0F *Action:* ",
      'DGsvY': "Action",
      'vLspX': "warn",
      'JvnTi': "_Example: .antivideo kick | .antivideo off_\n",
      'eLKeg': function (_0x3cbd6b, _0x15709a, _0x476019) {
        return _0x3cbd6b(_0x15709a, _0x476019);
      },
      'gwykt': function (_0x34cbde, _0x30c12d) {
        return _0x34cbde + _0x30c12d;
      },
      'UHpej': function (_0x4f3d5d, _0x1b6bb3) {
        return _0x4f3d5d + _0x1b6bb3;
      },
      'iidmB': function (_0x4ba256, _0x4835db) {
        return _0x4ba256 + _0x4835db;
      },
      'Duxbc': function (_0x350533, _0x31e7ee) {
        return _0x350533 + _0x31e7ee;
      },
      'zqBmO': function (_0x353ba3, _0x4abec6) {
        return _0x353ba3 + _0x4abec6;
      },
      'Xakwd': "_Videos from non-admins will be ",
      'xmCdf': function (_0x4c65c7, _0x24f6e6) {
        return _0x4c65c7(_0x24f6e6);
      },
      'tVHln': "_Anti-video disabled_\n"
    },
    {
      reply: _0x5a3cdb,
      jid: _0x4d22b0,
      fromGroup: _0x4091be,
      args: _0x39d935,
      isSudo: _0x1d8964,
      sock: _0x55b0b7
    } = _0x5bc9ad;
  if (!_0x4091be) return _0x15bfff["TmgXe"](_0x5a3cdb, _0x15bfff["EmEPE"]);
  if (!_0x1d8964) return _0x15bfff["TmgXe"](_0x5a3cdb, _0x15bfff["QzypI"]);
  const _0x3eb540 = await _0x15bfff["ziELT"](isBotAdmin, _0x55b0b7, _0x4d22b0);
  if (!_0x3eb540) return _0x15bfff["TmgXe"](_0x5a3cdb, _0x15bfff["hSrKY"](_0x15bfff["hSrKY"](_0x15bfff["pyHec"], _0x15bfff["lerCa"]), _0x15bfff["jYkqW"]));
  const _0x354e49 = _0x15bfff["cHFQH"](getGroupSettings, _0x4d22b0),
    _0x5ed25a = _0x15bfff["LCNOE"](parseEnforcerArgs, _0x39d935, _0x354e49, KEY);
  if (_0x5ed25a["error"]) return _0x15bfff["CowvT"](_0x5a3cdb, _0x15bfff["hSrKY"](_0x15bfff["pzlcE"](_0x15bfff["nxZkb"](_0x15bfff["nxZkb"](_0x15bfff["hSrKY"](_0x15bfff["hSrKY"](_0x15bfff["nxZkb"](_0x15bfff["pzlcE"](_0x15bfff["hSrKY"](_0x15bfff["nxZkb"](_0x15bfff["pyHec"], _0x5ed25a["replyText"]), '\x0a'), _0x15bfff["vgHWs"]), _0x15bfff["FESww"]), _0x354e49[KEY] ? _0x15bfff["FYWHk"] : _0x15bfff["Hdcqo"]), '\x0a'), _0x15bfff["kRuXp"]), _0x354e49[_0x15bfff["nxZkb"](KEY, _0x15bfff["DGsvY"])] || _0x15bfff["vLspX"]), '\x0a'), _0x15bfff["JvnTi"]));
  _0x15bfff["eLKeg"](saveGroupSettings, _0x4d22b0, {
    [KEY]: _0x5ed25a["enabled"],
    [_0x15bfff["gwykt"](KEY, _0x15bfff["DGsvY"])]: _0x5ed25a["action"]
  }), await _0x15bfff["cHFQH"](_0x5a3cdb, _0x15bfff["UHpej"](_0x15bfff["iidmB"](_0x15bfff["Duxbc"](_0x15bfff["pyHec"], _0x5ed25a["replyText"]), '\x0a'), _0x5ed25a["enabled"] ? _0x15bfff["UHpej"](_0x15bfff["zqBmO"](_0x15bfff["Xakwd"], _0x15bfff["xmCdf"](actionWord, _0x5ed25a["action"])), '_\x0a') : _0x15bfff["tVHln"]));
}, module["exports"]["enforce"] = async (_0x2bd593, _0x4182bc, _0x3eada5, _0x16d1fc) => {
  const _0x495340 = {
    'PJZFe': function (_0x27b14b, _0x3e9aeb, _0x34b3c6) {
      return _0x27b14b(_0x3e9aeb, _0x34b3c6);
    },
    'mCqwG': function (_0x3a8af8, _0x38bcf6) {
      return _0x3a8af8(_0x38bcf6);
    },
    'KIMbR': function (_0x10cd8e, _0x1cc79b, _0x4876e2, _0x224964) {
      return _0x10cd8e(_0x1cc79b, _0x4876e2, _0x224964);
    },
    'uuRrK': function (_0x45f1d1, _0x34d75b) {
      return _0x45f1d1 + _0x34d75b;
    },
    'APfKg': "Action",
    'EhDsT': "warn",
    'MElAG': function (_0x10d6bb, _0x23bdf2, _0x137f7c, _0x1da0b3, _0x4830ef, _0x54b233, _0x5b208f, _0x5ec2da) {
      return _0x10d6bb(_0x23bdf2, _0x137f7c, _0x1da0b3, _0x4830ef, _0x54b233, _0x5b208f, _0x5ec2da);
    }
  };
  try {
    if (!(await _0x495340["PJZFe"](isBotAdmin, _0x2bd593, _0x3eada5))) return;
    const _0x1a3ac2 = _0x495340["mCqwG"](getGroupSettings, _0x3eada5);
    if (!_0x1a3ac2[KEY]) return;
    const _0x420e44 = _0x4182bc["message"];
    if (!_0x420e44 || !_0x420e44["videoMessage"]) return;
    if (_0x420e44["videoMessage"]["gifPlayback"]) return;
    if (_0x420e44["videoMessage"]["viewOnce"]) return;
    if (await _0x495340["KIMbR"](isSenderAdmin, _0x2bd593, _0x3eada5, _0x16d1fc)) return;
    const _0x250232 = _0x1a3ac2[_0x495340["uuRrK"](KEY, _0x495340["APfKg"])] || _0x495340["EhDsT"];
    await _0x495340["MElAG"](runEnforcement, _0x2bd593, _0x4182bc, _0x3eada5, _0x16d1fc, _0x250232, TITLE, REASON);
  } catch (_0x315598) {}
};
function actionWord(_0x383198) {
  const _0x420e0d = {
    'ERrSL': function (_0x589095, _0x599283) {
      return _0x589095 === _0x599283;
    },
    'KkQgl': "warn",
    'MRMjB': "deleted and warned",
    'xOMEo': function (_0x4774d9, _0x3a05a9) {
      return _0x4774d9 === _0x3a05a9;
    },
    'OVvkP': "delete",
    'HnHse': "deleted silently",
    'yjenq': "kick",
    'rBmWh': "silently kicked",
    'JDwwM': "remove",
    'rQsqi': "deleted and user removed"
  };
  return _0x420e0d["ERrSL"](_0x383198, _0x420e0d["KkQgl"]) ? _0x420e0d["MRMjB"] : _0x420e0d["xOMEo"](_0x383198, _0x420e0d["OVvkP"]) ? _0x420e0d["HnHse"] : _0x420e0d["ERrSL"](_0x383198, _0x420e0d["yjenq"]) ? _0x420e0d["rBmWh"] : _0x420e0d["xOMEo"](_0x383198, _0x420e0d["JDwwM"]) ? _0x420e0d["rQsqi"] : _0x420e0d["MRMjB"];
}
