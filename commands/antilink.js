'use strict';

const {
    isBotAdmin,
    isSenderAdmin,
    saveGroupSettings,
    getGroupSettings,
    addWarn,
    resetWarns,
    jidToNum
  } = require("../lib/utils"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  PROTOCOL_REGEX = /https?:\/\/[^\s]+|ftp:\/\/[^\s]+/i,
  WWW_REGEX = /www\.[a-z0-9-]+\.[a-z]{2,}[^\s]*/i,
  WA_REGEX = /chat\.whatsapp\.com\/[^\s]+/i,
  SHORTENER_REGEX = /\b(?:bit\.ly|t\.me|tinyurl\.com|goo\.gl|ow\.ly|buff\.ly|rb\.gy|is\.gd|short\.io|tiny\.cc|cutt\.ly|youtu\.be|vm\.tiktok\.com|instagram\.com|facebook\.com|fb\.com|twitter\.com|x\.com|telegram\.me|discord\.gg|discord\.com\/invite|linktr\.ee|wa\.me)\/[^\s]*/i,
  BARE_DOMAIN_REGEX = /\b[a-z0-9-]{2,}\.(com|net|org|io|co|app|dev|xyz|info|biz|gg|tv|me|ly|link|site|web|online|store|shop|live|news|media|tech|ai|cloud)(?:\/[^\s]*)?\b/i,
  containsLink = _0x28abb9 => {
    const _0x573367 = {
      'nETZA': function (_0x492bc2, _0x43df49) {
        return _0x492bc2 !== _0x43df49;
      },
      'cXXII': "string"
    };
    if (!_0x28abb9 || _0x573367["nETZA"](typeof _0x28abb9, _0x573367["cXXII"])) return ![];
    return PROTOCOL_REGEX["test"](_0x28abb9) || WWW_REGEX["test"](_0x28abb9) || WA_REGEX["test"](_0x28abb9) || SHORTENER_REGEX["test"](_0x28abb9) || BARE_DOMAIN_REGEX["test"](_0x28abb9);
  };
module["exports"] = async _0x62d78d => {
  const _0x316232 = {
      'IuMph': function (_0x272afa, _0x4a3c25) {
        return _0x272afa(_0x4a3c25);
      },
      'aysCx': "\u274C This command can only be used in groups!",
      'fVEXQ': function (_0x1c1978, _0x3c0408) {
        return _0x1c1978(_0x3c0408);
      },
      'oMhGb': "\u274C Only sudo/owner can use this command!",
      'SCaRQ': function (_0x551542, _0x3b6a5d, _0x4f774b) {
        return _0x551542(_0x3b6a5d, _0x4f774b);
      },
      'htjfs': function (_0x3740f0, _0x5f3cc8) {
        return _0x3740f0 + _0x5f3cc8;
      },
      'bEDBw': function (_0x1ac8c6, _0xc98c54) {
        return _0x1ac8c6 + _0xc98c54;
      },
      'WmdvW': "\uD83D\uDD17 *ANTI LINK*\n",
      'PkDvF': "\u274C *I need to be an admin first!*\n",
      'SvzSH': "_Make me an admin before enabling_\n",
      'SaLWP': function (_0x4fdb9f, _0x360462, _0x2764f6, _0xb674b9) {
        return _0x4fdb9f(_0x360462, _0x2764f6, _0xb674b9);
      },
      'yXxEH': "antilink",
      'bQYEP': function (_0x243876, _0x30872f) {
        return _0x243876(_0x30872f);
      },
      'uXnsG': function (_0x481743, _0x501ea9) {
        return _0x481743 + _0x501ea9;
      },
      'UnrdB': function (_0x434f94, _0x295ecb) {
        return _0x434f94 + _0x295ecb;
      },
      'MtyVm': function (_0x12afd8, _0x39fcb5) {
        return _0x12afd8 + _0x39fcb5;
      },
      'iZUNX': function (_0x4c7ab7, _0x443515) {
        return _0x4c7ab7 + _0x443515;
      },
      'kMGOU': "*Actions:* warn, delete, remove, kick\n",
      'LUfuO': "\uD83D\uDCCD *Current:* ",
      'ibhOe': "ON \u2705",
      'xzmna': "OFF \u274C",
      'rnmXg': "\u2699\uFE0F *Action:* ",
      'QZVin': "warn",
      'bQHuW': "_Example: .antilink kick | .antilink off_\n",
      'BwkYg': function (_0x1fbb65, _0x3d453d) {
        return _0x1fbb65 + _0x3d453d;
      },
      'PZOpo': function (_0x58e53b, _0x23690f) {
        return _0x58e53b + _0x23690f;
      },
      'GtCRt': function (_0x30a2ba, _0x328f68) {
        return _0x30a2ba + _0x328f68;
      },
      'QBwpW': function (_0x1afd83, _0x227e62) {
        return _0x1afd83 + _0x227e62;
      },
      'KKFkL': "_Links sent by non-admins will be ",
      'kAcbp': function (_0x2ca53c, _0xb9c5c6) {
        return _0x2ca53c === _0xb9c5c6;
      },
      'orVEm': "warned (3 = kick)",
      'MUVDS': "delete",
      'FKsnh': "silently deleted",
      'sAMCM': "kick",
      'Dtxcn': "silently kicked",
      'rwcwS': "deleted + user kicked",
      'ZGZVx': "_Links are now allowed_\n"
    },
    {
      reply: _0x4ee9bd,
      jid: _0x20901f,
      fromGroup: _0x64e621,
      args: _0x1bf9e7,
      isSudo: _0x332b74,
      sock: _0x53fd72
    } = _0x62d78d;
  if (!_0x64e621) return _0x316232["IuMph"](_0x4ee9bd, _0x316232["aysCx"]);
  if (!_0x332b74) return _0x316232["fVEXQ"](_0x4ee9bd, _0x316232["oMhGb"]);
  const _0x35998f = await _0x316232["SCaRQ"](isBotAdmin, _0x53fd72, _0x20901f);
  if (!_0x35998f) return _0x316232["IuMph"](_0x4ee9bd, _0x316232["htjfs"](_0x316232["bEDBw"](_0x316232["WmdvW"], _0x316232["PkDvF"]), _0x316232["SvzSH"]));
  const _0x44d6e3 = _0x316232["fVEXQ"](getGroupSettings, _0x20901f),
    _0x4ebcda = _0x316232["SaLWP"](parseEnforcerArgs, _0x1bf9e7, _0x44d6e3, _0x316232["yXxEH"]);
  if (_0x4ebcda["error"]) return _0x316232["bQYEP"](_0x4ee9bd, _0x316232["htjfs"](_0x316232["bEDBw"](_0x316232["uXnsG"](_0x316232["htjfs"](_0x316232["UnrdB"](_0x316232["bEDBw"](_0x316232["uXnsG"](_0x316232["MtyVm"](_0x316232["iZUNX"](_0x316232["uXnsG"](_0x316232["WmdvW"], _0x4ebcda["replyText"]), '\x0a'), _0x316232["kMGOU"]), _0x316232["LUfuO"]), _0x44d6e3["antilink"] ? _0x316232["ibhOe"] : _0x316232["xzmna"]), '\x0a'), _0x316232["rnmXg"]), _0x44d6e3["antilinkAction"] || _0x316232["QZVin"]), '\x0a'), _0x316232["bQHuW"]));
  _0x316232["SCaRQ"](saveGroupSettings, _0x20901f, {
    'antilink': _0x4ebcda["enabled"],
    'antilinkAction': _0x4ebcda["action"]
  }), await _0x316232["fVEXQ"](_0x4ee9bd, _0x316232["BwkYg"](_0x316232["PZOpo"](_0x316232["GtCRt"](_0x316232["WmdvW"], _0x4ebcda["replyText"]), '\x0a'), _0x4ebcda["enabled"] ? _0x316232["QBwpW"](_0x316232["iZUNX"](_0x316232["KKFkL"], _0x316232["kAcbp"](_0x4ebcda["action"], _0x316232["QZVin"]) ? _0x316232["orVEm"] : _0x316232["kAcbp"](_0x4ebcda["action"], _0x316232["MUVDS"]) ? _0x316232["FKsnh"] : _0x316232["kAcbp"](_0x4ebcda["action"], _0x316232["sAMCM"]) ? _0x316232["Dtxcn"] : _0x316232["rwcwS"]), '_\x0a') : _0x316232["ZGZVx"]));
}, module["exports"]["enforce"] = async (_0x531b14, _0x66afc8, _0xd504b4, _0x1a2f91) => {
  const _0x279712 = {
    'szYjL': function (_0x1cfc0d, _0x4caf3b, _0x4eb8f9) {
      return _0x1cfc0d(_0x4caf3b, _0x4eb8f9);
    },
    'qTPUi': function (_0x8c4df3, _0x512d8a) {
      return _0x8c4df3(_0x512d8a);
    },
    'WKYWS': function (_0x547bf6, _0x29b371) {
      return _0x547bf6(_0x29b371);
    },
    'DSAYu': function (_0x3a172a, _0x52eb65, _0x59af50, _0x5d359e) {
      return _0x3a172a(_0x52eb65, _0x59af50, _0x5d359e);
    },
    'qvLVF': "warn",
    'RUtSI': "delete",
    'TdxCq': "remove",
    'peYWQ': "kick",
    'OMsbY': function (_0x44b3fd, _0x3ac81c) {
      return _0x44b3fd(_0x3ac81c);
    },
    'LusHZ': function (_0x530690, _0x2ef99b) {
      return _0x530690 === _0x2ef99b;
    },
    'PPNrb': function (_0x5c8822, _0x533f42, _0x1180f4, _0x40d138) {
      return _0x5c8822(_0x533f42, _0x1180f4, _0x40d138);
    },
    'LnpAl': "antilink",
    'TWzQF': function (_0x487335, _0x190af1) {
      return _0x487335 >= _0x190af1;
    },
    'LkIRF': function (_0x9e4307, _0x498a73, _0x4c82a2) {
      return _0x9e4307(_0x498a73, _0x4c82a2);
    },
    'ylrtG': function (_0x316580, _0x4604b1) {
      return _0x316580 + _0x4604b1;
    },
    'tzkdu': "\uD83D\uDEA8 @",
    'QJKOa': " removed after *3 warnings!*\n",
    'LdJee': "For sending links here",
    'PHbQw': function (_0x3991fc, _0x85b86b) {
      return _0x3991fc + _0x85b86b;
    },
    'ZPcCi': function (_0xb0afb, _0x441fcc) {
      return _0xb0afb + _0x441fcc;
    },
    'fhwHS': function (_0x125041, _0x346d80) {
      return _0x125041 + _0x346d80;
    },
    'OiBdH': "\u26A0\uFE0F *Warning ",
    'uvcvk': "/3* \u2014 @",
    'OjaMp': "\uD83D\uDD17 _Links are not allowed in this group!_\n",
    'ZORoj': function (_0x3209a5, _0xb756bb) {
      return _0x3209a5 === _0xb756bb;
    },
    'edSuJ': "\uD83D\uDEA8 _One more = removal!_\n",
    'faTin': function (_0x4f12d1, _0x10f6e4) {
      return _0x4f12d1 + _0x10f6e4;
    },
    'kUiOa': "\uD83D\uDEAB @",
    'iVjRs': " removed for sending a link!"
  };
  try {
    const _0x938768 = await _0x279712["szYjL"](isBotAdmin, _0x531b14, _0xd504b4);
    if (!_0x938768) return;
    const _0xd28e3c = _0x279712["qTPUi"](getGroupSettings, _0xd504b4);
    if (!_0xd28e3c["antilink"]) return;
    const _0x2fd0f9 = _0x66afc8["message"]?.["conversation"] || _0x66afc8["message"]?.["extendedTextMessage"]?.["text"] || _0x66afc8["message"]?.["imageMessage"]?.["caption"] || _0x66afc8["message"]?.["videoMessage"]?.["caption"] || _0x66afc8["message"]?.["documentMessage"]?.["caption"] || _0x66afc8["message"]?.["buttonsResponseMessage"]?.["selectedButtonId"] || '';
    if (!_0x279712["WKYWS"](containsLink, _0x2fd0f9)) return;
    const _0x1ee4f3 = await _0x279712["DSAYu"](isSenderAdmin, _0x531b14, _0xd504b4, _0x1a2f91);
    if (_0x1ee4f3) return;
    const _0x6e329c = _0xd28e3c["antilinkAction"] || _0x279712["qvLVF"];
    if (![_0x279712["qvLVF"], _0x279712["RUtSI"], _0x279712["TdxCq"], _0x279712["peYWQ"]]["includes"](_0x6e329c)) return;
    const _0x520126 = _0x279712["OMsbY"](jidToNum, _0x1a2f91);
    await new Promise(_0x5d9a84 => setTimeout(_0x5d9a84, 1000));
    try {
      await _0x531b14["sendMessage"](_0xd504b4, {
        'delete': _0x66afc8["key"]
      });
    } catch (_0x2f6976) {
      return;
    }
    if (_0x279712["LusHZ"](_0x6e329c, _0x279712["RUtSI"])) return;
    if (_0x279712["LusHZ"](_0x6e329c, _0x279712["peYWQ"])) {
      try {
        await _0x531b14["groupParticipantsUpdate"](_0xd504b4, [_0x1a2f91], _0x279712["TdxCq"]);
      } catch (_0xca23bf) {}
      return;
    }
    if (_0x279712["LusHZ"](_0x6e329c, _0x279712["qvLVF"])) {
      const _0x1a42f2 = _0x279712["PPNrb"](addWarn, _0xd504b4, _0x520126, _0x279712["LnpAl"]);
      if (_0x279712["TWzQF"](_0x1a42f2, 3)) {
        _0x279712["LkIRF"](resetWarns, _0xd504b4, _0x520126);
        try {
          await _0x531b14["groupParticipantsUpdate"](_0xd504b4, [_0x1a2f91], _0x279712["TdxCq"]), await _0x531b14["sendMessage"](_0xd504b4, {
            'text': _0x279712["ylrtG"](_0x279712["ylrtG"](_0x279712["ylrtG"](_0x279712["tzkdu"], _0x520126), _0x279712["QJKOa"]), _0x279712["LdJee"]),
            'mentions': [_0x1a2f91]
          });
        } catch (_0x88ac06) {}
      } else await _0x531b14["sendMessage"](_0xd504b4, {
        'text': _0x279712["ylrtG"](_0x279712["PHbQw"](_0x279712["ZPcCi"](_0x279712["ZPcCi"](_0x279712["fhwHS"](_0x279712["PHbQw"](_0x279712["OiBdH"], _0x1a42f2), _0x279712["uvcvk"]), _0x520126), '\x0a'), _0x279712["OjaMp"]), _0x279712["ZORoj"](_0x1a42f2, 2) ? _0x279712["edSuJ"] : ''),
        'mentions': [_0x1a2f91]
      });
      return;
    }
    if (_0x279712["ZORoj"](_0x6e329c, _0x279712["TdxCq"])) {
      try {
        await _0x531b14["groupParticipantsUpdate"](_0xd504b4, [_0x1a2f91], _0x279712["TdxCq"]), await _0x531b14["sendMessage"](_0xd504b4, {
          'text': _0x279712["PHbQw"](_0x279712["faTin"](_0x279712["kUiOa"], _0x520126), _0x279712["iVjRs"]),
          'mentions': [_0x1a2f91]
        });
      } catch (_0x4f2683) {}
      return;
    }
  } catch (_0x1e7a7a) {}
};
