'use strict';

const {
    saveGroupSettings,
    getGroupSettings,
    isBotAdmin,
    isSenderAdmin,
    addWarn,
    resetWarns,
    jidToNum
  } = require("../lib/utils"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  MEDIA_TYPES = ["imageMessage", "videoMessage", "audioMessage", "documentMessage", "stickerMessage"];
module["exports"] = async _0x34ceee => {
  const _0x5d90eb = {
      'Gicdd': function (_0x6d3d42, _0x358c1a) {
        return _0x6d3d42(_0x358c1a);
      },
      'ffvbh': "\u274C This command can only be used in groups!",
      'Aoahg': "\u274C Only sudo/owner can use this command!",
      'RTHPW': function (_0x4ae8f1, _0x2de4d2, _0x2795a8) {
        return _0x4ae8f1(_0x2de4d2, _0x2795a8);
      },
      'Jvkxj': function (_0x758d64, _0x1552a4) {
        return _0x758d64(_0x1552a4);
      },
      'uzPJS': function (_0x2eb012, _0x2f9833) {
        return _0x2eb012 + _0x2f9833;
      },
      'qMugY': function (_0x3b1a05, _0x372619) {
        return _0x3b1a05 + _0x372619;
      },
      'wsJAN': "\uD83C\uDFA5 *ANTI MEDIA*\n",
      'DOPrS': "\u274C *I need to be an admin first!*\n",
      'bGwrF': "_Make me an admin before enabling_\n",
      'pJiop': function (_0x495e61, _0x1f6200) {
        return _0x495e61(_0x1f6200);
      },
      'UEHfl': function (_0x1ca57c, _0x3ffc16, _0x4639bc, _0x358dde) {
        return _0x1ca57c(_0x3ffc16, _0x4639bc, _0x358dde);
      },
      'qyIOp': "antimedia",
      'xbiaR': function (_0x407a9e, _0x2eec76) {
        return _0x407a9e + _0x2eec76;
      },
      'tScpp': function (_0x4b6ed8, _0x17e070) {
        return _0x4b6ed8 + _0x17e070;
      },
      'tGBpS': function (_0x2738e4, _0x400e36) {
        return _0x2738e4 + _0x400e36;
      },
      'pPIab': function (_0x4ccdff, _0x4e0bc9) {
        return _0x4ccdff + _0x4e0bc9;
      },
      'aUfTr': function (_0x95e3e9, _0x3344fe) {
        return _0x95e3e9 + _0x3344fe;
      },
      'oEOIV': "*Actions:* warn, delete, remove, kick\n",
      'LuKao': "\uD83D\uDCCD *Current:* ",
      'usqkI': "ON \u2705",
      'MYpZe': "OFF \u274C",
      'sugyi': "\u2699\uFE0F *Action:* ",
      'WnKiA': "warn",
      'Ugkmq': "\u2139\uFE0F _View-once messages are exempt_\n",
      'UiKCS': "_Example: .antimedia kick | .antimedia off_\n",
      'zjGfl': function (_0x3656a0, _0x11d562) {
        return _0x3656a0(_0x11d562);
      },
      'JHDvs': function (_0x3fddb1, _0x3bec56) {
        return _0x3fddb1 + _0x3bec56;
      },
      'QmHwP': function (_0xc96805, _0x4b3d6f) {
        return _0xc96805 + _0x4b3d6f;
      },
      'BZrxQ': function (_0x17b94d, _0x267609) {
        return _0x17b94d + _0x267609;
      },
      'NiNGA': function (_0x5f4f24, _0x17d3f3) {
        return _0x5f4f24 + _0x17d3f3;
      },
      'GFzeX': "_Media from non-admins will be ",
      'xcMhS': function (_0xf5e525, _0x589136) {
        return _0xf5e525 === _0x589136;
      },
      'CdSKW': "warned (3 = kick)",
      'djMLH': function (_0x50b4ec, _0x56e98c) {
        return _0x50b4ec === _0x56e98c;
      },
      'UuqXO': "delete",
      'XTsfe': "silently deleted",
      'frRcO': "kick",
      'AQRht': "silently kicked",
      'iWOoZ': "deleted and sender kicked",
      'VdNkE': "_View-once is exempt_\n",
      'LnHlT': "_Media is now allowed_\n"
    },
    {
      reply: _0x3ba46a,
      jid: _0x347754,
      fromGroup: _0x20f6cc,
      args: _0x422985,
      isSudo: _0x2ead3f,
      sock: _0x43f618
    } = _0x34ceee;
  if (!_0x20f6cc) return _0x5d90eb["Gicdd"](_0x3ba46a, _0x5d90eb["ffvbh"]);
  if (!_0x2ead3f) return _0x5d90eb["Gicdd"](_0x3ba46a, _0x5d90eb["Aoahg"]);
  const _0x2ca67d = await _0x5d90eb["RTHPW"](isBotAdmin, _0x43f618, _0x347754);
  if (!_0x2ca67d) return _0x5d90eb["Jvkxj"](_0x3ba46a, _0x5d90eb["uzPJS"](_0x5d90eb["qMugY"](_0x5d90eb["wsJAN"], _0x5d90eb["DOPrS"]), _0x5d90eb["bGwrF"]));
  const _0x58568e = _0x5d90eb["pJiop"](getGroupSettings, _0x347754),
    _0x4402b9 = _0x5d90eb["UEHfl"](parseEnforcerArgs, _0x422985, _0x58568e, _0x5d90eb["qyIOp"]);
  if (_0x4402b9["error"]) return _0x5d90eb["pJiop"](_0x3ba46a, _0x5d90eb["uzPJS"](_0x5d90eb["uzPJS"](_0x5d90eb["xbiaR"](_0x5d90eb["tScpp"](_0x5d90eb["tGBpS"](_0x5d90eb["uzPJS"](_0x5d90eb["qMugY"](_0x5d90eb["xbiaR"](_0x5d90eb["pPIab"](_0x5d90eb["aUfTr"](_0x5d90eb["tScpp"](_0x5d90eb["wsJAN"], _0x4402b9["replyText"]), '\x0a'), _0x5d90eb["oEOIV"]), _0x5d90eb["LuKao"]), _0x58568e["antimedia"] ? _0x5d90eb["usqkI"] : _0x5d90eb["MYpZe"]), '\x0a'), _0x5d90eb["sugyi"]), _0x58568e["antimediaAction"] || _0x5d90eb["WnKiA"]), '\x0a'), _0x5d90eb["Ugkmq"]), _0x5d90eb["UiKCS"]));
  _0x5d90eb["RTHPW"](saveGroupSettings, _0x347754, {
    'antimedia': _0x4402b9["enabled"],
    'antimediaAction': _0x4402b9["action"]
  }), await _0x5d90eb["zjGfl"](_0x3ba46a, _0x5d90eb["JHDvs"](_0x5d90eb["JHDvs"](_0x5d90eb["pPIab"](_0x5d90eb["wsJAN"], _0x4402b9["replyText"]), '\x0a'), _0x4402b9["enabled"] ? _0x5d90eb["QmHwP"](_0x5d90eb["BZrxQ"](_0x5d90eb["NiNGA"](_0x5d90eb["GFzeX"], _0x5d90eb["xcMhS"](_0x4402b9["action"], _0x5d90eb["WnKiA"]) ? _0x5d90eb["CdSKW"] : _0x5d90eb["djMLH"](_0x4402b9["action"], _0x5d90eb["UuqXO"]) ? _0x5d90eb["XTsfe"] : _0x5d90eb["xcMhS"](_0x4402b9["action"], _0x5d90eb["frRcO"]) ? _0x5d90eb["AQRht"] : _0x5d90eb["iWOoZ"]), '_\x0a'), _0x5d90eb["VdNkE"]) : _0x5d90eb["LnHlT"]));
}, module["exports"]["enforce"] = async (_0x41df79, _0x4a2e99, _0x2f46b9, _0x1599c4) => {
  const _0x9fdb84 = {
    'GgUxB': function (_0x22fe9c, _0x1faa80, _0x36989b) {
      return _0x22fe9c(_0x1faa80, _0x36989b);
    },
    'OnJon': function (_0x457fe7, _0x45e1e6) {
      return _0x457fe7(_0x45e1e6);
    },
    'mKIcb': function (_0x3cfa1e, _0x41165b) {
      return _0x3cfa1e === _0x41165b;
    },
    'XBpbg': "viewOnceMessage",
    'kOTzH': function (_0x17e667, _0x371810) {
      return _0x17e667 === _0x371810;
    },
    'WGGNN': "viewOnceMessageV2",
    'ydtgx': function (_0x5041e6, _0x447ab8) {
      return _0x5041e6 === _0x447ab8;
    },
    'wgonF': "viewOnceMessageV2Extension",
    'UXhdW': function (_0x3379bc, _0x138e53, _0xe882f9, _0x28a332) {
      return _0x3379bc(_0x138e53, _0xe882f9, _0x28a332);
    },
    'etGnl': "warn",
    'ggefV': "delete",
    'CyvjC': "remove",
    'nmpnc': "kick",
    'xAopO': function (_0x20e2b9, _0x474c61) {
      return _0x20e2b9 === _0x474c61;
    },
    'dgfxa': function (_0x2557e6, _0x429945) {
      return _0x2557e6 === _0x429945;
    },
    'NuxpB': "antimedia",
    'xmCGz': function (_0x3407c5, _0x25c0f4) {
      return _0x3407c5 >= _0x25c0f4;
    },
    'CQbMv': function (_0x2ae9e3, _0x2bb4a9) {
      return _0x2ae9e3 + _0x2bb4a9;
    },
    'OrAuw': "\uD83D\uDEA8 @",
    'ftbhL': " removed after *3 warnings!*\n",
    'TqWmi': "For sending media",
    'OyOkb': function (_0x216b20, _0x168ad3) {
      return _0x216b20 + _0x168ad3;
    },
    'AXvlD': function (_0x940d9c, _0x228591) {
      return _0x940d9c + _0x228591;
    },
    'IBPjw': function (_0x53d457, _0x56b045) {
      return _0x53d457 + _0x56b045;
    },
    'iRjEl': function (_0x221efb, _0x10e4f6) {
      return _0x221efb + _0x10e4f6;
    },
    'oUXME': "\u26A0\uFE0F *Warning ",
    'FjOAe': "/3* \u2014 @",
    'zPrrv': "\uD83D\uDDBC\uFE0F _Media is not allowed in this group!_\n",
    'rtgYN': function (_0x3ce0df, _0x1f1b54) {
      return _0x3ce0df === _0x1f1b54;
    },
    'mdiUv': "\uD83D\uDEA8 _One more = removal!_\n",
    'gMOrn': function (_0x381921, _0x2b636d) {
      return _0x381921 + _0x2b636d;
    },
    'ZObnG': function (_0xf06fa, _0xa3711a) {
      return _0xf06fa + _0xa3711a;
    },
    'rbNZm': "\uD83D\uDEAB @",
    'kATzT': " removed for sending media!"
  };
  try {
    const _0x418771 = await _0x9fdb84["GgUxB"](isBotAdmin, _0x41df79, _0x2f46b9);
    if (!_0x418771) return;
    const _0x4aeb71 = _0x9fdb84["OnJon"](getGroupSettings, _0x2f46b9);
    if (!_0x4aeb71["antimedia"]) return;
    const _0x59abcc = Object["keys"](_0x4a2e99["message"] || {})[0];
    if (!_0x59abcc) return;
    if (_0x9fdb84["mKIcb"](_0x59abcc, _0x9fdb84["XBpbg"]) || _0x9fdb84["kOTzH"](_0x59abcc, _0x9fdb84["WGGNN"]) || _0x9fdb84["ydtgx"](_0x59abcc, _0x9fdb84["wgonF"])) return;
    const _0x1f6cfb = _0x4a2e99["message"]?.[_0x59abcc]?.["message"] ? Object["keys"](_0x4a2e99["message"][_0x59abcc]["message"])[0] : _0x59abcc;
    if (!MEDIA_TYPES["includes"](_0x1f6cfb) && !MEDIA_TYPES["includes"](_0x59abcc)) return;
    const _0x298dff = await _0x9fdb84["UXhdW"](isSenderAdmin, _0x41df79, _0x2f46b9, _0x1599c4);
    if (_0x298dff) return;
    const _0x3f4bb9 = _0x4aeb71["antimediaAction"] || _0x9fdb84["etGnl"];
    if (![_0x9fdb84["etGnl"], _0x9fdb84["ggefV"], _0x9fdb84["CyvjC"], _0x9fdb84["nmpnc"]]["includes"](_0x3f4bb9)) return;
    const _0x50fbce = _0x9fdb84["OnJon"](jidToNum, _0x1599c4);
    await new Promise(_0x4f97ec => setTimeout(_0x4f97ec, 1000));
    try {
      await _0x41df79["sendMessage"](_0x2f46b9, {
        'delete': _0x4a2e99["key"]
      });
    } catch (_0x3fb486) {
      return;
    }
    if (_0x9fdb84["xAopO"](_0x3f4bb9, _0x9fdb84["ggefV"])) return;
    if (_0x9fdb84["ydtgx"](_0x3f4bb9, _0x9fdb84["nmpnc"])) {
      try {
        await _0x41df79["groupParticipantsUpdate"](_0x2f46b9, [_0x1599c4], _0x9fdb84["CyvjC"]);
      } catch (_0x5ade98) {}
      return;
    }
    if (_0x9fdb84["dgfxa"](_0x3f4bb9, _0x9fdb84["etGnl"])) {
      const _0x17dca8 = _0x9fdb84["UXhdW"](addWarn, _0x2f46b9, _0x50fbce, _0x9fdb84["NuxpB"]);
      if (_0x9fdb84["xmCGz"](_0x17dca8, 3)) {
        _0x9fdb84["GgUxB"](resetWarns, _0x2f46b9, _0x50fbce);
        try {
          await _0x41df79["groupParticipantsUpdate"](_0x2f46b9, [_0x1599c4], _0x9fdb84["CyvjC"]), await _0x41df79["sendMessage"](_0x2f46b9, {
            'text': _0x9fdb84["CQbMv"](_0x9fdb84["CQbMv"](_0x9fdb84["CQbMv"](_0x9fdb84["OrAuw"], _0x50fbce), _0x9fdb84["ftbhL"]), _0x9fdb84["TqWmi"]),
            'mentions': [_0x1599c4]
          });
        } catch (_0x193924) {}
      } else await _0x41df79["sendMessage"](_0x2f46b9, {
        'text': _0x9fdb84["OyOkb"](_0x9fdb84["AXvlD"](_0x9fdb84["OyOkb"](_0x9fdb84["CQbMv"](_0x9fdb84["IBPjw"](_0x9fdb84["iRjEl"](_0x9fdb84["oUXME"], _0x17dca8), _0x9fdb84["FjOAe"]), _0x50fbce), '\x0a'), _0x9fdb84["zPrrv"]), _0x9fdb84["rtgYN"](_0x17dca8, 2) ? _0x9fdb84["mdiUv"] : ''),
        'mentions': [_0x1599c4]
      });
      return;
    }
    if (_0x9fdb84["dgfxa"](_0x3f4bb9, _0x9fdb84["CyvjC"])) {
      try {
        await _0x41df79["groupParticipantsUpdate"](_0x2f46b9, [_0x1599c4], _0x9fdb84["CyvjC"]), await _0x41df79["sendMessage"](_0x2f46b9, {
          'text': _0x9fdb84["gMOrn"](_0x9fdb84["ZObnG"](_0x9fdb84["rbNZm"], _0x50fbce), _0x9fdb84["kATzT"]),
          'mentions': [_0x1599c4]
        });
      } catch (_0x107b0a) {}
      return;
    }
  } catch (_0x5e3e09) {}
};
