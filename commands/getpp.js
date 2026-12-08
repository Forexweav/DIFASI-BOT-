const {
    jidToNum,
    numToJid
  } = require("../lib/utils"),
  {
    sendCarousel
  } = require("../lib/interactiveControl"),
  MAX_TARGETS = 10,
  FETCH_TIMEOUT_MS = 5000,
  FALLBACK_NUMBER = "YOUR_WHATSAPP_NUMBER",
  isValidNumber = _0x2f7ced => typeof _0x2f7ced === "string" && /^\d{10,15}$/["test"](_0x2f7ced),
  extractNumber = _0x15284c => {
    const _0x5755ad = {
      'ebfjQ': "@s.whatsapp.net",
      'vzyDb': function (_0x18e856, _0x9de487) {
        return _0x18e856(_0x9de487);
      },
      'zoEam': function (_0x184607, _0xf0f355) {
        return _0x184607(_0xf0f355);
      },
      'TdixN': "@lid",
      'ACGQV': function (_0x6292b8, _0x470620) {
        return _0x6292b8(_0x470620);
      }
    };
    if (!_0x15284c) return null;
    if (_0x15284c['id'] && _0x15284c['id']["endsWith"](_0x5755ad["ebfjQ"])) {
      const _0x32989a = _0x15284c['id']["split"]('@')[0]["split"](':')[0];
      if (_0x5755ad["vzyDb"](isValidNumber, _0x32989a)) return _0x32989a;
    }
    if (_0x15284c["participantAlt"] && _0x15284c["participantAlt"]["endsWith"](_0x5755ad["ebfjQ"])) {
      const _0x565c79 = _0x15284c["participantAlt"]["split"]('@')[0]["split"](':')[0];
      if (_0x5755ad["zoEam"](isValidNumber, _0x565c79)) return _0x565c79;
    }
    if (_0x15284c["phoneNumber"]) {
      const _0x2b257a = _0x5755ad["zoEam"](String, _0x15284c["phoneNumber"])["replace"](/[^0-9]/g, '');
      if (_0x5755ad["zoEam"](isValidNumber, _0x2b257a)) return _0x2b257a;
    }
    if (_0x15284c['id'] && !_0x15284c['id']["includes"](_0x5755ad["TdixN"])) {
      const _0x2246a0 = _0x15284c['id']["split"]('@')[0]["split"](':')[0];
      if (_0x5755ad["ACGQV"](isValidNumber, _0x2246a0)) return _0x2246a0;
    }
    return null;
  };
function collectMentions(_0x446d9e) {
  if (Array["isArray"](_0x446d9e["mentions"]) && _0x446d9e["mentions"]["length"]) return _0x446d9e["mentions"];
  const _0x3e9800 = _0x446d9e["msg"]?.["message"] || {},
    _0x1947c6 = _0x3e9800["extendedTextMessage"]?.["contextInfo"] || _0x3e9800["imageMessage"]?.["contextInfo"] || _0x3e9800["videoMessage"]?.["contextInfo"] || _0x3e9800["documentMessage"]?.["contextInfo"] || _0x3e9800["stickerMessage"]?.["contextInfo"];
  return Array["isArray"](_0x1947c6?.["mentionedJid"]) ? _0x1947c6["mentionedJid"] : [];
}
function fetchProfilePic(_0x32a8fc, _0x4873d4) {
  const _0x590ec3 = {
      'HdsxA': function (_0x4bb364, _0x5af71d) {
        return _0x4bb364 === _0x5af71d;
      },
      'DPXzk': "TIMEOUT",
      'AEjDO': "timeout",
      'jcpmw': "404",
      'XiEuO': "not-authorized",
      'vBLfW': "item-not-found",
      'TaSrt': "no_pp",
      'cbHrF': "failed",
      'slmDD': "image"
    },
    _0x5e6ca9 = new Promise((_0xa3c006, _0x5e08b5) => setTimeout(() => _0x5e08b5(new Error("TIMEOUT")), FETCH_TIMEOUT_MS));
  return Promise["race"]([_0x32a8fc["profilePictureUrl"](_0x4873d4, _0x590ec3["slmDD"]), _0x5e6ca9])["then"](_0x4d68dc => ({
    'ok': !![],
    'url': _0x4d68dc
  }), _0x3f21a1 => {
    const _0x59aa4a = _0x3f21a1?.["message"] || '';
    if (_0x590ec3["HdsxA"](_0x59aa4a, _0x590ec3["DPXzk"])) return {
      'ok': ![],
      'kind': _0x590ec3["AEjDO"]
    };
    if (_0x59aa4a["includes"](_0x590ec3["jcpmw"]) || _0x59aa4a["includes"](_0x590ec3["XiEuO"]) || _0x59aa4a["includes"](_0x590ec3["vBLfW"])) return {
      'ok': ![],
      'kind': _0x590ec3["TaSrt"]
    };
    return {
      'ok': ![],
      'kind': _0x590ec3["cbHrF"],
      'message': _0x59aa4a
    };
  });
}
function describeFailure(_0x4d69fb, _0x204c0e) {
  const _0x25b7d1 = {
    'jwVqM': function (_0x3457c8, _0x92525b) {
      return _0x3457c8 === _0x92525b;
    },
    'RdfeP': "timeout",
    'rzqLK': "Timed out",
    'sEaWi': function (_0x484175, _0x38f354) {
      return _0x484175 === _0x38f354;
    },
    'XvdZH': "no_pp",
    'bhEhi': "No profile picture",
    'jBhlv': function (_0x1ddd22, _0x30e763) {
      return _0x1ddd22 + _0x30e763;
    },
    'PIFFY': "Fetch failed: ",
    'Ydktu': function (_0x178852, _0x54935d) {
      return _0x178852 || _0x54935d;
    },
    'FtYFS': "unknown"
  };
  if (_0x25b7d1["jwVqM"](_0x4d69fb, _0x25b7d1["RdfeP"])) return _0x25b7d1["rzqLK"];
  if (_0x25b7d1["sEaWi"](_0x4d69fb, _0x25b7d1["XvdZH"])) return _0x25b7d1["bhEhi"];
  return _0x25b7d1["jBhlv"](_0x25b7d1["PIFFY"], _0x25b7d1["Ydktu"](_0x204c0e, _0x25b7d1["FtYFS"]));
}
module["exports"] = async _0x3f9ffa => {
  const _0x393e54 = {
      'KThDG': function (_0x1b5321, _0x369331) {
        return _0x1b5321(_0x369331);
      },
      'dWnwQ': function (_0x5dbfc3, _0x4c6191) {
        return _0x5dbfc3(_0x4c6191);
      },
      'msaSx': "@s.whatsapp.net",
      'jUOHb': function (_0x28b052, _0x20ac1d) {
        return _0x28b052(_0x20ac1d);
      },
      'RshhN': function (_0x3c4948, _0x212977) {
        return _0x3c4948 || _0x212977;
      },
      'rHRza': function (_0x34a0d4, _0x163af3, _0x3ae5ba) {
        return _0x34a0d4(_0x163af3, _0x3ae5ba);
      },
      'NJOnI': "url",
      'XBvad': "\uD83D\uDCAC Chat",
      'KwGan': "copy",
      'tTDvT': "\uD83D\uDCCB Copy Number",
      'xnuFL': function (_0x41c41a, _0x275bb4, _0x2c83dd) {
        return _0x41c41a(_0x275bb4, _0x2c83dd);
      },
      'hJdaz': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'rBnLW': "Profile Picture",
      'kulAm': function (_0x4a7e45, _0x380796) {
        return _0x4a7e45 && _0x380796;
      },
      'XagQE': function (_0x57585a, _0x5d0352) {
        return _0x57585a(_0x5d0352);
      },
      'OtQoM': "\u274C Only owner and sudo users can use this command!",
      'kGAzq': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'TucfD': function (_0x4ba906, _0x116660) {
        return _0x4ba906(_0x116660);
      },
      'zbXEi': function (_0x3d2fc9, _0x2a339a) {
        return _0x3d2fc9(_0x2a339a);
      },
      'TtUzr': function (_0x294707, _0xcb5f3e) {
        return _0x294707 >= _0xcb5f3e;
      },
      'mhPOr': function (_0x4739d3, _0x273c99) {
        return _0x4739d3 + _0x273c99;
      },
      'vyqwG': function (_0x46f5d5, _0x4a550c) {
        return _0x46f5d5 + _0x4a550c;
      },
      'PXFNn': "\u274C Mention, reply to, or provide numbers!\n",
      'RnFvo': "_Examples:_\n",
      'sNxsz': "\u2022 _.getpp @user_\n",
      'MbWvg': "\u2022 _.getpp @user1 @user2 @user3_\n",
      'kHmFj': "\u2022 _.getpp 254712345678 254798765432_",
      'YVAoy': function (_0x36fd82, _0x41d99a) {
        return _0x36fd82 === _0x41d99a;
      },
      'Aiwsn': "timeout",
      'hulbE': "\u274C Failed : To String Barrier",
      'KFYbE': function (_0x5d08ca, _0x12fa53) {
        return _0x5d08ca === _0x12fa53;
      },
      'JKkBe': "no_pp",
      'ILqdV': function (_0x3941e5, _0x483e1d) {
        return _0x3941e5 + _0x483e1d;
      },
      'xVgUh': "\u274C Failed to get profile picture: ",
      'GSsup': "Unknown error",
      'agYSg': function (_0x500b19, _0x2471c4) {
        return _0x500b19 + _0x2471c4;
      },
      'vaLEz': function (_0x4a1a52, _0x1268da) {
        return _0x4a1a52 + _0x1268da;
      },
      'xQYwC': "\uD83D\uDDBC\uFE0F *Profile Photo Of @",
      'yzazL': "> *_Vanguard Is On Fire \uD83D\uDD25_*",
      'WOVwq': "\u274C Failed to send image: ",
      'PiZWE': function (_0x4c7ce8, _0x53acc4, _0x234f8f) {
        return _0x4c7ce8(_0x53acc4, _0x234f8f);
      },
      'HqZvZ': "[getpp] carousel failed:",
      'TwiwS': "\u274C Failed to send carousel: "
    },
    {
      reply: _0x1d9569,
      sock: _0x30cc07,
      jid: _0x19962b,
      msg: _0x312a76,
      quoted: _0x444fdd,
      args: _0x289e0f,
      isOwner: _0x49205e,
      isSudo: _0x312806,
      config: _0x2f31ae
    } = _0x3f9ffa;
  if (_0x393e54["kulAm"](!_0x49205e, !_0x312806)) return _0x393e54["XagQE"](_0x1d9569, _0x393e54["OtQoM"]);
  const _0x2ea2cc = _0x2f31ae?.["botName"] || _0x393e54["kGAzq"],
    _0x4389ec = new Map();
  for (const _0x1ec966 of _0x393e54["TucfD"](collectMentions, _0x3f9ffa)) {
    if (!_0x1ec966) continue;
    const _0x3a4f65 = _0x393e54["XagQE"](jidToNum, _0x1ec966);
    if (_0x3a4f65 && !_0x4389ec["has"](_0x3a4f65)) _0x4389ec["set"](_0x3a4f65, _0x1ec966);
  }
  if (_0x444fdd?.["sender"]) {
    const _0x39487 = _0x393e54["zbXEi"](jidToNum, _0x444fdd["sender"]);
    if (_0x39487 && !_0x4389ec["has"](_0x39487)) _0x4389ec["set"](_0x39487, _0x444fdd["sender"]);
  }
  for (const _0x1407f9 of _0x289e0f || []) {
    const _0x28d3c7 = _0x393e54["TucfD"](String, _0x1407f9)["replace"](/[^0-9]/g, '');
    if (_0x393e54["TtUzr"](_0x28d3c7["length"], 7) && !_0x4389ec["has"](_0x28d3c7)) _0x4389ec["set"](_0x28d3c7, _0x393e54["zbXEi"](numToJid, _0x28d3c7));
  }
  if (!_0x4389ec["size"]) return _0x393e54["TucfD"](_0x1d9569, _0x393e54["mhPOr"](_0x393e54["mhPOr"](_0x393e54["vyqwG"](_0x393e54["mhPOr"](_0x393e54["PXFNn"], _0x393e54["RnFvo"]), _0x393e54["sNxsz"]), _0x393e54["MbWvg"]), _0x393e54["kHmFj"]));
  const _0x371a9e = Array["from"](_0x4389ec["entries"]())["slice"](0, MAX_TARGETS);
  if (_0x393e54["YVAoy"](_0x371a9e["length"], 1)) {
    const [_0x47ccc1, _0x47e5a9] = _0x371a9e[0],
      _0x4969e2 = await _0x393e54["xnuFL"](fetchProfilePic, _0x30cc07, _0x47e5a9);
    if (!_0x4969e2['ok']) {
      if (_0x393e54["YVAoy"](_0x4969e2["kind"], _0x393e54["Aiwsn"])) return _0x393e54["jUOHb"](_0x1d9569, _0x393e54["hulbE"]);
      if (_0x393e54["KFYbE"](_0x4969e2["kind"], _0x393e54["JKkBe"])) return _0x393e54["XagQE"](_0x1d9569, "\u274C *+" + _0x47ccc1 + "* has no profile picture or it's private.");
      return _0x393e54["jUOHb"](_0x1d9569, _0x393e54["ILqdV"](_0x393e54["xVgUh"], _0x4969e2["message"] || _0x393e54["GSsup"]));
    }
    try {
      return await _0x30cc07["sendMessage"](_0x19962b, {
        'image': {
          'url': _0x4969e2["url"]
        },
        'caption': _0x393e54["agYSg"](_0x393e54["ILqdV"](_0x393e54["vaLEz"](_0x393e54["xQYwC"], _0x47ccc1), '*\x0a'), _0x393e54["yzazL"]),
        'mentions': [_0x47e5a9]
      }, {
        'quoted': _0x312a76
      });
    } catch (_0x41eb92) {
      return _0x393e54["KThDG"](_0x1d9569, _0x393e54["mhPOr"](_0x393e54["WOVwq"], _0x41eb92["message"] || _0x393e54["GSsup"]));
    }
  }
  let _0x4c3a48 = _0x3f9ffa["groupMeta"];
  if (_0x3f9ffa["isGroup"] && !_0x4c3a48) try {
    _0x4c3a48 = await _0x30cc07["groupMetadata"](_0x19962b);
  } catch {}
  const _0x8aa888 = _0x4c3a48?.["participants"] || [],
    _0x91a57 = await Promise["all"](_0x371a9e["map"](async ([_0x1ba174, _0x1b9c6e]) => {
      const _0x283b12 = _0x8aa888["find"](_0x3a5aca => _0x3a5aca['id'] === _0x1b9c6e || _0x3a5aca["lid"] === _0x1b9c6e || _0x3a5aca["phoneNumber"] === _0x1b9c6e || jidToNum(_0x3a5aca['id']) === _0x1ba174 || jidToNum(_0x3a5aca["lid"]) === _0x1ba174 || jidToNum(_0x3a5aca["phoneNumber"]) === _0x1ba174);
      let _0x26bc3b = _0x283b12 ? _0x393e54["KThDG"](extractNumber, _0x283b12) : null;
      if (!_0x26bc3b && _0x30cc07["signalRepository"]?.["lidMapping"]?.["getPNForLID"]) try {
        const _0x1ef955 = await _0x30cc07["signalRepository"]["lidMapping"]["getPNForLID"](_0x1b9c6e);
        if (_0x1ef955) _0x26bc3b = _0x393e54["dWnwQ"](jidToNum, _0x1ef955);
      } catch {}
      !_0x26bc3b && _0x1b9c6e["endsWith"](_0x393e54["msaSx"]) && (_0x26bc3b = _0x393e54["jUOHb"](jidToNum, _0x1b9c6e));
      const _0x2314a0 = _0x393e54["RshhN"](_0x26bc3b, FALLBACK_NUMBER);
      return {
        'num': _0x1ba174,
        'targetJid': _0x1b9c6e,
        'finalNum': _0x2314a0,
        'res': await _0x393e54["rHRza"](fetchProfilePic, _0x30cc07, _0x1b9c6e)
      };
    })),
    _0x381265 = _0x91a57["map"](({
      finalNum: _0x57077a,
      res: _0x50053f
    }) => {
      const _0x3e6aa9 = [{
        'type': _0x393e54["NJOnI"],
        'text': _0x393e54["XBvad"],
        'url': "https://wa.me/" + _0x57077a
      }, {
        'type': _0x393e54["KwGan"],
        'text': _0x393e54["tTDvT"],
        'copy': _0x57077a
      }];
      if (!_0x50053f['ok']) return {
        'header': {
          'title': _0x2ea2cc + " MULTI PROFILE",
          'subtitle': _0x393e54["xnuFL"](describeFailure, _0x50053f["kind"], _0x50053f["message"])
        },
        'text': "\uD83D\uDDBC\uFE0F *" + _0x2ea2cc + " MULTI PROFILE PICTURE FETCH*\n_" + _0x393e54["xnuFL"](describeFailure, _0x50053f["kind"], _0x50053f["message"]) + '_',
        'footer': _0x393e54["hJdaz"],
        'buttons': _0x3e6aa9
      };
      return {
        'header': {
          'title': "MULTI PROFILE PICTURE FETCH",
          'subtitle': _0x393e54["rBnLW"],
          'imageUrl': _0x50053f["url"]
        },
        'text': "\uD83D\uDDBC\uFE0F *" + _0x2ea2cc + " MULTI PROFILE PICTURE FETCH*\n> *_" + _0x2ea2cc + " Is On Fire \uD83D\uDD25_*",
        'footer': _0x393e54["hJdaz"],
        'buttons': _0x3e6aa9
      };
    });
  try {
    await _0x393e54["PiZWE"](sendCarousel, {
      'sock': _0x30cc07,
      'jid': _0x19962b,
      'msg': _0x312a76
    }, {
      'text': "\uD83D\uDDBC\uFE0F *Profile Photos* (" + _0x91a57["length"] + ")\n_Swipe through \u2192_",
      'footer': _0x393e54["hJdaz"],
      'cards': _0x381265
    });
  } catch (_0x547c81) {
    return console["error"](_0x393e54["HqZvZ"], _0x547c81), _0x393e54["XagQE"](_0x1d9569, _0x393e54["vaLEz"](_0x393e54["TwiwS"], _0x547c81["message"] || _0x393e54["GSsup"]));
  }
};
