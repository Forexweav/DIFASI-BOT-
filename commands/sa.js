'use strict';

const path = require("path"),
  {
    getSelection,
    setSelection,
    clearSelection,
    TTL
  } = require("../lib/stickeraudio/cache"),
  {
    MAX_SECONDS,
    downloadMedia,
    ttsBuffer,
    toOpus,
    stickerFromBuffer,
    addStickerExif
  } = require("../lib/stickeraudio/media"),
  {
    sendSoundSticker
  } = require("../lib/stickeraudio/send"),
  VISUAL_TYPES = new Set(["image", "video", "sticker"]),
  AUDIO_EXT = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|amr|wma|3gp)$/i;
function unwrap(_0x6f8ca2) {
  const _0x54a715 = {
    'CNGbp': function (_0x3ae736, _0x444cd8) {
      return _0x3ae736 || _0x444cd8;
    },
    'nDfre': function (_0x576525, _0x21fee0) {
      return _0x576525 < _0x21fee0;
    },
    'yhyDy': function (_0x5f575d, _0x582378) {
      return _0x5f575d === _0x582378;
    },
    'KuHUv': "ephemeralMessage",
    'rNJvw': "viewOnceMessage",
    'SOhbc': "viewOnceMessageV2",
    'mHXiN': function (_0x26cc2a, _0x1f182e) {
      return _0x26cc2a === _0x1f182e;
    },
    'ifHhq': "viewOnceMessageV2Extension",
    'lDcPj': function (_0x320b45, _0x59ff85) {
      return _0x320b45 === _0x59ff85;
    },
    'flJuz': "documentWithCaptionMessage"
  };
  let _0x569fbe = _0x54a715["CNGbp"](_0x6f8ca2, {});
  for (let _0xc69f14 = 0; _0x54a715["nDfre"](_0xc69f14, 5); _0xc69f14++) {
    const _0x2e62cd = Object["keys"](_0x569fbe)[0];
    if (_0x54a715["yhyDy"](_0x2e62cd, _0x54a715["KuHUv"]) || _0x54a715["yhyDy"](_0x2e62cd, _0x54a715["rNJvw"]) || _0x54a715["yhyDy"](_0x2e62cd, _0x54a715["SOhbc"]) || _0x54a715["mHXiN"](_0x2e62cd, _0x54a715["ifHhq"]) || _0x54a715["lDcPj"](_0x2e62cd, _0x54a715["flJuz"])) _0x569fbe = _0x569fbe[_0x2e62cd]?.["message"] || _0x569fbe[_0x2e62cd] || {};else break;
  }
  return _0x569fbe;
}
function mediaInfo(_0xc91c20) {
  const _0x4582f9 = {
      'etAoq': function (_0x80bb4d, _0x21d025) {
        return _0x80bb4d(_0x21d025);
      },
      'IzcCI': "imageMessage",
      'QdtSV': "image",
      'PVAQN': "videoMessage",
      'STpDm': "video",
      'MiJBc': "stickerMessage",
      'DleWE': "sticker",
      'lHLSd': "audioMessage",
      'HOiUD': "audio",
      'ITMzH': "documentMessage",
      'DVLxc': "document",
      'vnNjI': function (_0x2bed9a, _0x5f49d6) {
        return _0x2bed9a === _0x5f49d6;
      },
      'PNDQt': function (_0x25fe7e, _0x382651) {
        return _0x25fe7e(_0x382651);
      },
      'VRiTB': function (_0xb3f7f4, _0x46c59b) {
        return _0xb3f7f4(_0x46c59b);
      },
      'YTClb': "audio/",
      'eMnAo': "image/",
      'WdMiL': "video/"
    },
    _0x5f2592 = _0x4582f9["etAoq"](unwrap, _0xc91c20);
  for (const [_0x4b3d50, _0x47f86e] of [[_0x4582f9["IzcCI"], _0x4582f9["QdtSV"]], [_0x4582f9["PVAQN"], _0x4582f9["STpDm"]], [_0x4582f9["MiJBc"], _0x4582f9["DleWE"]], [_0x4582f9["lHLSd"], _0x4582f9["HOiUD"]], [_0x4582f9["ITMzH"], _0x4582f9["DVLxc"]]]) {
    const _0x32b212 = _0x5f2592[_0x4b3d50];
    if (!_0x32b212) continue;
    if (_0x4582f9["vnNjI"](_0x47f86e, _0x4582f9["DVLxc"])) {
      const _0x368519 = _0x4582f9["PNDQt"](String, _0x32b212["mimetype"] || '')["toLowerCase"](),
        _0x277f4b = _0x4582f9["VRiTB"](String, _0x32b212["fileName"] || '');
      if (_0x368519["startsWith"](_0x4582f9["YTClb"]) || AUDIO_EXT["test"](_0x277f4b)) return {
        'type': _0x4582f9["HOiUD"],
        'downloadType': _0x4582f9["DVLxc"],
        'media': _0x32b212,
        'message': _0x5f2592
      };
      if (_0x368519["startsWith"](_0x4582f9["eMnAo"])) return {
        'type': _0x4582f9["QdtSV"],
        'downloadType': _0x4582f9["DVLxc"],
        'media': _0x32b212,
        'message': _0x5f2592
      };
      if (_0x368519["startsWith"](_0x4582f9["WdMiL"])) return {
        'type': _0x4582f9["STpDm"],
        'downloadType': _0x4582f9["DVLxc"],
        'media': _0x32b212,
        'message': _0x5f2592
      };
      return {
        'type': _0x4582f9["DVLxc"],
        'downloadType': _0x4582f9["DVLxc"],
        'media': _0x32b212,
        'message': _0x5f2592
      };
    }
    return {
      'type': _0x47f86e,
      'downloadType': _0x47f86e,
      'media': _0x32b212,
      'message': _0x5f2592
    };
  }
  return null;
}
function getQuotedMessageKey(_0x101cd3, _0x1e649f, _0x50def8) {
  const _0x52cecd = {
    'xkaaR': function (_0x135e8e, _0x57b8e8) {
      return _0x135e8e(_0x57b8e8);
    },
    'zoqHO': function (_0x568923, _0x30c8e4) {
      return _0x568923 || _0x30c8e4;
    },
    'tNFqr': function (_0x5373ad, _0x47d27b) {
      return _0x5373ad === _0x47d27b;
    },
    'lhDCU': function (_0x1ec8fa, _0xa11633) {
      return _0x1ec8fa(_0xa11633);
    },
    'yTyPq': function (_0x167049, _0x46b191) {
      return _0x167049 && _0x46b191;
    },
    'OyCJy': function (_0x220c64, _0x2af0a4) {
      return _0x220c64(_0x2af0a4);
    },
    'VFukR': "@g.us"
  };
  if (!_0x101cd3) return null;
  if (_0x101cd3["key"]?.['id']) return _0x101cd3["key"];
  const _0x2002ef = _0x101cd3["stanzaId"] || _0x101cd3['id'];
  if (!_0x2002ef) return null;
  const _0xf57b3c = _0x101cd3["sender"] || _0x101cd3["participant"] || _0x101cd3["participantJid"],
    _0x38be0a = _0x52cecd["xkaaR"](String, _0x50def8?.["user"]?.['id'] || '')["split"](':')[0],
    _0x3e69eb = _0x52cecd["xkaaR"](String, _0x52cecd["zoqHO"](_0xf57b3c, ''))["split"](':')[0],
    _0x4660e1 = _0x52cecd["tNFqr"](_0x101cd3["fromMe"], !![]) || _0x52cecd["lhDCU"](Boolean, _0x52cecd["yTyPq"](_0x38be0a, _0x3e69eb) && _0x52cecd["tNFqr"](_0x3e69eb, _0x38be0a)),
    _0x168af5 = {
      'remoteJid': _0x1e649f,
      'id': _0x2002ef,
      'fromMe': _0x4660e1
    };
  if (_0xf57b3c && _0x52cecd["OyCJy"](String, _0x1e649f)["endsWith"](_0x52cecd["VFukR"])) _0x168af5["participant"] = _0xf57b3c;
  return _0x168af5;
}
async function deleteSourceVideo(_0x186ec5, _0x51483d, _0x9f8a09) {
  const _0x584379 = {
    'aImnJ': "[SA] Could not delete source video:"
  };
  if (!_0x9f8a09?.['id']) return ![];
  try {
    return await _0x186ec5["sendMessage"](_0x51483d, {
      'delete': _0x9f8a09
    }), !![];
  } catch (_0x3afd35) {
    return console["error"](_0x584379["aImnJ"], _0x3afd35?.["message"] || _0x3afd35), ![];
  }
}
function help(_0x114459) {
  const _0x60e5e3 = {
      'jsfCf': function (_0x21d9c9, _0x3667ed) {
        return _0x21d9c9 || _0x3667ed;
      }
    },
    _0x2e6348 = _0x60e5e3["jsfCf"](_0x114459, '.') + 'sa';
  return ["\uD83D\uDD0A *" + _0x2e6348 + " \u2014 WhatsApp Sound Sticker*", '', "1. Reply to an image/video/sticker: *" + _0x2e6348 + " Hello there* (TTS)", "2. Reply to a video: *" + _0x2e6348 + "* (Extracts its own audio)", "3. Reply to an image/sticker: *" + _0x2e6348 + "* (Caches visual) -> Reply to audio: *" + _0x2e6348 + '*', "4. Reply to an audio: *" + _0x2e6348 + "* (Caches audio) -> Reply to image/sticker: *" + _0x2e6348 + '*', '', "Use *" + _0x2e6348 + " cancel* to clear a saved selection.", "_Selection expires in 5 minutes._"]["join"]('\x0a');
}
module["exports"] = async function saHandler(_0x5ac3d0) {
  const _0x5df9e0 = {
      'KJyst': "unknown",
      'jiYYP': function (_0x1b77a6, _0x45b062) {
        return _0x1b77a6 === _0x45b062;
      },
      'FIMyl': "cancel",
      'PkmPk': "batal",
      'csxSQ': function (_0x58d452, _0x432cf0, _0x29837b) {
        return _0x58d452(_0x432cf0, _0x29837b);
      },
      'KnoEh': function (_0x22b8fc, _0x164b9e) {
        return _0x22b8fc(_0x164b9e);
      },
      'VTILD': "\u2705 Saved .sa selection cleared.",
      'IJFMT': "There is no saved .sa selection.",
      'PRaoG': function (_0x2802fd, _0x2b7be0) {
        return _0x2802fd(_0x2b7be0);
      },
      'Opdev': function (_0x46ebe0, _0x52d469) {
        return _0x46ebe0 || _0x52d469;
      },
      'fGPqF': function (_0xc58779, _0x188e22, _0x32204b) {
        return _0xc58779(_0x188e22, _0x32204b);
      },
      'MFIyx': function (_0x3be720, _0x179b8d) {
        return _0x3be720(_0x179b8d);
      },
      'KDHSs': "Please reply to an image, video, or sticker to add TTS audio.",
      'FOIeT': function (_0x19433d, _0x3a42f3, _0x348d9c, _0x273350, _0x4736d7, _0x9ab044, _0x3ff21b, _0x4e54ef, _0x4772c8, _0x47cc16) {
        return _0x19433d(_0x3a42f3, _0x348d9c, _0x273350, _0x4736d7, _0x9ab044, _0x3ff21b, _0x4e54ef, _0x4772c8, _0x47cc16);
      },
      'YJrBA': "tts",
      'xGeLs': function (_0x13b9a7, _0x346480) {
        return _0x13b9a7(_0x346480);
      },
      'wwNUO': function (_0x1c20b9, _0x14695c) {
        return _0x1c20b9 === _0x14695c;
      },
      'RMXXa': "image",
      'ZnAPg': "sticker",
      'sVeFt': function (_0x400c66, _0xc8fae5, _0x19afb4, _0x440107, _0x2ca53c, _0xe4381d, _0x1d0ca9, _0x2466d0, _0x1c0558, _0x2e084b) {
        return _0x400c66(_0xc8fae5, _0x19afb4, _0x440107, _0x2ca53c, _0xe4381d, _0x1d0ca9, _0x2466d0, _0x1c0558, _0x2e084b);
      },
      'fyToN': "legacyAudio",
      'afLgc': function (_0x1e3303, _0x21515d, _0x51bdb8, _0x1c3e2c, _0x20d1a5) {
        return _0x1e3303(_0x21515d, _0x51bdb8, _0x1c3e2c, _0x20d1a5);
      },
      'jhAfC': "visual",
      'DUSce': "Sticker",
      'hReUN': "Image",
      'AaOlz': function (_0x418c83, _0x10f424) {
        return _0x418c83(_0x10f424);
      },
      'aNxZS': "audio",
      'kFpAi': function (_0x49f7b5, _0x41d1e2, _0x42dc7a, _0x56e4bc, _0x50eed1, _0x130431, _0x507daf, _0x4358af, _0x621bd6, _0x261692) {
        return _0x49f7b5(_0x41d1e2, _0x42dc7a, _0x56e4bc, _0x50eed1, _0x130431, _0x507daf, _0x4358af, _0x621bd6, _0x261692);
      },
      'kDxdc': "current",
      'TAyQz': "\u2705 Audio received.\nNow reply to an image, sticker, or video with .sa to generate the sound sticker.",
      'IAyut': "video",
      'hjuwp': function (_0x12314c, _0x2ee7e6, _0x3180d4, _0x17a486, _0x2d855f) {
        return _0x12314c(_0x2ee7e6, _0x3180d4, _0x17a486, _0x2d855f);
      },
      'XiPtH': function (_0x3488a4, _0x4c4add) {
        return _0x3488a4(_0x4c4add);
      }
    },
    {
      sock: _0x266166,
      msg: _0x39c5de,
      jid: _0x1268da,
      args = [],
      quoted: _0x521c05,
      reply: _0x3ab1ef,
      react: _0x3a164e,
      sender: _0x2f8d4b,
      prefix: _0xfcf648
    } = _0x5ac3d0,
    _0x280d1a = _0x2f8d4b || _0x39c5de["key"]?.["participant"] || _0x39c5de["key"]?.["remoteJid"] || _0x5df9e0["KJyst"],
    _0x1a4191 = args["join"]('\x20')["trim"](),
    _0x3bbeba = _0x1a4191["toLowerCase"]();
  if (_0x5df9e0["jiYYP"](_0x3bbeba, _0x5df9e0["FIMyl"]) || _0x5df9e0["jiYYP"](_0x3bbeba, _0x5df9e0["PkmPk"])) {
    const _0x5efa09 = _0x5df9e0["csxSQ"](clearSelection, _0x1268da, _0x280d1a);
    return _0x5df9e0["KnoEh"](_0x3ab1ef, _0x5efa09 ? _0x5df9e0["VTILD"] : _0x5df9e0["IJFMT"]);
  }
  const _0xfa7f0c = _0x5df9e0["PRaoG"](mediaInfo, _0x39c5de["message"]),
    _0x580b04 = _0x521c05?.["message"] ? _0x5df9e0["PRaoG"](mediaInfo, _0x521c05["message"]) : null,
    _0x48463c = _0x5df9e0["Opdev"](_0xfa7f0c, _0x580b04),
    _0x12495e = _0x5df9e0["fGPqF"](getSelection, _0x1268da, _0x280d1a) || {},
    _0x4766f9 = _0x12495e["visual"],
    _0x2ff02b = _0x12495e["audio"];
  if (_0x1a4191) {
    const _0x3804aa = _0x48463c && VISUAL_TYPES["has"](_0x48463c["type"]) ? _0x48463c : _0x4766f9;
    if (!_0x3804aa) return _0x5df9e0["MFIyx"](_0x3ab1ef, _0x5df9e0["KDHSs"]);
    return _0x5df9e0["FOIeT"](execute, _0x266166, _0x1268da, _0x3ab1ef, _0x3a164e, _0x39c5de, _0x3804aa, {
      'type': _0x5df9e0["YJrBA"],
      'text': _0x1a4191
    }, !![], _0x280d1a);
  }
  if (!_0x48463c) return _0x5df9e0["MFIyx"](_0x3ab1ef, _0x5df9e0["xGeLs"](help, _0xfcf648));
  if (_0x5df9e0["wwNUO"](_0x48463c["type"], _0x5df9e0["RMXXa"]) || _0x5df9e0["jiYYP"](_0x48463c["type"], _0x5df9e0["ZnAPg"])) {
    if (_0x2ff02b) return _0x5df9e0["sVeFt"](execute, _0x266166, _0x1268da, _0x3ab1ef, _0x3a164e, _0x39c5de, _0x48463c, {
      'type': _0x5df9e0["fyToN"],
      'info': _0x2ff02b
    }, !![], _0x280d1a);else {
      _0x5df9e0["afLgc"](setSelection, _0x1268da, _0x280d1a, _0x5df9e0["jhAfC"], _0x48463c);
      const _0x12c264 = _0x5df9e0["jiYYP"](_0x48463c["type"], _0x5df9e0["ZnAPg"]) ? _0x5df9e0["DUSce"] : _0x5df9e0["hReUN"];
      return _0x5df9e0["AaOlz"](_0x3ab1ef, '✅\x20' + _0x12c264 + " received.\nNow reply to an audio/voice note with .sa to generate the sound sticker.");
    }
  }
  if (_0x5df9e0["jiYYP"](_0x48463c["type"], _0x5df9e0["aNxZS"])) return _0x4766f9 ? _0x5df9e0["kFpAi"](execute, _0x266166, _0x1268da, _0x3ab1ef, _0x3a164e, _0x39c5de, _0x4766f9, {
    'type': _0x5df9e0["kDxdc"],
    'info': _0x48463c
  }, !![], _0x280d1a) : (_0x5df9e0["afLgc"](setSelection, _0x1268da, _0x280d1a, _0x5df9e0["aNxZS"], _0x48463c), _0x5df9e0["KnoEh"](_0x3ab1ef, _0x5df9e0["TAyQz"]));
  if (_0x5df9e0["wwNUO"](_0x48463c["type"], _0x5df9e0["IAyut"])) {
    if (_0x4766f9) return _0x5df9e0["kFpAi"](execute, _0x266166, _0x1268da, _0x3ab1ef, _0x3a164e, _0x39c5de, _0x4766f9, {
      'type': _0x5df9e0["kDxdc"],
      'info': _0x48463c
    }, !![], _0x280d1a);else {
      _0x5df9e0["hjuwp"](setSelection, _0x1268da, _0x280d1a, _0x5df9e0["jhAfC"], _0x48463c), await _0x5df9e0["FOIeT"](execute, _0x266166, _0x1268da, _0x3ab1ef, _0x3a164e, _0x39c5de, _0x48463c, {
        'type': _0x5df9e0["kDxdc"],
        'info': _0x48463c
      }, ![], _0x280d1a);
      return;
    }
  }
  return _0x5df9e0["XiPtH"](_0x3ab1ef, _0x5df9e0["xGeLs"](help, _0xfcf648));
};
async function execute(_0x127650, _0x3253b6, _0xdc52f, _0x555733, _0x5d93e0, _0x3155f7, _0x1e470c, _0x1ad11b, _0x1d9c25) {
  const _0x177144 = {
    'WSORo': function (_0x1761b6, _0x35f298) {
      return _0x1761b6 === _0x35f298;
    },
    'Fysxz': "video",
    'nnBuM': "current",
    'tIfMG': function (_0x1f238d, _0x44e425) {
      return _0x1f238d === _0x44e425;
    },
    'fIyUi': function (_0x7eaddd, _0x10852b) {
      return _0x7eaddd?.(_0x10852b);
    },
    'QxJlZ': "bin",
    'bCJBl': function (_0x365205, _0x530d1c, _0x58b0f1) {
      return _0x365205(_0x530d1c, _0x58b0f1);
    },
    'YIhyO': function (_0x97cee0, _0x4fcefb) {
      return _0x97cee0 === _0x4fcefb;
    },
    'felGA': "tts",
    'lLEkk': function (_0x55e3f0, _0x41c998) {
      return _0x55e3f0(_0x41c998);
    },
    'vZKDp': "mp3",
    'oMZHj': "The selected audio message is unavailable.",
    'CdxoQ': function (_0x3dfdb3, _0x34b599, _0x30e3dc) {
      return _0x3dfdb3(_0x34b599, _0x30e3dc);
    },
    'WLWwt': "document",
    'CLexu': "audio",
    'XBOvf': "ogg",
    'gJfeM': "mp4",
    'CSvUA': function (_0x878fb, _0x573707) {
      return _0x878fb(_0x573707);
    },
    'OXVJE': function (_0x33a5f6, _0x4e8b91, _0x5b0aa7, _0x32d6ef) {
      return _0x33a5f6(_0x4e8b91, _0x5b0aa7, _0x32d6ef);
    },
    'uLvIO': function (_0x35f3d9, _0x32d104, _0x42b2cf, _0x40bde4) {
      return _0x35f3d9(_0x32d104, _0x42b2cf, _0x40bde4);
    },
    'CArPm': "../config",
    'nqsfx': function (_0x42ca9c, _0x311019, _0x4e29c7, _0x277d52, _0x526a39, _0x219521, _0x1872be) {
      return _0x42ca9c(_0x311019, _0x4e29c7, _0x277d52, _0x526a39, _0x219521, _0x1872be);
    },
    'AIPXq': function (_0x5b2abd, _0x5e1e7d, _0x40ebea, _0x5960a1) {
      return _0x5b2abd(_0x5e1e7d, _0x40ebea, _0x5960a1);
    },
    'vRGxX': "[SA] Sticker sent, but source video could not be deleted.",
    'pGKNs': "[SA] Sound sticker error:",
    'mhpxF': function (_0x4ee694, _0xe43ba2) {
      return _0x4ee694(_0xe43ba2);
    },
    'FBusG': function (_0x1db55b, _0x2a182f) {
      return _0x1db55b(_0x2a182f);
    }
  };
  let _0x573ef8 = null;
  _0x177144["WSORo"](_0x3155f7["type"], _0x177144["Fysxz"]) && _0x177144["WSORo"](_0x1e470c["type"], _0x177144["nnBuM"]) && _0x177144["tIfMG"](_0x1e470c["info"]?.["type"], _0x177144["Fysxz"]) && (_0x573ef8 = _0x3155f7["message"]?.["key"] || null);
  try {
    await _0x177144["fIyUi"](_0x555733, '⏳');
    let _0x3ea05a,
      _0x16de2b,
      _0x5b7afc = _0x177144["QxJlZ"],
      _0x349dc1 = MAX_SECONDS;
    _0x3ea05a = await _0x177144["bCJBl"](downloadMedia, _0x3155f7["media"], _0x3155f7["downloadType"]);
    if (_0x177144["YIhyO"](_0x1e470c["type"], _0x177144["felGA"])) _0x16de2b = await _0x177144["lLEkk"](ttsBuffer, _0x1e470c["text"]), _0x5b7afc = _0x177144["vZKDp"];else {
      const _0x4637a2 = _0x1e470c["info"];
      if (!_0x4637a2?.["media"]) throw new Error(_0x177144["oMZHj"]);
      _0x16de2b = await _0x177144["CdxoQ"](downloadMedia, _0x4637a2["media"], _0x4637a2["downloadType"]), _0x5b7afc = _0x177144["tIfMG"](_0x4637a2["downloadType"], _0x177144["WLWwt"]) ? path["extname"](_0x4637a2["media"]["fileName"] || '')["slice"](1) || _0x177144["QxJlZ"] : _0x177144["YIhyO"](_0x4637a2["downloadType"], _0x177144["CLexu"]) ? _0x177144["XBOvf"] : _0x177144["gJfeM"], _0x349dc1 = _0x177144["CSvUA"](Number, _0x4637a2["media"]["seconds"] || _0x4637a2["media"]["duration"] || MAX_SECONDS);
    }
    const _0x19708d = await _0x177144["OXVJE"](toOpus, _0x16de2b, _0x5b7afc, _0x349dc1),
      _0x395b74 = await _0x177144["uLvIO"](stickerFromBuffer, _0x3ea05a, _0x3155f7["type"], _0x19708d["seconds"]),
      _0x125218 = _0x177144["CSvUA"](require, _0x177144["CArPm"]),
      _0x38156c = await _0x177144["uLvIO"](addStickerExif, _0x395b74, _0x125218["stickerPackname"] || _0x125218["sticker_packname"] || _0x125218["packname"] || _0x125218["botName"], _0x125218["stickerAuthor"] || _0x125218["sticker_author"] || _0x125218["author"] || _0x125218["botName"]);
    await _0x177144["nqsfx"](sendSoundSticker, _0x127650, _0x3253b6, _0x38156c, _0x19708d["buffer"], _0x19708d["seconds"], _0x5d93e0);
    if (_0x573ef8) {
      const _0x27751d = await _0x177144["AIPXq"](deleteSourceVideo, _0x127650, _0x3253b6, _0x573ef8);
      if (!_0x27751d) console["warn"](_0x177144["vRGxX"]);
    }
    if (_0x1ad11b) _0x177144["bCJBl"](clearSelection, _0x3253b6, _0x1d9c25);
    await _0x177144["fIyUi"](_0x555733, '✅');
  } catch (_0x3a950e) {
    console["error"](_0x177144["pGKNs"], _0x3a950e?.["stack"] || _0x3a950e);
    try {
      if (_0x555733) await _0x177144["lLEkk"](_0x555733, '❌');
    } catch {}
    await _0x177144["mhpxF"](_0xdc52f, "\u274C Failed to create sound sticker.\n" + _0x177144["FBusG"](String, _0x3a950e?.["message"] || _0x3a950e)["slice"](0, 500));
  }
}
