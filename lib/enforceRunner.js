'use strict';

const {
    jidToNum,
    getWarnCount,
    setWarnCount
  } = require("./utils"),
  VALID_ACTIONS = new Set(["warn", "delete", "remove", "kick"]);
async function runEnforcement(_0x5bbf33, _0x42230d, _0xcabad1, _0x3f5b89, _0x583fd4, _0x4d70e5, _0x4f4cd7) {
  const _0x26df30 = {
    'brigo': "warn",
    'WcEFB': function (_0x5043c1, _0x98dccc) {
      return _0x5043c1(_0x98dccc);
    },
    'OddxN': function (_0x881456, _0x5a6138) {
      return _0x881456 === _0x5a6138;
    },
    'rYaxM': "delete",
    'GDFXJ': function (_0x557e0a, _0xd528be) {
      return _0x557e0a === _0xd528be;
    },
    'acuTF': "kick",
    'gvrGt': "remove",
    'jhqEq': function (_0x147019, _0xd2b380) {
      return _0x147019 === _0xd2b380;
    },
    'PninI': function (_0xf48d64, _0xb9145c) {
      return _0xf48d64 + _0xb9145c;
    },
    'AMlfH': function (_0x3fab7e, _0x383cb0, _0x48d802) {
      return _0x3fab7e(_0x383cb0, _0x48d802);
    },
    'tvGFy': function (_0x86d256, _0x4ef25d, _0x5e3184, _0x56cae9) {
      return _0x86d256(_0x4ef25d, _0x5e3184, _0x56cae9);
    },
    'FNhtW': function (_0x25c77f, _0x4fd332) {
      return _0x25c77f >= _0x4fd332;
    },
    'tFFFx': function (_0x49abfc, _0x520858) {
      return _0x49abfc === _0x520858;
    }
  };
  if (!VALID_ACTIONS["has"](_0x583fd4)) _0x583fd4 = _0x26df30["brigo"];
  const _0x12a6bb = _0x26df30["WcEFB"](jidToNum, _0x3f5b89);
  try {
    await _0x5bbf33["sendMessage"](_0xcabad1, {
      'delete': _0x42230d["key"]
    });
  } catch (_0x46473a) {}
  if (_0x26df30["OddxN"](_0x583fd4, _0x26df30["rYaxM"])) return;
  if (_0x26df30["GDFXJ"](_0x583fd4, _0x26df30["acuTF"])) {
    try {
      await _0x5bbf33["groupParticipantsUpdate"](_0xcabad1, [_0x3f5b89], _0x26df30["gvrGt"]);
    } catch (_0x2fa2ad) {}
    return;
  }
  if (_0x26df30["jhqEq"](_0x583fd4, _0x26df30["brigo"])) {
    const _0x443f8c = _0x26df30["PninI"](_0x26df30["AMlfH"](getWarnCount, _0xcabad1, _0x12a6bb), 1);
    _0x26df30["tvGFy"](setWarnCount, _0xcabad1, _0x12a6bb, _0x443f8c);
    if (_0x26df30["FNhtW"](_0x443f8c, 3)) try {
      await _0x5bbf33["groupParticipantsUpdate"](_0xcabad1, [_0x3f5b89], _0x26df30["gvrGt"]), await _0x5bbf33["sendMessage"](_0xcabad1, {
        'text': "\uD83D\uDEA8 @" + _0x12a6bb + " removed after *3 warnings!*\n" + _0x4d70e5 + '\x0a_' + _0x4f4cd7 + '_',
        'mentions': [_0x3f5b89]
      });
    } catch (_0x1cea64) {} else try {
      await _0x5bbf33["sendMessage"](_0xcabad1, {
        'text': "\u26A0\uFE0F @" + _0x12a6bb + " \u2014 " + _0x4f4cd7 + '\x0a' + _0x4d70e5 + "\n\uD83D\uDD22 *Warning " + _0x443f8c + "/3*",
        'mentions': [_0x3f5b89]
      });
    } catch (_0x35dfb1) {}
    return;
  }
  if (_0x26df30["tFFFx"](_0x583fd4, _0x26df30["gvrGt"])) try {
    await _0x5bbf33["groupParticipantsUpdate"](_0xcabad1, [_0x3f5b89], _0x26df30["gvrGt"]), await _0x5bbf33["sendMessage"](_0xcabad1, {
      'text': "\uD83D\uDEAB @" + _0x12a6bb + " was removed.\n" + _0x4d70e5 + '\x0a_' + _0x4f4cd7 + '_',
      'mentions': [_0x3f5b89]
    });
  } catch (_0x15f99a) {}
}
module["exports"] = {
  'runEnforcement': runEnforcement,
  'VALID_ACTIONS': VALID_ACTIONS
};
