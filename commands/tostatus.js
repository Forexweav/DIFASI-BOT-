'use strict';

const fs = require('fs'),
  path = require("path"),
  {
    spawn,
    exec
  } = require("child_process"),
  {
    tmpdir
  } = require('os'),
  sharp = require("sharp"),
  pino = require("pino"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  {
    getAllContacts
  } = require("../lib/contactsDatabase"),
  STATUS_JID = "status@broadcast",
  DEFAULT_CAPTION = "_\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 is on Fire \uD83D\uDD25_",
  MAX_TEXT_LENGTH = 650,
  MAX_CAPTION_LENGTH = 1000,
  MAX_AUDIO_BYTES = 16777216,
  MAX_VIDEO_FPS = 60,
  MAX_VIDEO_SEC = 29.8,
  silentLogger = pino({
    'level': "silent"
  });
function mediaSourceFor(_0x4faecc, _0x2c5b4c, _0x760cf3) {
  if (!_0x2c5b4c?.["message"]) return null;
  if (_0x2c5b4c["synthetic"]) return {
    'key': _0x4faecc["key"],
    'message': _0x4faecc["message"]
  };
  return {
    'key': {
      'remoteJid': _0x2c5b4c["sender"] || _0x760cf3,
      'id': _0x2c5b4c["stanzaId"],
      'fromMe': ![]
    },
    'message': _0x2c5b4c["message"]
  };
}
async function downloadBuffer(_0x589816, _0x5970af, _0x463184) {
  const _0x45a819 = {
      'cXsRM': function (_0xaa987d, _0xf89df1, _0x80a7be, _0x2489e5) {
        return _0xaa987d(_0xf89df1, _0x80a7be, _0x2489e5);
      },
      'RsjjU': "No media source",
      'clVGv': function (_0x503c15, _0x5650df, _0x40fb1c, _0x49dbed, _0x4cb403) {
        return _0x503c15(_0x5650df, _0x40fb1c, _0x49dbed, _0x4cb403);
      },
      'nnnFH': "buffer"
    },
    _0x56598f = _0x45a819["cXsRM"](mediaSourceFor, _0x589816, _0x5970af, _0x463184);
  if (!_0x56598f) throw new Error(_0x45a819["RsjjU"]);
  return await _0x45a819["clVGv"](downloadMediaMessage, _0x56598f, _0x45a819["nnnFH"], {}, {
    'logger': silentLogger
  });
}
async function processVideo(_0x214bb7) {
  const _0x54df17 = {
      'GyHZp': "data",
      'xddCq': "error",
      'Nqngv': "close",
      'ZoUTu': function (_0x1774e6) {
        return _0x1774e6();
      },
      'pdXnw': function (_0x38706d) {
        return _0x38706d();
      },
      'OEJha': "-err_detect",
      'WvlgI': "ignore_err",
      'zYEhD': "-fflags",
      'NSBEM': "+discardcorrupt",
      'tjuTO': "-ec",
      'nhdYH': "favor_inter",
      'hSqet': "-max_error_rate",
      'zBUnC': "1.0",
      'dIYDp': "-analyzeduration",
      'JpeWT': "100M",
      'iJZVa': "-probesize",
      'IuETA': "-vf",
      'TdnIV': function (_0x208c72, _0x4efd8d) {
        return _0x208c72(_0x4efd8d);
      },
      'kZwTV': "-c:v",
      'TBqVC': "libx264",
      'MZnhc': "-profile:v",
      'sSUaX': "main",
      'zpYQi': "-level",
      'OGxcq': "4.2",
      'zRSmP': "-pix_fmt",
      'XpfKZ': "yuv420p",
      'Zkrxe': "-crf",
      'OutQT': "-maxrate",
      'HMffW': "2500k",
      'oVEKs': "-bufsize",
      'kFDKl': "5000k",
      'lumae': "-preset",
      'NGhmp': "veryfast",
      'zvuUZ': "-movflags",
      'wNMTB': "+faststart",
      'XKuGJ': "-c:a",
      'uJppQ': "aac",
      'Eaaid': "-b:a",
      'zDncN': "128k",
      'IQtwq': "-ac",
      'PKTIe': function (_0x345869, _0x4311bb, _0xcaa4a1) {
        return _0x345869(_0x4311bb, _0xcaa4a1);
      },
      'RgvmJ': "ffmpeg",
      'HexvZ': function (_0x3acffc, _0x98de45) {
        return _0x3acffc + _0x98de45;
      },
      'EOYgg': "ffmpeg produced no output: ",
      'oVsiI': function (_0xa81bdd, _0x3ac9c0) {
        return _0xa81bdd < _0x3ac9c0;
      },
      'KtBjC': "ffmpeg output empty"
    },
    _0x2fe8f8 = Date["now"](),
    _0x313a3e = path["join"](_0x54df17["ZoUTu"](tmpdir), "vg_ts_in_" + _0x2fe8f8 + ".bin"),
    _0x407088 = path["join"](_0x54df17["pdXnw"](tmpdir), "vg_ts_out_" + _0x2fe8f8 + ".mp4");
  try {
    fs["writeFileSync"](_0x313a3e, _0x214bb7);
    const _0x596039 = "scale=1080:1920:force_original_aspect_ratio=decrease:force_divisible_by=2,fps=60",
      _0x5b5fb9 = ['-y', '-v', _0x54df17["xddCq"], _0x54df17["OEJha"], _0x54df17["WvlgI"], _0x54df17["zYEhD"], _0x54df17["NSBEM"], _0x54df17["tjuTO"], _0x54df17["nhdYH"], _0x54df17["hSqet"], _0x54df17["zBUnC"], _0x54df17["dIYDp"], _0x54df17["JpeWT"], _0x54df17["iJZVa"], _0x54df17["JpeWT"], '-i', _0x313a3e, _0x54df17["IuETA"], _0x596039, '-t', _0x54df17["TdnIV"](String, MAX_VIDEO_SEC), _0x54df17["kZwTV"], _0x54df17["TBqVC"], _0x54df17["MZnhc"], _0x54df17["sSUaX"], _0x54df17["zpYQi"], _0x54df17["OGxcq"], _0x54df17["zRSmP"], _0x54df17["XpfKZ"], _0x54df17["Zkrxe"], '26', _0x54df17["OutQT"], _0x54df17["HMffW"], _0x54df17["oVEKs"], _0x54df17["kFDKl"], _0x54df17["lumae"], _0x54df17["NGhmp"], _0x54df17["zvuUZ"], _0x54df17["wNMTB"], _0x54df17["XKuGJ"], _0x54df17["uJppQ"], _0x54df17["Eaaid"], _0x54df17["zDncN"], _0x54df17["IQtwq"], '2', _0x407088],
      _0x3fbe22 = _0x54df17["PKTIe"](spawn, _0x54df17["RgvmJ"], _0x5b5fb9),
      _0x16002c = [];
    await new Promise(_0x471285 => {
      _0x3fbe22["stderr"]['on'](_0x54df17["GyHZp"], _0x4ef976 => _0x16002c["push"](_0x4ef976)), _0x3fbe22['on'](_0x54df17["xddCq"], () => _0x471285()), _0x3fbe22['on'](_0x54df17["Nqngv"], () => _0x471285());
    });
    if (!fs["existsSync"](_0x407088)) throw new Error(_0x54df17["HexvZ"](_0x54df17["EOYgg"], Buffer["concat"](_0x16002c)["toString"]()["slice"](0, 200)));
    const _0x44e033 = fs["readFileSync"](_0x407088);
    if (!_0x44e033 || _0x54df17["oVsiI"](_0x44e033["length"], 1024)) throw new Error(_0x54df17["KtBjC"]);
    return _0x44e033;
  } finally {
    try {
      fs["unlinkSync"](_0x313a3e);
    } catch (_0x31c93b) {}
    try {
      fs["unlinkSync"](_0x407088);
    } catch (_0x3efb0b) {}
  }
}
function probeIsOpus(_0x1b8796) {
  const _0x16da65 = {
    'IdaiU': function (_0x45e3f4, _0xa684e8) {
      return _0x45e3f4(_0xa684e8);
    },
    'QTgeL': function (_0x14b09c, _0x5a35d2, _0x574293) {
      return _0x14b09c(_0x5a35d2, _0x574293);
    },
    'NunIF': "ffprobe",
    'gXSGa': "quiet",
    'xFJju': "-print_format",
    'YlpFT': "json",
    'HNgqN': "-show_streams",
    'QsUsD': "pipe:0",
    'WYdFI': "data",
    'ftYOk': "error",
    'zCjGT': "close"
  };
  return new Promise(_0x199475 => {
    const _0x4e7e5b = _0x16da65["QTgeL"](spawn, _0x16da65["NunIF"], ['-v', _0x16da65["gXSGa"], _0x16da65["xFJju"], _0x16da65["YlpFT"], _0x16da65["HNgqN"], _0x16da65["QsUsD"]]),
      _0xdcf0ac = [];
    _0x4e7e5b["stdout"]['on'](_0x16da65["WYdFI"], _0x5c149f => _0xdcf0ac["push"](_0x5c149f)), _0x4e7e5b['on'](_0x16da65["ftYOk"], () => _0x199475(![])), _0x4e7e5b['on'](_0x16da65["zCjGT"], () => {
      try {
        const _0x832d9b = JSON["parse"](Buffer["concat"](_0xdcf0ac)["toString"]());
        _0x16da65["IdaiU"](_0x199475, (_0x832d9b["streams"] || [])["some"](_0x51ee32 => _0x51ee32["codec_name"] === "opus" && _0x51ee32["codec_type"] === "audio"));
      } catch {
        _0x16da65["IdaiU"](_0x199475, ![]);
      }
    }), _0x4e7e5b["stdin"]["write"](_0x1b8796), _0x4e7e5b["stdin"]["end"]();
  });
}
function toOpus(_0xde2807) {
  const _0x37c302 = {
    'GObAh': function (_0x58d9ae, _0x19b851) {
      return _0x58d9ae === _0x19b851;
    },
    'CuEjw': function (_0x5e830f, _0x4c349d) {
      return _0x5e830f > _0x4c349d;
    },
    'OXArV': function (_0x8aaf30, _0x1879c3) {
      return _0x8aaf30(_0x1879c3);
    },
    'rYear': function (_0x541f65, _0x1e7288) {
      return _0x541f65(_0x1e7288);
    },
    'tOvtX': function (_0xaaff4b, _0x56bd08, _0x166769) {
      return _0xaaff4b(_0x56bd08, _0x166769);
    },
    'EbUzv': "ffmpeg",
    'rVgwe': "error",
    'aesxV': "pipe:0",
    'czmln': "-map",
    'DacWH': "0:a:0",
    'UjoIy': "-map_metadata",
    'olncR': "-c:a",
    'fRFyT': "libopus",
    'vovsb': "-ar",
    'kKphW': "48000",
    'kIUQB': "-ac",
    'eueLx': "-b:a",
    'Chtko': "64k",
    'OqMrz': "-vbr",
    'nIgCR': "-compression_level",
    'jYnRI': "ogg",
    'YkFlM': "pipe:1",
    'WAHFK': "data",
    'BBAph': "close"
  };
  return new Promise((_0x2b524c, _0x411311) => {
    const _0x55f1e4 = _0x37c302["tOvtX"](spawn, _0x37c302["EbUzv"], ['-v', _0x37c302["rVgwe"], '-i', _0x37c302["aesxV"], _0x37c302["czmln"], _0x37c302["DacWH"], _0x37c302["UjoIy"], '-1', _0x37c302["olncR"], _0x37c302["fRFyT"], _0x37c302["vovsb"], _0x37c302["kKphW"], _0x37c302["kIUQB"], '1', _0x37c302["eueLx"], _0x37c302["Chtko"], _0x37c302["OqMrz"], 'on', _0x37c302["nIgCR"], '10', '-f', _0x37c302["jYnRI"], _0x37c302["YkFlM"]]),
      _0x596178 = [],
      _0x487689 = [];
    _0x55f1e4["stdout"]['on'](_0x37c302["WAHFK"], _0x2ee5eb => _0x596178["push"](_0x2ee5eb)), _0x55f1e4["stderr"]['on'](_0x37c302["WAHFK"], _0x3fac4b => _0x487689["push"](_0x3fac4b)), _0x55f1e4["stdin"]['on'](_0x37c302["rVgwe"], () => {}), _0x55f1e4['on'](_0x37c302["rVgwe"], _0x4eac94 => _0x411311(new Error("ffmpeg spawn: " + _0x4eac94["message"]))), _0x55f1e4['on'](_0x37c302["BBAph"], _0x3ee479 => {
      const _0x523c37 = Buffer["concat"](_0x596178);
      if (_0x37c302["GObAh"](_0x3ee479, 0) && _0x37c302["CuEjw"](_0x523c37["length"], 0)) return _0x37c302["OXArV"](_0x2b524c, _0x523c37);
      _0x37c302["rYear"](_0x411311, new Error("ffmpeg exit " + _0x3ee479 + ':\x20' + Buffer["concat"](_0x487689)["toString"]()["slice"](0, 200)));
    }), _0x55f1e4["stdin"]["write"](_0xde2807), _0x55f1e4["stdin"]["end"]();
  });
}
async function safeToOpus(_0x342ffa) {
  const _0x1cd2d9 = {
    'FSjfe': function (_0x528906, _0x85d318) {
      return _0x528906(_0x85d318);
    },
    'GqyaI': function (_0xafe6df, _0xa3aab7) {
      return _0xafe6df(_0xa3aab7);
    }
  };
  if (await _0x1cd2d9["FSjfe"](probeIsOpus, _0x342ffa)) return _0x342ffa;
  return await _0x1cd2d9["GqyaI"](toOpus, _0x342ffa);
}
async function stickerToImage(_0xccac03) {
  const _0x293e35 = {
    'MAlIF': function (_0x407b93, _0x5eced7) {
      return _0x407b93(_0x5eced7);
    },
    'wQUci': "contain"
  };
  return await _0x293e35["MAlIF"](sharp, _0xccac03)["resize"](512, 512, {
    'fit': _0x293e35["wQUci"],
    'background': {
      'r': 0x0,
      'g': 0x0,
      'b': 0x0,
      'alpha': 0x0
    }
  })["jpeg"]({
    'quality': 0x5a
  })["toBuffer"]();
}
async function stickerToVideo(_0x49c9db) {
  const _0x23f535 = {
      'HuBsR': function (_0x2a32f2, _0x433a7c, _0xc10050) {
        return _0x2a32f2(_0x433a7c, _0xc10050);
      },
      'VDbRy': function (_0x372532, _0x5d29c4) {
        return _0x372532 + _0x5d29c4;
      },
      'GJjIr': function (_0x5ce0a3) {
        return _0x5ce0a3();
      },
      'bPEUc': function (_0x7d6581) {
        return _0x7d6581();
      },
      'kuvAr': function (_0x1d9715, _0x420073, _0x8d782c) {
        return _0x1d9715(_0x420073, _0x8d782c);
      },
      'tObra': function (_0x1ea516, _0x342a48) {
        return _0x1ea516 / _0x342a48;
      },
      'YjlCe': function (_0x2e347e, _0x5497d3) {
        return _0x2e347e < _0x5497d3;
      },
      'GeFAI': function (_0x4e8e07, _0x15455e, _0x24ec86) {
        return _0x4e8e07(_0x15455e, _0x24ec86);
      },
      'OGYVj': "contain",
      'IDnIp': function (_0x4c9328, _0x191e59) {
        return _0x4c9328(_0x191e59);
      },
      'FBELo': function (_0x197aa7, _0x192285) {
        return _0x197aa7 === _0x192285;
      },
      'tDaPs': "Sticker video is empty"
    },
    _0x10e878 = Date["now"](),
    _0x5d18f9 = path["join"](_0x23f535["GJjIr"](tmpdir), "vg_ts_stk_" + _0x10e878 + ".webp"),
    _0x2e27f0 = path["join"](_0x23f535["bPEUc"](tmpdir), "vg_ts_frm_" + _0x10e878),
    _0x203419 = path["join"](_0x23f535["bPEUc"](tmpdir), "vg_ts_stk_" + _0x10e878 + ".mp4");
  try {
    fs["writeFileSync"](_0x5d18f9, _0x49c9db), fs["mkdirSync"](_0x2e27f0, {
      'recursive': !![]
    });
    const _0x3e7bce = await _0x23f535["kuvAr"](sharp, _0x5d18f9, {
        'animated': !![]
      })["metadata"](),
      _0x2bfca1 = _0x3e7bce["pages"] || 1,
      _0x4632ab = Math["max"](1, Math["round"](_0x23f535["tObra"](1000, _0x3e7bce["delay"]?.[0] || 100)));
    for (let _0x2f56d3 = 0; _0x23f535["YjlCe"](_0x2f56d3, _0x2bfca1); _0x2f56d3++) {
      await _0x23f535["GeFAI"](sharp, _0x5d18f9, {
        'animated': ![],
        'page': _0x2f56d3
      })["resize"](512, 512, {
        'fit': _0x23f535["OGYVj"],
        'background': {
          'r': 0x0,
          'g': 0x0,
          'b': 0x0,
          'alpha': 0x0
        }
      })["jpeg"]({
        'quality': 0x5a
      })["toFile"](path["join"](_0x2e27f0, "frame_" + _0x23f535["IDnIp"](String, _0x2f56d3)["padStart"](4, '0') + ".jpg"));
    }
    await new Promise((_0x978ea8, _0x5a6997) => {
      _0x23f535["HuBsR"](exec, _0x23f535["VDbRy"](_0x23f535["VDbRy"]("ffmpeg -y -framerate " + _0x4632ab + " -i \"" + _0x2e27f0 + "/frame_%04d.jpg\" ", "-c:v libx264 -pix_fmt yuv420p -profile:v baseline -level 3.0 "), "-preset fast -crf 23 -movflags +faststart \"" + _0x203419 + '\x22'), _0x1b4375 => _0x1b4375 ? _0x5a6997(new Error("Sticker MP4 assembly failed: " + _0x1b4375["message"])) : _0x978ea8());
    });
    const _0x3f377e = fs["readFileSync"](_0x203419);
    if (!_0x3f377e || _0x23f535["FBELo"](_0x3f377e["length"], 0)) throw new Error(_0x23f535["tDaPs"]);
    return _0x3f377e;
  } finally {
    try {
      fs["unlinkSync"](_0x5d18f9);
    } catch (_0x56ab60) {}
    try {
      fs["unlinkSync"](_0x203419);
    } catch (_0x11d27a) {}
    try {
      fs["existsSync"](_0x2e27f0) && (fs["readdirSync"](_0x2e27f0)["forEach"](_0x484103 => {
        try {
          fs["unlinkSync"](path["join"](_0x2e27f0, _0x484103));
        } catch (_0x4d5a8d) {}
      }), fs["rmdirSync"](_0x2e27f0));
    } catch (_0x525ffc) {}
  }
}
function buildStatusJids(_0x1cad0f) {
  const _0x5c45c9 = {
      'lCEsJ': function (_0x5d7ce6) {
        return _0x5d7ce6();
      }
    },
    _0x43da4a = _0x5c45c9["lCEsJ"](getAllContacts) || [];
  let _0x54acbb = _0x43da4a["map"](_0x17562a => _0x17562a["jid"])["filter"](_0x428bb7 => typeof _0x428bb7 === "string" && /^\d+@s\.whatsapp\.net$/["test"](_0x428bb7));
  const _0x492506 = _0x1cad0f["user"]?.['id']?.["replace"](/:.*@/, '@') || _0x1cad0f["user"]?.['id'];
  if (_0x492506) _0x54acbb = _0x54acbb["filter"](_0x26d7b2 => _0x26d7b2 !== _0x492506);
  return _0x54acbb;
}
module["exports"] = async _0x53c3cf => {
  const _0x4f9a04 = {
      'kwtek': function (_0x3b164c, _0x454c7c) {
        return _0x3b164c(_0x454c7c);
      },
      'DYPbb': "\u274C Only sudo/owner can use this command!",
      'FErTD': function (_0xbc6c6f, _0x267203) {
        return _0xbc6c6f > _0x267203;
      },
      'FhgHd': function (_0x18e05d, _0x24b272) {
        return _0x18e05d && _0x24b272;
      },
      'kVmbu': function (_0x267b41, _0x1b1c42) {
        return _0x267b41 + _0x1b1c42;
      },
      'GTBXT': function (_0x3e063e, _0x32034d) {
        return _0x3e063e + _0x32034d;
      },
      'GpYFk': function (_0x369b3d, _0xa5d02b) {
        return _0x369b3d + _0xa5d02b;
      },
      'RHEqI': function (_0xf74efa, _0x43ec30) {
        return _0xf74efa + _0x43ec30;
      },
      'SMhwA': function (_0x20d916, _0x31f8ae) {
        return _0x20d916 === _0x31f8ae;
      },
      'FBioj': function (_0x245007, _0x38a378) {
        return _0x245007(_0x38a378);
      },
      'DuYeb': "\u274C No contacts synced yet. The bot will collect them over time.",
      'GLRbq': function (_0x53c87f, _0x50ffa9) {
        return _0x53c87f(_0x50ffa9);
      },
      'UdOBc': "\u23F3 Posting to status...",
      'iHmPF': function (_0x578982, _0x43212f) {
        return _0x578982 || _0x43212f;
      },
      'VTHuV': function (_0x2a7d6c, _0x1309f9) {
        return _0x2a7d6c === _0x1309f9;
      },
      'npqtc': "stickerMessage",
      'fZVcl': function (_0x2838de, _0x2546ff, _0xa47c3f, _0x2476f3) {
        return _0x2838de(_0x2546ff, _0xa47c3f, _0x2476f3);
      },
      'vsfnk': function (_0x51ebc3, _0x578298) {
        return _0x51ebc3 || _0x578298;
      },
      'gkGuM': function (_0x5ba665, _0x534fff) {
        return _0x5ba665(_0x534fff);
      },
      'yxPWe': function (_0x5ebc96, _0x2d242a) {
        return _0x5ebc96(_0x2d242a);
      },
      'ksNmc': "\u2705 Sticker converted to image & posted!",
      'EOcNN': function (_0x2cdd72, _0x2a6f6c) {
        return _0x2cdd72(_0x2a6f6c);
      },
      'dujlq': "video/mp4",
      'dUqkm': "\u2705 Animated sticker converted to video & posted!",
      'efujx': function (_0x3e0af2, _0xf215ec, _0x35b539, _0x520e01) {
        return _0x3e0af2(_0xf215ec, _0x35b539, _0x520e01);
      },
      'DDtjF': "\u2705 Image status posted!",
      'QfHqn': function (_0x1a1a17, _0x2860f8) {
        return _0x1a1a17(_0x2860f8);
      },
      'GdUJb': "[TOSTATUS] Video processing failed:",
      'ysKuY': function (_0x57eb65, _0x173021) {
        return _0x57eb65(_0x173021);
      },
      'GHfgP': function (_0x476a68, _0x44cdfb) {
        return _0x476a68 + _0x44cdfb;
      },
      'faefi': "\u274C Video processing failed.\n",
      'uxWRk': "_Ensure ffmpeg with libx264 is installed._\n",
      'pmSbl': "\u2705 Video status posted!",
      'YHaoB': function (_0x2cf881, _0x3147ba) {
        return _0x2cf881 > _0x3147ba;
      },
      'pAMhH': function (_0x355cf0, _0x36b4cd) {
        return _0x355cf0(_0x36b4cd);
      },
      'MQQiW': function (_0x523ab1, _0x4ca687) {
        return _0x523ab1 / _0x4ca687;
      },
      'RpAEX': function (_0x4772db, _0xcf275a) {
        return _0x4772db / _0xcf275a;
      },
      'Rymtd': function (_0x4f624d, _0x2bd9b2) {
        return _0x4f624d / _0x2bd9b2;
      },
      'Pyeyy': "[TOSTATUS] Audio conversion failed:",
      'mJFLh': function (_0x47f121, _0x33b08e) {
        return _0x47f121 + _0x33b08e;
      },
      'qKonz': "\u274C Audio conversion failed.\n",
      'vAMqE': "_Ensure ffmpeg is installed with libopus support._\n",
      'DVzxs': function (_0x192ea0, _0x4991a4) {
        return _0x192ea0 === _0x4991a4;
      },
      'alOHl': "\u274C Encoded audio buffer is empty \u2014 source may be silent or corrupt.",
      'geEzA': "audio/ogg; codecs=opus",
      'hsSVJ': "\u2705 Voice status posted!",
      'ahgHQ': "conversation",
      'VQZfP': function (_0x310316, _0x538ea5) {
        return _0x310316 === _0x538ea5;
      },
      'vBfyh': "extendedTextMessage",
      'QedOr': function (_0x2082fc, _0x410624) {
        return _0x2082fc(_0x410624);
      },
      'zVojQ': "\u274C Quoted text is empty and no caption was provided.",
      'QQYHl': function (_0x1d9b8f, _0x2b6125) {
        return _0x1d9b8f || _0x2b6125;
      },
      'oqEaU': "application/octet-stream",
      'crBct': "status",
      'TptTx': "\u2705 Media posted as document status.",
      'DyndJ': function (_0x57f29b, _0x4e910b) {
        return _0x57f29b(_0x4e910b);
      },
      'XpqOj': "\u274C Unsupported media type for status.",
      'GyFCP': "tostatus error:",
      'fxdtp': function (_0x55ebe6, _0x3fb8ab) {
        return _0x55ebe6(_0x3fb8ab);
      },
      'UsPvG': function (_0x3f67e3, _0x57eecb) {
        return _0x3f67e3 + _0x57eecb;
      },
      'yfrws': "\u274C Failed to post status: "
    },
    {
      reply: _0x11a796,
      sock: _0x2ec2f7,
      msg: _0x19d639,
      jid: _0x3c3841,
      quoted: _0x271a86,
      args: _0x5e92bd,
      isSudo: _0x1f8ce3,
      prefix: _0x49fa2d,
      command: _0x187355
    } = _0x53c3cf;
  if (!_0x1f8ce3) return _0x4f9a04["kwtek"](_0x11a796, _0x4f9a04["DYPbb"]);
  const _0x490d8e = _0x5e92bd["join"]('\x20')["trim"](),
    _0x450602 = _0x271a86?.["message"] || null,
    _0x576794 = !!_0x271a86?.["synthetic"],
    _0x5ab9d1 = !!_0x450602 && _0x4f9a04["FErTD"](Object["keys"](_0x450602)["length"], 0);
  if (_0x4f9a04["FhgHd"](!_0x490d8e, !_0x5ab9d1)) return _0x4f9a04["kwtek"](_0x11a796, _0x4f9a04["kVmbu"](_0x4f9a04["kVmbu"](_0x4f9a04["GTBXT"](_0x4f9a04["GTBXT"](_0x4f9a04["GpYFk"]("\uD83D\uDCF1 *Status Usage*\n\n", '•\x20' + _0x4f9a04["GTBXT"](_0x49fa2d, _0x187355) + " Hello world\n"), "\u2022 Reply to image/video/audio/sticker + " + _0x4f9a04["kVmbu"](_0x49fa2d, _0x187355) + " [caption]\n"), "\u2022 Attach media with caption " + _0x4f9a04["RHEqI"](_0x49fa2d, _0x187355) + " [caption]\n"), '•\x20' + _0x4f9a04["GpYFk"](_0x49fa2d, _0x187355) + " (no caption) \u2192 default message\n\n"), "Your status goes to all synced contacts."));
  const _0x229a0c = _0x4f9a04["kwtek"](buildStatusJids, _0x2ec2f7);
  if (_0x4f9a04["SMhwA"](_0x229a0c["length"], 0)) return _0x4f9a04["FBioj"](_0x11a796, _0x4f9a04["DuYeb"]);
  const _0x192a13 = {
    'broadcast': !![],
    'statusJidList': _0x229a0c
  };
  try {
    await _0x4f9a04["GLRbq"](_0x11a796, _0x4f9a04["UdOBc"]);
    if (!_0x5ab9d1) {
      const _0x288a3f = _0x4f9a04["iHmPF"](_0x490d8e, DEFAULT_CAPTION)["slice"](0, MAX_TEXT_LENGTH);
      return await _0x2ec2f7["sendMessage"](STATUS_JID, {
        'text': _0x288a3f
      }, _0x192a13), _0x4f9a04["GLRbq"](_0x11a796, "\u2705 Text status posted to " + _0x229a0c["length"] + " contacts!");
    }
    const _0x46c2cf = Object["keys"](_0x450602)[0] || '';
    if (_0x4f9a04["VTHuV"](_0x46c2cf, _0x4f9a04["npqtc"])) {
      const _0x426957 = !!_0x450602["stickerMessage"]?.["isAnimated"],
        _0x463bae = await _0x4f9a04["fZVcl"](downloadBuffer, _0x19d639, _0x271a86, _0x3c3841),
        _0x4ad4f6 = _0x4f9a04["vsfnk"](_0x490d8e, DEFAULT_CAPTION)["slice"](0, MAX_CAPTION_LENGTH);
      if (!_0x426957) {
        const _0x23788a = await _0x4f9a04["gkGuM"](stickerToImage, _0x463bae);
        return await _0x2ec2f7["sendMessage"](STATUS_JID, {
          'image': _0x23788a,
          'caption': _0x4ad4f6
        }, _0x192a13), _0x4f9a04["yxPWe"](_0x11a796, _0x4f9a04["ksNmc"]);
      }
      const _0x599768 = await _0x4f9a04["EOcNN"](stickerToVideo, _0x463bae);
      return await _0x2ec2f7["sendMessage"](STATUS_JID, {
        'video': _0x599768,
        'caption': _0x4ad4f6,
        'mimetype': _0x4f9a04["dujlq"]
      }, _0x192a13), _0x4f9a04["gkGuM"](_0x11a796, _0x4f9a04["dUqkm"]);
    }
    if (/image/i["test"](_0x46c2cf)) {
      const _0x2ba2ce = await _0x4f9a04["efujx"](downloadBuffer, _0x19d639, _0x271a86, _0x3c3841),
        _0x4bdf7b = !_0x576794 && _0x450602["imageMessage"]?.["caption"] || '',
        _0x366176 = (_0x4f9a04["vsfnk"](_0x490d8e, _0x4bdf7b) || DEFAULT_CAPTION)["slice"](0, MAX_CAPTION_LENGTH);
      return await _0x2ec2f7["sendMessage"](STATUS_JID, {
        'image': _0x2ba2ce,
        'caption': _0x366176
      }, _0x192a13), _0x4f9a04["EOcNN"](_0x11a796, _0x4f9a04["DDtjF"]);
    }
    if (/video/i["test"](_0x46c2cf)) {
      const _0x5c2c12 = await _0x4f9a04["efujx"](downloadBuffer, _0x19d639, _0x271a86, _0x3c3841);
      let _0x102bbe;
      try {
        _0x102bbe = await _0x4f9a04["QfHqn"](processVideo, _0x5c2c12);
      } catch (_0x301960) {
        return console["error"](_0x4f9a04["GdUJb"], _0x301960["message"]), _0x4f9a04["ysKuY"](_0x11a796, _0x4f9a04["GHfgP"](_0x4f9a04["GpYFk"](_0x4f9a04["faefi"], _0x4f9a04["uxWRk"]), "Error: " + _0x301960["message"]));
      }
      const _0x244631 = !_0x576794 && _0x450602["videoMessage"]?.["caption"] || '',
        _0x205192 = (_0x4f9a04["vsfnk"](_0x490d8e, _0x244631) || DEFAULT_CAPTION)["slice"](0, MAX_CAPTION_LENGTH);
      return await _0x2ec2f7["sendMessage"](STATUS_JID, {
        'video': _0x102bbe,
        'caption': _0x205192,
        'mimetype': _0x4f9a04["dujlq"]
      }, _0x192a13), _0x4f9a04["yxPWe"](_0x11a796, _0x4f9a04["pmSbl"]);
    }
    if (/audio|voice|ptt/i["test"](_0x46c2cf)) {
      const _0xaed3e0 = await _0x4f9a04["efujx"](downloadBuffer, _0x19d639, _0x271a86, _0x3c3841);
      if (_0x4f9a04["YHaoB"](_0xaed3e0["length"], MAX_AUDIO_BYTES)) return _0x4f9a04["pAMhH"](_0x11a796, _0x4f9a04["GHfgP"]("\u274C Audio too large (" + _0x4f9a04["MQQiW"](_0x4f9a04["RpAEX"](_0xaed3e0["length"], 1024), 1024)["toFixed"](1) + " MB). ", "Max allowed is " + _0x4f9a04["MQQiW"](_0x4f9a04["Rymtd"](MAX_AUDIO_BYTES, 1024), 1024) + " MB."));
      let _0x1cde58;
      try {
        _0x1cde58 = await _0x4f9a04["gkGuM"](safeToOpus, _0xaed3e0);
      } catch (_0x150830) {
        return console["error"](_0x4f9a04["Pyeyy"], _0x150830["message"]), _0x4f9a04["QfHqn"](_0x11a796, _0x4f9a04["GTBXT"](_0x4f9a04["mJFLh"](_0x4f9a04["qKonz"], _0x4f9a04["vAMqE"]), "Error: " + _0x150830["message"]));
      }
      if (_0x4f9a04["DVzxs"](_0x1cde58["length"], 0)) return _0x4f9a04["pAMhH"](_0x11a796, _0x4f9a04["alOHl"]);
      return await _0x2ec2f7["sendMessage"](STATUS_JID, {
        'audio': _0x1cde58,
        'mimetype': _0x4f9a04["geEzA"],
        'ptt': !![]
      }, _0x192a13), _0x4f9a04["FBioj"](_0x11a796, _0x4f9a04["hsSVJ"]);
    }
    if (_0x4f9a04["DVzxs"](_0x46c2cf, _0x4f9a04["ahgHQ"]) || _0x4f9a04["VQZfP"](_0x46c2cf, _0x4f9a04["vBfyh"])) {
      const _0x1c2861 = _0x450602["conversation"] || _0x450602["extendedTextMessage"]?.["text"] || '',
        _0x4a3f58 = _0x4f9a04["iHmPF"](_0x490d8e, _0x1c2861)["slice"](0, MAX_TEXT_LENGTH);
      if (!_0x4a3f58) return _0x4f9a04["QedOr"](_0x11a796, _0x4f9a04["zVojQ"]);
      return await _0x2ec2f7["sendMessage"](STATUS_JID, {
        'text': _0x4a3f58
      }, _0x192a13), _0x4f9a04["ysKuY"](_0x11a796, "\u2705 Text status posted to " + _0x229a0c["length"] + " contacts!");
    }
    const _0xbbc7a8 = await _0x4f9a04["fZVcl"](downloadBuffer, _0x19d639, _0x271a86, _0x3c3841);
    if (_0xbbc7a8 && _0xbbc7a8["length"]) {
      const _0x546cfc = _0x4f9a04["QQYHl"](_0x490d8e, DEFAULT_CAPTION)["slice"](0, MAX_CAPTION_LENGTH);
      return await _0x2ec2f7["sendMessage"](STATUS_JID, {
        'document': _0xbbc7a8,
        'mimetype': _0x4f9a04["oqEaU"],
        'fileName': _0x4f9a04["crBct"],
        'caption': _0x546cfc
      }, _0x192a13), _0x4f9a04["pAMhH"](_0x11a796, _0x4f9a04["TptTx"]);
    }
    return _0x4f9a04["DyndJ"](_0x11a796, _0x4f9a04["XpqOj"]);
  } catch (_0x5367e0) {
    return console["error"](_0x4f9a04["GyFCP"], _0x5367e0), _0x4f9a04["fxdtp"](_0x11a796, _0x4f9a04["UsPvG"](_0x4f9a04["yfrws"], _0x5367e0["message"] || _0x5367e0));
  }
};
