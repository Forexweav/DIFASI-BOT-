const {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  STATUS_JID = "status@broadcast",
  DEFAULT_CAPTION = "_\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 is on Fire \uD83D\uDD25_";
module["exports"] = async _0x42311e => {
  const _0x1c471f = {
      'WvoLf': function (_0x144b77, _0x2908e4) {
        return _0x144b77(_0x2908e4);
      },
      'BukHK': "\u274C Only sudo/owner can use this command!",
      'WFTfJ': function (_0x4f7f02, _0x56eb3f) {
        return _0x4f7f02 || _0x56eb3f;
      },
      'iDBum': "\u23F3 Posting to status...",
      'PoqHu': function (_0x2c3f2e, _0x5c4629) {
        return _0x2c3f2e(_0x5c4629);
      },
      'YsEqW': "\u2705 Text status posted!",
      'oHRIy': function (_0x4fce80, _0x1eebc4, _0x35f4ad) {
        return _0x4fce80(_0x1eebc4, _0x35f4ad);
      },
      'vBPyb': "buffer",
      'hXnht': function (_0x799fd6, _0x5a012e) {
        return _0x799fd6 === _0x5a012e;
      },
      'wuDPp': "imageMessage",
      'ELTeT': "\u2705 Image status posted!",
      'zCheT': function (_0x4f2189, _0x105930) {
        return _0x4f2189 === _0x105930;
      },
      'GaUBR': "videoMessage",
      'ntlKK': "video/mp4",
      'IQlDk': function (_0x26164a, _0x338456) {
        return _0x26164a(_0x338456);
      },
      'gCFXw': "\u2705 Video status posted!",
      'FzYPP': function (_0x2dd728, _0x1a4c59) {
        return _0x2dd728 === _0x1a4c59;
      },
      'nkERa': "audioMessage",
      'fcACi': "audio/ogg; codecs=opus",
      'AoODc': function (_0x5654f3, _0x18c01b) {
        return _0x5654f3(_0x18c01b);
      },
      'WoBHb': "\u2705 Voice status posted!",
      'Qwruh': "stickerMessage",
      'amjdX': "\u2705 Sticker status posted!",
      'cagfs': "\u274C Unsupported media type for status.",
      'JtqXm': "tostatus rc9 error:",
      'FaAjQ': function (_0x325a08, _0x1af018) {
        return _0x325a08 + _0x1af018;
      },
      'zFqza': "\u274C Failed: "
    },
    {
      reply: _0x54fe9d,
      sock: _0x11af05,
      msg: _0x327926,
      quoted: _0x1faa83,
      args: _0x9204fb,
      isSudo: _0x59bd63
    } = _0x42311e;
  if (!_0x59bd63) return _0x1c471f["WvoLf"](_0x54fe9d, _0x1c471f["BukHK"]);
  const _0x2c9eea = _0x9204fb["join"]('\x20')["trim"]();
  try {
    const _0x2238da = _0x1c471f["WFTfJ"](_0x1faa83, _0x327926),
      _0x1a317b = Object["keys"](_0x2238da["message"] || {})[0] || '';
    await _0x1c471f["WvoLf"](_0x54fe9d, _0x1c471f["iDBum"]);
    if (_0x1c471f["WFTfJ"](!_0x1faa83, !_0x1a317b)) return await _0x11af05["sendMessage"](STATUS_JID, {
      'text': _0x1c471f["WFTfJ"](_0x2c9eea, DEFAULT_CAPTION)
    }, {
      'statusJidList': []
    }), _0x1c471f["PoqHu"](_0x54fe9d, _0x1c471f["YsEqW"]);
    const _0x11b7d5 = await _0x1c471f["oHRIy"](downloadMediaMessage, _0x2238da, _0x1c471f["vBPyb"]);
    if (_0x1c471f["hXnht"](_0x1a317b, _0x1c471f["wuDPp"])) return await _0x11af05["sendMessage"](STATUS_JID, {
      'image': _0x11b7d5,
      'caption': _0x2c9eea || _0x2238da["message"]["imageMessage"]?.["caption"] || DEFAULT_CAPTION
    }, {
      'statusJidList': []
    }), _0x1c471f["WvoLf"](_0x54fe9d, _0x1c471f["ELTeT"]);
    if (_0x1c471f["zCheT"](_0x1a317b, _0x1c471f["GaUBR"])) return await _0x11af05["sendMessage"](STATUS_JID, {
      'video': _0x11b7d5,
      'caption': _0x2c9eea || _0x2238da["message"]["videoMessage"]?.["caption"] || DEFAULT_CAPTION,
      'mimetype': _0x1c471f["ntlKK"]
    }, {
      'statusJidList': []
    }), _0x1c471f["IQlDk"](_0x54fe9d, _0x1c471f["gCFXw"]);
    if (_0x1c471f["FzYPP"](_0x1a317b, _0x1c471f["nkERa"])) return await _0x11af05["sendMessage"](STATUS_JID, {
      'audio': _0x11b7d5,
      'mimetype': _0x1c471f["fcACi"],
      'ptt': _0x2238da["message"]["audioMessage"]?.["ptt"] || ![]
    }, {
      'statusJidList': []
    }), _0x1c471f["AoODc"](_0x54fe9d, _0x1c471f["WoBHb"]);
    if (_0x1c471f["zCheT"](_0x1a317b, _0x1c471f["Qwruh"])) return await _0x11af05["sendMessage"](STATUS_JID, {
      'image': _0x11b7d5
    }, {
      'statusJidList': []
    }), _0x1c471f["AoODc"](_0x54fe9d, _0x1c471f["amjdX"]);
    return _0x1c471f["WvoLf"](_0x54fe9d, _0x1c471f["cagfs"]);
  } catch (_0x257b09) {
    return console["error"](_0x1c471f["JtqXm"], _0x257b09), _0x1c471f["IQlDk"](_0x54fe9d, _0x1c471f["FaAjQ"](_0x1c471f["zFqza"], _0x257b09["output"]?.["payload"]?.["message"] || _0x257b09["message"]));
  }
};
