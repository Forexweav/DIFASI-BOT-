'use strict';

const {
    isBotAdmin,
    isSenderAdmin,
    getGroupSettings,
    saveGroupSettings,
    addWarn,
    resetWarns,
    jidToNum
  } = require("../lib/utils"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  getNewsletterJidFromMsg = _0x170340 => {
    if (!_0x170340?.["message"]) return null;
    const _0x55a7bc = _0x170340["message"]["extendedTextMessage"]?.["contextInfo"] || _0x170340["message"]["imageMessage"]?.["contextInfo"] || _0x170340["message"]["videoMessage"]?.["contextInfo"] || _0x170340["message"]["audioMessage"]?.["contextInfo"] || _0x170340["message"]["documentMessage"]?.["contextInfo"];
    return _0x55a7bc?.["forwardedNewsletterMessageInfo"]?.["newsletterJid"] || null;
  },
  extractJidFromArg = _0x2ff172 => {
    const _0x1a1382 = {
      'DMuHN': function (_0x205654, _0x4da19b) {
        return _0x205654 + _0x4da19b;
      },
      'rKmgP': "@newsletter"
    };
    if (/^\d+@newsletter$/["test"](_0x2ff172)) return _0x2ff172;
    const _0x25aaf8 = _0x2ff172["match"](/whatsapp\.com\/channel\/(\d+)/);
    return _0x25aaf8 ? _0x1a1382["DMuHN"](_0x25aaf8[1], _0x1a1382["rKmgP"]) : null;
  },
  fetchChannelName = async (_0x427bc1, _0x577262) => {
    const _0x15d7bb = {
      'mXIFL': "invite"
    };
    try {
      const _0x2f8b69 = _0x577262["split"]('@')[0],
        _0x1c916b = await _0x427bc1["newsletterMetadata"](_0x15d7bb["mXIFL"], _0x2f8b69);
      return _0x1c916b?.["name"]?.["text"] || _0x1c916b?.["thread_metadata"]?.["name"]?.["text"] || null;
    } catch (_0x1d9357) {
      return null;
    }
  },
  normaliseWhitelist = _0x1af79a => {
    const _0x1e019f = {
      'DGosp': function (_0x10004a, _0x57cfab) {
        return _0x10004a === _0x57cfab;
      },
      'vGxnL': "string",
      'szuhF': function (_0x5d4946, _0x476708) {
        return _0x5d4946 === _0x476708;
      },
      'aDOPe': "object"
    };
    if (!Array["isArray"](_0x1af79a)) return [];
    return _0x1af79a["map"](_0x21a04f => {
      if (_0x1e019f["DGosp"](typeof _0x21a04f, _0x1e019f["vGxnL"])) return {
        'jid': _0x21a04f,
        'name': null
      };
      if (_0x21a04f && _0x1e019f["szuhF"](typeof _0x21a04f, _0x1e019f["aDOPe"]) && _0x21a04f["jid"]) return _0x21a04f;
      return null;
    })["filter"](Boolean);
  };
module["exports"] = async _0x16394f => {
  const _0x2bd17b = {
      'MMpGx': function (_0x207c16, _0x3430e0) {
        return _0x207c16(_0x3430e0);
      },
      'bnyqX': "\u274C This command only works in groups.",
      'jdtcd': "\u274C Only sudo/owner can use this command.",
      'uLwnH': function (_0x32367c, _0x52f9e7, _0x320a12) {
        return _0x32367c(_0x52f9e7, _0x320a12);
      },
      'NuVZe': "\u274C *I need to be an admin first!*",
      'YhFbt': function (_0x148df6, _0x228277) {
        return _0x148df6(_0x228277);
      },
      'RsSQq': "delete",
      'nEYhh': function (_0x11c772, _0x38c94b) {
        return _0x11c772 === _0x38c94b;
      },
      'NIvYa': "ignore",
      'zvUOe': function (_0x409849, _0x390b1a) {
        return _0x409849(_0x390b1a);
      },
      'TRpOL': function (_0x1a1930, _0x2300fb) {
        return _0x1a1930(_0x2300fb);
      },
      'eXaGT': "\u274C Please provide a channel JID / link, or reply to a channel\u2011forwarded message.",
      'UBcbA': function (_0x84daa3, _0x13d1a9) {
        return _0x84daa3(_0x13d1a9);
      },
      'kbqpq': "\u26A0\uFE0F That channel is already whitelisted.",
      'nOzCG': function (_0x576117, _0x39baee, _0x560e99) {
        return _0x576117(_0x39baee, _0x560e99);
      },
      'hxomS': function (_0x154036, _0x11c480) {
        return _0x154036(_0x11c480);
      },
      'jvswW': function (_0x358aed, _0x7d2643) {
        return _0x358aed === _0x7d2643;
      },
      'pGYPV': "rem",
      'gddYy': function (_0x4f672b, _0x46858c) {
        return _0x4f672b(_0x46858c);
      },
      'aTNhS': "\u274C Provide a channel JID or link to remove.",
      'nZOYZ': function (_0x2ce32a, _0x353129) {
        return _0x2ce32a === _0x353129;
      },
      'CIBhx': "\u26A0\uFE0F That channel is not in the whitelist.",
      'aSdNa': "list",
      'UBLOx': function (_0x517696, _0x1a9e3d) {
        return _0x517696(_0x1a9e3d);
      },
      'kQmjB': "\uD83D\uDCCB Whitelist is empty.",
      'HIeNC': function (_0x405ad4, _0x56d43d) {
        return _0x405ad4(_0x56d43d);
      },
      'nidzU': function (_0xf19c14, _0x3a9a28) {
        return _0xf19c14 + _0x3a9a28;
      },
      'agmFF': "\uD83D\uDCCB *Whitelisted Channels:*\n\n",
      'GcTUc': "clear",
      'opTMp': function (_0x3fd9a3, _0x3d6ebd) {
        return _0x3fd9a3(_0x3d6ebd);
      },
      'YRAcS': "\u2705 Whitelist cleared.",
      'doPWK': function (_0x4889a2, _0x152dd5, _0xe5972, _0x162de0) {
        return _0x4889a2(_0x152dd5, _0xe5972, _0x162de0);
      },
      'lOXDZ': "antichannel",
      'TIctS': function (_0x4598e6, _0x767af4) {
        return _0x4598e6(_0x767af4);
      },
      'TqPLE': function (_0x142b37, _0x56dd4b) {
        return _0x142b37 + _0x56dd4b;
      },
      'YpTEW': function (_0x33e90e, _0x92ce0e) {
        return _0x33e90e + _0x92ce0e;
      },
      'WfcaW': function (_0x51d15f, _0x48a551) {
        return _0x51d15f + _0x48a551;
      },
      'asuHe': function (_0x3ce067, _0x1a76cb) {
        return _0x3ce067 + _0x1a76cb;
      },
      'weXKk': function (_0x1c5818, _0x30897c) {
        return _0x1c5818 + _0x30897c;
      },
      'ZDEGC': function (_0x41ed6c, _0x4f60a9) {
        return _0x41ed6c + _0x4f60a9;
      },
      'bIuZF': function (_0x18e01d, _0x53f351) {
        return _0x18e01d + _0x53f351;
      },
      'TTKgO': function (_0x395356, _0x1a8ed4) {
        return _0x395356 + _0x1a8ed4;
      },
      'MOPxL': function (_0x1637a8, _0x27dd97) {
        return _0x1637a8 + _0x27dd97;
      },
      'QCQRD': "\uD83D\uDCE2 *ANTI-CHANNEL*\n\n",
      'UhmZi': "*Actions:*\n",
      'pqFfV': "\u2022 `delete` \u2014 Silent delete\n",
      'jYups': "\u2022 `warn`   \u2014 Delete + warn (3 = kick)\n",
      'SKUNH': "\u2022 `kick`   \u2014 Delete + silent kick\n",
      'FFjbz': "\u2022 `remove` \u2014 Delete + kick + reason\n\n",
      'KHEjx': "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n",
      'OMzTy': "\u2705 ON",
      'EBNDC': "\u274C OFF",
      'QsIxY': "*Whitelist commands:*\n",
      'xapEo': "\u2022 `.antichannel ignore <jid/link/reply>`\n",
      'EwfRc': "\u2022 `.antichannel rem <jid>`\n",
      'MchHT': "\u2022 `.antichannel list`\n",
      'ZndUK': "\u2022 `.antichannel clear`\n",
      'iiHgb': "_Example: .antichannel kick | .antichannel off_",
      'NnuAW': "\u2705 ENABLED",
      'BuBIs': "\u274C DISABLED"
    },
    {
      sock: _0x26afa9,
      jid: _0x32c1f7,
      fromGroup: _0x22d323,
      args: _0x5f0684,
      isSudo: _0x1d370f,
      reply: _0x4e84a0,
      msg: _0x4a7101
    } = _0x16394f;
  if (!_0x22d323) return _0x2bd17b["MMpGx"](_0x4e84a0, _0x2bd17b["bnyqX"]);
  if (!_0x1d370f) return _0x2bd17b["MMpGx"](_0x4e84a0, _0x2bd17b["jdtcd"]);
  const _0x5d950a = await _0x2bd17b["uLwnH"](isBotAdmin, _0x26afa9, _0x32c1f7);
  if (!_0x5d950a) return _0x2bd17b["MMpGx"](_0x4e84a0, _0x2bd17b["NuVZe"]);
  const _0x151a66 = _0x5f0684[0]?.["toLowerCase"](),
    _0x6773f = _0x2bd17b["MMpGx"](getGroupSettings, _0x32c1f7),
    _0x50e486 = _0x2bd17b["YhFbt"](normaliseWhitelist, _0x6773f["antichannelWhitelist"] || []),
    _0x82d765 = _0x6773f["antichannelAction"] || _0x2bd17b["RsSQq"];
  if (_0x2bd17b["nEYhh"](_0x151a66, _0x2bd17b["NIvYa"])) {
    let _0x1f7274 = null;
    if (_0x4a7101?.["message"]?.["extendedTextMessage"]?.["contextInfo"]?.["quotedMessage"]) {
      const _0x51be61 = _0x4a7101["message"]["extendedTextMessage"]["contextInfo"]["quotedMessage"],
        _0xd0bf4d = _0x2bd17b["zvUOe"](getNewsletterJidFromMsg, {
          'message': _0x51be61
        });
      if (_0xd0bf4d) _0x1f7274 = _0xd0bf4d;
    }
    !_0x1f7274 && _0x5f0684[1] && (_0x1f7274 = _0x2bd17b["YhFbt"](extractJidFromArg, _0x5f0684["slice"](1)["join"]('\x20')));
    if (!_0x1f7274) return _0x2bd17b["TRpOL"](_0x4e84a0, _0x2bd17b["eXaGT"]);
    const _0x442fac = _0x50e486["find"](_0x25b9cd => _0x25b9cd["jid"] === _0x1f7274);
    if (_0x442fac) return _0x2bd17b["UBcbA"](_0x4e84a0, _0x2bd17b["kbqpq"]);
    const _0x11166e = (await _0x2bd17b["uLwnH"](fetchChannelName, _0x26afa9, _0x1f7274)) || _0x1f7274;
    return _0x50e486["push"]({
      'jid': _0x1f7274,
      'name': _0x11166e
    }), _0x2bd17b["nOzCG"](saveGroupSettings, _0x32c1f7, {
      'antichannelWhitelist': _0x50e486
    }), _0x2bd17b["hxomS"](_0x4e84a0, "\u2705 Whitelisted *" + _0x11166e + '*');
  }
  if (_0x2bd17b["jvswW"](_0x151a66, _0x2bd17b["pGYPV"])) {
    const _0x2eac3f = _0x5f0684[1];
    if (!_0x2eac3f) return _0x2bd17b["gddYy"](_0x4e84a0, _0x2bd17b["aTNhS"]);
    const _0x160656 = _0x2bd17b["zvUOe"](extractJidFromArg, _0x2eac3f) || _0x2eac3f,
      _0x59402b = _0x50e486["findIndex"](_0x194d56 => _0x194d56["jid"] === _0x160656);
    if (_0x2bd17b["nZOYZ"](_0x59402b, -1)) return _0x2bd17b["TRpOL"](_0x4e84a0, _0x2bd17b["CIBhx"]);
    const _0x5311b5 = _0x50e486[_0x59402b]["name"] || _0x50e486[_0x59402b]["jid"];
    return _0x50e486["splice"](_0x59402b, 1), _0x2bd17b["nOzCG"](saveGroupSettings, _0x32c1f7, {
      'antichannelWhitelist': _0x50e486
    }), _0x2bd17b["hxomS"](_0x4e84a0, "\u2705 Removed *" + _0x5311b5 + "* from whitelist.");
  }
  if (_0x2bd17b["jvswW"](_0x151a66, _0x2bd17b["aSdNa"])) {
    if (_0x2bd17b["nEYhh"](_0x50e486["length"], 0)) return _0x2bd17b["UBLOx"](_0x4e84a0, _0x2bd17b["kQmjB"]);
    const _0x1b7a8b = _0x50e486["map"](_0x52c130 => "\u2022 *" + (_0x52c130["name"] || _0x52c130["jid"]) + "*\n  `" + _0x52c130["jid"] + '`');
    return _0x2bd17b["HIeNC"](_0x4e84a0, _0x2bd17b["nidzU"](_0x2bd17b["agmFF"], _0x1b7a8b["join"]('\x0a')));
  }
  if (_0x2bd17b["nEYhh"](_0x151a66, _0x2bd17b["GcTUc"])) return _0x2bd17b["nOzCG"](saveGroupSettings, _0x32c1f7, {
    'antichannelWhitelist': []
  }), _0x2bd17b["opTMp"](_0x4e84a0, _0x2bd17b["YRAcS"]);
  const _0x11c2b2 = _0x2bd17b["doPWK"](parseEnforcerArgs, _0x5f0684, _0x6773f, _0x2bd17b["lOXDZ"]);
  if (_0x11c2b2["error"]) return _0x2bd17b["TIctS"](_0x4e84a0, _0x2bd17b["nidzU"](_0x2bd17b["TqPLE"](_0x2bd17b["YpTEW"](_0x2bd17b["TqPLE"](_0x2bd17b["WfcaW"](_0x2bd17b["WfcaW"](_0x2bd17b["nidzU"](_0x2bd17b["asuHe"](_0x2bd17b["WfcaW"](_0x2bd17b["asuHe"](_0x2bd17b["weXKk"](_0x2bd17b["WfcaW"](_0x2bd17b["ZDEGC"](_0x2bd17b["bIuZF"](_0x2bd17b["TTKgO"](_0x2bd17b["MOPxL"](_0x2bd17b["QCQRD"], _0x11c2b2["replyText"]), '\x0a\x0a'), _0x2bd17b["UhmZi"]), _0x2bd17b["pqFfV"]), _0x2bd17b["jYups"]), _0x2bd17b["SKUNH"]), _0x2bd17b["FFjbz"]), _0x2bd17b["KHEjx"]), "\uD83D\uDCCD *Status:* " + (_0x6773f["antichannel"] ? _0x2bd17b["OMzTy"] : _0x2bd17b["EBNDC"]) + '\x0a'), "\u2699\uFE0F *Action:* `" + _0x82d765 + "`\n\n"), _0x2bd17b["QsIxY"]), _0x2bd17b["xapEo"]), _0x2bd17b["EwfRc"]), _0x2bd17b["MchHT"]), _0x2bd17b["ZndUK"]), _0x2bd17b["iiHgb"]));
  _0x2bd17b["nOzCG"](saveGroupSettings, _0x32c1f7, {
    'antichannel': _0x11c2b2["enabled"],
    'antichannelAction': _0x11c2b2["action"]
  }), await _0x2bd17b["hxomS"](_0x4e84a0, _0x2bd17b["YpTEW"]("\uD83D\uDCE2 *ANTI-CHANNEL* " + (_0x11c2b2["enabled"] ? _0x2bd17b["NnuAW"] : _0x2bd17b["BuBIs"]) + '\x0a', "\u2699\uFE0F Action: *" + _0x11c2b2["action"]["toUpperCase"]() + '*'));
}, module["exports"]["enforce"] = async (_0x31129b, _0x40a19e, _0x452cf3, _0x30c2de) => {
  const _0x341f9a = {
    'SBksL': "@g.us",
    'bBhXv': function (_0x134dc4, _0x53a547) {
      return _0x134dc4(_0x53a547);
    },
    'bzday': function (_0x33d75f, _0x5c2573) {
      return _0x33d75f(_0x5c2573);
    },
    'NnjFc': function (_0x1d7aff, _0x2d8e91) {
      return _0x1d7aff(_0x2d8e91);
    },
    'ROZzi': function (_0x381651, _0x373bdb, _0x2366df, _0x35a2cd) {
      return _0x381651(_0x373bdb, _0x2366df, _0x35a2cd);
    },
    'zxter': function (_0x2760a3, _0x4d2d0e, _0x4a9bb0) {
      return _0x2760a3(_0x4d2d0e, _0x4a9bb0);
    },
    'JPdoi': "delete",
    'uDxcb': "@lid",
    'DZlFI': function (_0x53a83d, _0x361162) {
      return _0x53a83d + _0x361162;
    },
    'vkfTL': "@s.whatsapp.net",
    'gRIuD': function (_0xc93a63, _0x5b1152) {
      return _0xc93a63 === _0x5b1152;
    },
    'RRNMR': function (_0x29651c, _0xfb4510) {
      return _0x29651c === _0xfb4510;
    },
    'boDIO': "warn",
    'vgHvQ': "antichannel",
    'bBdCw': function (_0x45f6d5, _0x511040) {
      return _0x45f6d5 >= _0x511040;
    },
    'jcabf': "remove",
    'DVsMH': function (_0x5bfb62, _0x271ff2) {
      return _0x5bfb62 + _0x271ff2;
    },
    'NaQTq': function (_0x1fd008, _0x20386a) {
      return _0x1fd008 + _0x20386a;
    },
    'JujIq': function (_0x5248f5, _0x1f0793) {
      return _0x5248f5 === _0x1f0793;
    },
    'oEfct': "\n\n\uD83D\uDEA8 One more = removal!",
    'wtzrF': "kick",
    'RIQdq': function (_0x3288de, _0x46dac0) {
      return _0x3288de === _0x46dac0;
    }
  };
  try {
    if (!_0x452cf3?.["endsWith"](_0x341f9a["SBksL"])) return;
    const _0x4e29c4 = _0x341f9a["bBhXv"](getGroupSettings, _0x452cf3);
    if (!_0x4e29c4["antichannel"]) return;
    const _0x33f2cc = _0x341f9a["bBhXv"](getNewsletterJidFromMsg, _0x40a19e);
    if (!_0x33f2cc) return;
    const _0x3b0484 = _0x341f9a["bzday"](normaliseWhitelist, _0x4e29c4["antichannelWhitelist"] || []);
    if (_0x3b0484["some"](_0x5c8cae => _0x5c8cae["jid"] === _0x33f2cc)) return;
    const _0x5874d3 = _0x341f9a["NnjFc"](jidToNum, _0x30c2de);
    if (!_0x5874d3) return;
    const _0x2fd58b = await _0x341f9a["ROZzi"](isSenderAdmin, _0x31129b, _0x452cf3, _0x30c2de);
    if (_0x2fd58b) return;
    const _0x205015 = await _0x341f9a["zxter"](isBotAdmin, _0x31129b, _0x452cf3);
    if (!_0x205015) return;
    const _0x9d64d2 = _0x4e29c4["antichannelAction"] || _0x341f9a["JPdoi"],
      _0xfbce1f = _0x30c2de["endsWith"](_0x341f9a["uDxcb"]) ? _0x30c2de : _0x341f9a["DZlFI"](_0x5874d3, _0x341f9a["vkfTL"]);
    try {
      await _0x31129b["sendMessage"](_0x452cf3, {
        'delete': _0x40a19e["key"]
      });
    } catch (_0x2ed2a0) {}
    if (_0x341f9a["gRIuD"](_0x9d64d2, _0x341f9a["JPdoi"])) {} else {
      if (_0x341f9a["RRNMR"](_0x9d64d2, _0x341f9a["boDIO"])) {
        const _0x1b415b = _0x341f9a["ROZzi"](addWarn, _0x452cf3, _0x5874d3, _0x341f9a["vgHvQ"]);
        _0x341f9a["bBdCw"](_0x1b415b, 3) ? (_0x341f9a["zxter"](resetWarns, _0x452cf3, _0x5874d3), await _0x31129b["groupParticipantsUpdate"](_0x452cf3, [_0xfbce1f], _0x341f9a["jcabf"]), await _0x31129b["sendMessage"](_0x452cf3, {
          'text': "\uD83D\uDEA8 @" + _0x5874d3 + " removed after 3 warnings for channel forwards.",
          'mentions': [_0xfbce1f]
        })) : await _0x31129b["sendMessage"](_0x452cf3, {
          'text': _0x341f9a["DVsMH"](_0x341f9a["NaQTq"]("\u26A0\uFE0F *Warning " + _0x1b415b + "/3* \u2014 @" + _0x5874d3 + '\x0a', "Channel forwards are not allowed!"), _0x341f9a["JujIq"](_0x1b415b, 2) ? _0x341f9a["oEfct"] : ''),
          'mentions': [_0xfbce1f]
        });
      } else {
        if (_0x341f9a["JujIq"](_0x9d64d2, _0x341f9a["wtzrF"])) await _0x31129b["groupParticipantsUpdate"](_0x452cf3, [_0xfbce1f], _0x341f9a["jcabf"]);else _0x341f9a["RIQdq"](_0x9d64d2, _0x341f9a["jcabf"]) && (await _0x31129b["groupParticipantsUpdate"](_0x452cf3, [_0xfbce1f], _0x341f9a["jcabf"]), await _0x31129b["sendMessage"](_0x452cf3, {
          'text': "\uD83D\uDEAB @" + _0x5874d3 + " has been removed for forwarding a channel post.",
          'mentions': [_0xfbce1f]
        }));
      }
    }
  } catch (_0x3847da) {}
};
