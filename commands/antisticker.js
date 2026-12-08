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
  } = require("../functions/enforce");
module["exports"] = async _0x24b1f0 => {
  const _0x151200 = {
      'BeMCy': function (_0x4fe744, _0x330de8) {
        return _0x4fe744(_0x330de8);
      },
      'VHgEZ': "\u274C This command can only be used in groups!",
      'onGXH': function (_0x579eb4, _0x4c323f) {
        return _0x579eb4(_0x4c323f);
      },
      'cUATs': "\u274C Only sudo/owner can use this command!",
      'jwBfY': function (_0x3e2f81, _0x2e9f4a, _0x57bdf6) {
        return _0x3e2f81(_0x2e9f4a, _0x57bdf6);
      },
      'SWpzN': function (_0x3a8cd0, _0x1eacac) {
        return _0x3a8cd0(_0x1eacac);
      },
      'WdEzR': function (_0xc6093, _0x2aba05) {
        return _0xc6093 + _0x2aba05;
      },
      'frFmG': "\uD83C\uDFAD *ANTI STICKER*\n",
      'XZcpD': "\u274C *I need to be an admin first!*\n",
      'bHSms': "_Make me an admin before enabling_\n",
      'Ogtkj': function (_0x18afe0, _0x2853ed) {
        return _0x18afe0(_0x2853ed);
      },
      'AyEsD': function (_0x559a58, _0x56b68d, _0x285591, _0x2b2518) {
        return _0x559a58(_0x56b68d, _0x285591, _0x2b2518);
      },
      'Sofvo': "antisticker",
      'NXakF': function (_0x404ade, _0x2fa8ff) {
        return _0x404ade + _0x2fa8ff;
      },
      'jhXov': function (_0x32b0f1, _0xf3256e) {
        return _0x32b0f1 + _0xf3256e;
      },
      'CesqO': function (_0x38caf3, _0x1ec06f) {
        return _0x38caf3 + _0x1ec06f;
      },
      'AWZaY': function (_0x4b96ef, _0x42db88) {
        return _0x4b96ef + _0x42db88;
      },
      'czBIB': "*Actions:* warn, delete, remove, kick\n",
      'WJGKR': "\uD83D\uDCCD *Current:* ",
      'HwGxL': "ON \u2705",
      'yljJM': "OFF \u274C",
      'fqwuC': "\u2699\uFE0F *Action:* ",
      'NVYDy': "warn",
      'TtlWv': "_Example: .antisticker kick | .antisticker off_\n",
      'vOQkr': function (_0x1d2fca, _0x401e31, _0x2d3ab3) {
        return _0x1d2fca(_0x401e31, _0x2d3ab3);
      },
      'MQqZF': function (_0x1211f2, _0x2562bc) {
        return _0x1211f2(_0x2562bc);
      },
      'PsJMx': function (_0x96550c, _0x183a37) {
        return _0x96550c + _0x183a37;
      },
      'HLSSC': function (_0x527edf, _0x4a8231) {
        return _0x527edf + _0x4a8231;
      },
      'GRLgz': "_Stickers from non-admins will be ",
      'UgcOB': function (_0x452380, _0x51921c) {
        return _0x452380 === _0x51921c;
      },
      'usawv': "warned (3 = kick)",
      'Wpbra': "delete",
      'HXpUL': "silently deleted",
      'dAoHy': "kick",
      'GNzBG': "silently kicked",
      'jFVjP': "deleted and sender kicked",
      'YhIQR': "_Stickers are now allowed_\n"
    },
    {
      reply: _0x5ad95a,
      jid: _0x459e0f,
      fromGroup: _0x1af013,
      args: _0x2d1a57,
      isSudo: _0x2ddeaa,
      sock: _0x2d50f0
    } = _0x24b1f0;
  if (!_0x1af013) return _0x151200["BeMCy"](_0x5ad95a, _0x151200["VHgEZ"]);
  if (!_0x2ddeaa) return _0x151200["onGXH"](_0x5ad95a, _0x151200["cUATs"]);
  const _0x3ebd7d = await _0x151200["jwBfY"](isBotAdmin, _0x2d50f0, _0x459e0f);
  if (!_0x3ebd7d) return _0x151200["SWpzN"](_0x5ad95a, _0x151200["WdEzR"](_0x151200["WdEzR"](_0x151200["frFmG"], _0x151200["XZcpD"]), _0x151200["bHSms"]));
  const _0x29b6b7 = _0x151200["Ogtkj"](getGroupSettings, _0x459e0f),
    _0x2c71df = _0x151200["AyEsD"](parseEnforcerArgs, _0x2d1a57, _0x29b6b7, _0x151200["Sofvo"]);
  if (_0x2c71df["error"]) return _0x151200["Ogtkj"](_0x5ad95a, _0x151200["WdEzR"](_0x151200["NXakF"](_0x151200["jhXov"](_0x151200["CesqO"](_0x151200["NXakF"](_0x151200["jhXov"](_0x151200["jhXov"](_0x151200["NXakF"](_0x151200["AWZaY"](_0x151200["CesqO"](_0x151200["frFmG"], _0x2c71df["replyText"]), '\x0a'), _0x151200["czBIB"]), _0x151200["WJGKR"]), _0x29b6b7["antisticker"] ? _0x151200["HwGxL"] : _0x151200["yljJM"]), '\x0a'), _0x151200["fqwuC"]), _0x29b6b7["antistickerAction"] || _0x151200["NVYDy"]), '\x0a'), _0x151200["TtlWv"]));
  _0x151200["vOQkr"](saveGroupSettings, _0x459e0f, {
    'antisticker': _0x2c71df["enabled"],
    'antistickerAction': _0x2c71df["action"]
  }), await _0x151200["MQqZF"](_0x5ad95a, _0x151200["PsJMx"](_0x151200["jhXov"](_0x151200["WdEzR"](_0x151200["frFmG"], _0x2c71df["replyText"]), '\x0a'), _0x2c71df["enabled"] ? _0x151200["HLSSC"](_0x151200["PsJMx"](_0x151200["GRLgz"], _0x151200["UgcOB"](_0x2c71df["action"], _0x151200["NVYDy"]) ? _0x151200["usawv"] : _0x151200["UgcOB"](_0x2c71df["action"], _0x151200["Wpbra"]) ? _0x151200["HXpUL"] : _0x151200["UgcOB"](_0x2c71df["action"], _0x151200["dAoHy"]) ? _0x151200["GNzBG"] : _0x151200["jFVjP"]), '_\x0a') : _0x151200["YhIQR"]));
}, module["exports"]["enforce"] = async (_0xbd6656, _0x973409, _0x543d0f, _0x38d0f8) => {
  const _0x584f90 = {
    'EaemW': function (_0x45f3ae, _0x12e751, _0x449e07) {
      return _0x45f3ae(_0x12e751, _0x449e07);
    },
    'gPQQH': function (_0xa3ed94, _0x333fea) {
      return _0xa3ed94(_0x333fea);
    },
    'GdLNX': function (_0x3e55af, _0xa269fe, _0x256edb, _0x58c425) {
      return _0x3e55af(_0xa269fe, _0x256edb, _0x58c425);
    },
    'pLtPf': "warn",
    'BGHaI': "delete",
    'LbBLL': "remove",
    'eNQbH': "kick",
    'KsBSC': function (_0x58a5e5, _0x3a6a83) {
      return _0x58a5e5(_0x3a6a83);
    },
    'TQMEN': function (_0x31e227, _0x250761) {
      return _0x31e227 === _0x250761;
    },
    'JKvxx': "antisticker",
    'sxyoQ': function (_0x3b65ca, _0x55d23d) {
      return _0x3b65ca >= _0x55d23d;
    },
    'plNtc': function (_0x3356cf, _0x4f3921) {
      return _0x3356cf + _0x4f3921;
    },
    'ucrHj': function (_0x47d3ba, _0x587fd2) {
      return _0x47d3ba + _0x587fd2;
    },
    'YAwgP': "\uD83D\uDEA8 @",
    'RDVOL': " removed after *3 warnings!*\n",
    'qVUXM': "For sending stickers",
    'wGYpm': function (_0x2a7769, _0x535c76) {
      return _0x2a7769 + _0x535c76;
    },
    'cXcYQ': function (_0xea229f, _0x927c24) {
      return _0xea229f + _0x927c24;
    },
    'maUCd': function (_0x4ec858, _0x48316f) {
      return _0x4ec858 + _0x48316f;
    },
    'ztNlq': "\u26A0\uFE0F *Warning ",
    'TkVtt': "/3* \u2014 @",
    'VXCCg': "\uD83C\uDFAD _Stickers are not allowed in this group!_\n",
    'UxUkf': function (_0x221f6f, _0x1420bb) {
      return _0x221f6f === _0x1420bb;
    },
    'PCwHT': "\uD83D\uDEA8 _One more = removal!_\n",
    'sAWkp': function (_0xcc3ffb, _0x3a619d) {
      return _0xcc3ffb === _0x3a619d;
    },
    'Pidqh': function (_0x58122a, _0x26402e) {
      return _0x58122a + _0x26402e;
    },
    'jtCIi': "\uD83D\uDEAB @",
    'KoGDj': " removed for sending a sticker!"
  };
  try {
    const _0x41366e = await _0x584f90["EaemW"](isBotAdmin, _0xbd6656, _0x543d0f);
    if (!_0x41366e) return;
    const _0x423863 = _0x584f90["gPQQH"](getGroupSettings, _0x543d0f);
    if (!_0x423863["antisticker"]) return;
    const _0x158a1f = _0x973409["message"] || {},
      _0x1cd68b = _0x158a1f["stickerMessage"] || _0x158a1f["viewOnceMessage"]?.["message"]?.["stickerMessage"] || _0x158a1f["viewOnceMessageV2"]?.["message"]?.["stickerMessage"] || _0x158a1f["viewOnceMessageV2Extension"]?.["message"]?.["stickerMessage"];
    if (!_0x1cd68b) return;
    const _0x124c5b = await _0x584f90["GdLNX"](isSenderAdmin, _0xbd6656, _0x543d0f, _0x38d0f8);
    if (_0x124c5b) return;
    const _0x3db37f = _0x423863["antistickerAction"] || _0x584f90["pLtPf"];
    if (![_0x584f90["pLtPf"], _0x584f90["BGHaI"], _0x584f90["LbBLL"], _0x584f90["eNQbH"]]["includes"](_0x3db37f)) return;
    const _0x1d6d7c = _0x584f90["KsBSC"](jidToNum, _0x38d0f8);
    await new Promise(_0x4e2287 => setTimeout(_0x4e2287, 1000));
    try {
      await _0xbd6656["sendMessage"](_0x543d0f, {
        'delete': _0x973409["key"]
      });
    } catch (_0x501347) {
      return;
    }
    if (_0x584f90["TQMEN"](_0x3db37f, _0x584f90["BGHaI"])) return;
    if (_0x584f90["TQMEN"](_0x3db37f, _0x584f90["eNQbH"])) {
      try {
        await _0xbd6656["groupParticipantsUpdate"](_0x543d0f, [_0x38d0f8], _0x584f90["LbBLL"]);
      } catch (_0x5b6b34) {}
      return;
    }
    if (_0x584f90["TQMEN"](_0x3db37f, _0x584f90["pLtPf"])) {
      const _0x2021e9 = _0x584f90["GdLNX"](addWarn, _0x543d0f, _0x1d6d7c, _0x584f90["JKvxx"]);
      if (_0x584f90["sxyoQ"](_0x2021e9, 3)) {
        _0x584f90["EaemW"](resetWarns, _0x543d0f, _0x1d6d7c);
        try {
          await _0xbd6656["groupParticipantsUpdate"](_0x543d0f, [_0x38d0f8], _0x584f90["LbBLL"]), await _0xbd6656["sendMessage"](_0x543d0f, {
            'text': _0x584f90["plNtc"](_0x584f90["ucrHj"](_0x584f90["ucrHj"](_0x584f90["YAwgP"], _0x1d6d7c), _0x584f90["RDVOL"]), _0x584f90["qVUXM"]),
            'mentions': [_0x38d0f8]
          });
        } catch (_0x2e2897) {}
      } else await _0xbd6656["sendMessage"](_0x543d0f, {
        'text': _0x584f90["wGYpm"](_0x584f90["plNtc"](_0x584f90["ucrHj"](_0x584f90["cXcYQ"](_0x584f90["cXcYQ"](_0x584f90["maUCd"](_0x584f90["ztNlq"], _0x2021e9), _0x584f90["TkVtt"]), _0x1d6d7c), '\x0a'), _0x584f90["VXCCg"]), _0x584f90["UxUkf"](_0x2021e9, 2) ? _0x584f90["PCwHT"] : ''),
        'mentions': [_0x38d0f8]
      });
      return;
    }
    if (_0x584f90["sAWkp"](_0x3db37f, _0x584f90["LbBLL"])) {
      try {
        await _0xbd6656["groupParticipantsUpdate"](_0x543d0f, [_0x38d0f8], _0x584f90["LbBLL"]), await _0xbd6656["sendMessage"](_0x543d0f, {
          'text': _0x584f90["Pidqh"](_0x584f90["cXcYQ"](_0x584f90["jtCIi"], _0x1d6d7c), _0x584f90["KoGDj"]),
          'mentions': [_0x38d0f8]
        });
      } catch (_0x5d1875) {}
      return;
    }
  } catch (_0x3c6c5f) {}
};
