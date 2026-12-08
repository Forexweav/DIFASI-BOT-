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
  KEY = "antiphoto",
  TITLE = "\uD83D\uDCF7 ANTI PHOTO",
  REASON = "Sending photos is not allowed here";
module["exports"] = async _0x4dd45a => {
  const _0x3e01df = {
      'yZamq': function (_0x4688aa, _0x3f065f) {
        return _0x4688aa(_0x3f065f);
      },
      'MnKNA': "\u274C This command can only be used in groups!",
      'sIDAg': "\u274C Only sudo/owner can use this command!",
      'TnxZm': function (_0x3ba04c, _0x208d88, _0x18a91a) {
        return _0x3ba04c(_0x208d88, _0x18a91a);
      },
      'YwdDr': function (_0x168528, _0x82c0e) {
        return _0x168528(_0x82c0e);
      },
      'DwhSh': function (_0x491b5c, _0x1fadb1) {
        return _0x491b5c + _0x1fadb1;
      },
      'DQxyA': "\uD83D\uDCF7 *ANTI PHOTO*\n",
      'kwfHj': "\u274C *I need to be an admin first!*\n",
      'mJyEb': "_Make me an admin before enabling_\n",
      'KwQol': function (_0x2f3951, _0x2fa455) {
        return _0x2f3951(_0x2fa455);
      },
      'CYRBb': function (_0x41c598, _0x16ba9f, _0x195e95, _0x17ed78) {
        return _0x41c598(_0x16ba9f, _0x195e95, _0x17ed78);
      },
      'MfcYh': function (_0x3fb99d, _0x36fa8c) {
        return _0x3fb99d(_0x36fa8c);
      },
      'nWdTf': function (_0xb436d2, _0x40baec) {
        return _0xb436d2 + _0x40baec;
      },
      'OFolW': function (_0x5f1f76, _0x4d48e3) {
        return _0x5f1f76 + _0x4d48e3;
      },
      'SzyYO': function (_0x8097e7, _0x4934f3) {
        return _0x8097e7 + _0x4934f3;
      },
      'GsUAe': "*Actions:* warn, delete, remove, kick\n",
      'zKDfa': "\uD83D\uDCCD *Current:* ",
      'ykBYs': "ON \u2705",
      'bgRJo': "OFF \u274C",
      'jbzFR': "\u2699\uFE0F *Action:* ",
      'kBLlI': function (_0x4dcece, _0x4a9ac7) {
        return _0x4dcece + _0x4a9ac7;
      },
      'zfqmi': "Action",
      'nHmuh': "warn",
      'SiWgV': "_Example: .antiphoto kick | .antiphoto off_\n",
      'tyNov': function (_0x1cb042, _0x10d8c8, _0x3d18eb) {
        return _0x1cb042(_0x10d8c8, _0x3d18eb);
      },
      'pqiJi': function (_0x113b79, _0x2f630e) {
        return _0x113b79 + _0x2f630e;
      },
      'IVWPv': function (_0x34028b, _0x29fec7) {
        return _0x34028b(_0x29fec7);
      },
      'rCybu': function (_0x4a9712, _0x3f27ac) {
        return _0x4a9712 + _0x3f27ac;
      },
      'YHivp': function (_0x9a2223, _0x4c0165) {
        return _0x9a2223 + _0x4c0165;
      },
      'awtgV': function (_0x2a7411, _0x142924) {
        return _0x2a7411 + _0x142924;
      },
      'oFvLd': "_Photos from non-admins will be ",
      'mTKCQ': function (_0x5b1cbb, _0x4023a8) {
        return _0x5b1cbb(_0x4023a8);
      },
      'JmtrP': "_Anti-photo disabled_\n"
    },
    {
      reply: _0x31b706,
      jid: _0x2d2915,
      fromGroup: _0x141a1f,
      args: _0x1de3f5,
      isSudo: _0x34a405,
      sock: _0x2a604e
    } = _0x4dd45a;
  if (!_0x141a1f) return _0x3e01df["yZamq"](_0x31b706, _0x3e01df["MnKNA"]);
  if (!_0x34a405) return _0x3e01df["yZamq"](_0x31b706, _0x3e01df["sIDAg"]);
  const _0x1f519d = await _0x3e01df["TnxZm"](isBotAdmin, _0x2a604e, _0x2d2915);
  if (!_0x1f519d) return _0x3e01df["YwdDr"](_0x31b706, _0x3e01df["DwhSh"](_0x3e01df["DwhSh"](_0x3e01df["DQxyA"], _0x3e01df["kwfHj"]), _0x3e01df["mJyEb"]));
  const _0x53fbbb = _0x3e01df["KwQol"](getGroupSettings, _0x2d2915),
    _0x18c85d = _0x3e01df["CYRBb"](parseEnforcerArgs, _0x1de3f5, _0x53fbbb, KEY);
  if (_0x18c85d["error"]) return _0x3e01df["MfcYh"](_0x31b706, _0x3e01df["nWdTf"](_0x3e01df["nWdTf"](_0x3e01df["nWdTf"](_0x3e01df["OFolW"](_0x3e01df["DwhSh"](_0x3e01df["nWdTf"](_0x3e01df["OFolW"](_0x3e01df["OFolW"](_0x3e01df["DwhSh"](_0x3e01df["SzyYO"](_0x3e01df["DQxyA"], _0x18c85d["replyText"]), '\x0a'), _0x3e01df["GsUAe"]), _0x3e01df["zKDfa"]), _0x53fbbb[KEY] ? _0x3e01df["ykBYs"] : _0x3e01df["bgRJo"]), '\x0a'), _0x3e01df["jbzFR"]), _0x53fbbb[_0x3e01df["kBLlI"](KEY, _0x3e01df["zfqmi"])] || _0x3e01df["nHmuh"]), '\x0a'), _0x3e01df["SiWgV"]));
  _0x3e01df["tyNov"](saveGroupSettings, _0x2d2915, {
    [KEY]: _0x18c85d["enabled"],
    [_0x3e01df["pqiJi"](KEY, _0x3e01df["zfqmi"])]: _0x18c85d["action"]
  }), await _0x3e01df["IVWPv"](_0x31b706, _0x3e01df["rCybu"](_0x3e01df["pqiJi"](_0x3e01df["nWdTf"](_0x3e01df["DQxyA"], _0x18c85d["replyText"]), '\x0a'), _0x18c85d["enabled"] ? _0x3e01df["YHivp"](_0x3e01df["awtgV"](_0x3e01df["oFvLd"], _0x3e01df["mTKCQ"](actionWord, _0x18c85d["action"])), '_\x0a') : _0x3e01df["JmtrP"]));
}, module["exports"]["enforce"] = async (_0x509590, _0xff34f2, _0x25c95c, _0x5c0108) => {
  const _0x202559 = {
    'ofqmx': function (_0xf0d759, _0x16869e, _0x410661) {
      return _0xf0d759(_0x16869e, _0x410661);
    },
    'ZVXnA': function (_0x3081b6, _0x211b0d) {
      return _0x3081b6(_0x211b0d);
    },
    'TFHYi': function (_0x247c18, _0x21bded, _0x4d715c, _0x477366) {
      return _0x247c18(_0x21bded, _0x4d715c, _0x477366);
    },
    'RuMCN': function (_0x3044e3, _0x22966f) {
      return _0x3044e3 + _0x22966f;
    },
    'ptVFX': "Action",
    'gUTZd': "warn",
    'iexNe': function (_0x35d6b0, _0x1dfebb, _0x489800, _0x43dcbf, _0x17476d, _0x5ef558, _0xc9266b, _0x5ab0dd) {
      return _0x35d6b0(_0x1dfebb, _0x489800, _0x43dcbf, _0x17476d, _0x5ef558, _0xc9266b, _0x5ab0dd);
    }
  };
  try {
    if (!(await _0x202559["ofqmx"](isBotAdmin, _0x509590, _0x25c95c))) return;
    const _0x1ae03f = _0x202559["ZVXnA"](getGroupSettings, _0x25c95c);
    if (!_0x1ae03f[KEY]) return;
    const _0x2d8e7b = _0xff34f2["message"];
    if (!_0x2d8e7b || !_0x2d8e7b["imageMessage"]) return;
    if (_0x2d8e7b["imageMessage"]["viewOnce"]) return;
    if (await _0x202559["TFHYi"](isSenderAdmin, _0x509590, _0x25c95c, _0x5c0108)) return;
    const _0x4f4511 = _0x1ae03f[_0x202559["RuMCN"](KEY, _0x202559["ptVFX"])] || _0x202559["gUTZd"];
    await _0x202559["iexNe"](runEnforcement, _0x509590, _0xff34f2, _0x25c95c, _0x5c0108, _0x4f4511, TITLE, REASON);
  } catch (_0x51b8bf) {}
};
function actionWord(_0x250d41) {
  const _0x1bc26b = {
    'olVEm': function (_0x52b7ec, _0x862168) {
      return _0x52b7ec === _0x862168;
    },
    'TAYtE': "warn",
    'HfKlY': "deleted and warned",
    'dgGWs': "delete",
    'zzpqy': "deleted silently",
    'iVCxX': "kick",
    'wEQiT': "silently kicked",
    'rKuiZ': function (_0x58e31a, _0x23c75d) {
      return _0x58e31a === _0x23c75d;
    },
    'AklVK': "remove",
    'dbgqo': "deleted and user removed"
  };
  return _0x1bc26b["olVEm"](_0x250d41, _0x1bc26b["TAYtE"]) ? _0x1bc26b["HfKlY"] : _0x1bc26b["olVEm"](_0x250d41, _0x1bc26b["dgGWs"]) ? _0x1bc26b["zzpqy"] : _0x1bc26b["olVEm"](_0x250d41, _0x1bc26b["iVCxX"]) ? _0x1bc26b["wEQiT"] : _0x1bc26b["rKuiZ"](_0x250d41, _0x1bc26b["AklVK"]) ? _0x1bc26b["dbgqo"] : _0x1bc26b["HfKlY"];
}
