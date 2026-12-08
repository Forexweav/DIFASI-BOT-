'use strict';

const fs = require('fs'),
  path = require("path"),
  os = require('os'),
  {
    spawn
  } = require("child_process"),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  MAX_DURATION = 30,
  BUDGET_MB = 15.9,
  BUDGET_BYTES = 16672358.4,
  AUDIO_BITRATE = 128000,
  PROJECT_TTL = 3600000,
  WORK_DIR = path["join"](os["tmpdir"](), "vg_mixaudio");
if (!fs["existsSync"](WORK_DIR)) fs["mkdirSync"](WORK_DIR, {
  'recursive': !![]
});
const projects = new Map();
function allocateCode() {
  const _0x3a13ab = {
    'RMWsa': function (_0x5f97b0, _0xc738ea) {
      return _0x5f97b0 <= _0xc738ea;
    },
    'tCeYz': function (_0x30516f, _0x17786c) {
      return _0x30516f(_0x17786c);
    }
  };
  for (let _0x5604ae = 1; _0x3a13ab["RMWsa"](_0x5604ae, 99); _0x5604ae++) {
    const _0x2d7442 = 'VG' + _0x3a13ab["tCeYz"](String, _0x5604ae)["padStart"](2, '0');
    if (!projects["has"](_0x2d7442)) return _0x2d7442;
  }
  return null;
}
function getUserProjects(_0x2bd231) {
  return [...projects["values"]()]["filter"](_0x27ee41 => _0x27ee41["userId"] === _0x2bd231);
}
function cleanupProject(_0x5330f8) {
  const _0x25ca97 = projects["get"](_0x5330f8);
  if (!_0x25ca97) return;
  if (_0x25ca97["audioPath"] && fs["existsSync"](_0x25ca97["audioPath"])) try {
    fs["unlinkSync"](_0x25ca97["audioPath"]);
  } catch {}
  if (_0x25ca97["mediaPath"] && fs["existsSync"](_0x25ca97["mediaPath"])) try {
    fs["unlinkSync"](_0x25ca97["mediaPath"]);
  } catch {}
  projects["delete"](_0x5330f8);
}
setInterval(() => {
  const _0xba5f32 = {
      'giXlO': function (_0x4602ef, _0x12710c) {
        return _0x4602ef > _0x12710c;
      },
      'Shlmd': function (_0x173141, _0x48418c) {
        return _0x173141 - _0x48418c;
      },
      'mnwmN': function (_0x502fe6, _0x2c11e9) {
        return _0x502fe6(_0x2c11e9);
      }
    },
    _0x271995 = Date["now"]();
  for (const [_0x25da89, _0x24fa0a] of projects) {
    if (_0xba5f32["giXlO"](_0xba5f32["Shlmd"](_0x271995, _0x24fa0a["updatedAt"]), PROJECT_TTL)) _0xba5f32["mnwmN"](cleanupProject, _0x25da89);
  }
}, 300000)["unref"]?.();
function runFfmpeg(_0xa2662) {
  const _0x244fc8 = {
    'tNUpu': function (_0x143c2f, _0x3e4783) {
      return _0x143c2f === _0x3e4783;
    },
    'dASMW': function (_0x2bc59f) {
      return _0x2bc59f();
    },
    'DLRsi': function (_0x554a11, _0x44af8b) {
      return _0x554a11(_0x44af8b);
    },
    'YKZri': function (_0x3340ae, _0x44d012) {
      return _0x3340ae + _0x44d012;
    },
    'CaMee': "ffmpeg: ",
    'RnOnO': function (_0x38a08c, _0x579638, _0x53bf8c) {
      return _0x38a08c(_0x579638, _0x53bf8c);
    },
    'HZicJ': "ffmpeg",
    'khSKp': "data",
    'uGoBS': "error",
    'SvZHc': "close"
  };
  return new Promise((_0x3bb257, _0x32308e) => {
    const _0x3d57f0 = _0x244fc8["RnOnO"](spawn, _0x244fc8["HZicJ"], _0xa2662),
      _0x5529e2 = [];
    _0x3d57f0["stderr"]['on'](_0x244fc8["khSKp"], _0x1fea31 => _0x5529e2["push"](_0x1fea31)), _0x3d57f0['on'](_0x244fc8["uGoBS"], _0x32308e), _0x3d57f0['on'](_0x244fc8["SvZHc"], _0x416919 => {
      if (_0x244fc8["tNUpu"](_0x416919, 0)) return _0x244fc8["dASMW"](_0x3bb257);
      _0x244fc8["DLRsi"](_0x32308e, new Error(_0x244fc8["YKZri"](_0x244fc8["CaMee"], Buffer["concat"](_0x5529e2)["toString"]()["slice"](-300))));
    });
  });
}
function getDuration(_0x38a80a) {
  const _0xa1a080 = {
    'MvXvy': function (_0x1199d5, _0x48522a) {
      return _0x1199d5(_0x48522a);
    },
    'PEtyD': function (_0x45c57a, _0x59e367) {
      return _0x45c57a(_0x59e367);
    },
    'PSHJc': function (_0x142496, _0x204f26) {
      return _0x142496 > _0x204f26;
    },
    'MVSTi': function (_0x539c33, _0x1d33e4) {
      return _0x539c33(_0x1d33e4);
    },
    'MEypu': "Could not read duration",
    'OsijT': function (_0x1df670, _0x59500b, _0x17259b) {
      return _0x1df670(_0x59500b, _0x17259b);
    },
    'OtUVg': "ffprobe",
    'AgjmR': "error",
    'OYlBQ': "-show_entries",
    'znYzU': "format=duration",
    'lnXCA': "-of",
    'xmcXm': "default=noprint_wrappers=1:nokey=1",
    'qiDlx': "data",
    'VjMeZ': "close"
  };
  return new Promise((_0x25eefd, _0x5b4bd1) => {
    const _0x4c56b3 = _0xa1a080["OsijT"](spawn, _0xa1a080["OtUVg"], ['-v', _0xa1a080["AgjmR"], _0xa1a080["OYlBQ"], _0xa1a080["znYzU"], _0xa1a080["lnXCA"], _0xa1a080["xmcXm"], _0x38a80a]);
    let _0x50f7f5 = '';
    _0x4c56b3["stdout"]['on'](_0xa1a080["qiDlx"], _0x3c5f38 => {
      _0x50f7f5 += _0x3c5f38;
    }), _0x4c56b3['on'](_0xa1a080["AgjmR"], _0x5b4bd1), _0x4c56b3['on'](_0xa1a080["VjMeZ"], () => {
      const _0x585dc9 = _0xa1a080["MvXvy"](parseFloat, _0x50f7f5["trim"]());
      if (_0xa1a080["PEtyD"](isFinite, _0x585dc9) && _0xa1a080["PSHJc"](_0x585dc9, 0)) _0xa1a080["PEtyD"](_0x25eefd, _0x585dc9);else _0xa1a080["MVSTi"](_0x5b4bd1, new Error(_0xa1a080["MEypu"]));
    });
  });
}
function getDimensions(_0x3c82b3) {
  const _0x489dcd = {
    'NNdiV': function (_0x371435, _0x59a432) {
      return _0x371435 === _0x59a432;
    },
    'QKizR': function (_0x4418ac, _0x2b294c) {
      return _0x4418ac(_0x2b294c);
    },
    'sDNHL': function (_0x21b8a5, _0x5a55ee) {
      return _0x21b8a5(_0x5a55ee);
    },
    'PYEHS': function (_0x29d9d6, _0x5d7f10, _0x171438) {
      return _0x29d9d6(_0x5d7f10, _0x171438);
    },
    'tYZbL': "ffprobe",
    'sWgda': "error",
    'kjssW': "-select_streams",
    'GYjvT': "v:0",
    'NIefd': "-show_entries",
    'Qjkls': "stream=width,height",
    'oMVcG': "-of",
    'tvcZh': "csv=s=x:p=0",
    'wgAAI': "data",
    'XKTsL': "close"
  };
  return new Promise(_0x38a839 => {
    const _0x6b6059 = {
        'vfeUm': function (_0x19a1c1, _0x1984a9) {
          return _0x489dcd["NNdiV"](_0x19a1c1, _0x1984a9);
        },
        'QcQme': function (_0xe082d2, _0x78d489) {
          return _0x489dcd["QKizR"](_0xe082d2, _0x78d489);
        },
        'QIsmg': function (_0x3d9c0a, _0x101f8b) {
          return _0x489dcd["sDNHL"](_0x3d9c0a, _0x101f8b);
        },
        'ZKIBf': function (_0x5cc288, _0x5e816c) {
          return _0x489dcd["QKizR"](_0x5cc288, _0x5e816c);
        }
      },
      _0x524d8a = _0x489dcd["PYEHS"](spawn, _0x489dcd["tYZbL"], ['-v', _0x489dcd["sWgda"], _0x489dcd["kjssW"], _0x489dcd["GYjvT"], _0x489dcd["NIefd"], _0x489dcd["Qjkls"], _0x489dcd["oMVcG"], _0x489dcd["tvcZh"], _0x3c82b3]);
    let _0x21b68e = '';
    _0x524d8a["stdout"]['on'](_0x489dcd["wgAAI"], _0x2bb552 => {
      _0x21b68e += _0x2bb552;
    }), _0x524d8a['on'](_0x489dcd["XKTsL"], () => {
      const _0x36f057 = _0x21b68e["trim"]()["split"]('x');
      _0x6b6059["vfeUm"](_0x36f057["length"], 2) ? _0x6b6059["QcQme"](_0x38a839, {
        'width': _0x6b6059["QIsmg"](parseInt, _0x36f057[0]),
        'height': _0x6b6059["ZKIBf"](parseInt, _0x36f057[1])
      }) : _0x6b6059["QIsmg"](_0x38a839, {
        'width': 0x500,
        'height': 0x2d0
      });
    });
  });
}
function calculateTargetDimensions(_0x220dca, _0x40a0dc, _0x25f46b) {
  const _0x401fee = {
      'tXMzo': "1080p",
      'TiCzo': function (_0x40e626, _0x397f86) {
        return _0x40e626 > _0x397f86;
      },
      'xvMep': function (_0x128f7f, _0x587604) {
        return _0x128f7f > _0x587604;
      },
      'urhcW': function (_0x2855d6, _0x50521e) {
        return _0x2855d6 * _0x50521e;
      },
      'ipssf': function (_0x5e57d5, _0x47ba8e) {
        return _0x5e57d5 / _0x47ba8e;
      },
      'AcVqL': function (_0x277d60, _0x2ee8be) {
        return _0x277d60 - _0x2ee8be;
      },
      'rYFyd': function (_0x26de96, _0x1999ed) {
        return _0x26de96 % _0x1999ed;
      }
    },
    _0x523757 = Math["min"](_0x25f46b, MAX_DURATION);
  let _0x1c0656 = 1920,
    _0x56bd96 = _0x401fee["tXMzo"],
    _0x25a27b = 3500000;
  _0x401fee["TiCzo"](_0x523757, 20) && (_0x25a27b = 2500000);
  let _0x1ba60a = _0x220dca,
    _0x13d5fb = _0x40a0dc;
  return _0x401fee["xvMep"](_0x1ba60a, _0x13d5fb) ? _0x401fee["xvMep"](_0x1ba60a, _0x1c0656) && (_0x13d5fb = Math["round"](_0x401fee["urhcW"](_0x13d5fb, _0x401fee["ipssf"](_0x1c0656, _0x1ba60a))), _0x1ba60a = _0x1c0656) : _0x401fee["xvMep"](_0x13d5fb, _0x1c0656) && (_0x1ba60a = Math["round"](_0x401fee["urhcW"](_0x1ba60a, _0x401fee["ipssf"](_0x1c0656, _0x13d5fb))), _0x13d5fb = _0x1c0656), _0x1ba60a = _0x401fee["AcVqL"](_0x1ba60a, _0x401fee["rYFyd"](_0x1ba60a, 2)), _0x13d5fb = _0x401fee["AcVqL"](_0x13d5fb, _0x401fee["rYFyd"](_0x13d5fb, 2)), {
    'w': _0x1ba60a,
    'h': _0x13d5fb,
    'label': _0x56bd96,
    'bitrate': _0x25a27b
  };
}
function formatDur(_0x119dad) {
  const _0x388cb3 = {
    'eaKHE': function (_0x41d963, _0x343655) {
      return _0x41d963(_0x343655);
    },
    'EkWjH': function (_0x4e05e4, _0x4e5e95) {
      return _0x4e05e4 / _0x4e5e95;
    },
    'ALijY': function (_0x2aaeda, _0x430e92) {
      return _0x2aaeda % _0x430e92;
    },
    'tKUUZ': function (_0x4c1a46, _0x408378) {
      return _0x4c1a46(_0x408378);
    }
  };
  if (!_0x119dad || !_0x388cb3["eaKHE"](isFinite, _0x119dad)) return '?';
  const _0x31df53 = Math["floor"](_0x388cb3["EkWjH"](_0x119dad, 60)),
    _0x1d046f = Math["floor"](_0x388cb3["ALijY"](_0x119dad, 60));
  return _0x31df53 + ':' + _0x388cb3["tKUUZ"](String, _0x1d046f)["padStart"](2, '0');
}
function unwrapMessage(_0x508ae6) {
  const _0x24133a = {
      'IQISD': "1|4|3|5|2|0",
      'suPTs': function (_0x1f17b8, _0x34dee8) {
        return _0x1f17b8(_0x34dee8);
      },
      'JcNjV': function (_0x233bfb, _0x3578a7) {
        return _0x233bfb(_0x3578a7);
      },
      'XfWCd': function (_0x56ae31, _0x3df487) {
        return _0x56ae31(_0x3df487);
      }
    },
    _0x5378cc = _0x24133a["IQISD"]["split"]('|');
  let _0x11f617 = 0;
  while (!![]) {
    switch (_0x5378cc[_0x11f617++]) {
      case '0':
        return _0x508ae6;
      case '1':
        if (!_0x508ae6) return null;
        continue;
      case '2':
        if (_0x508ae6["documentWithCaptionMessage"]) return _0x24133a["suPTs"](unwrapMessage, _0x508ae6["documentWithCaptionMessage"]["message"]);
        continue;
      case '3':
        if (_0x508ae6["viewOnceMessageV2"]) return _0x24133a["suPTs"](unwrapMessage, _0x508ae6["viewOnceMessageV2"]["message"]);
        continue;
      case '4':
        if (_0x508ae6["viewOnceMessage"]) return _0x24133a["JcNjV"](unwrapMessage, _0x508ae6["viewOnceMessage"]["message"]);
        continue;
      case '5':
        if (_0x508ae6["ephemeralMessage"]) return _0x24133a["XfWCd"](unwrapMessage, _0x508ae6["ephemeralMessage"]["message"]);
        continue;
    }
    break;
  }
}
function detectMediaType(_0x349286) {
  const _0x3fdc58 = {
      'wiGjd': "1|4|3|0|5|2",
      'ufIpv': "video",
      'UNdIj': "image",
      'QTTSQ': "audio"
    },
    _0x25a2bb = _0x3fdc58["wiGjd"]["split"]('|');
  let _0x4fb15f = 0;
  while (!![]) {
    switch (_0x25a2bb[_0x4fb15f++]) {
      case '0':
        if (_0x349286["videoMessage"]) return _0x3fdc58["ufIpv"];
        continue;
      case '1':
        if (!_0x349286) return null;
        continue;
      case '2':
        return null;
      case '3':
        if (_0x349286["imageMessage"]) return _0x3fdc58["UNdIj"];
        continue;
      case '4':
        if (_0x349286["audioMessage"]) return _0x3fdc58["QTTSQ"];
        continue;
      case '5':
        if (_0x349286["ptvMessage"]) return _0x3fdc58["ufIpv"];
        continue;
    }
    break;
  }
}
async function downloadMedia(_0x5e0817, _0x3a5030) {
  const _0x1519cd = {
      'ZvfAt': function (_0x4abcdf, _0x3794b5, _0x15a037) {
        return _0x4abcdf(_0x3794b5, _0x15a037);
      },
      'kOhXH': function (_0x5e7a02, _0x362fee) {
        return _0x5e7a02 + _0x362fee;
      },
      'RPOOp': "Message"
    },
    _0x1b37ba = await _0x1519cd["ZvfAt"](downloadContentFromMessage, _0x5e0817[_0x1519cd["kOhXH"](_0x3a5030, _0x1519cd["RPOOp"])] || _0x5e0817["ptvMessage"], _0x3a5030),
    _0x23615c = [];
  for await (const _0x3b1c44 of _0x1b37ba) _0x23615c["push"](_0x3b1c44);
  return Buffer["concat"](_0x23615c);
}
async function generateMix(_0x301dc0) {
  const _0x16cf1c = {
      'XFjgn': function (_0x33930a, _0x4e989c) {
        return _0x33930a(_0x4e989c);
      },
      'akbeE': function (_0x1c3e66, _0x4a8b62, _0x3086d1, _0xbceb6d) {
        return _0x1c3e66(_0x4a8b62, _0x3086d1, _0xbceb6d);
      },
      'egtne': function (_0x144d02, _0xa6de2a) {
        return _0x144d02 === _0xa6de2a;
      },
      'PiXFU': "image",
      'flNVj': "-loop",
      'MijdA': "-vf",
      'HVFyN': "-c:v",
      'GZWkc': "libx264",
      'BVYBG': "-tune",
      'fBwVf': "stillimage",
      'rrORX': "-b:v",
      'nrAfE': "-c:a",
      'Tpukf': "aac",
      'tuloH': "-b:a",
      'vKLzw': "128k",
      'ziJgb': "-pix_fmt",
      'YpHqh': "yuv420p",
      'xWDOF': function (_0x30757f, _0x1bbaa6) {
        return _0x30757f(_0x1bbaa6);
      },
      'QjZWB': "-movflags",
      'uImsT': "+faststart",
      'UcVJO': function (_0x14f2f5, _0x3ee2d) {
        return _0x14f2f5(_0x3ee2d);
      },
      'XRNkp': "-map",
      'rrAyX': "0:v:0",
      'UMQRn': "1:a:0",
      'zhRXM': "copy",
      'vsWHh': function (_0xedfa5f, _0x24500a) {
        return _0xedfa5f <= _0x24500a;
      },
      'dGajr': "original",
      'ZdBEL': "[mixaudio] copy failed, re-encoding:"
    },
    _0x3f789b = path["join"](WORK_DIR, _0x301dc0["code"] + "_output.mp4"),
    _0x26f650 = _0x301dc0["audioInfo"]["duration"] || 60,
    _0x363dd3 = Math["min"](_0x26f650, MAX_DURATION),
    _0x2f9363 = await _0x16cf1c["XFjgn"](getDimensions, _0x301dc0["mediaPath"]),
    {
      w: _0x223fc1,
      h: _0x42aed9,
      label: _0x1cbaee,
      bitrate: _0x2cace4
    } = _0x16cf1c["akbeE"](calculateTargetDimensions, _0x2f9363["width"], _0x2f9363["height"], _0x363dd3);
  if (_0x16cf1c["egtne"](_0x301dc0["mediaInfo"]["type"], _0x16cf1c["PiXFU"])) {
    const _0x4645a3 = "scale=" + _0x223fc1 + ':' + _0x42aed9;
    await _0x16cf1c["XFjgn"](runFfmpeg, ['-y', _0x16cf1c["flNVj"], '1', '-i', _0x301dc0["mediaPath"], '-i', _0x301dc0["audioPath"], _0x16cf1c["MijdA"], _0x4645a3, _0x16cf1c["HVFyN"], _0x16cf1c["GZWkc"], _0x16cf1c["BVYBG"], _0x16cf1c["fBwVf"], _0x16cf1c["rrORX"], _0x16cf1c["XFjgn"](String, _0x2cace4), _0x16cf1c["nrAfE"], _0x16cf1c["Tpukf"], _0x16cf1c["tuloH"], _0x16cf1c["vKLzw"], _0x16cf1c["ziJgb"], _0x16cf1c["YpHqh"], '-t', _0x16cf1c["xWDOF"](String, MAX_DURATION), _0x16cf1c["QjZWB"], _0x16cf1c["uImsT"], _0x3f789b]);
    const _0x2d9938 = fs["statSync"](_0x3f789b)["size"];
    return {
      'outPath': _0x3f789b,
      'label': _0x1cbaee,
      'bitrate': _0x2cace4,
      'size': _0x2d9938,
      'duration': _0x363dd3
    };
  }
  const _0x4ad67b = _0x301dc0["mediaInfo"]["duration"] || _0x26f650,
    _0x2b0735 = Math["min"](_0x4ad67b, _0x26f650, MAX_DURATION);
  try {
    await _0x16cf1c["UcVJO"](runFfmpeg, ['-y', '-i', _0x301dc0["mediaPath"], '-i', _0x301dc0["audioPath"], _0x16cf1c["XRNkp"], _0x16cf1c["rrAyX"], _0x16cf1c["XRNkp"], _0x16cf1c["UMQRn"], _0x16cf1c["HVFyN"], _0x16cf1c["zhRXM"], _0x16cf1c["nrAfE"], _0x16cf1c["Tpukf"], _0x16cf1c["tuloH"], _0x16cf1c["vKLzw"], '-t', _0x16cf1c["XFjgn"](String, MAX_DURATION), _0x16cf1c["QjZWB"], _0x16cf1c["uImsT"], _0x3f789b]);
    const _0x27306f = fs["statSync"](_0x3f789b)["size"];
    if (_0x16cf1c["vsWHh"](_0x27306f, BUDGET_BYTES)) return {
      'outPath': _0x3f789b,
      'label': _0x16cf1c["dGajr"],
      'bitrate': 0x0,
      'size': _0x27306f,
      'duration': _0x2b0735,
      'copied': !![]
    };
  } catch (_0x1dbdf4) {
    console["log"](_0x16cf1c["ZdBEL"], _0x1dbdf4["message"]);
  }
  const _0x433524 = "scale=" + _0x223fc1 + ':' + _0x42aed9;
  await _0x16cf1c["xWDOF"](runFfmpeg, ['-y', '-i', _0x301dc0["mediaPath"], '-i', _0x301dc0["audioPath"], _0x16cf1c["XRNkp"], _0x16cf1c["rrAyX"], _0x16cf1c["XRNkp"], _0x16cf1c["UMQRn"], _0x16cf1c["MijdA"], _0x433524, _0x16cf1c["HVFyN"], _0x16cf1c["GZWkc"], _0x16cf1c["rrORX"], _0x16cf1c["XFjgn"](String, _0x2cace4), _0x16cf1c["nrAfE"], _0x16cf1c["Tpukf"], _0x16cf1c["tuloH"], _0x16cf1c["vKLzw"], _0x16cf1c["ziJgb"], _0x16cf1c["YpHqh"], '-t', _0x16cf1c["xWDOF"](String, MAX_DURATION), _0x16cf1c["QjZWB"], _0x16cf1c["uImsT"], _0x3f789b]);
  const _0x466f84 = fs["statSync"](_0x3f789b)["size"];
  return {
    'outPath': _0x3f789b,
    'label': _0x1cbaee,
    'bitrate': _0x2cace4,
    'size': _0x466f84,
    'duration': _0x2b0735
  };
}
async function finalizeProject(_0x4fb77c, _0x39d319, _0x3c3b24 = ![]) {
  const _0x173dee = {
      'ZJduV': function (_0x4a0160, _0x3dd964) {
        return _0x4a0160(_0x3dd964);
      },
      'Xdllt': "[mixaudio] generate failed:",
      'qTUgo': function (_0x13e594, _0x394205) {
        return _0x13e594(_0x394205);
      },
      'EOhTN': function (_0x8da481, _0x13ca52) {
        return _0x8da481 + _0x13ca52;
      },
      'oWPWw': "video/mp4",
      'vvame': " (lossless)",
      'OuZSn': function (_0x369b73, _0x1c8e0a) {
        return _0x369b73 / _0x1c8e0a;
      },
      'XxRQn': function (_0xc0d6ab, _0x39894d) {
        return _0xc0d6ab / _0x39894d;
      },
      'JljYo': function (_0x22fabd, _0x94462a) {
        return _0x22fabd / _0x94462a;
      },
      'yENAw': function (_0x46faf9, _0x2561a7) {
        return _0x46faf9(_0x2561a7);
      },
      'PYPcb': "[mixaudio] send failed:",
      'azTST': function (_0x30f669, _0x106c18) {
        return _0x30f669(_0x106c18);
      },
      'sKqrc': function (_0x55eeef, _0x5212a8) {
        return _0x55eeef(_0x5212a8);
      },
      'xozWF': function (_0x2c32a3, _0x4cb340) {
        return _0x2c32a3 > _0x4cb340;
      }
    },
    {
      sock: _0x486cf3,
      msg: _0xd97bfc,
      jid: _0x163746,
      react: _0x892fe1,
      reply: _0x3ecb44
    } = _0x4fb77c,
    _0x3226b6 = _0x4fb77c["sender"] || _0x4fb77c["senderJid"] || _0xd97bfc["key"]["participant"] || _0xd97bfc["key"]["remoteJid"];
  await _0x173dee["ZJduV"](_0x3ecb44, _0x3c3b24 ? "\uD83D\uDD04 Retrying *" + _0x39d319["code"] + "*..." : "\uD83C\uDFAC Generating *" + _0x39d319["code"] + "* (max 30s)...");
  let _0x33bb21;
  try {
    _0x33bb21 = await _0x173dee["ZJduV"](generateMix, _0x39d319);
  } catch (_0x2958da) {
    return console["error"](_0x173dee["Xdllt"], _0x2958da["message"]), await _0x173dee["ZJduV"](_0x892fe1, '❌'), _0x173dee["qTUgo"](_0x3ecb44, _0x173dee["EOhTN"]("\u274C Generation failed: " + _0x2958da["message"] + '\x0a\x0a', "_Send `" + (_0x4fb77c["prefix"] || '.') + "mixaudio " + _0x39d319["code"] + "` (no reply) to retry._"));
  }
  let _0x470b14 = ![];
  try {
    await _0x486cf3["sendMessage"](_0x163746, {
      'video': fs["readFileSync"](_0x33bb21["outPath"]),
      'mimetype': _0x173dee["oWPWw"],
      'caption': _0x173dee["EOhTN"](_0x173dee["EOhTN"]("\uD83C\uDFAC *" + _0x39d319["code"] + "* \u2014 " + _0x33bb21["label"] + (_0x33bb21["copied"] ? _0x173dee["vvame"] : " @ " + Math["floor"](_0x173dee["OuZSn"](_0x33bb21["bitrate"], 1000)) + 'k') + '\x0a', "\uD83D\uDCE6 " + _0x173dee["XxRQn"](_0x173dee["JljYo"](_0x33bb21["size"], 1024), 1024)["toFixed"](2) + " MB\n"), "\u23F1\uFE0F " + _0x173dee["yENAw"](formatDur, _0x33bb21["duration"]))
    }, {
      'quoted': _0xd97bfc
    }), _0x470b14 = !![];
  } catch (_0x137c00) {
    console["error"](_0x173dee["PYPcb"], _0x137c00["message"]);
  } finally {
    try {
      fs["unlinkSync"](_0x33bb21["outPath"]);
    } catch {}
  }
  if (!_0x470b14) return await _0x173dee["ZJduV"](_0x892fe1, '❌'), _0x173dee["yENAw"](_0x3ecb44, "\u274C Send failed. Project kept alive. Send `" + (_0x4fb77c["prefix"] || '.') + "mixaudio " + _0x39d319["code"] + "` to retry.");
  _0x173dee["azTST"](cleanupProject, _0x39d319["code"]), await _0x173dee["sKqrc"](_0x892fe1, '✅');
  const _0x57d45d = _0x173dee["sKqrc"](getUserProjects, _0x3226b6);
  if (_0x173dee["xozWF"](_0x57d45d["length"], 0)) return _0x173dee["ZJduV"](_0x3ecb44, _0x173dee["EOhTN"]("\uD83D\uDCCB *Your other projects:*\n", _0x57d45d["map"](_0x53bf8f => "\u2022 *" + _0x53bf8f["code"] + '*')["join"]('\x0a')));
}
module["exports"] = async _0x113101 => {
  const _0x48d545 = {
      'ytdyO': function (_0x26f2ed, _0x3d2eac) {
        return _0x26f2ed === _0x3d2eac;
      },
      'KiXco': "none",
      'Fcslj': function (_0x3bfc77, _0x539daf) {
        return _0x3bfc77 === _0x539daf;
      },
      'ckwwT': function (_0x1a19cf, _0x29846b) {
        return _0x1a19cf == _0x29846b;
      },
      'lfKty': function (_0x5144b3, _0x14f927) {
        return _0x5144b3(_0x14f927);
      },
      'OoElY': function (_0x12452f, _0x4f5d22) {
        return _0x12452f + _0x4f5d22;
      },
      'IoXIi': function (_0x569268, _0x398869) {
        return _0x569268 + _0x398869;
      },
      'NmGsO': function (_0x334193, _0xbb7b73) {
        return _0x334193 + _0xbb7b73;
      },
      'zwLlx': function (_0xc1bdb9, _0x18402d) {
        return _0xc1bdb9 === _0x18402d;
      },
      'LqWKz': function (_0x27eaf0, _0x3edbce) {
        return _0x27eaf0(_0x3edbce);
      },
      'atsOS': function (_0x2dd38c, _0x167688) {
        return _0x2dd38c(_0x167688);
      },
      'zsjhG': " + ",
      'YPECH': "empty",
      'onOeo': function (_0x31aa1e, _0x2ad2c3) {
        return _0x31aa1e !== _0x2ad2c3;
      },
      'zDksj': "\u274C This project belongs to someone else.",
      'SOYiF': function (_0x3ef3f6, _0x47221c, _0x1fe10a, _0x1fd86a) {
        return _0x3ef3f6(_0x47221c, _0x1fe10a, _0x1fd86a);
      },
      'kMUbn': function (_0x583d51, _0x18a28e) {
        return _0x583d51 + _0x18a28e;
      },
      'xMvQT': function (_0x55895d, _0x196695) {
        return _0x55895d + _0x196695;
      },
      'vmzug': "a photo or video",
      'CcWlA': "an audio",
      'gAJwU': function (_0x4049df, _0x39328a) {
        return _0x4049df(_0x39328a);
      },
      'gLLzf': function (_0x3e4811, _0x528ba7) {
        return _0x3e4811(_0x528ba7);
      },
      'OMhTG': function (_0x131e6a, _0x497b12) {
        return _0x131e6a(_0x497b12);
      },
      'flIts': function (_0x3d3213, _0x5df882) {
        return _0x3d3213(_0x5df882);
      },
      'KUdEc': function (_0x174fdf, _0x2b2242) {
        return _0x174fdf(_0x2b2242);
      },
      'GgeoF': function (_0x244218, _0x3fe5ca, _0x303fbd) {
        return _0x244218(_0x3fe5ca, _0x303fbd);
      },
      'jJHAE': "\u274C Failed to download media.",
      'kekqD': function (_0x31db90, _0x79210) {
        return _0x31db90(_0x79210);
      },
      'tYeaw': function (_0x38d316, _0x256756) {
        return _0x38d316(_0x256756);
      },
      'Dxaio': function (_0x1bbe34, _0x343a52) {
        return _0x1bbe34(_0x343a52);
      },
      'aALbJ': function (_0x1d8ce1, _0xad617b) {
        return _0x1d8ce1(_0xad617b);
      },
      'hcJzY': function (_0x415e18, _0x229569) {
        return _0x415e18 === _0x229569;
      },
      'WfFWj': function (_0x587223, _0x59767d) {
        return _0x587223 > _0x59767d;
      },
      'yasgE': function (_0x67c273) {
        return _0x67c273();
      },
      'yMZWA': "\u274C All 99 project slots are in use.",
      'cnyQe': "mp3",
      'CizTS': "jpg",
      'PaNgz': "mp4",
      'HrZZr': function (_0x1ac9dd, _0x441303) {
        return _0x1ac9dd === _0x441303;
      },
      'CgyMk': "audio",
      'yoGta': "media",
      'hsWfH': function (_0x6a124c, _0x486fdf) {
        return _0x6a124c(_0x486fdf);
      },
      'fdslJ': function (_0xb2bde, _0x22c51f) {
        return _0xb2bde === _0x22c51f;
      },
      'RJQHA': function (_0x4cf4cb, _0x37dcbe) {
        return _0x4cf4cb === _0x37dcbe;
      },
      'qSKAH': function (_0x205aa0, _0x31eeb1) {
        return _0x205aa0 !== _0x31eeb1;
      },
      'qzSgX': function (_0x28475d, _0x52cd4e) {
        return _0x28475d(_0x52cd4e);
      },
      'wBIiD': function (_0x1ea229, _0x45656f) {
        return _0x1ea229 > _0x45656f;
      },
      'lZLNK': function (_0x1f9936, _0x167a6c) {
        return _0x1f9936 + _0x167a6c;
      },
      'gQbBy': "\n\n\uD83D\uDCCB *Other projects:*\n",
      'sONob': function (_0x2d2c75, _0x36f64f) {
        return _0x2d2c75(_0x36f64f);
      },
      'fciKm': function (_0x43c5eb, _0x477144) {
        return _0x43c5eb(_0x477144);
      },
      'lcKWl': function (_0x104d30, _0x3783d2) {
        return _0x104d30 + _0x3783d2;
      },
      'TmQPn': function (_0x32b421, _0x247854) {
        return _0x32b421 === _0x247854;
      },
      'xQqFB': "image",
      'lUNmn': "Photo",
      'IJnWW': "Video",
      'atgCX': function (_0x2af05c, _0x7d05dc) {
        return _0x2af05c(_0x7d05dc);
      },
      'ZEnEI': function (_0x303b5c, _0x46e7fb) {
        return _0x303b5c(_0x46e7fb);
      },
      'elcFu': function (_0x1ec36d, _0x4307b9) {
        return _0x1ec36d !== _0x4307b9;
      },
      'tMQIz': function (_0x57a51e, _0x120676) {
        return _0x57a51e(_0x120676);
      },
      'cTdYo': function (_0x5286d8, _0x2adcab) {
        return _0x5286d8(_0x2adcab);
      },
      'tUCYc': function (_0x13e5c9, _0x123ab1) {
        return _0x13e5c9 === _0x123ab1;
      },
      'FykuL': function (_0x4a9cfd, _0x4673c5, _0x4815d9, _0x4dc0bc) {
        return _0x4a9cfd(_0x4673c5, _0x4815d9, _0x4dc0bc);
      },
      'XaqVB': function (_0x270b51, _0x27e187) {
        return _0x270b51(_0x27e187);
      },
      'vTqdN': function (_0x35adeb, _0x21d535) {
        return _0x35adeb > _0x21d535;
      },
      'rhwTN': function (_0x404e1e, _0x4192ff) {
        return _0x404e1e + _0x4192ff;
      },
      'jJgbX': function (_0x2c590d, _0x4d5dae) {
        return _0x2c590d(_0x4d5dae);
      },
      'niXBh': function (_0x455e94, _0x308714) {
        return _0x455e94(_0x308714);
      },
      'giPMP': "[mixaudio]",
      'kmUNt': function (_0x353b59, _0x4c3771) {
        return _0x353b59(_0x4c3771);
      }
    },
    {
      sock: _0x22e86d,
      msg: _0x339c75,
      jid: _0x53f28f,
      args: _0x53ad98,
      quoted: _0x24ea0b,
      reply: _0x45a179,
      react: _0x5161b0,
      prefix: _0xe5bdb3,
      command: _0x16f6ac,
      isSudo: _0x42cfba,
      isOwner: _0x2dff0c
    } = _0x113101,
    _0x56a771 = _0x113101["sender"] || _0x113101["senderJid"] || _0x339c75["key"]["participant"] || _0x339c75["key"]["remoteJid"],
    _0x5c8d72 = _0x48d545["ytdyO"](_0xe5bdb3, _0x48d545["KiXco"]) || _0x48d545["Fcslj"](_0xe5bdb3, '') || _0x48d545["ckwwT"](_0xe5bdb3, null) ? '' : _0xe5bdb3,
    _0x34003e = '' + _0x5c8d72 + _0x16f6ac,
    _0x4fbd79 = (_0x53ad98[0] || '')["toUpperCase"](),
    _0x144657 = /^VG\d{2}$/["test"](_0x4fbd79);
  if (!_0x24ea0b?.["message"] && !_0x144657) {
    const _0x573598 = _0x48d545["lfKty"](getUserProjects, _0x56a771);
    let _0xe6384e = _0x48d545["OoElY"](_0x48d545["IoXIi"](_0x48d545["OoElY"](_0x48d545["NmGsO"](_0x48d545["NmGsO"]("\uD83C\uDFAC *MIX AUDIO*\n\n", "Reply to *audio* or *photo/video* with `" + _0x34003e + "` to start a project.\n"), "_(Output is auto-capped at 30 seconds for fast processing)_\n\n"), "*Workflow:*\n"), "1. Reply to audio \u2192 creates project\n"), "2. Reply to photo/video with `" + _0x34003e + " VGxx` \u2192 generates final video\n\n");
    if (_0x48d545["zwLlx"](_0x573598["length"], 0)) _0xe6384e += "_No active projects._";else {
      _0xe6384e += "\uD83D\uDCCB *Your Active Projects:*\n";
      for (const _0x3b0053 of _0x573598) {
        const _0x4b9b13 = [];
        if (_0x3b0053["audioPath"]) _0x4b9b13["push"]("\uD83C\uDFB5 Audio (" + _0x48d545["LqWKz"](formatDur, _0x3b0053["audioInfo"]["duration"]) + ')');
        if (_0x3b0053["mediaPath"]) _0x4b9b13["push"]("\uD83D\uDDBC\uFE0F " + _0x3b0053["mediaInfo"]["type"] + (_0x3b0053["mediaInfo"]["duration"] ? '\x20(' + _0x48d545["atsOS"](formatDur, _0x3b0053["mediaInfo"]["duration"]) + ')' : ''));
        _0xe6384e += "\u2022 *" + _0x3b0053["code"] + "* \u2192 " + (_0x4b9b13["join"](_0x48d545["zsjhG"]) || _0x48d545["YPECH"]) + '\x0a';
      }
    }
    return _0x48d545["LqWKz"](_0x45a179, _0xe6384e);
  }
  if (!_0x24ea0b?.["message"] && _0x144657) {
    const _0xa99417 = projects["get"](_0x4fbd79);
    if (!_0xa99417) return _0x48d545["LqWKz"](_0x45a179, "\u274C Project *" + _0x4fbd79 + "* not found or expired.");
    if (_0x48d545["onOeo"](_0xa99417["userId"], _0x56a771) && !_0x42cfba && !_0x2dff0c) return _0x48d545["LqWKz"](_0x45a179, _0x48d545["zDksj"]);
    if (_0xa99417["audioPath"] && _0xa99417["mediaPath"]) return _0x48d545["SOYiF"](finalizeProject, _0x113101, _0xa99417, !![]);
    const _0x46a5d4 = [];
    if (_0xa99417["audioPath"]) _0x46a5d4["push"]("\uD83C\uDFB5 Audio (" + _0x48d545["atsOS"](formatDur, _0xa99417["audioInfo"]["duration"]) + ')');
    if (_0xa99417["mediaPath"]) _0x46a5d4["push"]("\uD83D\uDDBC\uFE0F " + _0xa99417["mediaInfo"]["type"] + (_0xa99417["mediaInfo"]["duration"] ? '\x20(' + _0x48d545["atsOS"](formatDur, _0xa99417["mediaInfo"]["duration"]) + ')' : ''));
    return _0x48d545["atsOS"](_0x45a179, _0x48d545["kMUbn"](_0x48d545["xMvQT"]("\uD83D\uDCCB *Project " + _0x4fbd79 + "*\n\n", "Status: " + (_0x46a5d4["join"](_0x48d545["zsjhG"]) || _0x48d545["YPECH"]) + '\x0a\x0a'), "Reply to " + (_0xa99417["audioPath"] ? _0x48d545["vmzug"] : _0x48d545["CcWlA"]) + " with `" + _0x34003e + '\x20' + _0x4fbd79 + "` to complete."));
  }
  if (!_0x24ea0b?.["message"]) return _0x48d545["gAJwU"](_0x45a179, "\u274C Reply to audio, photo, or video.");
  await _0x48d545["gLLzf"](_0x5161b0, '⏳');
  try {
    const _0x5493a1 = _0x48d545["OMhTG"](unwrapMessage, _0x24ea0b["message"]),
      _0x100e9b = _0x48d545["flIts"](detectMediaType, _0x5493a1);
    if (!_0x100e9b) return await _0x48d545["KUdEc"](_0x5161b0, '❌'), _0x48d545["gLLzf"](_0x45a179, "\u274C Reply to *audio*, *image*, or *video*.");
    const _0x4e7ebf = await _0x48d545["GgeoF"](downloadMedia, _0x5493a1, _0x100e9b);
    if (!_0x4e7ebf || !_0x4e7ebf["length"]) return await _0x48d545["lfKty"](_0x5161b0, '❌'), _0x48d545["OMhTG"](_0x45a179, _0x48d545["jJHAE"]);
    let _0x36acd5 = null;
    if (_0x144657) {
      _0x36acd5 = projects["get"](_0x4fbd79);
      if (!_0x36acd5) return await _0x48d545["kekqD"](_0x5161b0, '❌'), _0x48d545["tYeaw"](_0x45a179, "\u274C Project *" + _0x4fbd79 + "* not found.");
      if (_0x48d545["onOeo"](_0x36acd5["userId"], _0x56a771) && !_0x42cfba && !_0x2dff0c) return await _0x48d545["Dxaio"](_0x5161b0, '❌'), _0x48d545["KUdEc"](_0x45a179, _0x48d545["zDksj"]);
    } else {
      const _0x51a58c = _0x48d545["aALbJ"](getUserProjects, _0x56a771)["filter"](_0x4f6d49 => _0x100e9b === "audio" ? !_0x4f6d49["audioPath"] : !_0x4f6d49["mediaPath"]);
      if (_0x48d545["hcJzY"](_0x51a58c["length"], 1)) _0x36acd5 = _0x51a58c[0];else {
        if (_0x48d545["WfFWj"](_0x51a58c["length"], 1)) {
          await _0x48d545["Dxaio"](_0x5161b0, '❌');
          const _0x35d677 = _0x51a58c["map"](_0x387840 => "\u2022 *" + _0x387840["code"] + "* \u2192 " + (_0x387840["audioPath"] ? "\uD83C\uDFB5 audio, needs " + (_0x100e9b === "audio" ? "photo/video" : "photo/video") : "\uD83D\uDDBC\uFE0F media, needs audio"))["join"]('\x0a');
          return _0x48d545["OMhTG"](_0x45a179, "\uD83C\uDFAC *Which project?*\n\nReply with `" + _0x34003e + " VGxx`\n\n" + _0x35d677);
        }
      }
    }
    if (!_0x36acd5) {
      const _0x25fc7b = _0x48d545["yasgE"](allocateCode);
      if (!_0x25fc7b) return await _0x48d545["flIts"](_0x5161b0, '❌'), _0x48d545["kekqD"](_0x45a179, _0x48d545["yMZWA"]);
      const _0x1a276c = {
          'audio': _0x48d545["cnyQe"],
          'image': _0x48d545["CizTS"],
          'video': _0x48d545["PaNgz"]
        }[_0x100e9b],
        _0x465845 = _0x48d545["HrZZr"](_0x100e9b, _0x48d545["CgyMk"]) ? _0x48d545["CgyMk"] : _0x48d545["yoGta"],
        _0x8e03fe = path["join"](WORK_DIR, _0x25fc7b + '_' + _0x465845 + '.' + _0x1a276c);
      fs["writeFileSync"](_0x8e03fe, _0x4e7ebf);
      let _0x58d7ab = null;
      try {
        _0x58d7ab = await _0x48d545["hsWfH"](getDuration, _0x8e03fe);
      } catch {}
      _0x36acd5 = {
        'code': _0x25fc7b,
        'userId': _0x56a771,
        'audioPath': _0x48d545["fdslJ"](_0x100e9b, _0x48d545["CgyMk"]) ? _0x8e03fe : null,
        'audioInfo': _0x48d545["RJQHA"](_0x100e9b, _0x48d545["CgyMk"]) ? {
          'duration': _0x58d7ab
        } : null,
        'mediaPath': _0x48d545["onOeo"](_0x100e9b, _0x48d545["CgyMk"]) ? _0x8e03fe : null,
        'mediaInfo': _0x48d545["qSKAH"](_0x100e9b, _0x48d545["CgyMk"]) ? {
          'type': _0x100e9b,
          'duration': _0x58d7ab
        } : null,
        'createdAt': Date["now"](),
        'updatedAt': Date["now"]()
      }, projects["set"](_0x25fc7b, _0x36acd5), await _0x48d545["hsWfH"](_0x5161b0, '✅');
      const _0x55f9c8 = _0x48d545["qzSgX"](getUserProjects, _0x56a771)["filter"](_0x4e323f => _0x4e323f["code"] !== _0x25fc7b),
        _0xa823ca = _0x48d545["wBIiD"](_0x55f9c8["length"], 0) ? _0x48d545["lZLNK"](_0x48d545["gQbBy"], _0x55f9c8["map"](_0x2ce10a => "\u2022 *" + _0x2ce10a["code"] + '*')["join"]('\x0a')) : '';
      return _0x48d545["RJQHA"](_0x100e9b, _0x48d545["CgyMk"]) ? _0x48d545["kekqD"](_0x45a179, _0x48d545["lZLNK"]("\u2705 *Project " + _0x25fc7b + "* \u2014 Audio saved (" + _0x48d545["sONob"](formatDur, _0x58d7ab) + ")\n\n", "Reply to a *photo* or *video* with `" + _0x34003e + '\x20' + _0x25fc7b + "` to complete." + _0xa823ca)) : _0x48d545["fciKm"](_0x45a179, _0x48d545["lcKWl"]("\u2705 *Project " + _0x25fc7b + "* \u2014 " + (_0x48d545["TmQPn"](_0x100e9b, _0x48d545["xQqFB"]) ? _0x48d545["lUNmn"] : _0x48d545["IJnWW"]) + " saved" + (_0x58d7ab ? '\x20(' + _0x48d545["atgCX"](formatDur, _0x58d7ab) + ')' : '') + '\x0a\x0a', "Reply to an *audio* with `" + _0x34003e + '\x20' + _0x25fc7b + "` to complete." + _0xa823ca));
    }
    if (_0x48d545["HrZZr"](_0x100e9b, _0x48d545["CgyMk"]) && _0x36acd5["audioPath"]) return await _0x48d545["qzSgX"](_0x5161b0, '❌'), _0x48d545["ZEnEI"](_0x45a179, "\u274C Project *" + _0x36acd5["code"] + "* already has audio.");
    if (_0x48d545["elcFu"](_0x100e9b, _0x48d545["CgyMk"]) && _0x36acd5["mediaPath"]) return await _0x48d545["tMQIz"](_0x5161b0, '❌'), _0x48d545["cTdYo"](_0x45a179, "\u274C Project *" + _0x36acd5["code"] + "* already has media.");
    const _0x56431c = {
        'audio': _0x48d545["cnyQe"],
        'image': _0x48d545["CizTS"],
        'video': _0x48d545["PaNgz"]
      }[_0x100e9b],
      _0x1a0cf0 = _0x48d545["tUCYc"](_0x100e9b, _0x48d545["CgyMk"]) ? _0x48d545["CgyMk"] : _0x48d545["yoGta"],
      _0x4b6ad3 = path["join"](WORK_DIR, _0x36acd5["code"] + '_' + _0x1a0cf0 + '.' + _0x56431c);
    fs["writeFileSync"](_0x4b6ad3, _0x4e7ebf);
    let _0x43fc15 = null;
    try {
      _0x43fc15 = await _0x48d545["gLLzf"](getDuration, _0x4b6ad3);
    } catch {}
    _0x48d545["tUCYc"](_0x100e9b, _0x48d545["CgyMk"]) ? (_0x36acd5["audioPath"] = _0x4b6ad3, _0x36acd5["audioInfo"] = {
      'duration': _0x43fc15
    }) : (_0x36acd5["mediaPath"] = _0x4b6ad3, _0x36acd5["mediaInfo"] = {
      'type': _0x100e9b,
      'duration': _0x43fc15
    });
    _0x36acd5["updatedAt"] = Date["now"]();
    if (_0x36acd5["audioPath"] && _0x36acd5["mediaPath"]) return _0x48d545["FykuL"](finalizeProject, _0x113101, _0x36acd5, ![]);
    await _0x48d545["gLLzf"](_0x5161b0, '✅');
    const _0x5ac977 = _0x48d545["XaqVB"](getUserProjects, _0x56a771)["filter"](_0x43012c => _0x43012c["code"] !== _0x36acd5["code"]),
      _0x148b8d = _0x48d545["vTqdN"](_0x5ac977["length"], 0) ? _0x48d545["rhwTN"](_0x48d545["gQbBy"], _0x5ac977["map"](_0x3052af => "\u2022 *" + _0x3052af["code"] + '*')["join"]('\x0a')) : '';
    if (!_0x36acd5["mediaPath"]) return _0x48d545["jJgbX"](_0x45a179, "\u2705 Audio added to *" + _0x36acd5["code"] + "*.\n\nReply to a *photo* or *video* with `" + _0x34003e + '\x20' + _0x36acd5["code"] + "` to complete." + _0x148b8d);
    return _0x48d545["niXBh"](_0x45a179, "\u2705 Media added to *" + _0x36acd5["code"] + "*.\n\nReply to an *audio* with `" + _0x34003e + '\x20' + _0x36acd5["code"] + "` to complete." + _0x148b8d);
  } catch (_0x58a0fc) {
    return console["error"](_0x48d545["giPMP"], _0x58a0fc["message"]), await _0x48d545["niXBh"](_0x5161b0, '❌'), _0x48d545["kmUNt"](_0x45a179, "\u274C Error: " + _0x58a0fc["message"]);
  }
};
