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
  KEY = "antigif",
  TITLE = "\uD83C\uDF9E\uFE0F ANTI GIF",
  REASON = "GIFs are not allowed here";
module["exports"] = async _0x236d70 => {
  const _0x413188 = {
      'hrXvf': function (_0x2ea6e3, _0x727184) {
        return _0x2ea6e3(_0x727184);
      },
      'DXnJa': "\u274C This command can only be used in groups!",
      'Bcgje': "\u274C Only sudo/owner can use this command!",
      'ipNgT': function (_0xd84c39, _0x1aae28, _0x46a44f) {
        return _0xd84c39(_0x1aae28, _0x46a44f);
      },
      'WCIpB': function (_0x201765, _0x1bff49) {
        return _0x201765(_0x1bff49);
      },
      'KqmBF': function (_0x3b9cd3, _0x18946d) {
        return _0x3b9cd3 + _0x18946d;
      },
      'CeMzI': "\uD83C\uDF9E\uFE0F *ANTI GIF*\n",
      'jBFAa': "\u274C *I need to be an admin first!*\n",
      'AwZQa': "_Make me an admin before enabling_\n",
      'yyNVa': function (_0x1c1692, _0x1894c0, _0x7f5fce, _0x4afa91) {
        return _0x1c1692(_0x1894c0, _0x7f5fce, _0x4afa91);
      },
      'CCasr': function (_0x416739, _0x2c9c3a) {
        return _0x416739(_0x2c9c3a);
      },
      'embak': function (_0xa0ad09, _0x476354) {
        return _0xa0ad09 + _0x476354;
      },
      'nxXqb': function (_0x12d769, _0x2827e8) {
        return _0x12d769 + _0x2827e8;
      },
      'VmSGN': function (_0x4ff81d, _0x433d2f) {
        return _0x4ff81d + _0x433d2f;
      },
      'lGjTU': function (_0x2b10b4, _0x741b8f) {
        return _0x2b10b4 + _0x741b8f;
      },
      'OHvEQ': "*Actions:* warn, delete, remove, kick\n",
      'jfBrD': "\uD83D\uDCCD *Current:* ",
      'UWWOl': "ON \u2705",
      'UgVmf': "OFF \u274C",
      'SPUWE': "\u2699\uFE0F *Action:* ",
      'akrya': function (_0x318b08, _0x53dcfe) {
        return _0x318b08 + _0x53dcfe;
      },
      'DjKXT': "Action",
      'WXjUZ': "warn",
      'bghoI': "_Example: .antigif kick | .antigif off_\n",
      'LdSch': function (_0x577e6f, _0x1fdf5a, _0x55764b) {
        return _0x577e6f(_0x1fdf5a, _0x55764b);
      },
      'iMGYA': function (_0x5bd0d3, _0x2dc8c7) {
        return _0x5bd0d3(_0x2dc8c7);
      },
      'CVYdS': function (_0x23aa11, _0x14ba11) {
        return _0x23aa11 + _0x14ba11;
      },
      'PwaeS': function (_0x266c7c, _0x2f46cd) {
        return _0x266c7c + _0x2f46cd;
      },
      'Rerco': function (_0x560e96, _0x485f93) {
        return _0x560e96 + _0x485f93;
      },
      'QIfFg': "_GIFs from non-admins will be ",
      'Hdtwq': "_Anti-GIF disabled_\n"
    },
    {
      reply: _0x4b0d1,
      jid: _0x352ce9,
      fromGroup: _0x3f393e,
      args: _0x57d992,
      isSudo: _0x581f7a,
      sock: _0x14cb52
    } = _0x236d70;
  if (!_0x3f393e) return _0x413188["hrXvf"](_0x4b0d1, _0x413188["DXnJa"]);
  if (!_0x581f7a) return _0x413188["hrXvf"](_0x4b0d1, _0x413188["Bcgje"]);
  const _0x5c773a = await _0x413188["ipNgT"](isBotAdmin, _0x14cb52, _0x352ce9);
  if (!_0x5c773a) return _0x413188["WCIpB"](_0x4b0d1, _0x413188["KqmBF"](_0x413188["KqmBF"](_0x413188["CeMzI"], _0x413188["jBFAa"]), _0x413188["AwZQa"]));
  const _0x371f77 = _0x413188["hrXvf"](getGroupSettings, _0x352ce9),
    _0x1b064f = _0x413188["yyNVa"](parseEnforcerArgs, _0x57d992, _0x371f77, KEY);
  if (_0x1b064f["error"]) return _0x413188["CCasr"](_0x4b0d1, _0x413188["KqmBF"](_0x413188["embak"](_0x413188["embak"](_0x413188["embak"](_0x413188["nxXqb"](_0x413188["VmSGN"](_0x413188["VmSGN"](_0x413188["embak"](_0x413188["VmSGN"](_0x413188["lGjTU"](_0x413188["CeMzI"], _0x1b064f["replyText"]), '\x0a'), _0x413188["OHvEQ"]), _0x413188["jfBrD"]), _0x371f77[KEY] ? _0x413188["UWWOl"] : _0x413188["UgVmf"]), '\x0a'), _0x413188["SPUWE"]), _0x371f77[_0x413188["akrya"](KEY, _0x413188["DjKXT"])] || _0x413188["WXjUZ"]), '\x0a'), _0x413188["bghoI"]));
  _0x413188["LdSch"](saveGroupSettings, _0x352ce9, {
    [KEY]: _0x1b064f["enabled"],
    [_0x413188["akrya"](KEY, _0x413188["DjKXT"])]: _0x1b064f["action"]
  }), await _0x413188["iMGYA"](_0x4b0d1, _0x413188["CVYdS"](_0x413188["nxXqb"](_0x413188["VmSGN"](_0x413188["CeMzI"], _0x1b064f["replyText"]), '\x0a'), _0x1b064f["enabled"] ? _0x413188["PwaeS"](_0x413188["Rerco"](_0x413188["QIfFg"], _0x413188["iMGYA"](actionWord, _0x1b064f["action"])), '_\x0a') : _0x413188["Hdtwq"]));
}, module["exports"]["enforce"] = async (_0x5052b3, _0x11aecb, _0x30427e, _0x5bbabc) => {
  const _0x3c2f01 = {
    'YllnP': function (_0x5de105, _0x12212b, _0x588809) {
      return _0x5de105(_0x12212b, _0x588809);
    },
    'uGWaA': function (_0x2c861b, _0x56a16c) {
      return _0x2c861b(_0x56a16c);
    },
    'zEWNy': function (_0x13263b, _0x147395) {
      return _0x13263b !== _0x147395;
    },
    'hdWsT': function (_0x4fc4ce, _0x37c4e3, _0x5de050, _0x584a85) {
      return _0x4fc4ce(_0x37c4e3, _0x5de050, _0x584a85);
    },
    'TWjlT': function (_0x498929, _0x40a76f) {
      return _0x498929 + _0x40a76f;
    },
    'etvPK': "Action",
    'iKNOg': "warn",
    'GoQuf': function (_0x4ad950, _0x1b4cc7, _0x5240f5, _0x4010eb, _0x46e50f, _0x513c5c, _0xe8eb84, _0x502ed2) {
      return _0x4ad950(_0x1b4cc7, _0x5240f5, _0x4010eb, _0x46e50f, _0x513c5c, _0xe8eb84, _0x502ed2);
    }
  };
  try {
    if (!(await _0x3c2f01["YllnP"](isBotAdmin, _0x5052b3, _0x30427e))) return;
    const _0x1fdc53 = _0x3c2f01["uGWaA"](getGroupSettings, _0x30427e);
    if (!_0x1fdc53[KEY]) return;
    const _0xddd43c = _0x11aecb["message"];
    if (!_0xddd43c || !_0xddd43c["videoMessage"]) return;
    if (_0x3c2f01["zEWNy"](_0xddd43c["videoMessage"]["gifPlayback"], !![])) return;
    if (await _0x3c2f01["hdWsT"](isSenderAdmin, _0x5052b3, _0x30427e, _0x5bbabc)) return;
    const _0x5b02c3 = _0x1fdc53[_0x3c2f01["TWjlT"](KEY, _0x3c2f01["etvPK"])] || _0x3c2f01["iKNOg"];
    await _0x3c2f01["GoQuf"](runEnforcement, _0x5052b3, _0x11aecb, _0x30427e, _0x5bbabc, _0x5b02c3, TITLE, REASON);
  } catch (_0x3d6e07) {}
};
function actionWord(_0x1490e9) {
  const _0x5077be = {
    'lCfxF': function (_0x4ef04a, _0x133150) {
      return _0x4ef04a === _0x133150;
    },
    'ttWfh': "warn",
    'gwknR': "deleted and warned",
    'vfRWB': "delete",
    'oJOOF': "deleted silently",
    'lhJFC': function (_0x575c5c, _0x42f98c) {
      return _0x575c5c === _0x42f98c;
    },
    'lmZvr': "kick",
    'TZfah': "silently kicked",
    'vFQuE': "remove",
    'mHCKZ': "deleted and user removed"
  };
  return _0x5077be["lCfxF"](_0x1490e9, _0x5077be["ttWfh"]) ? _0x5077be["gwknR"] : _0x5077be["lCfxF"](_0x1490e9, _0x5077be["vfRWB"]) ? _0x5077be["oJOOF"] : _0x5077be["lhJFC"](_0x1490e9, _0x5077be["lmZvr"]) ? _0x5077be["TZfah"] : _0x5077be["lCfxF"](_0x1490e9, _0x5077be["vFQuE"]) ? _0x5077be["mHCKZ"] : _0x5077be["gwknR"];
}
