const {
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x1bb565 => {
  const _0x449c7c = {
      'kiWyR': function (_0x2477e7, _0x15a3ec) {
        return _0x2477e7(_0x15a3ec);
      },
      'lWCwV': "\u274C Only owner/sudo can use this command!",
      'GSUIm': function (_0x14c9f7, _0x4ce107) {
        return _0x14c9f7 === _0x4ce107;
      },
      'wnQGW': "none",
      'VRWUt': function (_0x4a7507, _0x4503da) {
        return _0x4a7507(_0x4503da);
      },
      'gjQfe': "\u274C Invalid or expired group link!",
      'wymKt': function (_0x435698, _0x2e5ce6) {
        return _0x435698(_0x2e5ce6);
      },
      'xvpBT': function (_0x3ad685, _0x2b84b8) {
        return _0x3ad685(_0x2b84b8);
      },
      'OLDRU': "\u274C Reply to an audio/voice note to tag the group!",
      'sNIlE': function (_0xe78f59, _0x116037) {
        return _0xe78f59 !== _0x116037;
      },
      'KDtUz': "audioMessage",
      'LBGpB': "\u274C The quoted message is not an audio file!",
      'HeFKT': function (_0x42b1a2, _0x1ff30b) {
        return _0x42b1a2 < _0x1ff30b;
      },
      'JLwIj': function (_0x5f0ebb, _0x5a89c7) {
        return _0x5f0ebb > _0x5a89c7;
      },
      'ECgrt': function (_0x5a1fcc, _0x2f4eaa, _0x3fb982) {
        return _0x5a1fcc(_0x2f4eaa, _0x3fb982);
      },
      'scPXR': "audio",
      'hwKUK': function (_0x21efee, _0x12600a) {
        return _0x21efee === _0x12600a;
      },
      'jANIi': function (_0x2dbf38, _0x2e59db) {
        return _0x2dbf38(_0x2e59db);
      },
      'xKUaQ': "\u274C Failed to download audio.",
      'vJFrG': "audio/ogg; codecs=opus",
      'NmjYk': "[AUDIOTAG ERROR]",
      'gdCvt': function (_0x1ae29a, _0x1575f3) {
        return _0x1ae29a(_0x1575f3);
      },
      'MBOrp': function (_0x113acc, _0x4e2858) {
        return _0x113acc + _0x4e2858;
      },
      'AFUXD': "\u274C Failed: "
    },
    {
      sock: _0x33a7cb,
      msg: _0x7a06ec,
      jid: _0xc85743,
      fromGroup: _0x369b0a,
      isSudo: _0x7ef5ef,
      quoted: _0xffe347,
      reply: _0x3c6af1,
      args: _0x1ecaf4,
      prefix: _0x6248a0,
      command: _0x4ec530
    } = _0x1bb565;
  if (!_0x7ef5ef) return _0x449c7c["kiWyR"](_0x3c6af1, _0x449c7c["lWCwV"]);
  const _0x5638a4 = _0x449c7c["GSUIm"](_0x6248a0, _0x449c7c["wnQGW"]) || _0x449c7c["GSUIm"](_0x6248a0, '') ? '' : _0x6248a0;
  let _0x45a84c = _0x369b0a ? _0xc85743 : null,
    _0x35b12a = _0x1ecaf4["join"]('\x20')["trim"]();
  const _0x1d0645 = _0x35b12a["match"](/\d+@g\.us/);
  if (_0x1d0645) _0x45a84c = _0x1d0645[0], _0x35b12a = _0x35b12a["replace"](_0x45a84c, '')["trim"]();else {
    const _0x4c5d81 = _0x35b12a["match"](/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x4c5d81) try {
      _0x45a84c = await _0x33a7cb["groupAcceptInvite"](_0x4c5d81[1]), _0x35b12a = _0x35b12a["replace"](_0x4c5d81[0], '')["trim"]();
    } catch (_0x48e1e7) {
      return _0x449c7c["VRWUt"](_0x3c6af1, _0x449c7c["gjQfe"]);
    }
  }
  if (!_0x45a84c) return _0x449c7c["wymKt"](_0x3c6af1, "\u274C Provide a group link or JID.\n*Usage:* `" + _0x5638a4 + _0x4ec530 + " [link/jid] [text]`");
  if (!_0xffe347?.["message"]) return _0x449c7c["xvpBT"](_0x3c6af1, _0x449c7c["OLDRU"]);
  const _0x444577 = _0xffe347["message"],
    _0x8105f7 = Object["keys"](_0x444577)[0];
  if (_0x449c7c["sNIlE"](_0x8105f7, _0x449c7c["KDtUz"])) return _0x449c7c["kiWyR"](_0x3c6af1, _0x449c7c["LBGpB"]);
  try {
    const _0xffc1fd = /\+?\d[\d\s]{7,18}\d/g,
      _0xd83848 = _0x35b12a["match"](_0xffc1fd) || [];
    let _0x3417a2 = _0x35b12a,
      _0x48c547 = [];
    for (let _0x2450da of _0xd83848) {
      const _0x192977 = _0x2450da["replace"](/\D/g, '');
      if (_0x449c7c["HeFKT"](_0x192977["length"], 9) || _0x449c7c["JLwIj"](_0x192977["length"], 15)) continue;
      _0x48c547["push"](_0x192977), _0x3417a2 = _0x3417a2["replace"](_0x2450da, '@' + _0x192977);
    }
    _0x48c547 = [...new Set(_0x48c547)];
    const _0x3fc1d7 = await _0x33a7cb["groupMetadata"](_0x45a84c),
      _0x5bb2d7 = _0x3fc1d7["participants"]["map"](_0x242a6a => _0x242a6a['id']),
      _0x4fd77c = [..._0x5bb2d7, ..._0x48c547["map"](_0x3a3ef4 => jidNormalizedUser(_0x3a3ef4 + "@s.whatsapp.net"))],
      _0x18eb18 = await _0x449c7c["ECgrt"](downloadContentFromMessage, _0x444577["audioMessage"], _0x449c7c["scPXR"]),
      _0x1a3826 = [];
    for await (const _0x4fb2dc of _0x18eb18) _0x1a3826["push"](_0x4fb2dc);
    const _0x4d28a8 = Buffer["concat"](_0x1a3826);
    if (!_0x4d28a8 || _0x449c7c["hwKUK"](_0x4d28a8["length"], 0)) return _0x449c7c["jANIi"](_0x3c6af1, _0x449c7c["xKUaQ"]);
    await _0x33a7cb["sendMessage"](_0x45a84c, {
      'audio': _0x4d28a8,
      'mimetype': _0x444577["audioMessage"]["mimetype"] || _0x449c7c["vJFrG"],
      'ptt': _0x444577["audioMessage"]["ptt"] || ![],
      'mentions': _0x4fd77c
    }), _0x3417a2 && (await _0x33a7cb["sendMessage"](_0x45a84c, {
      'text': _0x3417a2,
      'mentions': _0x4fd77c
    })), !_0x369b0a && (await _0x449c7c["wymKt"](_0x3c6af1, "\u2705 Audio sent to group!\n\uD83D\uDC65 Tagged: " + _0x5bb2d7["length"] + " members."));
  } catch (_0x2f2e58) {
    console["error"](_0x449c7c["NmjYk"], _0x2f2e58), await _0x449c7c["gdCvt"](_0x3c6af1, _0x449c7c["MBOrp"](_0x449c7c["AFUXD"], _0x2f2e58["message"]));
  }
};
