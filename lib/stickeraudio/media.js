'use strict';

const fs = require('fs'),
  path = require("path"),
  os = require('os'),
  crypto = require("crypto"),
  {
    spawn
  } = require("child_process"),
  webpmux = require("node-webpmux"),
  googleTTS = require("google-tts-api"),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  webp = webpmux["default"] || webpmux,
  MAX_SECONDS = 15,
  WATERMARK_TEXT = "@Abe Amm",
  STICKER_PACK_NAME = "\u1770\uD835\uDCD0\uD835\uDCEB\uD835\uDCEE \uD835\uDCD0\uD835\uDCF6\uD835\uDCF6\u27FF",
  STICKER_TARGET = 409600,
  PASSTHROUGH_CAP = 409600,
  SHRINK_QUALITIES = [42, 32, 24, 16, 10, 5];
function tempFile(_0x1c730a) {
  const _0xbb5f51 = {
    'DmjMY': "hex"
  };
  return path["join"](os["tmpdir"](), "vanguard_sa_" + crypto["randomBytes"](6)["toString"](_0xbb5f51["DmjMY"]) + '.' + _0x1c730a);
}
function getBinaries() {
  const _0x3ceb7c = {
      'JRRef': "ffmpeg",
      'JUhRE': "/usr/bin/ffmpeg",
      'kemZc': "/usr/local/bin/ffmpeg",
      'PsMHk': function (_0x26a7f7, _0x5ce6bc) {
        return _0x26a7f7(_0x5ce6bc);
      },
      'aQTkC': "ffmpeg-static"
    },
    _0x593577 = [_0x3ceb7c["JRRef"], _0x3ceb7c["JUhRE"], _0x3ceb7c["kemZc"]];
  try {
    const _0x24dc8b = _0x3ceb7c["PsMHk"](require, _0x3ceb7c["aQTkC"]);
    if (_0x24dc8b) _0x593577["push"](_0x24dc8b);
  } catch {}
  return [...new Set(_0x593577)];
}
async function runFfmpeg(_0x4c781e) {
  const _0x383d5a = {
      'fdJTQ': function (_0x21d0e8, _0x5c72ce, _0x5b0dc5, _0x461540) {
        return _0x21d0e8(_0x5c72ce, _0x5b0dc5, _0x461540);
      },
      'TEqrr': "ignore",
      'GQUse': "pipe",
      'DSKlZ': "data",
      'pmEsJ': "error",
      'RSUEd': "close",
      'NQfAF': function (_0x53228e) {
        return _0x53228e();
      },
      'jiAHo': function (_0x33e654, _0x29a426) {
        return _0x33e654 + _0x29a426;
      },
      'YoFiZ': "All ffmpeg attempts failed:\n"
    },
    _0x53b87d = [];
  for (const _0x555849 of _0x383d5a["NQfAF"](getBinaries)) {
    try {
      const _0x18920b = await new Promise((_0x6e81ec, _0x94213c) => {
        const _0x12c95a = _0x383d5a["fdJTQ"](spawn, _0x555849, _0x4c781e, {
          'stdio': [_0x383d5a["TEqrr"], _0x383d5a["TEqrr"], _0x383d5a["GQUse"]]
        });
        let _0x2890e3 = '';
        _0x12c95a["stderr"]['on'](_0x383d5a["DSKlZ"], _0x34974b => {
          _0x2890e3 += _0x34974b["toString"]();
        }), _0x12c95a['on'](_0x383d5a["pmEsJ"], _0x94213c), _0x12c95a['on'](_0x383d5a["RSUEd"], _0x5921ab => _0x5921ab === 0 ? _0x6e81ec(_0x2890e3) : _0x94213c(new Error(_0x2890e3["slice"](-500) || "Exit code " + _0x5921ab)));
      });
      return _0x18920b;
    } catch (_0x287d0a) {
      _0x53b87d["push"](_0x555849 + ':\x20' + _0x287d0a["message"]);
    }
  }
  throw new Error(_0x383d5a["jiAHo"](_0x383d5a["YoFiZ"], _0x53b87d["join"]('\x0a')));
}
async function downloadMedia(_0x48f1b2, _0x30912a) {
  const _0x1fecb2 = {
    'jredg': "The selected media is no longer available.",
    'HapiE': function (_0x4667fc, _0x21b9b3, _0x110d26) {
      return _0x4667fc(_0x21b9b3, _0x110d26);
    },
    'JNVDQ': "Downloaded media is empty."
  };
  if (!_0x48f1b2) throw new Error(_0x1fecb2["jredg"]);
  const _0x203d11 = await _0x1fecb2["HapiE"](downloadContentFromMessage, _0x48f1b2, _0x30912a),
    _0x3ce611 = [];
  for await (const _0x332a41 of _0x203d11) _0x3ce611["push"](_0x332a41);
  const _0x51b4a5 = Buffer["concat"](_0x3ce611);
  if (!_0x51b4a5["length"]) throw new Error(_0x1fecb2["JNVDQ"]);
  return _0x51b4a5;
}
async function ttsBuffer(_0x473051) {
  const _0x23beb2 = {
      'DDnkp': function (_0x2baf23, _0x358bae) {
        return _0x2baf23(_0x358bae);
      },
      'SFtwF': function (_0x18da02, _0x56833f) {
        return _0x18da02 || _0x56833f;
      },
      'gEBnq': "Enter text after .sa to generate speech.",
      'xshkP': function (_0x23370c, _0x47a0cc) {
        return _0x23370c > _0x47a0cc;
      },
      'EMFbe': "Text-to-speech is limited to 200 characters.",
      'KHDsb': "https://translate.google.com",
      'zlVdS': "base64"
    },
    _0x2f6acf = _0x23beb2["DDnkp"](String, _0x23beb2["SFtwF"](_0x473051, ''))["trim"]();
  if (!_0x2f6acf) throw new Error(_0x23beb2["gEBnq"]);
  if (_0x23beb2["xshkP"](_0x2f6acf["length"], 200)) throw new Error(_0x23beb2["EMFbe"]);
  const _0x732a1a = await googleTTS["getAudioBase64"](_0x2f6acf, {
    'lang': 'en',
    'slow': ![],
    'host': _0x23beb2["KHDsb"]
  });
  return Buffer["from"](_0x732a1a, _0x23beb2["zlVdS"]);
}
async function toOpus(_0x3e76e0, _0x8fabb5 = "bin", _0x28d364 = MAX_SECONDS) {
  const _0x100031 = {
      'LcrNt': function (_0x4a85a5, _0x28772a) {
        return _0x4a85a5(_0x28772a);
      },
      'DjFFF': function (_0x27012b, _0x1dfe7e) {
        return _0x27012b(_0x1dfe7e);
      },
      'MQlhY': "ogg",
      'LYivc': function (_0x95cd6a, _0x2257a8) {
        return _0x95cd6a(_0x2257a8);
      },
      'sGoqp': "-map",
      'pgggo': "0:a:0",
      'XXLaS': "-vn",
      'HyBER': function (_0x2df733, _0x179b0c) {
        return _0x2df733(_0x179b0c);
      },
      'TvUUD': "-c:a",
      'iasXf': "libopus",
      'gABOS': "-b:a",
      'vvjSK': "48k",
      'XQHvH': "-vbr",
      'SQtKm': "-compression_level",
      'qqBjY': "-application",
      'iMuNU': "audio",
      'PdMrP': "-ac",
      'yjluW': "-ar",
      'tjTJd': "48000",
      'GZbOz': function (_0x4cc680, _0x495a08) {
        return _0x4cc680(_0x495a08);
      },
      'ewGNn': function (_0x4016d6, _0x484232) {
        return _0x4016d6 < _0x484232;
      },
      'fqbGi': "Extracted audio is too small or empty. The source may not have sound.",
      'bBrwX': function (_0x20bcc3, _0x533f56) {
        return _0x20bcc3 + _0x533f56;
      },
      'PFItt': function (_0x3140b, _0x349f63) {
        return _0x3140b * _0x349f63;
      },
      'PJkZC': function (_0x2cf58e, _0x29f656) {
        return _0x2cf58e(_0x29f656);
      },
      'cFwHs': function (_0x33de99, _0x38f7bc) {
        return _0x33de99 || _0x38f7bc;
      }
    },
    _0x2ad20a = _0x100031["LcrNt"](tempFile, _0x8fabb5),
    _0x316c9c = _0x100031["DjFFF"](tempFile, _0x100031["MQlhY"]);
  fs["writeFileSync"](_0x2ad20a, _0x3e76e0);
  try {
    const _0x2acd07 = Math["min"](MAX_SECONDS, Math["max"](1, _0x100031["LYivc"](Number, _0x28d364) || MAX_SECONDS)),
      _0x33af5e = ['-y', '-i', _0x2ad20a, _0x100031["sGoqp"], _0x100031["pgggo"], _0x100031["XXLaS"], '-t', _0x100031["HyBER"](String, _0x2acd07), _0x100031["TvUUD"], _0x100031["iasXf"], _0x100031["gABOS"], _0x100031["vvjSK"], _0x100031["XQHvH"], 'on', _0x100031["SQtKm"], '10', _0x100031["qqBjY"], _0x100031["iMuNU"], _0x100031["PdMrP"], '2', _0x100031["yjluW"], _0x100031["tjTJd"], '-f', _0x100031["MQlhY"], _0x316c9c];
    let _0x2c1f5a;
    try {
      _0x2c1f5a = await _0x100031["GZbOz"](runFfmpeg, _0x33af5e);
    } catch (_0x268d61) {
      throw new Error("Audio extraction failed. The video/image may not have an audio track.");
    }
    const _0x2b7db1 = fs["readFileSync"](_0x316c9c);
    if (_0x100031["ewGNn"](_0x2b7db1["length"], 1000)) throw new Error(_0x100031["fqbGi"]);
    const _0x3db83d = _0x2c1f5a["match"](/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/i),
      _0x331102 = _0x3db83d ? _0x100031["bBrwX"](_0x100031["bBrwX"](_0x100031["PFItt"](_0x100031["PJkZC"](Number, _0x3db83d[1]), 3600), _0x100031["PFItt"](_0x100031["PJkZC"](Number, _0x3db83d[2]), 60)), _0x100031["DjFFF"](Number, _0x3db83d[3])) : _0x2acd07;
    return {
      'buffer': _0x2b7db1,
      'seconds': Math["max"](1, Math["min"](MAX_SECONDS, Math["ceil"](_0x100031["cFwHs"](_0x331102, _0x2acd07))))
    };
  } finally {
    for (const _0x370788 of [_0x2ad20a, _0x316c9c]) {
      try {
        fs["unlinkSync"](_0x370788);
      } catch {}
    }
  }
}
async function imageToAnimatedWebp(_0x3e2e2d, _0x52decd) {
  const _0x47ba3c = {
      'EDXHQ': function (_0x16b6ed, _0x560754) {
        return _0x16b6ed(_0x560754);
      },
      'sTfFZ': "img",
      'jfISv': function (_0x472876, _0x1bb710) {
        return _0x472876(_0x1bb710);
      },
      'hMRDH': "webp",
      'CmssD': function (_0x56e66f, _0x1cb571) {
        return _0x56e66f(_0x1cb571);
      },
      'ZKNKF': "-vf",
      'izURf': "-c:v",
      'EODgR': "libwebp",
      'JjLlj': "-lossless",
      'ktmgW': "-q:v",
      'xzWWR': function (_0x3473f4, _0x10cb01) {
        return _0x3473f4 * _0x10cb01;
      },
      'VLehR': function (_0x429c0d, _0x3dd4d9) {
        return _0x429c0d / _0x3dd4d9;
      },
      'fuRjG': function (_0x4e6cb4, _0x1685a5) {
        return _0x4e6cb4 - _0x1685a5;
      },
      'HidBF': function (_0x440f9b, _0x3b80f7) {
        return _0x440f9b > _0x3b80f7;
      },
      'YLTrI': function (_0x18f58e, _0x4675a4) {
        return _0x18f58e / _0x4675a4;
      },
      'sSmRE': function (_0x4fac96, _0xaa1e14) {
        return _0x4fac96 / _0xaa1e14;
      }
    },
    _0x1f2f36 = _0x47ba3c["EDXHQ"](tempFile, _0x47ba3c["sTfFZ"]),
    _0x1bfef3 = _0x47ba3c["jfISv"](tempFile, _0x47ba3c["hMRDH"]);
  fs["writeFileSync"](_0x1f2f36, _0x3e2e2d);
  try {
    const _0x596b9d = Math["min"](MAX_SECONDS, Math["max"](1, _0x47ba3c["EDXHQ"](Number, _0x52decd) || MAX_SECONDS)),
      _0x2e124e = "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:-1:-1:color=0x00000000,drawtext=text='@Abe Amm':fontcolor=white@0.40:fontsize=38:x=(w-text_w)/2:y=(h-text_h)/2+75";
    try {
      await _0x47ba3c["CmssD"](runFfmpeg, ['-y', '-i', _0x1f2f36, _0x47ba3c["ZKNKF"], _0x2e124e, _0x47ba3c["izURf"], _0x47ba3c["EODgR"], _0x47ba3c["JjLlj"], '0', _0x47ba3c["ktmgW"], '45', _0x1bfef3]);
    } catch (_0x59b003) {
      const _0x538513 = "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:-1:-1:color=0x00000000";
      await _0x47ba3c["jfISv"](runFfmpeg, ['-y', '-i', _0x1f2f36, _0x47ba3c["ZKNKF"], _0x538513, _0x47ba3c["izURf"], _0x47ba3c["EODgR"], _0x47ba3c["JjLlj"], '0', _0x47ba3c["ktmgW"], '45', _0x1bfef3]);
    }
    const _0x35dab7 = fs["readFileSync"](_0x1bfef3),
      _0x69eacd = _0x47ba3c["xzWWR"](_0x596b9d, 1000),
      _0x34c0ba = Math["floor"](_0x47ba3c["VLehR"](_0x69eacd, 2)),
      _0x28af30 = _0x47ba3c["fuRjG"](_0x69eacd, _0x34c0ba),
      _0x1d5caf = await webp["Image"]["generateFrame"]({
        'buffer': _0x35dab7,
        'delay': _0x34c0ba
      }),
      _0x3a15d4 = await webp["Image"]["generateFrame"]({
        'buffer': _0x35dab7,
        'delay': _0x28af30
      }),
      _0x1c1a54 = await webp["Image"]["save"](null, {
        'width': 0x200,
        'height': 0x200,
        'frames': [_0x1d5caf, _0x3a15d4],
        'loops': 0x0,
        'bgColor': [0, 0, 0, 0]
      });
    if (_0x47ba3c["HidBF"](_0x1c1a54["length"], STICKER_TARGET)) throw new Error("Sticker is too large (" + Math["ceil"](_0x47ba3c["YLTrI"](_0x1c1a54["length"], 1024)) + " KB), target \u2264 " + Math["floor"](_0x47ba3c["sSmRE"](STICKER_TARGET, 1024)) + " KB.");
    return _0x1c1a54;
  } finally {
    try {
      fs["unlinkSync"](_0x1f2f36);
    } catch {}
    try {
      fs["unlinkSync"](_0x1bfef3);
    } catch {}
  }
}
async function videoToWebp(_0x44f791) {
  const _0x5eda21 = {
      'yeVIB': function (_0x2e2919, _0x22340d) {
        return _0x2e2919(_0x22340d);
      },
      'aJGDX': "mp4",
      'hNTAX': "webp",
      'wrkGN': "-an",
      'fsbTI': "-vf",
      'OQfQA': "-loop",
      'vaYfT': "-vcodec",
      'OBxmk': "libwebp",
      'XTpMM': "-lossless",
      'UsSjc': "-q:v",
      'cDniD': "-compression_level",
      'zrqNv': "-preset",
      'JwqJN': "default",
      'zjcER': function (_0x1b9ba7, _0x328f07) {
        return _0x1b9ba7(_0x328f07);
      },
      'Kqhuc': function (_0x4e60fb, _0x14c4d1) {
        return _0x4e60fb <= _0x14c4d1;
      },
      'uKhXr': function (_0x5353c4, _0x51f4c4) {
        return _0x5353c4 / _0x51f4c4;
      },
      'WmoWB': function (_0x388b9a, _0x1bf6c8) {
        return _0x388b9a / _0x1bf6c8;
      }
    },
    _0xa06465 = _0x5eda21["yeVIB"](tempFile, _0x5eda21["aJGDX"]),
    _0x550b53 = _0x5eda21["yeVIB"](tempFile, _0x5eda21["hNTAX"]);
  fs["writeFileSync"](_0xa06465, _0x44f791);
  try {
    const _0xf8bbd1 = [{
      'fps': 0xf,
      'quality': 0x2a,
      'scale': 0x140
    }, {
      'fps': 0xf,
      'quality': 0x24,
      'scale': 0x120
    }, {
      'fps': 0xf,
      'quality': 0x1e,
      'scale': 0x100
    }, {
      'fps': 0xf,
      'quality': 0x18,
      'scale': 0xe0
    }, {
      'fps': 0xc,
      'quality': 0x1e,
      'scale': 0x140
    }, {
      'fps': 0xc,
      'quality': 0x18,
      'scale': 0x120
    }, {
      'fps': 0xa,
      'quality': 0x18,
      'scale': 0x140
    }, {
      'fps': 0xa,
      'quality': 0x14,
      'scale': 0x120
    }, {
      'fps': 0x8,
      'quality': 0x14,
      'scale': 0x140
    }, {
      'fps': 0x8,
      'quality': 0x10,
      'scale': 0x100
    }, {
      'fps': 0x6,
      'quality': 0xe,
      'scale': 0x100
    }, {
      'fps': 0x5,
      'quality': 0xc,
      'scale': 0xe0
    }, {
      'fps': 0x4,
      'quality': 0xa,
      'scale': 0xe0
    }, {
      'fps': 0x3,
      'quality': 0x8,
      'scale': 0xc0
    }, {
      'fps': 0x2,
      'quality': 0x6,
      'scale': 0xc0
    }, {
      'fps': 0x1,
      'quality': 0x4,
      'scale': 0xa0
    }];
    let _0x47c76a = 0;
    for (const _0x164e6b of _0xf8bbd1) {
      try {
        fs["unlinkSync"](_0x550b53);
      } catch {}
      const _0x274688 = "fps=" + _0x164e6b["fps"] + ",scale=" + _0x164e6b["scale"] + ':' + _0x164e6b["scale"] + ":force_original_aspect_ratio=decrease,pad=" + _0x164e6b["scale"] + ':' + _0x164e6b["scale"] + ":(ow-iw)/2:(oh-ih)/2:color=0x00000000",
        _0x9588ba = ['-y', '-i', _0xa06465, '-t', _0x5eda21["yeVIB"](String, MAX_SECONDS), _0x5eda21["wrkGN"], _0x5eda21["fsbTI"], _0x274688, _0x5eda21["OQfQA"], '0', _0x5eda21["vaYfT"], _0x5eda21["OBxmk"], _0x5eda21["XTpMM"], '0', _0x5eda21["UsSjc"], _0x5eda21["yeVIB"](String, _0x164e6b["quality"]), _0x5eda21["cDniD"], '6', _0x5eda21["zrqNv"], _0x5eda21["JwqJN"], _0x550b53];
      try {
        await _0x5eda21["zjcER"](runFfmpeg, _0x9588ba);
      } catch (_0xd3700f) {
        continue;
      }
      if (fs["existsSync"](_0x550b53)) {
        _0x47c76a = fs["statSync"](_0x550b53)["size"];
        if (_0x5eda21["Kqhuc"](_0x47c76a, STICKER_TARGET)) {
          const _0x154eae = fs["readFileSync"](_0x550b53);
          if (_0x154eae["length"]) return _0x154eae;
        }
      }
    }
    throw new Error("Video sticker is still too large (" + Math["ceil"](_0x5eda21["uKhXr"](_0x47c76a, 1024)) + " KB), target \u2264 " + Math["floor"](_0x5eda21["WmoWB"](STICKER_TARGET, 1024)) + " KB.");
  } finally {
    try {
      fs["unlinkSync"](_0xa06465);
    } catch {}
    try {
      fs["unlinkSync"](_0x550b53);
    } catch {}
  }
}
async function shrinkWebp(_0x2d0266, _0x427b57) {
  const _0x12c402 = {
      'KeUxL': function (_0x54f34b, _0x3a3cc4) {
        return _0x54f34b(_0x3a3cc4);
      },
      'GZNWO': "webp",
      'AeTjN': function (_0x4f0872, _0xfe4b91) {
        return _0x4f0872(_0xfe4b91);
      },
      'WFkDh': "-c:v",
      'TOoSf': "libwebp",
      'ynNwv': "-lossless",
      'cmimA': "-q:v",
      'rJIli': function (_0x13e00f, _0x2213ed) {
        return _0x13e00f(_0x2213ed);
      },
      'lQAFI': "-compression_level",
      'JosiH': "-preset",
      'ahJNS': "default",
      'qOTaJ': function (_0x42a290, _0x48a7fb) {
        return _0x42a290 <= _0x48a7fb;
      },
      'uGUmM': function (_0x25590c, _0xafcda9) {
        return _0x25590c + _0xafcda9;
      },
      'YZzrI': function (_0x501d79, _0x3d9ae9) {
        return _0x501d79 / _0x3d9ae9;
      },
      'gyanc': function (_0x179bf8, _0x4a900a) {
        return _0x179bf8 / _0x4a900a;
      }
    },
    _0x308319 = _0x12c402["KeUxL"](tempFile, _0x12c402["GZNWO"]),
    _0x2f274b = _0x12c402["AeTjN"](tempFile, _0x12c402["GZNWO"]);
  fs["writeFileSync"](_0x308319, _0x2d0266);
  try {
    let _0x4c8459 = 0;
    for (const _0x508868 of SHRINK_QUALITIES) {
      try {
        fs["unlinkSync"](_0x2f274b);
      } catch {}
      try {
        await _0x12c402["KeUxL"](runFfmpeg, ['-y', '-i', _0x308319, _0x12c402["WFkDh"], _0x12c402["TOoSf"], _0x12c402["ynNwv"], '0', _0x12c402["cmimA"], _0x12c402["rJIli"](String, _0x508868), _0x12c402["lQAFI"], '6', _0x12c402["JosiH"], _0x12c402["ahJNS"], _0x2f274b]);
      } catch {
        continue;
      }
      if (!fs["existsSync"](_0x2f274b)) continue;
      _0x4c8459 = fs["statSync"](_0x2f274b)["size"];
      if (_0x12c402["qOTaJ"](_0x4c8459, _0x427b57)) return fs["readFileSync"](_0x2f274b);
    }
    throw new Error(_0x12c402["uGUmM"]("Source sticker is too large (" + Math["ceil"](_0x12c402["YZzrI"](_0x4c8459, 1024)) + " KB) ", "and could not be shrunk below " + Math["floor"](_0x12c402["gyanc"](_0x427b57, 1024)) + " KB."));
  } finally {
    try {
      fs["unlinkSync"](_0x308319);
    } catch {}
    try {
      fs["unlinkSync"](_0x2f274b);
    } catch {}
  }
}
async function stickerFromBuffer(_0x147258, _0x2a872f, _0x411e93) {
  const _0x37e969 = {
    'mTpOO': function (_0x389b14, _0xf4b646) {
      return _0x389b14 === _0xf4b646;
    },
    'ShgSP': "video",
    'NkhPy': function (_0x59124f, _0x5aaef2) {
      return _0x59124f(_0x5aaef2);
    },
    'tUBzJ': function (_0x973eca, _0x15612d) {
      return _0x973eca === _0x15612d;
    },
    'sTjGe': "sticker",
    'JjGVY': function (_0x4eca4e, _0x4c13e6) {
      return _0x4eca4e <= _0x4c13e6;
    },
    'NPFRs': function (_0x44ede5, _0xcafc3c, _0xadf652) {
      return _0x44ede5(_0xcafc3c, _0xadf652);
    }
  };
  if (_0x37e969["mTpOO"](_0x2a872f, _0x37e969["ShgSP"])) return _0x37e969["NkhPy"](videoToWebp, _0x147258);
  if (_0x37e969["tUBzJ"](_0x2a872f, _0x37e969["sTjGe"])) {
    if (_0x37e969["JjGVY"](_0x147258["length"], PASSTHROUGH_CAP)) return _0x147258;
    return _0x37e969["NPFRs"](shrinkWebp, _0x147258, PASSTHROUGH_CAP);
  }
  return _0x37e969["NPFRs"](imageToAnimatedWebp, _0x147258, _0x411e93);
}
function addStickerExif(_0x30e371, _0x5ba3d4, _0x379ead) {
  const _0x502df6 = {
    'XRQJC': function (_0x1149b5, _0x8fe7bf) {
      return _0x1149b5(_0x8fe7bf);
    },
    'GsgTp': "webp",
    'JlCtc': function (_0x4c8c87, _0xc1d205) {
      return _0x4c8c87(_0xc1d205);
    },
    'pVfwl': function (_0x5862aa, _0x572c1c) {
      return _0x5862aa || _0x572c1c;
    },
    'FcrpC': "hex",
    'ZofSM': "utf8"
  };
  return new Promise(async (_0x219083, _0x28edb7) => {
    const _0x351fc5 = _0x502df6["XRQJC"](tempFile, _0x502df6["GsgTp"]),
      _0x503a71 = _0x502df6["JlCtc"](tempFile, _0x502df6["GsgTp"]);
    try {
      fs["writeFileSync"](_0x351fc5, _0x30e371);
      const _0x45be35 = new webp["Image"](),
        _0x410123 = {
          'sticker-pack-id': _0x502df6["pVfwl"](_0x5ba3d4, STICKER_PACK_NAME) + '-' + crypto["randomBytes"](4)["toString"](_0x502df6["FcrpC"]),
          'sticker-pack-name': _0x502df6["pVfwl"](_0x5ba3d4, STICKER_PACK_NAME),
          'sticker-pack-publisher': _0x502df6["pVfwl"](_0x379ead, STICKER_PACK_NAME),
          'emojis': ['🔊']
        },
        _0xe519c7 = Buffer["from"]([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
        _0x470ce0 = Buffer["from"](JSON["stringify"](_0x410123), _0x502df6["ZofSM"]),
        _0x4ac36b = Buffer["concat"]([_0xe519c7, _0x470ce0]);
      _0x4ac36b["writeUIntLE"](_0x470ce0["length"], 14, 4), await _0x45be35["load"](_0x351fc5), _0x45be35["exif"] = _0x4ac36b, await _0x45be35["save"](_0x503a71), _0x502df6["XRQJC"](_0x219083, fs["readFileSync"](_0x503a71));
    } catch (_0x5e3a7b) {
      _0x502df6["XRQJC"](_0x28edb7, _0x5e3a7b);
    } finally {
      for (const _0x39ab9f of [_0x351fc5, _0x503a71]) {
        try {
          fs["unlinkSync"](_0x39ab9f);
        } catch {}
      }
    }
  });
}
module["exports"] = {
  'MAX_SECONDS': MAX_SECONDS,
  'downloadMedia': downloadMedia,
  'ttsBuffer': ttsBuffer,
  'toOpus': toOpus,
  'stickerFromBuffer': stickerFromBuffer,
  'addStickerExif': addStickerExif
};
