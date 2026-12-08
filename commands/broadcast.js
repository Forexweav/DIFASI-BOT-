'use strict';

const {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  JID_RE = /^\d{10,}@g\.us$/,
  EXCEPT_KEYWORDS = new Set(["except", "/not"]),
  UNWRAP_KEYS = ["ephemeralMessage", "viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension", "documentWithCaptionMessage"];
function delay(_0x1c4a3a) {
  return new Promise(_0x49afb9 => setTimeout(_0x49afb9, _0x1c4a3a));
}
function randomDelay() {
  const _0x427fba = {
    'vXwnZ': function (_0x30e5bc, _0x7cf957) {
      return _0x30e5bc + _0x7cf957;
    },
    'HctYI': function (_0x3f3f58, _0x45e903) {
      return _0x3f3f58 * _0x45e903;
    }
  };
  return _0x427fba["vXwnZ"](Math["floor"](_0x427fba["HctYI"](Math["random"](), 1500)), 1500);
}
function displayPrefix(_0x1bdc6f) {
  const _0x4421b1 = {
    'dnKIq': function (_0x47b27d, _0x90d261) {
      return _0x47b27d === _0x90d261;
    },
    'bZRgV': "none",
    'sZaho': function (_0x5a7ff2, _0x27405f) {
      return _0x5a7ff2 == _0x27405f;
    }
  };
  return _0x4421b1["dnKIq"](_0x1bdc6f, _0x4421b1["bZRgV"]) || _0x4421b1["dnKIq"](_0x1bdc6f, '') || _0x4421b1["sZaho"](_0x1bdc6f, null) ? '' : _0x1bdc6f;
}
function unwrap(_0x583d00) {
  const _0x56288a = {
    'uxlgE': function (_0x4716ff, _0x310d0d) {
      return _0x4716ff(_0x310d0d);
    }
  };
  if (!_0x583d00) return _0x583d00;
  for (const _0x4e089c of UNWRAP_KEYS) {
    if (_0x583d00[_0x4e089c] && _0x583d00[_0x4e089c]["message"]) return _0x56288a["uxlgE"](unwrap, _0x583d00[_0x4e089c]["message"]);
  }
  return _0x583d00;
}
function detectType(_0x31a54c) {
  const _0x205d18 = {
      'GPYom': "5|6|8|0|4|7|2|1|3",
      'ZKAsF': "imageMessage",
      'iocMB': "stickerMessage",
      'RtdBu': "documentMessage",
      'bBpvE': "videoMessage",
      'IiORG': "conversation",
      'pgtRf': "audioMessage",
      'BDDkA': "extendedTextMessage"
    },
    _0x973f80 = _0x205d18["GPYom"]["split"]('|');
  let _0x181d39 = 0;
  while (!![]) {
    switch (_0x973f80[_0x181d39++]) {
      case '0':
        if (_0x31a54c["imageMessage"]) return _0x205d18["ZKAsF"];
        continue;
      case '1':
        if (_0x31a54c["stickerMessage"]) return _0x205d18["iocMB"];
        continue;
      case '2':
        if (_0x31a54c["documentMessage"]) return _0x205d18["RtdBu"];
        continue;
      case '3':
        return null;
      case '4':
        if (_0x31a54c["videoMessage"]) return _0x205d18["bBpvE"];
        continue;
      case '5':
        if (!_0x31a54c) return null;
        continue;
      case '6':
        if (_0x31a54c["conversation"]) return _0x205d18["IiORG"];
        continue;
      case '7':
        if (_0x31a54c["audioMessage"]) return _0x205d18["pgtRf"];
        continue;
      case '8':
        if (_0x31a54c["extendedTextMessage"]) return _0x205d18["BDDkA"];
        continue;
    }
    break;
  }
}
function parseArgs(_0x13c0fd) {
  const _0x1b97f4 = {
      'aJwUf': function (_0x4a3594, _0x23f4fc) {
        return _0x4a3594 < _0x23f4fc;
      },
      'YVKLu': function (_0x35b300, _0x1d13b3) {
        return _0x35b300(_0x1d13b3);
      }
    },
    _0x5d524f = [];
  let _0x262bc3 = [..._0x13c0fd];
  if (_0x13c0fd["length"] && EXCEPT_KEYWORDS["has"]((_0x13c0fd[0] || '')["toLowerCase"]())) {
    let _0x3b32dd = 1;
    while (_0x1b97f4["aJwUf"](_0x3b32dd, _0x13c0fd["length"])) {
      const _0x388263 = _0x1b97f4["YVKLu"](String, _0x13c0fd[_0x3b32dd])["split"](',')["map"](_0x73173d => _0x73173d["trim"]())["filter"](Boolean);
      if (!_0x388263["length"] || !_0x388263["every"](_0x5891c5 => JID_RE["test"](_0x5891c5))) break;
      for (const _0x2e8163 of _0x388263) _0x5d524f["push"](_0x2e8163);
      _0x3b32dd++;
    }
    if (_0x5d524f["length"]) _0x262bc3 = _0x13c0fd["slice"](_0x3b32dd);
  }
  return {
    'excludes': _0x5d524f,
    'caption': _0x262bc3["join"]('\x20')["trim"]()
  };
}
async function buildPayload(_0x40037e, _0x5ef3d3) {
  const _0x3530b5 = {
      'MYWKE': function (_0x5ead44, _0x1e82bf) {
        return _0x5ead44(_0x1e82bf);
      },
      'wDzoF': function (_0x192679, _0x4f3554) {
        return _0x192679 === _0x4f3554;
      },
      'uhNrq': "conversation",
      'zlvQD': "extendedTextMessage",
      'nDlug': function (_0x24e612, _0xd0bf33) {
        return _0x24e612 || _0xd0bf33;
      },
      'spkWe': function (_0x8797e3, _0x310ad7, _0x237d1d, _0x22ab9e, _0x239a03) {
        return _0x8797e3(_0x310ad7, _0x237d1d, _0x22ab9e, _0x239a03);
      },
      'rZFRN': "buffer",
      'Gfkuz': function (_0x56a9b9, _0x2ff2ed) {
        return _0x56a9b9 + _0x2ff2ed;
      },
      'HBZyC': "Media download failed: ",
      'POoTG': "Downloaded media is empty",
      'JxSCz': "stickerMessage",
      'VRxMH': "audioMessage",
      'FjaXf': "audio/ogg; codecs=opus",
      'zDjEc': "imageMessage",
      'zZkyM': "image/jpeg",
      'ugHem': function (_0x34e61d, _0x3536b5) {
        return _0x34e61d === _0x3536b5;
      },
      'IGDBx': "videoMessage",
      'DQIUi': "video/mp4",
      'kkUkO': "documentMessage",
      'lKcNW': "application/octet-stream",
      'MihFX': "file",
      'reiwu': "Unsupported media type"
    },
    {
      quoted: _0x22cb0e,
      msg: _0x41dfb2,
      jid: _0x2a20eb,
      sock: _0x5c175e
    } = _0x40037e;
  if (!_0x22cb0e || !_0x22cb0e["message"]) {
    if (!_0x5ef3d3) return null;
    return {
      'text': _0x5ef3d3
    };
  }
  const _0x207f59 = _0x3530b5["MYWKE"](unwrap, _0x22cb0e["message"]),
    _0x5437dd = _0x3530b5["MYWKE"](detectType, _0x207f59);
  if (_0x3530b5["wDzoF"](_0x5437dd, _0x3530b5["uhNrq"]) || _0x3530b5["wDzoF"](_0x5437dd, _0x3530b5["zlvQD"])) {
    const _0x302437 = _0x207f59["conversation"] || _0x207f59["extendedTextMessage"] && _0x207f59["extendedTextMessage"]["text"] || '',
      _0x2e336d = _0x3530b5["nDlug"](_0x5ef3d3, _0x302437);
    if (!_0x2e336d) return null;
    return {
      'text': _0x2e336d
    };
  }
  const _0x2b5dce = _0x22cb0e["synthetic"] ? {
    'key': _0x41dfb2["key"],
    'message': _0x41dfb2["message"]
  } : {
    'key': {
      'remoteJid': _0x2a20eb,
      'id': _0x22cb0e["stanzaId"],
      'fromMe': ![]
    },
    'message': _0x207f59
  };
  let _0x41fc4a;
  try {
    _0x41fc4a = await _0x3530b5["spkWe"](downloadMediaMessage, _0x2b5dce, _0x3530b5["rZFRN"], {}, {
      'logger': _0x5c175e["logger"] || console,
      'reuploadRequest': _0x5c175e["updateMediaMessage"]
    });
  } catch (_0x472868) {
    throw new Error(_0x3530b5["Gfkuz"](_0x3530b5["HBZyC"], _0x472868["message"]));
  }
  if (!_0x41fc4a || !_0x41fc4a["length"]) throw new Error(_0x3530b5["POoTG"]);
  if (_0x3530b5["wDzoF"](_0x5437dd, _0x3530b5["JxSCz"])) return {
    'sticker': _0x41fc4a
  };
  if (_0x3530b5["wDzoF"](_0x5437dd, _0x3530b5["VRxMH"])) return {
    'audio': _0x41fc4a,
    'mimetype': _0x207f59["audioMessage"]?.["mimetype"] || _0x3530b5["FjaXf"],
    'ptt': !!_0x207f59["audioMessage"]?.["ptt"]
  };
  if (_0x3530b5["wDzoF"](_0x5437dd, _0x3530b5["zDjEc"])) {
    const _0x17e840 = {
      'image': _0x41fc4a,
      'mimetype': _0x207f59["imageMessage"]?.["mimetype"] || _0x3530b5["zZkyM"]
    };
    if (_0x5ef3d3) _0x17e840["caption"] = _0x5ef3d3;
    return _0x17e840;
  }
  if (_0x3530b5["ugHem"](_0x5437dd, _0x3530b5["IGDBx"])) {
    const _0x4f29e8 = {
      'video': _0x41fc4a,
      'mimetype': _0x207f59["videoMessage"]?.["mimetype"] || _0x3530b5["DQIUi"]
    };
    if (_0x5ef3d3) _0x4f29e8["caption"] = _0x5ef3d3;
    return _0x4f29e8;
  }
  if (_0x3530b5["ugHem"](_0x5437dd, _0x3530b5["kkUkO"])) {
    const _0xd7b266 = {
      'document': _0x41fc4a,
      'mimetype': _0x207f59["documentMessage"]?.["mimetype"] || _0x3530b5["lKcNW"],
      'fileName': _0x207f59["documentMessage"]?.["fileName"] || _0x3530b5["MihFX"]
    };
    if (_0x5ef3d3) _0xd7b266["caption"] = _0x5ef3d3;
    return _0xd7b266;
  }
  throw new Error(_0x3530b5["reiwu"]);
}
module["exports"] = async _0x1a4609 => {
  const _0x2ccf53 = {
      'iFBLS': function (_0x17b95a, _0x2d531e) {
        return _0x17b95a && _0x2d531e;
      },
      'UmqnY': function (_0x1e5df2, _0x1c097d) {
        return _0x1e5df2(_0x1c097d);
      },
      'YXhPq': "\u274C Only *owner* or *sudo* can use this command.",
      'MaDQG': function (_0x21e601, _0x149a9c) {
        return _0x21e601(_0x149a9c);
      },
      'teApY': function (_0x4063dd, _0x3ee7c8) {
        return _0x4063dd(_0x3ee7c8);
      },
      'PoJYd': function (_0x369058, _0x1da560, _0x345a35) {
        return _0x369058(_0x1da560, _0x345a35);
      },
      'xilWP': function (_0x3df17e, _0x5dec66) {
        return _0x3df17e(_0x5dec66);
      },
      'GixZg': function (_0x5b712a, _0x3e10e6) {
        return _0x5b712a(_0x3e10e6);
      },
      'dqZbh': function (_0x299c27, _0x48bbd9) {
        return _0x299c27 + _0x48bbd9;
      },
      'PgwyF': function (_0x1eaa6f, _0x246ab9) {
        return _0x1eaa6f(_0x246ab9);
      },
      'ibblr': function (_0x35c6d1, _0xf6bb9) {
        return _0x35c6d1 + _0xf6bb9;
      },
      'QpOyY': function (_0x298c81, _0x25f706) {
        return _0x298c81 + _0x25f706;
      },
      'fWAcl': "\uD83D\uDCE2 *BROADCAST*\n\n",
      'FPwzq': "_Supports: text, sticker, voice note, image, video, document_",
      'QAnKo': function (_0x3e58f9, _0x11c1db) {
        return _0x3e58f9(_0x11c1db);
      },
      'FgnnI': function (_0x5d82b7, _0x5893e4) {
        return _0x5d82b7 || _0x5893e4;
      },
      'UQCxl': "\u274C Failed to fetch groups: ",
      'Kofls': function (_0x57bae1, _0x586b0a) {
        return _0x57bae1(_0x586b0a);
      },
      'JwCxh': "\u274C No groups to broadcast to.",
      'CbNJm': function (_0x3e00e6, _0x3efe72) {
        return _0x3e00e6 < _0x3efe72;
      },
      'rQKnK': function (_0x1ebd7f) {
        return _0x1ebd7f();
      },
      'BdaRu': "\uD83D\uDCE2 *BROADCAST COMPLETE*",
      'nFGBN': "*Failures:*",
      'WeEIf': function (_0x49a726, _0x1f0a46) {
        return _0x49a726(_0x1f0a46);
      },
      'CwZWX': function (_0x2766ad, _0x42bdcf) {
        return _0x2766ad(_0x42bdcf);
      }
    },
    {
      sock: _0x520479,
      isOwner: _0x4f6b76,
      isSudo: _0x4f00b4,
      fromMe: _0x2eadf9,
      reply: _0x570c0a,
      react: _0x4a985b,
      args: _0x47e3f1,
      prefix: _0x37b125,
      command: _0x26df41
    } = _0x1a4609;
  if (_0x2ccf53["iFBLS"](!_0x4f6b76, !_0x4f00b4) && !_0x2eadf9) return _0x2ccf53["UmqnY"](_0x570c0a, _0x2ccf53["YXhPq"]);
  const _0x1940c5 = _0x2ccf53["MaDQG"](displayPrefix, _0x37b125),
    _0x323fe7 = '' + _0x1940c5 + _0x26df41,
    {
      excludes: _0x273dd8,
      caption: _0x52faf7
    } = _0x2ccf53["teApY"](parseArgs, _0x47e3f1);
  let _0x259241;
  try {
    _0x259241 = await _0x2ccf53["PoJYd"](buildPayload, _0x1a4609, _0x52faf7);
  } catch (_0x4f70e4) {
    return await _0x2ccf53["xilWP"](_0x4a985b, '❌'), _0x2ccf53["GixZg"](_0x570c0a, _0x2ccf53["dqZbh"]('❌\x20', _0x4f70e4["message"]));
  }
  if (!_0x259241) return _0x2ccf53["PgwyF"](_0x570c0a, _0x2ccf53["dqZbh"](_0x2ccf53["ibblr"](_0x2ccf53["QpOyY"](_0x2ccf53["dqZbh"](_0x2ccf53["QpOyY"](_0x2ccf53["fWAcl"], "\u2022 `" + _0x323fe7 + " <text>` \u2014 text to all groups\n"), "\u2022 Reply / attach media + `" + _0x323fe7 + " [caption]`\n"), "\u2022 `" + _0x323fe7 + " except <jid>[,<jid>...] [caption]`\n"), "\u2022 `" + _0x323fe7 + " /not <jid>[,<jid>...] [caption]`\n\n"), _0x2ccf53["FPwzq"]));
  await _0x2ccf53["QAnKo"](_0x4a985b, '⏳');
  let _0x223aae;
  try {
    const _0x3e85a8 = await _0x520479["groupFetchAllParticipating"]();
    _0x223aae = Object["keys"](_0x2ccf53["FgnnI"](_0x3e85a8, {}));
  } catch (_0x50b459) {
    return await _0x2ccf53["xilWP"](_0x4a985b, '❌'), _0x2ccf53["teApY"](_0x570c0a, _0x2ccf53["dqZbh"](_0x2ccf53["UQCxl"], _0x50b459["message"]));
  }
  const _0xb065db = new Set(_0x273dd8),
    _0x4e5433 = _0x223aae["filter"](_0xdc0d9f => !_0xb065db["has"](_0xdc0d9f));
  if (!_0x4e5433["length"]) return await _0x2ccf53["Kofls"](_0x4a985b, '❌'), _0x2ccf53["MaDQG"](_0x570c0a, _0x2ccf53["JwCxh"]);
  let _0x5ebce6 = 0,
    _0x2e5f28 = 0;
  const _0xb9779 = [];
  for (const _0x89e1ab of _0x4e5433) {
    try {
      await _0x520479["sendMessage"](_0x89e1ab, _0x259241), _0x5ebce6++;
    } catch (_0x637d3d) {
      _0x2e5f28++;
      if (_0x2ccf53["CbNJm"](_0xb9779["length"], 5)) _0xb9779["push"]({
        'target': _0x89e1ab,
        'error': _0x637d3d["message"]
      });
    }
    await _0x2ccf53["PgwyF"](delay, _0x2ccf53["rQKnK"](randomDelay));
  }
  await _0x2ccf53["QAnKo"](_0x4a985b, '✅');
  const _0x50fe4d = [_0x2ccf53["BdaRu"], "\u2705 Success: *0*", "\u274C Failed: *0*", "\uD83C\uDFAF Total targets: *" + _0x4e5433["length"] + '*'];
  if (_0x273dd8["length"]) _0x50fe4d["push"]("\uD83D\uDEAB Excluded: *" + _0x273dd8["length"] + '*');
  if (_0xb9779["length"]) {
    _0x50fe4d["push"](''), _0x50fe4d["push"](_0x2ccf53["nFGBN"]);
    for (const _0x1e0a6d of _0xb9779) {
      _0x50fe4d["push"]('•\x20' + _0x1e0a6d["target"] + " \u2014 " + _0x2ccf53["WeEIf"](String, _0x1e0a6d["error"])["slice"](0, 60));
    }
  }
  return _0x2ccf53["CwZWX"](_0x570c0a, _0x50fe4d["join"]('\x0a'));
};
