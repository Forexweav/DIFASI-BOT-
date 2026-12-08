const fs = require('fs'),
  os = require('os'),
  path = require("path"),
  {
    exec
  } = require("child_process"),
  {
    promisify
  } = require("util"),
  execAsync = promisify(exec),
  {
    downloadMediaMessage,
    prepareWAMessageMedia,
    generateWAMessageFromContent
  } = require("@whiskeysockets/baileys");
function tempFile(_0x53edeb) {
  return path["join"](os["tmpdir"](), "bot_" + Date["now"]() + '_' + Math["random"]()["toString"](36)["slice"](2) + '.' + _0x53edeb);
}
function getMimeAndExt(_0x12dd33) {
  const _0x500465 = {
      'KlnwU': "bin",
      'IrrdM': "webp",
      'wFcJR': "image",
      'WjzFQ': "jpg",
      'GuWJx': "video",
      'FkbEj': "mp4",
      'DTTzY': "ogg",
      'pvXDQ': "opus",
      'OkVyJ': "audio",
      'YBmpM': "mp3"
    },
    _0x5c3244 = _0x12dd33?.["imageMessage"] || _0x12dd33?.["videoMessage"] || _0x12dd33?.["audioMessage"] || _0x12dd33?.["stickerMessage"];
  if (!_0x5c3244) return {
    'mime': '',
    'ext': _0x500465["KlnwU"]
  };
  const _0x145433 = _0x5c3244["mimetype"] || '';
  if (_0x12dd33?.["stickerMessage"]) return {
    'mime': _0x145433,
    'ext': _0x500465["IrrdM"]
  };
  if (_0x145433["includes"](_0x500465["IrrdM"])) return {
    'mime': _0x145433,
    'ext': _0x500465["IrrdM"]
  };
  if (_0x145433["includes"](_0x500465["wFcJR"])) return {
    'mime': _0x145433,
    'ext': _0x500465["WjzFQ"]
  };
  if (_0x145433["includes"](_0x500465["GuWJx"])) return {
    'mime': _0x145433,
    'ext': _0x500465["FkbEj"]
  };
  if (_0x145433["includes"](_0x500465["DTTzY"]) || _0x145433["includes"](_0x500465["pvXDQ"])) return {
    'mime': _0x145433,
    'ext': _0x500465["DTTzY"]
  };
  if (_0x145433["includes"](_0x500465["OkVyJ"])) return {
    'mime': _0x145433,
    'ext': _0x500465["YBmpM"]
  };
  return {
    'mime': _0x145433,
    'ext': _0x500465["KlnwU"]
  };
}
function getTarget(_0x3777e5) {
  let _0x1a69fb = null;
  const _0x5b1b20 = _0x3777e5["message"] || {};
  if (_0x5b1b20["extendedTextMessage"]) _0x1a69fb = _0x5b1b20["extendedTextMessage"]["contextInfo"];else {
    if (_0x5b1b20["imageMessage"]) _0x1a69fb = _0x5b1b20["imageMessage"]["contextInfo"];else {
      if (_0x5b1b20["videoMessage"]) _0x1a69fb = _0x5b1b20["videoMessage"]["contextInfo"];else {
        if (_0x5b1b20["audioMessage"]) _0x1a69fb = _0x5b1b20["audioMessage"]["contextInfo"];else {
          if (_0x5b1b20["stickerMessage"]) _0x1a69fb = _0x5b1b20["stickerMessage"]["contextInfo"];
        }
      }
    }
  }
  const _0x1fbb47 = _0x1a69fb?.["quotedMessage"];
  if (_0x1fbb47) return {
    'message': _0x1fbb47,
    'key': {
      'remoteJid': _0x3777e5["key"]["remoteJid"],
      'id': _0x1a69fb["stanzaId"],
      'participant': _0x1a69fb["participant"],
      'fromMe': ![]
    }
  };
  return _0x3777e5;
}
function getBinaries() {
  const _0x58446e = {
      'jcXip': "ffmpeg",
      'AblLY': "/usr/bin/ffmpeg",
      'LNLaq': "/usr/local/bin/ffmpeg",
      'jDHCY': function (_0x41a8b, _0x1385fe) {
        return _0x41a8b(_0x1385fe);
      },
      'DPOMC': "ffmpeg-static"
    },
    _0x404278 = [_0x58446e["jcXip"], _0x58446e["AblLY"], _0x58446e["LNLaq"]];
  try {
    const _0x431cab = _0x58446e["jDHCY"](require, _0x58446e["DPOMC"]);
    if (_0x431cab) _0x404278["push"](_0x431cab);
  } catch {}
  return [...new Set(_0x404278)];
}
async function runFfmpeg(_0x2d8e95, _0x1dd7bc, _0x348ca1 = '') {
  const _0x10c031 = {
      'PAIIW': function (_0x118f5f) {
        return _0x118f5f();
      },
      'HXAlB': "node_modules",
      'NGjIg': "PETROL (static)",
      'qhUse': "DIESEL (system)",
      'SrANW': function (_0x3ccda4, _0x47326c, _0x4e75ed) {
        return _0x3ccda4(_0x47326c, _0x4e75ed);
      }
    },
    _0x5f2246 = [];
  for (const _0x25a043 of _0x10c031["PAIIW"](getBinaries)) {
    const _0x23dec6 = _0x25a043["includes"](_0x10c031["HXAlB"]) ? _0x10c031["NGjIg"] : _0x10c031["qhUse"];
    try {
      return console["log"]("[fire] Trying " + _0x23dec6 + ':\x20' + _0x25a043), await _0x10c031["SrANW"](execAsync, '\x22' + _0x25a043 + "\" -y -i \"" + _0x2d8e95 + '\x22\x20' + _0x348ca1 + '\x20\x22' + _0x1dd7bc + '\x22', {
        'timeout': 0x15f90
      }), console["log"]("[fire] \u2705 Lit with " + _0x23dec6), _0x25a043;
    } catch (_0x4d4255) {
      const _0x697da = (_0x4d4255["stderr"] || _0x4d4255["message"] || '')["toString"]()["slice"](0, 200);
      console["log"]("[fire] \u274C " + _0x23dec6 + " failed: " + _0x697da), _0x5f2246["push"](_0x23dec6 + ':\x20' + _0x697da);
      continue;
    }
  }
  throw new Error(_0x5f2246["join"]('\x0a'));
}
async function liquorFallback(_0x57214a, _0x58f3c2, _0x45048b) {
  const _0x50b643 = {
    'JXtnF': function (_0x35f5b1, _0x463308) {
      return _0x35f5b1(_0x463308);
    },
    'HpCQL': "sharp",
    'MUQSF': "sticker",
    'XQjJY': "toimg",
    'MUDaa': "toimage",
    'GXWWu': "upscale",
    'Epkci': "downscale",
    'JGQKz': function (_0x58e60b, _0x248a02) {
      return _0x58e60b === _0x248a02;
    },
    'WRIli': function (_0x5e8307, _0x5adb47) {
      return _0x5e8307(_0x5adb47);
    },
    'QnvmB': "contain",
    'tLKPn': function (_0x250600, _0x2dad8a) {
      return _0x250600 === _0x2dad8a;
    },
    'NnzwC': "[fire] \u2705 Lit with LIQUOR (sharp)",
    'KmzSo': "[fire] \u274C Liquor failed:"
  };
  try {
    const _0x518fc9 = _0x50b643["JXtnF"](require, _0x50b643["HpCQL"]);
    if (['s', _0x50b643["MUQSF"], _0x50b643["XQjJY"], _0x50b643["MUDaa"], _0x50b643["GXWWu"], _0x50b643["Epkci"]]["includes"](_0x45048b)) {
      if (_0x50b643["JGQKz"](_0x45048b, 's') || _0x50b643["JGQKz"](_0x45048b, _0x50b643["MUQSF"])) await _0x50b643["WRIli"](_0x518fc9, _0x57214a)["resize"](512, 512, {
        'fit': _0x50b643["QnvmB"],
        'background': {
          'r': 0xff,
          'g': 0xff,
          'b': 0xff,
          'alpha': 0x0
        }
      })["webp"]({
        'quality': 0x50
      })["toFile"](_0x58f3c2);else _0x50b643["tLKPn"](_0x45048b, _0x50b643["GXWWu"]) ? await _0x50b643["JXtnF"](_0x518fc9, _0x57214a)["resize"](1024, null, {
        'withoutEnlargement': ![]
      })["toFile"](_0x58f3c2) : await _0x50b643["WRIli"](_0x518fc9, _0x57214a)["webp"]({
        'quality': 0x50
      })["toFile"](_0x58f3c2);
      return console["log"](_0x50b643["NnzwC"]), !![];
    }
    return ![];
  } catch (_0xe39fa) {
    return console["log"](_0x50b643["KmzSo"], _0xe39fa["message"]["slice"](0, 100)), ![];
  }
}
function getCommandArgs(_0x51feea, _0x408586 = {}, _0x1440b0 = "jpg") {
  const _0x1ee0ed = {
      'kYGBX': function (_0x56d54e, _0x387ebc) {
        return _0x56d54e || _0x387ebc;
      },
      'YrubE': function (_0x18b3dc, _0x5d3ec8) {
        return _0x18b3dc === _0x5d3ec8;
      },
      'QsxxA': "sticker",
      'gDgBL': function (_0xe5f355, _0x138df3) {
        return _0xe5f355 === _0x138df3;
      },
      'IfiYG': function (_0x631fb4, _0x454f10) {
        return _0x631fb4 === _0x454f10;
      },
      'fjnbE': "mp4",
      'anpBG': function (_0x4f999f, _0x3130b7) {
        return _0x4f999f === _0x3130b7;
      },
      'TLhGz': "webp",
      'obNCq': function (_0x1fbc7c, _0x824468) {
        return _0x1fbc7c === _0x824468;
      },
      'yVSju': "gif",
      'PRJyz': "-vf scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:-1:-1:color=white -loop 0 -preset default -an -vsync 0 -t 6",
      'CCJyg': "image/webp",
      'yhgZQ': "-vf scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:-1:-1:color=white -loop 0 -preset default -an -vsync 0",
      'EDbRg': function (_0xe90bd7, _0x17726f) {
        return _0xe90bd7 === _0x17726f;
      },
      'ZlYlx': "toimg",
      'znqVb': "toimage",
      'fPUpN': "tophoto",
      'Sfflr': "-vf scale=512:-1",
      'IebFP': "png",
      'qBnOq': "image/png",
      'KtoKF': function (_0x2e3cf3, _0x2030c6) {
        return _0x2e3cf3 === _0x2030c6;
      },
      'kqtNY': "tomp3",
      'uMKSk': function (_0x5883ab, _0x1012f0) {
        return _0x5883ab === _0x1012f0;
      },
      'CorEL': "toaudio",
      'sRZXp': "tomp3audio",
      'GEIAk': "-vn -map 0:a:0 -c:a libopus -b:a 64k -ar 48000 -ac 1 -avoid_negative_ts make_zero",
      'EfRpr': "ogg",
      'LidZV': "audio/ogg; codecs=opus",
      'NCBtd': "tovideo",
      'RUujY': function (_0x2118d7, _0x2606e4) {
        return _0x2118d7 === _0x2606e4;
      },
      'QNBJA': "tomp4",
      'XtFin': "togif",
      'vaCKg': "-c:v libx264 -pix_fmt yuv420p",
      'KvlBM': "video/mp4",
      'OJLeF': "tovoice",
      'bNpLl': "toppt",
      'AjeXa': "tovn",
      'bGqOk': "-vn -c:a libopus -b:a 64k",
      'PUvLi': "compress",
      'BeyjO': function (_0x52cc36, _0x530266) {
        return _0x52cc36 === _0x530266;
      },
      'uxhrm': "downscale",
      'FHAqK': function (_0x159776, _0x264993) {
        return _0x159776 === _0x264993;
      },
      'jstbb': "small",
      'LuFfL': function (_0x9d9f3, _0x5a7d50) {
        return _0x9d9f3 === _0x5a7d50;
      },
      'KTdlX': "-vf scale=640:-1 -crf 28 -preset veryfast -c:a aac",
      'vVaaB': "-vf scale=640:-1",
      'UlzMr': "jpg",
      'btkPf': "image/jpeg",
      'HtrFY': function (_0x3d31cb, _0x49e549) {
        return _0x3d31cb === _0x49e549;
      },
      'MribM': "upscale",
      'cTMgh': "enhance",
      'XDSLH': "-vf scale=1024:-1:flags=lanczos",
      'sqchU': function (_0x37e1f0, _0xfbfc41) {
        return _0x37e1f0 === _0xfbfc41;
      },
      'GxVFE': "trim",
      'WuGif': function (_0x35db8f, _0xd52f24) {
        return _0x35db8f === _0xd52f24;
      },
      'QTMqo': "cut"
    },
    _0x8fea85 = _0x1ee0ed["kYGBX"](_0x51feea, '')["toLowerCase"]();
  if (_0x1ee0ed["YrubE"](_0x8fea85, 's') || _0x1ee0ed["YrubE"](_0x8fea85, _0x1ee0ed["QsxxA"]) || _0x1ee0ed["gDgBL"](_0x8fea85, 'st')) {
    if (_0x1ee0ed["IfiYG"](_0x1440b0, _0x1ee0ed["fjnbE"]) || _0x1ee0ed["anpBG"](_0x1440b0, _0x1ee0ed["TLhGz"]) || _0x1ee0ed["obNCq"](_0x1440b0, _0x1ee0ed["yVSju"])) return {
      'args': _0x1ee0ed["PRJyz"],
      'outExt': _0x1ee0ed["TLhGz"],
      'mimetype': _0x1ee0ed["CCJyg"]
    };
    return {
      'args': _0x1ee0ed["yhgZQ"],
      'outExt': _0x1ee0ed["TLhGz"],
      'mimetype': _0x1ee0ed["CCJyg"]
    };
  }
  if (_0x1ee0ed["EDbRg"](_0x8fea85, _0x1ee0ed["ZlYlx"]) || _0x1ee0ed["YrubE"](_0x8fea85, _0x1ee0ed["znqVb"]) || _0x1ee0ed["anpBG"](_0x8fea85, _0x1ee0ed["fPUpN"])) return {
    'args': _0x1ee0ed["Sfflr"],
    'outExt': _0x1ee0ed["IebFP"],
    'mimetype': _0x1ee0ed["qBnOq"]
  };
  if (_0x1ee0ed["KtoKF"](_0x8fea85, _0x1ee0ed["kqtNY"]) || _0x1ee0ed["uMKSk"](_0x8fea85, _0x1ee0ed["CorEL"]) || _0x1ee0ed["gDgBL"](_0x8fea85, _0x1ee0ed["sRZXp"])) return {
    'args': _0x1ee0ed["GEIAk"],
    'outExt': _0x1ee0ed["EfRpr"],
    'mimetype': _0x1ee0ed["LidZV"]
  };
  if (_0x1ee0ed["EDbRg"](_0x8fea85, _0x1ee0ed["NCBtd"]) || _0x1ee0ed["RUujY"](_0x8fea85, _0x1ee0ed["QNBJA"]) || _0x1ee0ed["EDbRg"](_0x8fea85, _0x1ee0ed["XtFin"])) return {
    'args': _0x1ee0ed["vaCKg"],
    'outExt': _0x1ee0ed["fjnbE"],
    'mimetype': _0x1ee0ed["KvlBM"]
  };
  if (_0x1ee0ed["KtoKF"](_0x8fea85, _0x1ee0ed["OJLeF"]) || _0x1ee0ed["YrubE"](_0x8fea85, _0x1ee0ed["bNpLl"]) || _0x1ee0ed["gDgBL"](_0x8fea85, _0x1ee0ed["AjeXa"])) return {
    'args': _0x1ee0ed["bGqOk"],
    'outExt': _0x1ee0ed["EfRpr"],
    'mimetype': _0x1ee0ed["LidZV"]
  };
  if (_0x1ee0ed["IfiYG"](_0x8fea85, _0x1ee0ed["PUvLi"]) || _0x1ee0ed["BeyjO"](_0x8fea85, _0x1ee0ed["uxhrm"]) || _0x1ee0ed["FHAqK"](_0x8fea85, _0x1ee0ed["jstbb"])) {
    if (_0x1ee0ed["LuFfL"](_0x1440b0, _0x1ee0ed["fjnbE"])) return {
      'args': _0x1ee0ed["KTdlX"],
      'outExt': _0x1ee0ed["fjnbE"],
      'mimetype': _0x1ee0ed["KvlBM"]
    };
    return {
      'args': _0x1ee0ed["vVaaB"],
      'outExt': _0x1ee0ed["UlzMr"],
      'mimetype': _0x1ee0ed["btkPf"]
    };
  }
  if (_0x1ee0ed["HtrFY"](_0x8fea85, _0x1ee0ed["MribM"]) || _0x1ee0ed["gDgBL"](_0x8fea85, _0x1ee0ed["cTMgh"])) return {
    'args': _0x1ee0ed["XDSLH"],
    'outExt': _0x1ee0ed["LuFfL"](_0x1440b0, _0x1ee0ed["fjnbE"]) ? _0x1ee0ed["fjnbE"] : _0x1ee0ed["IebFP"],
    'mimetype': _0x1ee0ed["sqchU"](_0x1440b0, _0x1ee0ed["fjnbE"]) ? _0x1ee0ed["KvlBM"] : _0x1ee0ed["qBnOq"]
  };
  if (_0x1ee0ed["anpBG"](_0x8fea85, _0x1ee0ed["GxVFE"]) || _0x1ee0ed["WuGif"](_0x8fea85, _0x1ee0ed["QTMqo"])) {
    const _0x339f87 = _0x408586["start"] || '0',
      _0x55654a = _0x408586["duration"] || _0x408586["seconds"] || '5';
    return {
      'args': "-ss " + _0x339f87 + " -t " + _0x55654a + " -c copy",
      'outExt': _0x1440b0,
      'mimetype': _0x1ee0ed["KvlBM"]
    };
  }
  if (_0x408586["args"]) return {
    'args': _0x408586["args"],
    'outExt': _0x408586["ext"] || _0x1ee0ed["TLhGz"],
    'mimetype': _0x408586["mimetype"] || _0x1ee0ed["CCJyg"]
  };
  return {
    'args': '',
    'outExt': _0x1ee0ed["TLhGz"],
    'mimetype': _0x1ee0ed["CCJyg"]
  };
}
async function processMedia(_0x344b43, _0x4a8d92, _0xf0003a = {}) {
  const _0x4329a2 = {
      'FkJDQ': function (_0x2992e7, _0x2c94fc) {
        return _0x2992e7(_0x2c94fc);
      },
      'embHD': function (_0x269b70, _0xaed3ec, _0x45000c, _0x18e14f, _0x295f17) {
        return _0x269b70(_0xaed3ec, _0x45000c, _0x18e14f, _0x295f17);
      },
      'tubQi': "buffer",
      'BFrDL': function (_0x1ad36c, _0x2b7882) {
        return _0x1ad36c(_0x2b7882);
      },
      'tagru': "\u274C Please reply to a valid image, video, audio, or sticker.",
      'pWhmh': function (_0x180f1a, _0x4c6a92) {
        return _0x180f1a(_0x4c6a92);
      },
      'cXuNj': function (_0x5e205b, _0x181d22, _0x186a75, _0x26e0f0) {
        return _0x5e205b(_0x181d22, _0x186a75, _0x26e0f0);
      },
      'ircRH': "\u23F3 Converting locally...",
      'YChXV': function (_0x28199f, _0x3019f1) {
        return _0x28199f === _0x3019f1;
      },
      'Xvxpr': "Output file is empty (0 bytes). The source video might not have an audio track.",
      'kbaBY': "[convertStudio] ffmpeg failed, trying liquor:",
      'uqhsv': "[convertStudio] All failed:",
      'sWctV': function (_0x294f49, _0x45615c) {
        return _0x294f49(_0x45615c);
      }
    },
    {
      sock: _0x5e9fc2,
      msg: _0x19eba4,
      reply: _0x2d65bb
    } = _0x344b43,
    _0xa0ab91 = _0x4329a2["FkJDQ"](getTarget, _0x19eba4);
  let _0x13119e;
  try {
    _0x13119e = await _0x4329a2["embHD"](downloadMediaMessage, _0xa0ab91, _0x4329a2["tubQi"], {}, {
      'logger': console
    });
  } catch (_0x52a380) {
    return await _0x4329a2["BFrDL"](_0x2d65bb, _0x4329a2["tagru"]), null;
  }
  const {
      ext: _0x4b389a
    } = _0x4329a2["pWhmh"](getMimeAndExt, _0xa0ab91["message"]),
    {
      args: _0x1f23fd,
      outExt: _0x2eb98d,
      mimetype: _0x2313e5
    } = _0x4329a2["cXuNj"](getCommandArgs, _0x4a8d92, _0xf0003a, _0x4b389a);
  await _0x4329a2["pWhmh"](_0x2d65bb, _0x4329a2["ircRH"]);
  const _0x9f7134 = _0x4329a2["pWhmh"](tempFile, _0x4b389a),
    _0x167d47 = _0x4329a2["pWhmh"](tempFile, _0x2eb98d);
  fs["writeFileSync"](_0x9f7134, _0x13119e);
  try {
    await _0x4329a2["cXuNj"](runFfmpeg, _0x9f7134, _0x167d47, _0x1f23fd);
    const _0x398b42 = fs["statSync"](_0x167d47);
    if (_0x4329a2["YChXV"](_0x398b42["size"], 0)) throw new Error(_0x4329a2["Xvxpr"]);
    const _0x2fab54 = fs["readFileSync"](_0x167d47);
    return {
      'buffer': _0x2fab54,
      'mimetype': _0x2313e5,
      'url': null
    };
  } catch (_0x269b45) {
    console["error"](_0x4329a2["kbaBY"], _0x269b45["message"]);
    const _0x5d4a5f = await _0x4329a2["cXuNj"](liquorFallback, _0x9f7134, _0x167d47, _0x4a8d92);
    if (_0x5d4a5f) {
      const _0x2d14d6 = fs["readFileSync"](_0x167d47);
      return {
        'buffer': _0x2d14d6,
        'mimetype': _0x2313e5,
        'url': null
      };
    }
    return console["error"](_0x4329a2["uqhsv"], _0x269b45["message"]), await _0x4329a2["sWctV"](_0x2d65bb, "\u274C Conversion failed:\n" + _0x269b45["message"]["slice"](0, 300)), null;
  } finally {
    try {
      fs["unlinkSync"](_0x9f7134);
    } catch {}
    try {
      fs["unlinkSync"](_0x167d47);
    } catch {}
  }
}
async function sendSoundSticker(_0x4ef5a4, _0xc50673, _0x3c2c8a, _0x8e03a, _0x393c1b, _0x2ceaf4) {
  const _0x48f20b = {
      'VhpoZ': function (_0x503212, _0x3e3e7f, _0x433133) {
        return _0x503212(_0x3e3e7f, _0x433133);
      },
      'zlRJl': "image/webp",
      'RhAfe': function (_0x4b87e4, _0x5e44fb, _0x586a36) {
        return _0x4b87e4(_0x5e44fb, _0x586a36);
      },
      'JiLxw': "audio/ogg; codecs=opus",
      'rFxCb': function (_0x1767b3, _0x34affa, _0x374231, _0x2b7f8b) {
        return _0x1767b3(_0x34affa, _0x374231, _0x2b7f8b);
      }
    },
    _0x574a25 = {
      'upload': _0x4ef5a4["waUploadToServer"],
      'logger': console
    },
    [_0x18e594, _0x168ce3] = await Promise["all"]([_0x48f20b["VhpoZ"](prepareWAMessageMedia, {
      'sticker': _0x3c2c8a,
      'mimetype': _0x48f20b["zlRJl"]
    }, _0x574a25), _0x48f20b["RhAfe"](prepareWAMessageMedia, {
      'audio': _0x8e03a,
      'mimetype': _0x48f20b["JiLxw"],
      'ptt': ![],
      'seconds': _0x393c1b
    }, _0x574a25)]),
    _0x41ef0c = {
      ..._0x18e594["stickerMessage"],
      'isAnimated': !![],
      'audioMessage': _0x168ce3["audioMessage"]
    },
    _0x5aa5b3 = _0x48f20b["rFxCb"](generateWAMessageFromContent, _0xc50673, {
      'stickerMessage': _0x41ef0c
    }, {
      'userJid': _0x4ef5a4["user"]?.['id'],
      'quoted': _0x2ceaf4
    });
  return await _0x4ef5a4["relayMessage"](_0xc50673, _0x5aa5b3["message"], {
    'messageId': _0x5aa5b3["key"]['id']
  }), _0x5aa5b3;
}
async function generateTTS(_0x90abfa) {
  const _0x3f2aee = {
      'cmDSp': function (_0x3a4ac9, _0x42e509) {
        return _0x3a4ac9(_0x42e509);
      },
      'FVoPD': "google-tts-api",
      'DiJTC': "axios",
      'fhPDX': "https://translate.google.com",
      'szSWh': "arraybuffer",
      'Wcqxt': function (_0xc059b3, _0x48e53f) {
        return _0xc059b3(_0x48e53f);
      },
      'aDekK': "mp3",
      'dIvdY': function (_0x8cee3, _0x152959) {
        return _0x8cee3(_0x152959);
      },
      'fcRhO': "ogg",
      'owdog': function (_0x1a64f5, _0x3a7216, _0xb06e2d, _0x590062) {
        return _0x1a64f5(_0x3a7216, _0xb06e2d, _0x590062);
      },
      'cWDPX': "-vn -c:a libopus -b:a 64k -ar 48000 -ac 1 -avoid_negative_ts make_zero"
    },
    _0x17aa71 = _0x3f2aee["cmDSp"](require, _0x3f2aee["FVoPD"]),
    _0x445b47 = _0x3f2aee["cmDSp"](require, _0x3f2aee["DiJTC"]),
    _0x16916f = _0x17aa71["getAudioUrl"](_0x90abfa, {
      'lang': 'en',
      'slow': ![],
      'host': _0x3f2aee["fhPDX"]
    }),
    _0x78015c = await _0x445b47["get"](_0x16916f, {
      'responseType': _0x3f2aee["szSWh"]
    }),
    _0x1461fb = Buffer["from"](_0x78015c["data"]),
    _0x30bb52 = _0x3f2aee["Wcqxt"](tempFile, _0x3f2aee["aDekK"]),
    _0xeaa22 = _0x3f2aee["dIvdY"](tempFile, _0x3f2aee["fcRhO"]);
  fs["writeFileSync"](_0x30bb52, _0x1461fb), await _0x3f2aee["owdog"](runFfmpeg, _0x30bb52, _0xeaa22, _0x3f2aee["cWDPX"]);
  const _0x2d410e = fs["readFileSync"](_0xeaa22);
  try {
    fs["unlinkSync"](_0x30bb52);
  } catch {}
  try {
    fs["unlinkSync"](_0xeaa22);
  } catch {}
  return _0x2d410e;
}
async function extractAudioToOpus(_0x37d26f) {
  const _0x2aec0a = {
      'GvKVC': function (_0xc4f75d, _0x306f50) {
        return _0xc4f75d(_0x306f50);
      },
      'VVwsv': "bin",
      'ipvBe': "ogg",
      'WsHlo': function (_0x49c63d, _0xdffe19, _0xa826d7, _0x41809b) {
        return _0x49c63d(_0xdffe19, _0xa826d7, _0x41809b);
      },
      'tZCOZ': "-vn -c:a libopus -b:a 64k -ar 48000 -ac 1 -avoid_negative_ts make_zero"
    },
    _0x1eff49 = _0x2aec0a["GvKVC"](tempFile, _0x2aec0a["VVwsv"]),
    _0x29419a = _0x2aec0a["GvKVC"](tempFile, _0x2aec0a["ipvBe"]);
  fs["writeFileSync"](_0x1eff49, _0x37d26f), await _0x2aec0a["WsHlo"](runFfmpeg, _0x1eff49, _0x29419a, _0x2aec0a["tZCOZ"]);
  const _0x4cd016 = fs["readFileSync"](_0x29419a);
  try {
    fs["unlinkSync"](_0x1eff49);
  } catch {}
  try {
    fs["unlinkSync"](_0x29419a);
  } catch {}
  return _0x4cd016;
}
async function uploadToUguu(_0x221efc, _0x26bfc4) {
  const _0x122e16 = {
    'iaJWW': "Uguu removed - local only now"
  };
  throw new Error(_0x122e16["iaJWW"]);
}
async function downloadFromUguu(_0x354e99) {
  const _0x43f512 = {
    'ahGea': "Uguu removed - local only now"
  };
  throw new Error(_0x43f512["ahGea"]);
}
module["exports"] = {
  'processMedia': processMedia,
  'uploadToUguu': uploadToUguu,
  'downloadFromUguu': downloadFromUguu,
  'sendSoundSticker': sendSoundSticker,
  'getTarget': getTarget,
  'getMimeAndExt': getMimeAndExt,
  'generateTTS': generateTTS,
  'extractAudioToOpus': extractAudioToOpus
};
