'use strict';

const {
    randomBytes
  } = require("crypto"),
  fs = require('fs'),
  path = require("path"),
  ffmpeg = require("fluent-ffmpeg"),
  {
    downloadMediaMessage,
    generateWAMessageFromContent,
    prepareWAMessageMedia,
    jidNormalizedUser
  } = require("@whiskeysockets/baileys"),
  hasNonNullishProperty = (_0x180344, _0x53e721) => _0x180344 != null && typeof _0x180344 === "object" && _0x53e721 in _0x180344 && _0x180344[_0x53e721] != null,
  STATUS_SOURCE_BY_TYPE = {
    'imageMessage': "IMAGE",
    'videoMessage': "VIDEO",
    'audioMessage': "AUDIO"
  };
function buildContextInfo(_0x4a2890, _0x3f735b, _0x444774 = {}) {
  const _0x32b375 = {
    'Ahlzg': "GROUP_STATUS"
  };
  return {
    'forwardingScore': 0x0,
    'featureEligibilities': {
      'canBeReshared': !![],
      'canReceiveMultiReact': !![]
    },
    'statusSourceType': _0x3f735b,
    'statusAttributions': [{
      'type': _0x32b375["Ahlzg"],
      'groupStatus': {
        'authorJid': _0x4a2890
      }
    }],
    'isGroupStatus': !![],
    ..._0x444774
  };
}
function buildTextStatus(_0x334777, _0x420c35) {
  const _0x4bb233 = {
      'JYBCk': function (_0x2b1ac5, _0xe90b18) {
        return _0x2b1ac5(_0xe90b18);
      },
      'RkFqF': "SYSTEM",
      'jkAAD': "NONE",
      'sHfMu': "DEFAULT",
      'kvXNI': function (_0x6057c5, _0x6f2bfa, _0x56c4ee) {
        return _0x6057c5(_0x6f2bfa, _0x56c4ee);
      },
      'OvHdz': "TEXT"
    },
    _0x3e9320 = _0x4bb233["JYBCk"](randomBytes, 32),
    _0x3d74e7 = {
      'extendedTextMessage': {
        'text': _0x420c35["text"],
        'textArgb': _0x420c35["textArgb"] ?? 4294967295,
        'backgroundArgb': _0x420c35["backgroundArgb"] ?? 4283864831,
        'font': _0x420c35["font"] || _0x4bb233["RkFqF"],
        'previewType': _0x420c35["previewType"] || _0x4bb233["jkAAD"],
        'inviteLinkGroupTypeV2': _0x4bb233["sHfMu"],
        'contextInfo': _0x4bb233["kvXNI"](buildContextInfo, _0x334777, _0x4bb233["OvHdz"])
      }
    };
  return {
    'messageContextInfo': {
      'messageSecret': _0x3e9320
    },
    'groupStatusMessageV2': {
      'message': {
        ..._0x3d74e7,
        'messageContextInfo': {
          'messageSecret': _0x3e9320
        }
      }
    }
  };
}
async function buildMediaStatus(_0x299da1, _0x1d4603, _0x52993e) {
  const _0x303b44 = {
      'iiUmk': "image",
      'rVqsJ': "video",
      'rHvnJ': "audio",
      'FoILY': "buildMediaStatus: no valid media content",
      'bDpzA': function (_0x5d8947, _0x32b79e) {
        return _0x5d8947 === _0x32b79e;
      },
      'Aotkp': "audio/ogg; codecs=opus",
      'DpJbe': function (_0x1edf2d, _0x1645d5) {
        return _0x1edf2d === _0x1645d5;
      },
      'SliHP': function (_0x16e851, _0x37d62e, _0x1a28b7) {
        return _0x16e851(_0x37d62e, _0x1a28b7);
      },
      'JLdQC': function (_0x4776e8, _0x547eac) {
        return _0x4776e8 + _0x547eac;
      },
      'CFRFV': "Message",
      'BjNMg': function (_0x3fc9ed, _0x4f02ca) {
        return _0x3fc9ed !== _0x4f02ca;
      },
      'pLWrZ': "NOT_PAIRED_MEDIA",
      'EEgLI': function (_0x3a4c5e, _0x7a4380, _0x5c8a6a, _0x321ff6) {
        return _0x3a4c5e(_0x7a4380, _0x5c8a6a, _0x321ff6);
      },
      'eQLkz': function (_0x5de6ab, _0x4c6c8c) {
        return _0x5de6ab === _0x4c6c8c;
      },
      'TCKxF': "#5696FF"
    },
    _0x121b0b = [_0x303b44["iiUmk"], _0x303b44["rVqsJ"], _0x303b44["rHvnJ"]],
    _0x5ab608 = _0x121b0b["find"](_0x1edecc => hasNonNullishProperty(_0x52993e, _0x1edecc));
  if (!_0x5ab608) throw new Error(_0x303b44["FoILY"]);
  const _0x5e9e8d = {
    [_0x5ab608]: _0x52993e[_0x5ab608]
  };
  if (_0x303b44["bDpzA"](_0x5ab608, _0x303b44["rHvnJ"])) _0x5e9e8d["mimetype"] = _0x52993e["mimetype"] || _0x303b44["Aotkp"], _0x5e9e8d["ptt"] = _0x52993e["ptt"] ?? !![];else {
    if (_0x52993e["caption"]) _0x5e9e8d["caption"] = _0x52993e["caption"];
    if (_0x303b44["DpJbe"](_0x5ab608, _0x303b44["rVqsJ"])) _0x5e9e8d["gifPlayback"] = _0x52993e["gifPlayback"] ?? ![];
  }
  const _0x1775c3 = await _0x303b44["SliHP"](prepareWAMessageMedia, _0x5e9e8d, {
      'upload': _0x299da1["waUploadToServer"]
    }),
    _0x1b37ed = _0x303b44["JLdQC"](_0x5ab608, _0x303b44["CFRFV"]),
    _0x299a53 = _0x1775c3[_0x1b37ed],
    _0x376ace = _0x303b44["BjNMg"](_0x5ab608, _0x303b44["rHvnJ"]) ? {
      'pairedMediaType': _0x303b44["pLWrZ"]
    } : {};
  return _0x299a53["contextInfo"] = _0x303b44["EEgLI"](buildContextInfo, _0x1d4603, STATUS_SOURCE_BY_TYPE[_0x1b37ed], _0x376ace), _0x303b44["eQLkz"](_0x5ab608, _0x303b44["rHvnJ"]) && (_0x299a53["backgroundArgb"] = 4283864831, _0x299a53["backgroundColor"] = _0x303b44["TCKxF"]), {
    [_0x1b37ed]: _0x299a53
  };
}
async function sendGroupStatus(_0x3fa9a2, _0x347248, _0x1b1030, _0x33b277 = {}) {
  const _0x2afd23 = {
      'juztt': function (_0x1a859f, _0x4ebcc9) {
        return _0x1a859f(_0x4ebcc9);
      },
      'tXZAK': "sendGroupStatus: cannot resolve sender JID",
      'kseSi': function (_0x570201, _0x3e7038, _0x4c476d) {
        return _0x570201(_0x3e7038, _0x4c476d);
      },
      'SkNmU': "text",
      'YFbnc': function (_0x42b679, _0x11492e, _0x1eb015, _0x336ec2) {
        return _0x42b679(_0x11492e, _0x1eb015, _0x336ec2);
      },
      'JCVRl': function (_0x36e846, _0x20fcb0, _0xd5e262, _0x3bbccc) {
        return _0x36e846(_0x20fcb0, _0xd5e262, _0x3bbccc);
      }
    },
    _0x3c6cef = _0x33b277["senderJid"] || _0x2afd23["juztt"](jidNormalizedUser, _0x3fa9a2["user"]?.["lid"] || _0x3fa9a2["user"]?.['id'] || '');
  if (!_0x3c6cef) throw new Error(_0x2afd23["tXZAK"]);
  let _0x25843b;
  _0x2afd23["kseSi"](hasNonNullishProperty, _0x1b1030, _0x2afd23["SkNmU"]) ? _0x25843b = _0x2afd23["kseSi"](buildTextStatus, _0x3c6cef, _0x1b1030) : _0x25843b = await _0x2afd23["YFbnc"](buildMediaStatus, _0x3fa9a2, _0x3c6cef, _0x1b1030);
  const _0x5ba8a8 = _0x2afd23["JCVRl"](generateWAMessageFromContent, _0x347248, _0x25843b, {
    'userJid': _0x3c6cef,
    'quoted': _0x33b277["quoted"]
  });
  return await _0x3fa9a2["relayMessage"](_0x347248, _0x5ba8a8["message"], {
    'messageId': _0x5ba8a8["key"]['id']
  }), _0x5ba8a8;
}
function tmpFile(_0x3b167e) {
  const _0x4bd268 = {
      'MJCPL': "tmp"
    },
    _0x4ae7e9 = process["env"]["TMPDIR"] || path["join"](process["cwd"](), _0x4bd268["MJCPL"]);
  if (!fs["existsSync"](_0x4ae7e9)) fs["mkdirSync"](_0x4ae7e9, {
    'recursive': !![]
  });
  return path["join"](_0x4ae7e9, "tog_" + Date["now"]() + '_' + Math["random"]()["toString"](36)["slice"](2) + '.' + _0x3b167e);
}
function probe(_0x39c25e) {
  return new Promise((_0x12c2fc, _0x4348a7) => {
    ffmpeg["ffprobe"](_0x39c25e, (_0x5349e0, _0x346ea1) => _0x5349e0 ? _0x4348a7(_0x5349e0) : _0x12c2fc(_0x346ea1));
  });
}
async function stickerToImage(_0x489bab) {
  const _0x25431f = {
      'ALQXa': function (_0x399146, _0x2f41ef) {
        return _0x399146(_0x2f41ef);
      },
      'KSeWa': "-frames:v",
      'HCUPD': "-pix_fmt",
      'WwrJM': "rgba",
      'zZMjb': "end",
      'pCrbB': "error",
      'isSAL': "webp",
      'Fvnfo': "png"
    },
    _0x2442cd = _0x25431f["ALQXa"](tmpFile, _0x25431f["isSAL"]),
    _0x3d2a91 = _0x25431f["ALQXa"](tmpFile, _0x25431f["Fvnfo"]);
  fs["writeFileSync"](_0x2442cd, _0x489bab);
  try {
    return await new Promise((_0x580bd3, _0x16bf7e) => {
      _0x25431f["ALQXa"](ffmpeg, _0x2442cd)["outputOptions"]([_0x25431f["KSeWa"], '1', _0x25431f["HCUPD"], _0x25431f["WwrJM"]])['on'](_0x25431f["zZMjb"], _0x580bd3)['on'](_0x25431f["pCrbB"], _0x16bf7e)["save"](_0x3d2a91);
    }), fs["readFileSync"](_0x3d2a91);
  } finally {
    try {
      fs["unlinkSync"](_0x2442cd);
    } catch {}
    try {
      fs["unlinkSync"](_0x3d2a91);
    } catch {}
  }
}
async function normalizeVideo(_0x4d191f) {
  const _0x2ea5ff = {
      'uGOzg': function (_0xa4df4d, _0x4f0c0e) {
        return _0xa4df4d(_0x4f0c0e);
      },
      'AeEmd': "-pix_fmt",
      'sojnz': "yuv420p",
      'zXGnE': "-movflags",
      'ggtAr': "+faststart",
      'nvkrd': "-c:v",
      'zoJPm': "libx264",
      'wCZjo': "-preset",
      'lHIyA': "veryfast",
      'DtEcE': "-crf",
      'ENDEn': "-c:a",
      'nMhMh': "aac",
      'mVsWA': "-b:a",
      'PSOxd': "128k",
      'aMFll': "end",
      'yAHIc': "error",
      'xJYOE': "mp4",
      'TxSGV': function (_0x34cbf6, _0x3a351d) {
        return _0x34cbf6(_0x3a351d);
      },
      'PSxnk': function (_0x19778b, _0x2a0b93) {
        return _0x19778b > _0x2a0b93;
      },
      'FDFWU': function (_0x4a1d80, _0x1b6a02) {
        return _0x4a1d80 <= _0x1b6a02;
      },
      'srTNN': "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease"
    },
    _0x1a764d = _0x2ea5ff["uGOzg"](tmpFile, _0x2ea5ff["xJYOE"]),
    _0x27ab6f = _0x2ea5ff["uGOzg"](tmpFile, _0x2ea5ff["xJYOE"]);
  fs["writeFileSync"](_0x1a764d, _0x4d191f);
  try {
    let _0x596c3a = 0;
    try {
      const _0x3af317 = await _0x2ea5ff["TxSGV"](probe, _0x1a764d);
      _0x596c3a = _0x2ea5ff["uGOzg"](parseFloat, _0x3af317["format"]["duration"] || 0);
    } catch {}
    const _0x507a25 = _0x2ea5ff["PSxnk"](_0x596c3a, 0) && _0x2ea5ff["FDFWU"](_0x596c3a, 29.8) ? 60 : 30,
      _0x251766 = _0x2ea5ff["srTNN"];
    return await new Promise((_0x13f943, _0x18ec05) => {
      _0x2ea5ff["uGOzg"](ffmpeg, _0x1a764d)["videoFilters"](_0x251766)["outputOptions"](['-r', _0x2ea5ff["uGOzg"](String, _0x507a25), _0x2ea5ff["AeEmd"], _0x2ea5ff["sojnz"], _0x2ea5ff["zXGnE"], _0x2ea5ff["ggtAr"], _0x2ea5ff["nvkrd"], _0x2ea5ff["zoJPm"], _0x2ea5ff["wCZjo"], _0x2ea5ff["lHIyA"], _0x2ea5ff["DtEcE"], '23', _0x2ea5ff["ENDEn"], _0x2ea5ff["nMhMh"], _0x2ea5ff["mVsWA"], _0x2ea5ff["PSOxd"]])['on'](_0x2ea5ff["aMFll"], _0x13f943)['on'](_0x2ea5ff["yAHIc"], _0x18ec05)["save"](_0x27ab6f);
    }), fs["readFileSync"](_0x27ab6f);
  } finally {
    try {
      fs["unlinkSync"](_0x1a764d);
    } catch {}
    try {
      fs["unlinkSync"](_0x27ab6f);
    } catch {}
  }
}
async function normalizeAudio(_0x174433, _0x637d70) {
  const _0x450c23 = {
      'oTWQM': function (_0x404785, _0x1247f9) {
        return _0x404785(_0x1247f9);
      },
      'UzJNe': "119",
      'wxMnh': "-c:a",
      'UclZd': "libopus",
      'kkxJu': "-b:a",
      'UQlVc': "64k",
      'XJaIq': "-ar",
      'wwwhA': "48000",
      'hexcX': "-ac",
      'RupvO': "end",
      'mwQRn': "error",
      'BYKqg': "mp4",
      'RghKf': "m4a",
      'yYJcq': "ogg",
      'oEsUC': function (_0x3932b1, _0x4c6051) {
        return _0x3932b1(_0x4c6051);
      },
      'Hrfga': function (_0x3a2799, _0x136d29) {
        return _0x3a2799(_0x136d29);
      }
    },
    _0x32c399 = _0x637d70?.["includes"](_0x450c23["BYKqg"]) ? _0x450c23["RghKf"] : _0x450c23["yYJcq"],
    _0x2d0b95 = _0x450c23["oEsUC"](tmpFile, _0x32c399),
    _0x23abb1 = _0x450c23["Hrfga"](tmpFile, _0x450c23["yYJcq"]);
  fs["writeFileSync"](_0x2d0b95, _0x174433);
  try {
    return await new Promise((_0x22ead9, _0x23dba2) => {
      _0x450c23["oTWQM"](ffmpeg, _0x2d0b95)["outputOptions"](['-t', _0x450c23["UzJNe"], _0x450c23["wxMnh"], _0x450c23["UclZd"], _0x450c23["kkxJu"], _0x450c23["UQlVc"], _0x450c23["XJaIq"], _0x450c23["wwwhA"], _0x450c23["hexcX"], '1'])['on'](_0x450c23["RupvO"], _0x22ead9)['on'](_0x450c23["mwQRn"], _0x23dba2)["save"](_0x23abb1);
    }), fs["readFileSync"](_0x23abb1);
  } finally {
    try {
      fs["unlinkSync"](_0x2d0b95);
    } catch {}
    try {
      fs["unlinkSync"](_0x23abb1);
    } catch {}
  }
}
function unwrap(_0x5210f6) {
  const _0x41fedd = {
    'UBZzz': "viewOnceMessageV2",
    'lnBGw': "viewOnceMessage",
    'nOlMq': "viewOnceMessageV2Extension",
    'Gaswx': "ephemeralMessage",
    'yEwyy': "documentWithCaptionMessage",
    'lWTCg': function (_0x160681, _0x300162) {
      return _0x160681(_0x300162);
    }
  };
  if (!_0x5210f6) return {
    'type': null,
    'inner': null
  };
  const _0x3c3e05 = Object["keys"](_0x5210f6)["find"](_0x239d42 => _0x239d42 !== "messageContextInfo");
  if (!_0x3c3e05) return {
    'type': null,
    'inner': null
  };
  const _0x137e6a = [_0x41fedd["UBZzz"], _0x41fedd["lnBGw"], _0x41fedd["nOlMq"], _0x41fedd["Gaswx"], _0x41fedd["yEwyy"]];
  if (_0x137e6a["includes"](_0x3c3e05)) {
    const _0xcd3a57 = _0x5210f6[_0x3c3e05]["message"],
      _0x2899b5 = _0x41fedd["lWTCg"](unwrap, _0xcd3a57);
    return _0x2899b5["type"] ? _0x2899b5 : {
      'type': _0x3c3e05,
      'inner': _0xcd3a57
    };
  }
  return {
    'type': _0x3c3e05,
    'inner': _0x5210f6
  };
}
module["exports"] = async _0x2620a8 => {
  const _0x5d4d3a = {
      'uOqqw': "@g.us",
      'jbjrO': function (_0x3b8db9, _0x562998) {
        return _0x3b8db9(_0x562998);
      },
      'EQChV': "\u274C Use in a group or provide a group JID.",
      'zIQeC': function (_0x2ad9a9, _0x23b5df, _0x2a863a, _0x13c9b2) {
        return _0x2ad9a9(_0x23b5df, _0x2a863a, _0x13c9b2);
      },
      'fYwXr': function (_0x510012, _0x2470a1) {
        return _0x510012 || _0x2470a1;
      },
      'jaIgI': "Group Status",
      'owlLd': function (_0x5bf2a5, _0x35f14d) {
        return _0x5bf2a5(_0x35f14d);
      },
      'gVvXy': "\u2705 Text status posted",
      'SbJHw': "[TOGSTATUS]",
      'NnNRU': function (_0x447587, _0x405166) {
        return _0x447587(_0x405166);
      },
      'MIwgm': function (_0x428399, _0x289513) {
        return _0x428399(_0x289513);
      },
      'mXzcd': function (_0x331ba7, _0x397e1a) {
        return _0x331ba7(_0x397e1a);
      },
      'yGalQ': function (_0xc51b89, _0x131aa2) {
        return _0xc51b89(_0x131aa2);
      },
      'eLhho': "\u274C Unsupported quoted content",
      'FwzPW': function (_0x1f2254, _0xdbb916) {
        return _0x1f2254 === _0xdbb916;
      },
      'HqYpl': "extendedTextMessage",
      'YULKv': "conversation",
      'CVWsI': function (_0x56a182, _0x44efea) {
        return _0x56a182 === _0x44efea;
      },
      'CAveO': "stickerMessage",
      'mpgvY': function (_0x29fc2c, _0x4ef0fa, _0x18d78d, _0x5ccbab, _0x19a406) {
        return _0x29fc2c(_0x4ef0fa, _0x18d78d, _0x5ccbab, _0x19a406);
      },
      'mmfMI': "buffer",
      'qExBX': "Empty sticker buffer",
      'TAIrl': "imageMessage",
      'ZgZlq': "Empty image buffer",
      'fWKmQ': function (_0x594c3a, _0x1cce02) {
        return _0x594c3a || _0x1cce02;
      },
      'MauVv': function (_0x4a4c1f, _0x4fc8ab) {
        return _0x4a4c1f === _0x4fc8ab;
      },
      'vLeAa': "videoMessage",
      'eEnci': "Empty video buffer",
      'ypXqN': function (_0x2c8b90, _0x37e81f) {
        return _0x2c8b90(_0x37e81f);
      },
      'fsnVz': function (_0x2a8ac2, _0x4771ec) {
        return _0x2a8ac2 || _0x4771ec;
      },
      'xMFZT': "audioMessage",
      'fWlEw': function (_0x138064, _0x198bc3, _0x18ca59, _0x4aaf92, _0x59f30f) {
        return _0x138064(_0x198bc3, _0x18ca59, _0x4aaf92, _0x59f30f);
      },
      'XAJbh': "Empty audio buffer",
      'EvhhS': function (_0x12b0d7, _0x55f859, _0x3de63e) {
        return _0x12b0d7(_0x55f859, _0x3de63e);
      },
      'xrlds': "audio/ogg; codecs=opus",
      'SVIkr': function (_0x1bc398, _0x9fa1f8) {
        return _0x1bc398 === _0x9fa1f8;
      },
      'aINlS': "documentMessage",
      'eaCWX': function (_0x22cf61, _0xb6de66, _0xcbec80, _0xae43f4, _0x4b7c65) {
        return _0x22cf61(_0xb6de66, _0xcbec80, _0xae43f4, _0x4b7c65);
      },
      'cEHjq': "Empty document buffer",
      'iUHOk': "image/",
      'nLlGN': "video/",
      'FatXg': function (_0xa578bb, _0x28ccdc) {
        return _0xa578bb || _0x28ccdc;
      },
      'HhqKS': "audio/",
      'OHFUK': function (_0x368f11, _0xc4f8dd, _0x1ddf7) {
        return _0x368f11(_0xc4f8dd, _0x1ddf7);
      },
      'alGks': function (_0x2dc3d0, _0x36131d) {
        return _0x2dc3d0(_0x36131d);
      },
      'cIfIW': function (_0x50c58c, _0x32a8c6) {
        return _0x50c58c(_0x32a8c6);
      },
      'AjiNL': "Message",
      'OYhuh': function (_0x15dd8a, _0x4e3b19) {
        return _0x15dd8a(_0x4e3b19);
      }
    },
    {
      sock: _0x5ec4e1,
      msg: _0x2cc8b6,
      jid: _0x491978,
      reply: _0x232a4d,
      args: _0xf03251,
      quoted: _0x5bc8cf,
      react: _0x2a5deb
    } = _0x2620a8;
  let _0x25bec2 = _0x491978,
    _0x48c1a0 = [..._0xf03251];
  _0xf03251[0]?.["endsWith"](_0x5d4d3a["uOqqw"]) && (_0x25bec2 = _0xf03251[0], _0x48c1a0 = _0xf03251["slice"](1));
  if (!_0x25bec2["endsWith"](_0x5d4d3a["uOqqw"])) return _0x5d4d3a["jbjrO"](_0x232a4d, _0x5d4d3a["EQChV"]);
  const _0x4e3239 = _0x48c1a0["join"]('\x20')["trim"]();
  await _0x5d4d3a["jbjrO"](_0x2a5deb, '⏳');
  if (!_0x5bc8cf?.["message"]) try {
    return await _0x5d4d3a["zIQeC"](sendGroupStatus, _0x5ec4e1, _0x25bec2, {
      'text': _0x5d4d3a["fYwXr"](_0x4e3239, _0x5d4d3a["jaIgI"])
    }), await _0x5d4d3a["jbjrO"](_0x2a5deb, '✅'), _0x5d4d3a["owlLd"](_0x232a4d, _0x5d4d3a["gVvXy"]);
  } catch (_0x171430) {
    return console["error"](_0x5d4d3a["SbJHw"], _0x171430), await _0x5d4d3a["NnNRU"](_0x2a5deb, '❌'), _0x5d4d3a["MIwgm"](_0x232a4d, '❌\x20' + _0x171430["message"]);
  }
  const {
    type: _0x1564ca,
    inner: _0x14fece
  } = _0x5d4d3a["NnNRU"](unwrap, _0x5bc8cf["message"]);
  if (!_0x1564ca) return await _0x5d4d3a["mXzcd"](_0x2a5deb, '❌'), _0x5d4d3a["yGalQ"](_0x232a4d, _0x5d4d3a["eLhho"]);
  try {
    let _0x279981 = null;
    if (_0x5d4d3a["FwzPW"](_0x1564ca, _0x5d4d3a["HqYpl"]) || _0x5d4d3a["FwzPW"](_0x1564ca, _0x5d4d3a["YULKv"])) {
      const _0x2c367c = _0x14fece[_0x1564ca]?.["text"] || _0x14fece["conversation"] || _0x4e3239 || _0x5d4d3a["jaIgI"];
      _0x279981 = {
        'text': _0x2c367c
      };
    } else {
      if (_0x5d4d3a["CVWsI"](_0x1564ca, _0x5d4d3a["CAveO"])) {
        const _0x24b11f = await _0x5d4d3a["mpgvY"](downloadMediaMessage, {
          'key': _0x5bc8cf["key"],
          'message': _0x14fece
        }, _0x5d4d3a["mmfMI"], {}, {
          'logger': _0x5ec4e1["logger"] || console,
          'reuploadRequest': _0x5ec4e1["updateMediaMessage"]
        });
        if (!_0x24b11f?.["length"]) throw new Error(_0x5d4d3a["qExBX"]);
        const _0x23a4c2 = await _0x5d4d3a["mXzcd"](stickerToImage, _0x24b11f);
        _0x279981 = {
          'image': _0x23a4c2,
          'caption': _0x5d4d3a["fYwXr"](_0x4e3239, undefined)
        };
      } else {
        if (_0x5d4d3a["FwzPW"](_0x1564ca, _0x5d4d3a["TAIrl"])) {
          const _0x3ce247 = await _0x5d4d3a["mpgvY"](downloadMediaMessage, {
            'key': _0x5bc8cf["key"],
            'message': _0x14fece
          }, _0x5d4d3a["mmfMI"], {}, {
            'logger': _0x5ec4e1["logger"] || console,
            'reuploadRequest': _0x5ec4e1["updateMediaMessage"]
          });
          if (!_0x3ce247?.["length"]) throw new Error(_0x5d4d3a["ZgZlq"]);
          _0x279981 = {
            'image': _0x3ce247,
            'caption': _0x5d4d3a["fWKmQ"](_0x4e3239, undefined)
          };
        } else {
          if (_0x5d4d3a["MauVv"](_0x1564ca, _0x5d4d3a["vLeAa"])) {
            const _0x4aaf7a = await _0x5d4d3a["mpgvY"](downloadMediaMessage, {
              'key': _0x5bc8cf["key"],
              'message': _0x14fece
            }, _0x5d4d3a["mmfMI"], {}, {
              'logger': _0x5ec4e1["logger"] || console,
              'reuploadRequest': _0x5ec4e1["updateMediaMessage"]
            });
            if (!_0x4aaf7a?.["length"]) throw new Error(_0x5d4d3a["eEnci"]);
            const _0x3df0b5 = await _0x5d4d3a["ypXqN"](normalizeVideo, _0x4aaf7a);
            _0x279981 = {
              'video': _0x3df0b5,
              'caption': _0x5d4d3a["fsnVz"](_0x4e3239, undefined)
            };
          } else {
            if (_0x5d4d3a["FwzPW"](_0x1564ca, _0x5d4d3a["xMFZT"])) {
              const _0x3751c0 = await _0x5d4d3a["fWlEw"](downloadMediaMessage, {
                'key': _0x5bc8cf["key"],
                'message': _0x14fece
              }, _0x5d4d3a["mmfMI"], {}, {
                'logger': _0x5ec4e1["logger"] || console,
                'reuploadRequest': _0x5ec4e1["updateMediaMessage"]
              });
              if (!_0x3751c0?.["length"]) throw new Error(_0x5d4d3a["XAJbh"]);
              const _0x3bc9c8 = await _0x5d4d3a["EvhhS"](normalizeAudio, _0x3751c0, _0x14fece["audioMessage"]?.["mimetype"]);
              _0x279981 = {
                'audio': _0x3bc9c8,
                'mimetype': _0x5d4d3a["xrlds"],
                'ptt': !![]
              };
            } else {
              if (_0x5d4d3a["SVIkr"](_0x1564ca, _0x5d4d3a["aINlS"])) {
                const _0x57b7e2 = _0x14fece["documentMessage"],
                  _0x26700b = _0x57b7e2["mimetype"] || '',
                  _0x3ceca7 = await _0x5d4d3a["eaCWX"](downloadMediaMessage, {
                    'key': _0x5bc8cf["key"],
                    'message': _0x14fece
                  }, _0x5d4d3a["mmfMI"], {}, {
                    'logger': _0x5ec4e1["logger"] || console,
                    'reuploadRequest': _0x5ec4e1["updateMediaMessage"]
                  });
                if (!_0x3ceca7?.["length"]) throw new Error(_0x5d4d3a["cEHjq"]);
                if (_0x26700b["startsWith"](_0x5d4d3a["iUHOk"])) _0x279981 = {
                  'image': _0x3ceca7,
                  'caption': _0x5d4d3a["fsnVz"](_0x4e3239, undefined)
                };else {
                  if (_0x26700b["startsWith"](_0x5d4d3a["nLlGN"])) {
                    const _0x11a892 = await _0x5d4d3a["NnNRU"](normalizeVideo, _0x3ceca7);
                    _0x279981 = {
                      'video': _0x11a892,
                      'caption': _0x5d4d3a["FatXg"](_0x4e3239, undefined)
                    };
                  } else {
                    if (_0x26700b["startsWith"](_0x5d4d3a["HhqKS"])) {
                      const _0x5e0721 = await _0x5d4d3a["OHFUK"](normalizeAudio, _0x3ceca7, _0x26700b);
                      _0x279981 = {
                        'audio': _0x5e0721,
                        'mimetype': _0x5d4d3a["xrlds"],
                        'ptt': !![]
                      };
                    } else throw new Error("Unsupported document type: " + _0x26700b);
                  }
                }
              } else throw new Error("Unsupported: " + _0x1564ca);
            }
          }
        }
      }
    }
    return await _0x5d4d3a["zIQeC"](sendGroupStatus, _0x5ec4e1, _0x25bec2, _0x279981), await _0x5d4d3a["alGks"](_0x2a5deb, '✅'), _0x5d4d3a["cIfIW"](_0x232a4d, '✅\x20' + _0x1564ca["replace"](_0x5d4d3a["AjiNL"], '') + " status posted");
  } catch (_0x2483f0) {
    return console["error"](_0x5d4d3a["SbJHw"], _0x2483f0), await _0x5d4d3a["alGks"](_0x2a5deb, '❌'), _0x5d4d3a["OYhuh"](_0x232a4d, '❌\x20' + _0x2483f0["message"]);
  }
};
