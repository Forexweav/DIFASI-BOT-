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
  KEY = "antilocation",
  TITLE = "\uD83D\uDCCD ANTI LOCATION",
  REASON = "Sharing locations is not allowed here";
module["exports"] = async _0x2c540f => {
  const _0x3f2661 = {
      'CHnvZ': function (_0xf74ee4, _0x2d9feb) {
        return _0xf74ee4(_0x2d9feb);
      },
      'Ifpnw': "\u274C This command can only be used in groups!",
      'hpYCn': "\u274C Only sudo/owner can use this command!",
      'Hsffm': function (_0x2b812d, _0x55c37b, _0x26c3f8) {
        return _0x2b812d(_0x55c37b, _0x26c3f8);
      },
      'VEQVP': function (_0x252dfa, _0x3ba191) {
        return _0x252dfa(_0x3ba191);
      },
      'Lkrne': function (_0x23f867, _0x29f26a) {
        return _0x23f867 + _0x29f26a;
      },
      'GMBob': function (_0x32377f, _0x4c8775) {
        return _0x32377f + _0x4c8775;
      },
      'vMBMJ': "\uD83D\uDCCD *ANTI LOCATION*\n",
      'KLaPF': "\u274C *I need to be an admin first!*\n",
      'ZbBaa': "_Make me an admin before enabling_\n",
      'GgvXT': function (_0xefd6d7, _0x4eea4d) {
        return _0xefd6d7(_0x4eea4d);
      },
      'hnExO': function (_0x5aec25, _0x145a8d, _0x3e306c, _0x5ef185) {
        return _0x5aec25(_0x145a8d, _0x3e306c, _0x5ef185);
      },
      'Mnogx': function (_0x40232e, _0xed4225) {
        return _0x40232e + _0xed4225;
      },
      'ALdna': function (_0x582959, _0x466fcd) {
        return _0x582959 + _0x466fcd;
      },
      'NFtEa': function (_0x34c450, _0x441fd7) {
        return _0x34c450 + _0x441fd7;
      },
      'fjhUa': function (_0x3bf451, _0x2009e8) {
        return _0x3bf451 + _0x2009e8;
      },
      'WEAoG': function (_0xef05f7, _0x5b08cd) {
        return _0xef05f7 + _0x5b08cd;
      },
      'hrfjP': function (_0x4d0c6d, _0x5220b6) {
        return _0x4d0c6d + _0x5220b6;
      },
      'ZlNYz': function (_0x4c3515, _0x351d55) {
        return _0x4c3515 + _0x351d55;
      },
      'HEgId': "*Actions:* warn, delete, remove, kick\n",
      'PSxij': "\uD83D\uDCCD *Current:* ",
      'RPzpn': "ON \u2705",
      'sweza': "OFF \u274C",
      'IjmuB': "\u2699\uFE0F *Action:* ",
      'WSBEL': "Action",
      'onEea': "warn",
      'sJnbn': "_Example: .antilocation kick | .antilocation off_\n",
      'rcFfv': function (_0x368006, _0x3e45bd, _0x51bb62) {
        return _0x368006(_0x3e45bd, _0x51bb62);
      },
      'kBnPo': function (_0x19f02d, _0x3ff157) {
        return _0x19f02d + _0x3ff157;
      },
      'cKlcd': function (_0x5ccd86, _0x24c67c) {
        return _0x5ccd86 + _0x24c67c;
      },
      'LGmFI': function (_0x2bbdb0, _0x4b7f4c) {
        return _0x2bbdb0 + _0x4b7f4c;
      },
      'YXprI': function (_0x3aeb98, _0x1e4c39) {
        return _0x3aeb98 + _0x1e4c39;
      },
      'cysZJ': "_Locations from non-admins will be ",
      'JlKSj': function (_0x421428, _0x4c32e0) {
        return _0x421428(_0x4c32e0);
      },
      'WRdku': "_Anti-location disabled_\n"
    },
    {
      reply: _0x3feea8,
      jid: _0x1c29fd,
      fromGroup: _0x4ebb14,
      args: _0x3f6330,
      isSudo: _0x1dd13a,
      sock: _0x2ca893
    } = _0x2c540f;
  if (!_0x4ebb14) return _0x3f2661["CHnvZ"](_0x3feea8, _0x3f2661["Ifpnw"]);
  if (!_0x1dd13a) return _0x3f2661["CHnvZ"](_0x3feea8, _0x3f2661["hpYCn"]);
  const _0x28ee9d = await _0x3f2661["Hsffm"](isBotAdmin, _0x2ca893, _0x1c29fd);
  if (!_0x28ee9d) return _0x3f2661["VEQVP"](_0x3feea8, _0x3f2661["Lkrne"](_0x3f2661["GMBob"](_0x3f2661["vMBMJ"], _0x3f2661["KLaPF"]), _0x3f2661["ZbBaa"]));
  const _0x2540ff = _0x3f2661["GgvXT"](getGroupSettings, _0x1c29fd),
    _0x163547 = _0x3f2661["hnExO"](parseEnforcerArgs, _0x3f6330, _0x2540ff, KEY);
  if (_0x163547["error"]) return _0x3f2661["VEQVP"](_0x3feea8, _0x3f2661["Mnogx"](_0x3f2661["ALdna"](_0x3f2661["NFtEa"](_0x3f2661["fjhUa"](_0x3f2661["Mnogx"](_0x3f2661["Mnogx"](_0x3f2661["WEAoG"](_0x3f2661["hrfjP"](_0x3f2661["NFtEa"](_0x3f2661["ZlNYz"](_0x3f2661["vMBMJ"], _0x163547["replyText"]), '\x0a'), _0x3f2661["HEgId"]), _0x3f2661["PSxij"]), _0x2540ff[KEY] ? _0x3f2661["RPzpn"] : _0x3f2661["sweza"]), '\x0a'), _0x3f2661["IjmuB"]), _0x2540ff[_0x3f2661["ZlNYz"](KEY, _0x3f2661["WSBEL"])] || _0x3f2661["onEea"]), '\x0a'), _0x3f2661["sJnbn"]));
  _0x3f2661["rcFfv"](saveGroupSettings, _0x1c29fd, {
    [KEY]: _0x163547["enabled"],
    [_0x3f2661["kBnPo"](KEY, _0x3f2661["WSBEL"])]: _0x163547["action"]
  }), await _0x3f2661["CHnvZ"](_0x3feea8, _0x3f2661["GMBob"](_0x3f2661["cKlcd"](_0x3f2661["LGmFI"](_0x3f2661["vMBMJ"], _0x163547["replyText"]), '\x0a'), _0x163547["enabled"] ? _0x3f2661["LGmFI"](_0x3f2661["YXprI"](_0x3f2661["cysZJ"], _0x3f2661["JlKSj"](actionWord, _0x163547["action"])), '_\x0a') : _0x3f2661["WRdku"]));
}, module["exports"]["enforce"] = async (_0x2554ba, _0x2cb2ae, _0x152900, _0x1441b2) => {
  const _0x34f568 = {
    'BSLeu': function (_0x51a46a, _0x247fbb, _0x5c351b) {
      return _0x51a46a(_0x247fbb, _0x5c351b);
    },
    'QPbSG': function (_0x4721bd, _0x318b22) {
      return _0x4721bd(_0x318b22);
    },
    'ZRHsJ': function (_0x555899, _0x183f74, _0x440bb8, _0x47d8c8) {
      return _0x555899(_0x183f74, _0x440bb8, _0x47d8c8);
    },
    'HPuHJ': function (_0x5f4d5f, _0x54caef) {
      return _0x5f4d5f + _0x54caef;
    },
    'wFTYx': "Action",
    'WkWzx': "warn",
    'yMRTW': function (_0x2b2efb, _0x551514, _0x549a45, _0x9f2c3f, _0x225e9e, _0x252367, _0x375942, _0xe31e3e) {
      return _0x2b2efb(_0x551514, _0x549a45, _0x9f2c3f, _0x225e9e, _0x252367, _0x375942, _0xe31e3e);
    }
  };
  try {
    if (!(await _0x34f568["BSLeu"](isBotAdmin, _0x2554ba, _0x152900))) return;
    const _0xd4dc85 = _0x34f568["QPbSG"](getGroupSettings, _0x152900);
    if (!_0xd4dc85[KEY]) return;
    const _0x15572c = _0x2cb2ae["message"];
    if (!_0x15572c) return;
    if (!_0x15572c["locationMessage"] && !_0x15572c["liveLocationMessage"]) return;
    if (await _0x34f568["ZRHsJ"](isSenderAdmin, _0x2554ba, _0x152900, _0x1441b2)) return;
    const _0x3648e1 = _0xd4dc85[_0x34f568["HPuHJ"](KEY, _0x34f568["wFTYx"])] || _0x34f568["WkWzx"];
    await _0x34f568["yMRTW"](runEnforcement, _0x2554ba, _0x2cb2ae, _0x152900, _0x1441b2, _0x3648e1, TITLE, REASON);
  } catch (_0x205328) {}
};
function actionWord(_0x1297c4) {
  const _0x1a2b9f = {
    'RvTFZ': function (_0x49bb7b, _0x91b013) {
      return _0x49bb7b === _0x91b013;
    },
    'cKliD': "warn",
    'baHfN': "deleted and warned",
    'RiDhn': function (_0x3dedc5, _0x36da5e) {
      return _0x3dedc5 === _0x36da5e;
    },
    'UmZaa': "delete",
    'IWOTW': "deleted silently",
    'jEoiP': "kick",
    'XCFIV': "silently kicked",
    'jGpiv': function (_0x3c74b4, _0x535c5e) {
      return _0x3c74b4 === _0x535c5e;
    },
    'uriez': "remove",
    'hKkQS': "deleted and user removed"
  };
  return _0x1a2b9f["RvTFZ"](_0x1297c4, _0x1a2b9f["cKliD"]) ? _0x1a2b9f["baHfN"] : _0x1a2b9f["RiDhn"](_0x1297c4, _0x1a2b9f["UmZaa"]) ? _0x1a2b9f["IWOTW"] : _0x1a2b9f["RiDhn"](_0x1297c4, _0x1a2b9f["jEoiP"]) ? _0x1a2b9f["XCFIV"] : _0x1a2b9f["jGpiv"](_0x1297c4, _0x1a2b9f["uriez"]) ? _0x1a2b9f["hKkQS"] : _0x1a2b9f["baHfN"];
}
