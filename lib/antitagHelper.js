'use strict';

const {
    addWarn,
    resetWarns,
    jidToNum
  } = require("./utils"),
  emojiBlob = require("./emojiBlob.json"),
  SKIN_TONES = ['🏻', '🏼', '🏽', '🏾', '🏿'],
  INVISIBLE_RE = /[\u200B-\u200D\u2060\uFEFF\u180E]/g,
  EMOJI_LIST = Array["isArray"](emojiBlob) ? [...new Set(emojiBlob)]["filter"](Boolean) : [];
EMOJI_LIST["sort"]((_0x2a498e, _0x5b27be) => String(_0x5b27be)["length"] - String(_0x2a498e)["length"]);
function normalizeJid(_0x54f9d8) {
  const _0x44eb17 = {
    'ibblu': function (_0x30a92b, _0x56ed4d) {
      return _0x30a92b !== _0x56ed4d;
    },
    'Dvutz': "string"
  };
  if (!_0x54f9d8 || _0x44eb17["ibblu"](typeof _0x54f9d8, _0x44eb17["Dvutz"])) return '';
  return _0x54f9d8["replace"](/:[0-9]+@/, '@')["trim"]();
}
function stripSkinTones(_0x16c58d) {
  const _0x5de095 = {
    'gelAk': function (_0x418604, _0x1f1d17) {
      return _0x418604 || _0x1f1d17;
    }
  };
  let _0x5d28b6 = _0x5de095["gelAk"](_0x16c58d, '');
  for (const _0xb96b95 of SKIN_TONES) {
    _0x5d28b6 = _0x5d28b6["split"](_0xb96b95)["join"]('');
  }
  return _0x5d28b6;
}
function stripInvisible(_0x5c4c2f) {
  const _0x7f05b6 = {
    'yiEHt': function (_0x38f153, _0x5a588d) {
      return _0x38f153 || _0x5a588d;
    }
  };
  return _0x7f05b6["yiEHt"](_0x5c4c2f, '')["replace"](INVISIBLE_RE, '');
}
function stripKnownEmojis(_0x1cfeef) {
  const _0x2a917a = {
    'fdxsd': function (_0x389ad2, _0x38ffe1) {
      return _0x389ad2 || _0x38ffe1;
    }
  };
  let _0x341ba7 = _0x2a917a["fdxsd"](_0x1cfeef, '');
  for (const _0x33556d of EMOJI_LIST) {
    _0x33556d && _0x341ba7["includes"](_0x33556d) && (_0x341ba7 = _0x341ba7["split"](_0x33556d)["join"](''));
  }
  return _0x341ba7;
}
function sanitizeText(_0x2f6968) {
  const _0x3e38bf = {
    'HDQjt': function (_0x43f123, _0x5d9d45) {
      return _0x43f123 !== _0x5d9d45;
    },
    'gxYgk': "string",
    'vQJCR': "NFKC",
    'FUMvl': function (_0x30461b, _0x1ba46c) {
      return _0x30461b(_0x1ba46c);
    },
    'pOywU': function (_0x2fcf92, _0x48a360) {
      return _0x2fcf92(_0x48a360);
    }
  };
  if (!_0x2f6968 || _0x3e38bf["HDQjt"](typeof _0x2f6968, _0x3e38bf["gxYgk"])) return '';
  let _0x8cb9cb = _0x2f6968["normalize"](_0x3e38bf["vQJCR"]);
  return _0x8cb9cb = _0x3e38bf["FUMvl"](stripSkinTones, _0x8cb9cb), _0x8cb9cb = _0x3e38bf["FUMvl"](stripInvisible, _0x8cb9cb), _0x8cb9cb = _0x3e38bf["pOywU"](stripKnownEmojis, _0x8cb9cb), _0x8cb9cb = _0x8cb9cb["replace"](/\s+/g, '\x20')["trim"](), _0x8cb9cb;
}
function extractAllText(_0x77e7d1) {
  const _0x47b7cd = {
    'YYMdc': function (_0x12c39d, _0x36d909) {
      return _0x12c39d !== _0x36d909;
    },
    'LHbQr': "object",
    'sbuwT': function (_0x341ff0, _0x3d08a1) {
      return _0x341ff0 === _0x3d08a1;
    },
    'cuJEl': "string",
    'bXCow': function (_0x4b0743, _0x317abc) {
      return _0x4b0743 === _0x317abc;
    },
    'BjVKr': function (_0x2e33b2, _0x4d5bcc) {
      return _0x2e33b2 === _0x4d5bcc;
    },
    'VDpNj': "quotedMessage",
    'LrUfG': function (_0x34ce1f, _0x478fa9) {
      return _0x34ce1f === _0x478fa9;
    },
    'NbIJR': function (_0x23a455, _0x1f2977) {
      return _0x23a455(_0x1f2977);
    }
  };
  if (!_0x77e7d1 || _0x47b7cd["YYMdc"](typeof _0x77e7d1, _0x47b7cd["LHbQr"])) return '';
  const _0x44b0fa = [];
  function _0x36d391(_0x442179) {
    if (!_0x442179 || _0x47b7cd["YYMdc"](typeof _0x442179, _0x47b7cd["LHbQr"])) return;
    if (_0x47b7cd["sbuwT"](typeof _0x442179["conversation"], _0x47b7cd["cuJEl"])) _0x44b0fa["push"](_0x442179["conversation"]);
    if (_0x47b7cd["bXCow"](typeof _0x442179["text"], _0x47b7cd["cuJEl"])) _0x44b0fa["push"](_0x442179["text"]);
    if (_0x47b7cd["BjVKr"](typeof _0x442179["caption"], _0x47b7cd["cuJEl"])) _0x44b0fa["push"](_0x442179["caption"]);
    if (_0x442179["extendedTextMessage"]?.["text"]) _0x44b0fa["push"](_0x442179["extendedTextMessage"]["text"]);
    if (_0x442179["imageMessage"]?.["caption"]) _0x44b0fa["push"](_0x442179["imageMessage"]["caption"]);
    if (_0x442179["videoMessage"]?.["caption"]) _0x44b0fa["push"](_0x442179["videoMessage"]["caption"]);
    if (_0x442179["documentMessage"]?.["caption"]) _0x44b0fa["push"](_0x442179["documentMessage"]["caption"]);
    if (_0x442179["buttonsResponseMessage"]?.["selectedButtonId"]) _0x44b0fa["push"](_0x442179["buttonsResponseMessage"]["selectedButtonId"]);
    _0x442179["listResponseMessage"]?.["singleSelectReply"]?.["selectedRowId"] && _0x44b0fa["push"](_0x442179["listResponseMessage"]["singleSelectReply"]["selectedRowId"]);
    for (const [_0x39acf5, _0x58aced] of Object["entries"](_0x442179)) {
      if (_0x47b7cd["sbuwT"](_0x39acf5, _0x47b7cd["VDpNj"])) continue;
      _0x58aced && _0x47b7cd["LrUfG"](typeof _0x58aced, _0x47b7cd["LHbQr"]) && !Array["isArray"](_0x58aced) && _0x47b7cd["NbIJR"](_0x36d391, _0x58aced);
    }
  }
  return _0x47b7cd["NbIJR"](_0x36d391, _0x77e7d1), _0x44b0fa["join"]('\x20');
}
function filterByParticipants(_0x55b839, _0x2861c4) {
  if (!Array["isArray"](_0x2861c4) || !_0x2861c4["length"]) return _0x55b839;
  const _0x3df492 = new Set(_0x2861c4["map"](normalizeJid)["filter"](Boolean));
  return _0x55b839["filter"](_0x3afe35 => _0x3df492["has"](normalizeJid(_0x3afe35)));
}
function extractMentions(_0x49c5bd, _0x886f06 = [], _0x3497fe = []) {
  const _0x2d4225 = {
      'WXhoS': function (_0x59426d, _0x105477) {
        return _0x59426d === _0x105477;
      },
      'cwbRa': "string",
      'FKqgw': function (_0x57cc7c, _0x7c7f0c) {
        return _0x57cc7c(_0x7c7f0c);
      },
      'ziLsB': function (_0x21e8d9, _0x4dc052) {
        return _0x21e8d9 === _0x4dc052;
      },
      'HrUAi': function (_0x1bd207, _0x386cb2) {
        return _0x1bd207(_0x386cb2);
      },
      'BgFeL': function (_0x33ed25, _0x397b2d) {
        return _0x33ed25(_0x397b2d);
      },
      'kdXHF': function (_0x402bfe, _0x36b94f) {
        return _0x402bfe !== _0x36b94f;
      },
      'RVAFx': function (_0x48d0c3, _0x29b9a1) {
        return _0x48d0c3 + _0x29b9a1;
      },
      'hXDYI': "@s.whatsapp.net",
      'txzGN': function (_0x43310b, _0x57d128) {
        return _0x43310b !== _0x57d128;
      },
      'xLdUC': function (_0x440fa0, _0x47d5ba) {
        return _0x440fa0(_0x47d5ba);
      },
      'Pptvl': function (_0x27946f, _0x1e7a34) {
        return _0x27946f !== _0x1e7a34;
      },
      'OdDMT': function (_0x2ed973, _0x5cc183) {
        return _0x2ed973 !== _0x5cc183;
      },
      'URNga': "@lid.whatsapp.net",
      'XjgNU': function (_0x39c92b, _0x421c56, _0x30a2d5) {
        return _0x39c92b(_0x421c56, _0x30a2d5);
      }
    },
    _0x3fafbd = new Set();
  if (Array["isArray"](_0x886f06)) for (const _0x39ec65 of _0x886f06) {
    _0x2d4225["WXhoS"](typeof _0x39ec65, _0x2d4225["cwbRa"]) && _0x39ec65["includes"]('@') && _0x3fafbd["add"](_0x2d4225["FKqgw"](normalizeJid, _0x39ec65));
  }
  try {
    const _0x38665f = [...(_0x49c5bd?.["message"]?.["extendedTextMessage"]?.["contextInfo"]?.["mentionedJid"] || []), ...(_0x49c5bd?.["message"]?.["imageMessage"]?.["contextInfo"]?.["mentionedJid"] || []), ...(_0x49c5bd?.["message"]?.["videoMessage"]?.["contextInfo"]?.["mentionedJid"] || []), ...(_0x49c5bd?.["message"]?.["documentMessage"]?.["contextInfo"]?.["mentionedJid"] || []), ...(_0x49c5bd?.["message"]?.["buttonsResponseMessage"]?.["contextInfo"]?.["mentionedJid"] || []), ...(_0x49c5bd?.["message"]?.["listResponseMessage"]?.["contextInfo"]?.["mentionedJid"] || [])];
    for (const _0x424391 of _0x38665f) {
      _0x2d4225["ziLsB"](typeof _0x424391, _0x2d4225["cwbRa"]) && _0x424391["includes"]('@') && _0x3fafbd["add"](_0x2d4225["FKqgw"](normalizeJid, _0x424391));
    }
  } catch (_0x1cf779) {}
  const _0x10e449 = _0x2d4225["HrUAi"](extractAllText, _0x49c5bd?.["message"] || {}),
    _0x31c4b3 = _0x2d4225["BgFeL"](sanitizeText, _0x10e449);
  if (_0x31c4b3) {
    const _0xa28295 = /@(\d{7,15})\b/g;
    let _0x143604;
    while (_0x2d4225["kdXHF"](_0x143604 = _0xa28295["exec"](_0x31c4b3), null)) {
      _0x3fafbd["add"](_0x2d4225["FKqgw"](normalizeJid, _0x2d4225["RVAFx"](_0x143604[1], _0x2d4225["hXDYI"])));
    }
    const _0x61020d = /@(\d{7,15}@s\.whatsapp\.net)/g;
    while (_0x2d4225["txzGN"](_0x143604 = _0x61020d["exec"](_0x31c4b3), null)) {
      _0x3fafbd["add"](_0x2d4225["xLdUC"](normalizeJid, _0x143604[1]));
    }
    const _0xee5141 = /@(lid:[a-zA-Z0-9_-]+@lid\.whatsapp\.net)/g;
    while (_0x2d4225["Pptvl"](_0x143604 = _0xee5141["exec"](_0x31c4b3), null)) {
      _0x3fafbd["add"](_0x2d4225["xLdUC"](normalizeJid, _0x143604[1]));
    }
    const _0x250ed6 = /\b(lid:[a-zA-Z0-9_-]+)\b/g;
    while (_0x2d4225["OdDMT"](_0x143604 = _0x250ed6["exec"](_0x31c4b3), null)) {
      _0x3fafbd["add"](_0x2d4225["BgFeL"](normalizeJid, _0x2d4225["RVAFx"](_0x143604[1], _0x2d4225["URNga"])));
    }
  }
  return _0x2d4225["XjgNU"](filterByParticipants, Array["from"](_0x3fafbd), _0x3497fe);
}
async function punishTagger({
  sock: _0x204ab1,
  jid: _0x1bf2c8,
  msg: _0x46f376,
  sender: _0x34d5d6,
  action: _0x2cbd56,
  violationType: _0x18bbaa
}) {
  const _0x4a0a01 = {
      'hDAHx': function (_0x678be, _0x36ffbb) {
        return _0x678be(_0x36ffbb);
      },
      'CTnGt': function (_0x5df51b, _0x53e11e) {
        return _0x5df51b === _0x53e11e;
      },
      'rzpCo': "delete",
      'uubuj': function (_0x228a14, _0x4cd02d) {
        return _0x228a14 === _0x4cd02d;
      },
      'tskqb': "kick",
      'mQFoB': "remove",
      'PJRqt': function (_0x5c027a, _0x1585f3) {
        return _0x5c027a === _0x1585f3;
      },
      'lmwgw': function (_0xf3f921, _0x16f9f5) {
        return _0xf3f921 === _0x16f9f5;
      },
      'cXyjB': "antitagadmin",
      'dQqxR': "tagging admins",
      'Oiguc': "tagging members",
      'gJChh': function (_0x39564d, _0x45bb73, _0x4b6f80, _0x3adbde) {
        return _0x39564d(_0x45bb73, _0x4b6f80, _0x3adbde);
      },
      'GfwgK': function (_0x5a26fa, _0x1a69c2) {
        return _0x5a26fa >= _0x1a69c2;
      },
      'hrMyP': function (_0x65b38, _0x17f495, _0x2a421e) {
        return _0x65b38(_0x17f495, _0x2a421e);
      },
      'fxmGc': function (_0x243fe9, _0x1fedfe) {
        return _0x243fe9 === _0x1fedfe;
      },
      'FYiSy': "Do not tag admins!",
      'PfYBr': "Do not tag members!"
    },
    _0x586bda = _0x4a0a01["hDAHx"](jidToNum, _0x34d5d6);
  try {
    await _0x204ab1["sendMessage"](_0x1bf2c8, {
      'delete': _0x46f376["key"]
    });
  } catch (_0x3cc08e) {}
  if (_0x4a0a01["CTnGt"](_0x2cbd56, _0x4a0a01["rzpCo"])) return;
  if (_0x4a0a01["uubuj"](_0x2cbd56, _0x4a0a01["tskqb"]) || _0x4a0a01["uubuj"](_0x2cbd56, _0x4a0a01["mQFoB"])) {
    try {
      await _0x204ab1["groupParticipantsUpdate"](_0x1bf2c8, [_0x34d5d6], _0x4a0a01["mQFoB"]);
    } catch (_0x4693b4) {
      return;
    }
    if (_0x4a0a01["PJRqt"](_0x2cbd56, _0x4a0a01["mQFoB"])) {
      const _0x5e4870 = _0x4a0a01["lmwgw"](_0x18bbaa, _0x4a0a01["cXyjB"]) ? _0x4a0a01["dQqxR"] : _0x4a0a01["Oiguc"];
      try {
        await _0x204ab1["sendMessage"](_0x1bf2c8, {
          'text': "\uD83D\uDEAB @" + _0x586bda + " removed for " + _0x5e4870 + '.',
          'mentions': [_0x34d5d6]
        });
      } catch (_0x904061) {}
    }
    return;
  }
  const _0x3bbbbc = _0x4a0a01["gJChh"](addWarn, _0x1bf2c8, _0x586bda, _0x18bbaa);
  if (_0x4a0a01["GfwgK"](_0x3bbbbc, 3)) {
    _0x4a0a01["hrMyP"](resetWarns, _0x1bf2c8, _0x586bda);
    try {
      await _0x204ab1["groupParticipantsUpdate"](_0x1bf2c8, [_0x34d5d6], _0x4a0a01["mQFoB"]), await _0x204ab1["sendMessage"](_0x1bf2c8, {
        'text': "\uD83D\uDEA8 @" + _0x586bda + " removed after 3 warnings!",
        'mentions': [_0x34d5d6]
      });
    } catch (_0x1dca46) {}
    return;
  }
  const _0x185c3c = _0x4a0a01["fxmGc"](_0x18bbaa, _0x4a0a01["cXyjB"]) ? _0x4a0a01["FYiSy"] : _0x4a0a01["PfYBr"];
  try {
    await _0x204ab1["sendMessage"](_0x1bf2c8, {
      'text': "\u26A0\uFE0F *Warning " + _0x3bbbbc + "/3* \u2014 @" + _0x586bda + '\x0a' + _0x185c3c,
      'mentions': [_0x34d5d6]
    });
  } catch (_0x54ff24) {}
}
module["exports"] = {
  'extractMentions': extractMentions,
  'punishTagger': punishTagger,
  'sanitizeText': sanitizeText,
  'normalizeJid': normalizeJid,
  'stripSkinTones': stripSkinTones,
  'stripInvisible': stripInvisible,
  'stripKnownEmojis': stripKnownEmojis,
  'filterByParticipants': filterByParticipants,
  'extractAllText': extractAllText
};
