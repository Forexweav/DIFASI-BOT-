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
  KEY = "antivoicenote",
  TITLE = "\uD83C\uDF99\uFE0F ANTI VOICE NOTE",
  REASON = "Voice notes are not allowed here";
module["exports"] = async _0x9ff987 => {
  const _0xca8e3e = {
      'FjGpg': function (_0x4bac82, _0x36d841) {
        return _0x4bac82(_0x36d841);
      },
      'HUqJi': "\u274C This command can only be used in groups!",
      'rpDXd': function (_0xe4ed92, _0x463220) {
        return _0xe4ed92(_0x463220);
      },
      'yfdhS': "\u274C Only sudo/owner can use this command!",
      'VQOVn': function (_0xbd9043, _0x543a7f, _0x349ceb) {
        return _0xbd9043(_0x543a7f, _0x349ceb);
      },
      'xpPuR': function (_0x15f086, _0x4b5a61) {
        return _0x15f086 + _0x4b5a61;
      },
      'wpInF': function (_0x29920b, _0x210388) {
        return _0x29920b + _0x210388;
      },
      'xBbNW': "\uD83C\uDF99\uFE0F *ANTI VOICE NOTE*\n",
      'uPpbg': "\u274C *I need to be an admin first!*\n",
      'KsoGv': "_Make me an admin before enabling_\n",
      'UmkAX': function (_0x1ffce2, _0x782b09) {
        return _0x1ffce2(_0x782b09);
      },
      'ONLcT': function (_0x383560, _0x4ccd95, _0x275fd1, _0x35bd24) {
        return _0x383560(_0x4ccd95, _0x275fd1, _0x35bd24);
      },
      'tiYCL': function (_0x26d0ae, _0x121d4c) {
        return _0x26d0ae + _0x121d4c;
      },
      'OEJTL': function (_0x8b5c0b, _0x2cea9e) {
        return _0x8b5c0b + _0x2cea9e;
      },
      'JvzPx': function (_0x5dd3f4, _0x3456dd) {
        return _0x5dd3f4 + _0x3456dd;
      },
      'RHXqq': function (_0x22f702, _0xc7c212) {
        return _0x22f702 + _0xc7c212;
      },
      'kJqXv': function (_0x203874, _0x5bfeb0) {
        return _0x203874 + _0x5bfeb0;
      },
      'ndQHN': function (_0x521bb9, _0x2b8d0f) {
        return _0x521bb9 + _0x2b8d0f;
      },
      'yXwRe': function (_0x114bf1, _0x289f04) {
        return _0x114bf1 + _0x289f04;
      },
      'XXJPa': "*Actions:* warn, delete, remove, kick\n",
      'ctlXW': "\uD83D\uDCCD *Current:* ",
      'xPeoZ': "ON \u2705",
      'APJgH': "OFF \u274C",
      'zEpmF': "\u2699\uFE0F *Action:* ",
      'JZESf': "Action",
      'DOHSt': "warn",
      'nErEg': "_Example: .antivoicenote kick | .antivoicenote off_\n",
      'BQKYA': function (_0x55fc1a, _0x365038) {
        return _0x55fc1a + _0x365038;
      },
      'BOBbt': function (_0xbbd2b4, _0x9d0a02) {
        return _0xbbd2b4 + _0x9d0a02;
      },
      'rGyPw': function (_0xe69936, _0x3dc757) {
        return _0xe69936 + _0x3dc757;
      },
      'UBIUp': function (_0x4a4018, _0x32326d) {
        return _0x4a4018 + _0x32326d;
      },
      'uihlh': "_Voice notes from non-admins will be ",
      'KGvvD': function (_0x4031ea, _0x497c64) {
        return _0x4031ea(_0x497c64);
      },
      'mOKwS': "_Anti-voice-note disabled_\n"
    },
    {
      reply: _0x59f466,
      jid: _0x57a104,
      fromGroup: _0x5656da,
      args: _0x43296e,
      isSudo: _0x10b052,
      sock: _0x54eebc
    } = _0x9ff987;
  if (!_0x5656da) return _0xca8e3e["FjGpg"](_0x59f466, _0xca8e3e["HUqJi"]);
  if (!_0x10b052) return _0xca8e3e["rpDXd"](_0x59f466, _0xca8e3e["yfdhS"]);
  const _0x38785c = await _0xca8e3e["VQOVn"](isBotAdmin, _0x54eebc, _0x57a104);
  if (!_0x38785c) return _0xca8e3e["FjGpg"](_0x59f466, _0xca8e3e["xpPuR"](_0xca8e3e["wpInF"](_0xca8e3e["xBbNW"], _0xca8e3e["uPpbg"]), _0xca8e3e["KsoGv"]));
  const _0x14d746 = _0xca8e3e["UmkAX"](getGroupSettings, _0x57a104),
    _0x67e3fc = _0xca8e3e["ONLcT"](parseEnforcerArgs, _0x43296e, _0x14d746, KEY);
  if (_0x67e3fc["error"]) return _0xca8e3e["rpDXd"](_0x59f466, _0xca8e3e["tiYCL"](_0xca8e3e["OEJTL"](_0xca8e3e["JvzPx"](_0xca8e3e["OEJTL"](_0xca8e3e["JvzPx"](_0xca8e3e["RHXqq"](_0xca8e3e["tiYCL"](_0xca8e3e["kJqXv"](_0xca8e3e["ndQHN"](_0xca8e3e["yXwRe"](_0xca8e3e["xBbNW"], _0x67e3fc["replyText"]), '\x0a'), _0xca8e3e["XXJPa"]), _0xca8e3e["ctlXW"]), _0x14d746[KEY] ? _0xca8e3e["xPeoZ"] : _0xca8e3e["APJgH"]), '\x0a'), _0xca8e3e["zEpmF"]), _0x14d746[_0xca8e3e["wpInF"](KEY, _0xca8e3e["JZESf"])] || _0xca8e3e["DOHSt"]), '\x0a'), _0xca8e3e["nErEg"]));
  _0xca8e3e["VQOVn"](saveGroupSettings, _0x57a104, {
    [KEY]: _0x67e3fc["enabled"],
    [_0xca8e3e["BQKYA"](KEY, _0xca8e3e["JZESf"])]: _0x67e3fc["action"]
  }), await _0xca8e3e["rpDXd"](_0x59f466, _0xca8e3e["BQKYA"](_0xca8e3e["OEJTL"](_0xca8e3e["BOBbt"](_0xca8e3e["xBbNW"], _0x67e3fc["replyText"]), '\x0a'), _0x67e3fc["enabled"] ? _0xca8e3e["rGyPw"](_0xca8e3e["UBIUp"](_0xca8e3e["uihlh"], _0xca8e3e["KGvvD"](actionWord, _0x67e3fc["action"])), '_\x0a') : _0xca8e3e["mOKwS"]));
}, module["exports"]["enforce"] = async (_0x4368cd, _0x415bda, _0x17eeaa, _0x1fafeb) => {
  const _0x5efe85 = {
    'YoDxm': function (_0x5d74e5, _0x1e3fca, _0x3384d3) {
      return _0x5d74e5(_0x1e3fca, _0x3384d3);
    },
    'CTbMd': function (_0x365ee4, _0x386923) {
      return _0x365ee4(_0x386923);
    },
    'jCBmO': function (_0x1eeaf2, _0x547bb0) {
      return _0x1eeaf2 !== _0x547bb0;
    },
    'hErcD': function (_0x4d5600, _0x16a345, _0x2971a3, _0x1b5980) {
      return _0x4d5600(_0x16a345, _0x2971a3, _0x1b5980);
    },
    'BrxPr': function (_0x5f137f, _0xef1226) {
      return _0x5f137f + _0xef1226;
    },
    'PYHIe': "Action",
    'ekDjK': "warn",
    'wrmJp': function (_0x469cee, _0x452c95, _0x211b84, _0x553f6e, _0x4b0889, _0x4a2276, _0x4b230a, _0x502af9) {
      return _0x469cee(_0x452c95, _0x211b84, _0x553f6e, _0x4b0889, _0x4a2276, _0x4b230a, _0x502af9);
    }
  };
  try {
    if (!(await _0x5efe85["YoDxm"](isBotAdmin, _0x4368cd, _0x17eeaa))) return;
    const _0x4a8c78 = _0x5efe85["CTbMd"](getGroupSettings, _0x17eeaa);
    if (!_0x4a8c78[KEY]) return;
    const _0x241dd0 = _0x415bda["message"];
    if (!_0x241dd0 || !_0x241dd0["audioMessage"]) return;
    if (_0x5efe85["jCBmO"](_0x241dd0["audioMessage"]["ptt"], !![])) return;
    if (await _0x5efe85["hErcD"](isSenderAdmin, _0x4368cd, _0x17eeaa, _0x1fafeb)) return;
    const _0x3f444c = _0x4a8c78[_0x5efe85["BrxPr"](KEY, _0x5efe85["PYHIe"])] || _0x5efe85["ekDjK"];
    await _0x5efe85["wrmJp"](runEnforcement, _0x4368cd, _0x415bda, _0x17eeaa, _0x1fafeb, _0x3f444c, TITLE, REASON);
  } catch (_0xa0f196) {}
};
function actionWord(_0x2a9707) {
  const _0x548ae9 = {
    'ODraX': function (_0x481ab7, _0x36b87f) {
      return _0x481ab7 === _0x36b87f;
    },
    'theRe': "warn",
    'FEBSu': "deleted and warned",
    'JVdXW': function (_0x139343, _0x576fc8) {
      return _0x139343 === _0x576fc8;
    },
    'MdxXq': "delete",
    'PJzKJ': "deleted silently",
    'SFoRv': function (_0x206d2e, _0x2b3ee4) {
      return _0x206d2e === _0x2b3ee4;
    },
    'oLUGF': "kick",
    'myoiW': "silently kicked",
    'dzjhz': "remove",
    'TkfMH': "deleted and user removed"
  };
  return _0x548ae9["ODraX"](_0x2a9707, _0x548ae9["theRe"]) ? _0x548ae9["FEBSu"] : _0x548ae9["JVdXW"](_0x2a9707, _0x548ae9["MdxXq"]) ? _0x548ae9["PJzKJ"] : _0x548ae9["SFoRv"](_0x2a9707, _0x548ae9["oLUGF"]) ? _0x548ae9["myoiW"] : _0x548ae9["SFoRv"](_0x2a9707, _0x548ae9["dzjhz"]) ? _0x548ae9["TkfMH"] : _0x548ae9["FEBSu"];
}
