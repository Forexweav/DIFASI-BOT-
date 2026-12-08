const {
    isBotAdmin
  } = require("../lib/utils"),
  cleanId = _0x2ead41 => {
    const _0x5720be = {
      'RjfKi': function (_0x24b763, _0x518690) {
        return _0x24b763(_0x518690);
      }
    };
    if (!_0x2ead41) return '';
    return _0x5720be["RjfKi"](String, _0x2ead41)["replace"](/@.*$/, '')["replace"](/:\d+$/, '');
  };
module["exports"] = async _0x2078b4 => {
  const _0x393b84 = {
      'DxvcV': function (_0x3a72d9, _0x485473) {
        return _0x3a72d9(_0x485473);
      },
      'IElNE': "\u274C This command can only be used in groups!",
      'akeWR': "\u274C Only sudo/owner can use this command!",
      'TGGvB': function (_0x5a3096, _0x55cf61, _0x17834b) {
        return _0x5a3096(_0x55cf61, _0x17834b);
      },
      'IVJHm': function (_0x235077, _0x3ad620) {
        return _0x235077(_0x3ad620);
      },
      'PQngO': "\u274C I need to be an admin first!",
      'xmOrr': function (_0x1ebef1, _0x506d2a) {
        return _0x1ebef1(_0x506d2a);
      },
      'rugXn': function (_0x2c83ea, _0x2c9d6e) {
        return _0x2c83ea(_0x2c9d6e);
      },
      'UyswM': function (_0x3f8f46, _0x640498) {
        return _0x3f8f46 === _0x640498;
      },
      'elNtR': "admin",
      'rnZST': "superadmin",
      'BlINl': function (_0x2e9188, _0x4db3d4) {
        return _0x2e9188(_0x4db3d4);
      },
      'blPFs': function (_0x32739a, _0x3160f3) {
        return _0x32739a === _0x3160f3;
      },
      'wjiCC': function (_0x54c6fc, _0x4b2ac6) {
        return _0x54c6fc === _0x4b2ac6;
      },
      'PhqBX': function (_0x6c2347, _0x5e0e9b) {
        return _0x6c2347 && _0x5e0e9b;
      },
      'PBgyo': "\u2705 No other admins to demote.",
      'aBibp': "demote",
      'lOYOM': function (_0x573412, _0xac7a50) {
        return _0x573412(_0xac7a50);
      },
      'AAexw': function (_0x13f02e, _0x12c818) {
        return _0x13f02e(_0x12c818);
      },
      'mAuBF': function (_0x41644e, _0x488d16) {
        return _0x41644e + _0x488d16;
      },
      'MnleM': "\u274C Failed to demote all: "
    },
    {
      sock: _0x5e9cbf,
      jid: _0x39d1ae,
      fromGroup: _0x41c7ef,
      isSudo: _0x4b7663,
      reply: _0x5bdecd,
      sender: _0x2c92d1
    } = _0x2078b4;
  if (!_0x41c7ef) return _0x393b84["DxvcV"](_0x5bdecd, _0x393b84["IElNE"]);
  if (!_0x4b7663) return _0x393b84["DxvcV"](_0x5bdecd, _0x393b84["akeWR"]);
  const _0x102234 = await _0x393b84["TGGvB"](isBotAdmin, _0x5e9cbf, _0x39d1ae);
  if (!_0x102234) return _0x393b84["IVJHm"](_0x5bdecd, _0x393b84["PQngO"]);
  try {
    const _0x563353 = await _0x5e9cbf["groupMetadata"](_0x39d1ae),
      _0x4ef9f8 = _0x563353["participants"] || [],
      _0xa8d8c = _0x393b84["IVJHm"](cleanId, _0x5e9cbf["user"]?.['id']),
      _0x24f8bb = _0x393b84["xmOrr"](cleanId, _0x5e9cbf["user"]?.["lid"]),
      _0x400d18 = _0x393b84["rugXn"](cleanId, _0x2c92d1);
    let _0x3f9e8b = [];
    for (let _0x497afc of _0x4ef9f8) {
      const _0x50243d = _0x393b84["UyswM"](_0x497afc["admin"], _0x393b84["elNtR"]) || _0x393b84["UyswM"](_0x497afc["admin"], _0x393b84["rnZST"]);
      if (!_0x50243d) continue;
      const _0x4c5169 = _0x393b84["BlINl"](cleanId, _0x497afc['id']),
        _0x1bf74a = _0x393b84["DxvcV"](cleanId, _0x497afc["lid"]),
        _0x468d6c = _0xa8d8c && (_0x393b84["blPFs"](_0x4c5169, _0xa8d8c) || _0x393b84["blPFs"](_0x1bf74a, _0xa8d8c)) || _0x24f8bb && (_0x393b84["blPFs"](_0x4c5169, _0x24f8bb) || _0x393b84["UyswM"](_0x1bf74a, _0x24f8bb)),
        _0x5439dc = _0x400d18 && (_0x393b84["blPFs"](_0x4c5169, _0x400d18) || _0x393b84["wjiCC"](_0x1bf74a, _0x400d18));
      _0x393b84["PhqBX"](!_0x468d6c, !_0x5439dc) && _0x3f9e8b["push"](_0x497afc['id']);
    }
    if (_0x393b84["blPFs"](_0x3f9e8b["length"], 0)) return _0x393b84["DxvcV"](_0x5bdecd, _0x393b84["PBgyo"]);
    await _0x5e9cbf["groupParticipantsUpdate"](_0x39d1ae, _0x3f9e8b, _0x393b84["aBibp"]), await _0x393b84["lOYOM"](_0x5bdecd, "\u2705 Successfully demoted *" + _0x3f9e8b["length"] + "* admins.");
  } catch (_0x4f16e0) {
    await _0x393b84["AAexw"](_0x5bdecd, _0x393b84["mAuBF"](_0x393b84["MnleM"], _0x4f16e0["message"]));
  }
};
