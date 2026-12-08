'use strict';

const {
    downloadMediaMessage,
    generateWAMessageFromContent,
    prepareWAMessageMedia,
    jidNormalizedUser
  } = require("@whiskeysockets/baileys"),
  {
    spawn
  } = require("child_process"),
  fs = require('fs'),
  fspath = require("path"),
  {
    tmpdir
  } = require('os'),
  STATUS_BG = 4280193279,
  MAX_AUDIO_BYTES = 16777216;
function probeIsOpus(_0x27dbb0) {
  const _0x988a04 = {
    'JnNNY': function (_0x4f8081, _0x444b7b) {
      return _0x4f8081(_0x444b7b);
    },
    'HjisN': function (_0x327bc1, _0x309ae7, _0x39d0c6) {
      return _0x327bc1(_0x309ae7, _0x39d0c6);
    },
    'vYqbt': "ffprobe",
    'LyQcH': "quiet",
    'IItaO': "-print_format",
    'epSzB': "json",
    'opWxN': "-show_streams",
    'OhdHU': "pipe:0",
    'kClth': "data",
    'MgFiH': "error",
    'OUJfR': "close"
  };
  return new Promise(_0x7f40ab => {
    const _0x22cbf4 = _0x988a04["HjisN"](spawn, _0x988a04["vYqbt"], ['-v', _0x988a04["LyQcH"], _0x988a04["IItaO"], _0x988a04["epSzB"], _0x988a04["opWxN"], _0x988a04["OhdHU"]]),
      _0x1da5a0 = [];
    _0x22cbf4["stdout"]['on'](_0x988a04["kClth"], _0x158e99 => _0x1da5a0["push"](_0x158e99)), _0x22cbf4['on'](_0x988a04["MgFiH"], () => _0x7f40ab(![])), _0x22cbf4['on'](_0x988a04["OUJfR"], () => {
      try {
        const _0x169297 = JSON["parse"](Buffer["concat"](_0x1da5a0)["toString"]());
        _0x988a04["JnNNY"](_0x7f40ab, (_0x169297["streams"] || [])["some"](_0x2d155e => _0x2d155e["codec_name"] === "opus" && _0x2d155e["codec_type"] === "audio"));
      } catch {
        _0x988a04["JnNNY"](_0x7f40ab, ![]);
      }
    }), _0x22cbf4["stdin"]["write"](_0x27dbb0), _0x22cbf4["stdin"]["end"]();
  });
}
function toOpus(_0x51c82e) {
  const _0x5ef8a4 = {
    'qndoa': function (_0x33d06c, _0x3225dd) {
      return _0x33d06c === _0x3225dd;
    },
    'VlUAo': function (_0x4b83cb, _0x88d735) {
      return _0x4b83cb > _0x88d735;
    },
    'ToXXp': function (_0x440fd2, _0x1799a0) {
      return _0x440fd2(_0x1799a0);
    },
    'VSmqx': function (_0x48b4e5, _0x32c934, _0x304cd6) {
      return _0x48b4e5(_0x32c934, _0x304cd6);
    },
    'nWODI': "ffmpeg",
    'zmMBC': "error",
    'OOpTI': "pipe:0",
    'PptEV': "-map",
    'rZltm': "0:a:0",
    'jtkZJ': "-map_metadata",
    'KRgfb': "-c:a",
    'gDlYG': "libopus",
    'bCkFA': "-ar",
    'noEma': "48000",
    'feVgi': "-ac",
    'naXtN': "-b:a",
    'EdWwR': "64k",
    'kdgvN': "-vbr",
    'xMAWQ': "-compression_level",
    'PQPuA': "-af",
    'STbsw': "aresample=resampler=swr",
    'LAGeR': "ogg",
    'RvSFL': "pipe:1",
    'YkmzY': "data",
    'CFRnA': "close"
  };
  return new Promise((_0xe81a89, _0x3a8eb5) => {
    const _0x3085fd = {
        'Pdilu': function (_0x510fe6, _0x334103) {
          return _0x5ef8a4["qndoa"](_0x510fe6, _0x334103);
        },
        'BBBfl': function (_0xdb1e6d, _0x5dd8e8) {
          return _0x5ef8a4["VlUAo"](_0xdb1e6d, _0x5dd8e8);
        },
        'Gacxh': function (_0x1af15e, _0xd06774) {
          return _0x5ef8a4["ToXXp"](_0x1af15e, _0xd06774);
        }
      },
      _0x451484 = _0x5ef8a4["VSmqx"](spawn, _0x5ef8a4["nWODI"], ['-v', _0x5ef8a4["zmMBC"], '-i', _0x5ef8a4["OOpTI"], _0x5ef8a4["PptEV"], _0x5ef8a4["rZltm"], _0x5ef8a4["jtkZJ"], '-1', _0x5ef8a4["KRgfb"], _0x5ef8a4["gDlYG"], _0x5ef8a4["bCkFA"], _0x5ef8a4["noEma"], _0x5ef8a4["feVgi"], '1', _0x5ef8a4["naXtN"], _0x5ef8a4["EdWwR"], _0x5ef8a4["kdgvN"], 'on', _0x5ef8a4["xMAWQ"], '10', _0x5ef8a4["PQPuA"], _0x5ef8a4["STbsw"], '-f', _0x5ef8a4["LAGeR"], _0x5ef8a4["RvSFL"]]),
      _0x5850ef = [],
      _0x4e9757 = [];
    _0x451484["stdout"]['on'](_0x5ef8a4["YkmzY"], _0x3e02b9 => _0x5850ef["push"](_0x3e02b9)), _0x451484["stderr"]['on'](_0x5ef8a4["YkmzY"], _0xc48ff4 => _0x4e9757["push"](_0xc48ff4)), _0x451484["stdin"]['on'](_0x5ef8a4["zmMBC"], () => {}), _0x451484['on'](_0x5ef8a4["zmMBC"], _0x5bdd46 => _0x3a8eb5(new Error("ffmpeg spawn: " + _0x5bdd46["message"]))), _0x451484['on'](_0x5ef8a4["CFRnA"], _0x12bb38 => {
      const _0x237c21 = Buffer["concat"](_0x5850ef);
      if (_0x3085fd["Pdilu"](_0x12bb38, 0) && _0x3085fd["BBBfl"](_0x237c21["length"], 0)) return _0x3085fd["Gacxh"](_0xe81a89, _0x237c21);
      _0x3085fd["Gacxh"](_0x3a8eb5, new Error("ffmpeg exit " + _0x12bb38 + ':\x20' + Buffer["concat"](_0x4e9757)["toString"]()["slice"](0, 400)));
    }), _0x451484["stdin"]["write"](_0x51c82e), _0x451484["stdin"]["end"]();
  });
}
async function safeToOpus(_0x1d0d25) {
  const _0x2ae10e = {
    'MyYax': function (_0x314a0d, _0x38915b) {
      return _0x314a0d === _0x38915b;
    },
    'SuzpG': function (_0x169227, _0x485518) {
      return _0x169227 > _0x485518;
    },
    'sibeG': function (_0x5c32db, _0x51ee95) {
      return _0x5c32db(_0x51ee95);
    },
    'BAmkI': function (_0x3eb071, _0x1a9b4a) {
      return _0x3eb071(_0x1a9b4a);
    },
    'NTvhw': "Safe-mode PCM decode failed",
    'dgufi': function (_0x5325e6, _0x3634af, _0x41385a) {
      return _0x5325e6(_0x3634af, _0x41385a);
    },
    'zmOOd': "ffmpeg",
    'XGnva': "error",
    'jVSFb': "pipe:0",
    'eFUvl': "-map",
    'BheXs': "0:a:0",
    'zAMWp': "-map_metadata",
    'UoHzY': "-acodec",
    'jaeQW': "pcm_s16le",
    'JGoBS': "-ar",
    'obNiM': "48000",
    'hnufD': "-ac",
    'xaUcf': "wav",
    'HUOcC': "pipe:1",
    'fQHLc': "data",
    'ockWH': "close",
    'qlHLO': function (_0x30fbf3, _0x18c106) {
      return _0x30fbf3 === _0x18c106;
    },
    'XmpVL': function (_0x13e9ee, _0xad2db0) {
      return _0x13e9ee > _0xad2db0;
    },
    'IpYWx': function (_0x28cce8, _0x14b756) {
      return _0x28cce8(_0x14b756);
    },
    'eiOlG': function (_0x3b6830, _0x41d0a3) {
      return _0x3b6830(_0x41d0a3);
    },
    'QUssG': "-c:a",
    'HMhbC': "libopus",
    'pjUcu': "-b:a",
    'cISDG': "64k",
    'SvBQx': "-vbr",
    'eajFq': "-compression_level",
    'TvjVg': "ogg",
    'IutIR': function (_0x55c691, _0x5ad33a) {
      return _0x55c691(_0x5ad33a);
    },
    'KdFRj': "[LOSSLESS] Audio already OGG/Opus \u2014 skipping re-encode",
    'OzVnL': function (_0x2ae855, _0x43fd35) {
      return _0x2ae855(_0x43fd35);
    },
    'FDJeG': "[LOSSLESS] Primary encode failed, trying safe-mode:"
  };
  if (await _0x2ae10e["IutIR"](probeIsOpus, _0x1d0d25)) return console["log"](_0x2ae10e["KdFRj"]), _0x1d0d25;
  try {
    return await _0x2ae10e["OzVnL"](toOpus, _0x1d0d25);
  } catch (_0x1f5b99) {
    console["warn"](_0x2ae10e["FDJeG"], _0x1f5b99["message"]);
    const _0x458d5b = await new Promise((_0x2942de, _0x4fd69d) => {
      const _0x5d82e = _0x2ae10e["dgufi"](spawn, _0x2ae10e["zmOOd"], ['-v', _0x2ae10e["XGnva"], '-i', _0x2ae10e["jVSFb"], _0x2ae10e["eFUvl"], _0x2ae10e["BheXs"], _0x2ae10e["zAMWp"], '-1', _0x2ae10e["UoHzY"], _0x2ae10e["jaeQW"], _0x2ae10e["JGoBS"], _0x2ae10e["obNiM"], _0x2ae10e["hnufD"], '1', '-f', _0x2ae10e["xaUcf"], _0x2ae10e["HUOcC"]]),
        _0x23f472 = [];
      _0x5d82e["stdout"]['on'](_0x2ae10e["fQHLc"], _0x557bb3 => _0x23f472["push"](_0x557bb3)), _0x5d82e["stderr"]['on'](_0x2ae10e["fQHLc"], () => {}), _0x5d82e["stdin"]['on'](_0x2ae10e["XGnva"], () => {}), _0x5d82e['on'](_0x2ae10e["XGnva"], _0x4fd69d), _0x5d82e['on'](_0x2ae10e["ockWH"], _0xb0f615 => {
        const _0xd46e1 = Buffer["concat"](_0x23f472);
        if (_0x2ae10e["MyYax"](_0xb0f615, 0) && _0x2ae10e["SuzpG"](_0xd46e1["length"], 0)) return _0x2ae10e["sibeG"](_0x2942de, _0xd46e1);
        _0x2ae10e["BAmkI"](_0x4fd69d, new Error(_0x2ae10e["NTvhw"]));
      }), _0x5d82e["stdin"]["write"](_0x1d0d25), _0x5d82e["stdin"]["end"]();
    });
    return await new Promise((_0x4db6ac, _0x4072f4) => {
      const _0x306c3c = {
          'pDtEt': function (_0x1c30eb, _0x125a07) {
            return _0x2ae10e["qlHLO"](_0x1c30eb, _0x125a07);
          },
          'icQwc': function (_0x5db64d, _0x151cb9) {
            return _0x2ae10e["XmpVL"](_0x5db64d, _0x151cb9);
          },
          'vfdAQ': function (_0x22319f, _0x309fa0) {
            return _0x2ae10e["IpYWx"](_0x22319f, _0x309fa0);
          },
          'MOYqq': function (_0x2e6b97, _0x490c34) {
            return _0x2ae10e["eiOlG"](_0x2e6b97, _0x490c34);
          }
        },
        _0x3e23c3 = _0x2ae10e["dgufi"](spawn, _0x2ae10e["zmOOd"], ['-v', _0x2ae10e["XGnva"], '-f', _0x2ae10e["xaUcf"], '-i', _0x2ae10e["jVSFb"], _0x2ae10e["zAMWp"], '-1', _0x2ae10e["QUssG"], _0x2ae10e["HMhbC"], _0x2ae10e["JGoBS"], _0x2ae10e["obNiM"], _0x2ae10e["hnufD"], '1', _0x2ae10e["pjUcu"], _0x2ae10e["cISDG"], _0x2ae10e["SvBQx"], 'on', _0x2ae10e["eajFq"], '10', '-f', _0x2ae10e["TvjVg"], _0x2ae10e["HUOcC"]]),
        _0x12a1e6 = [],
        _0x48e8bf = [];
      _0x3e23c3["stdout"]['on'](_0x2ae10e["fQHLc"], _0x9807bc => _0x12a1e6["push"](_0x9807bc)), _0x3e23c3["stderr"]['on'](_0x2ae10e["fQHLc"], _0x67057c => _0x48e8bf["push"](_0x67057c)), _0x3e23c3["stdin"]['on'](_0x2ae10e["XGnva"], () => {}), _0x3e23c3['on'](_0x2ae10e["XGnva"], _0x4072f4), _0x3e23c3['on'](_0x2ae10e["ockWH"], _0xdf3101 => {
        const _0x5295d2 = Buffer["concat"](_0x12a1e6);
        if (_0x306c3c["pDtEt"](_0xdf3101, 0) && _0x306c3c["icQwc"](_0x5295d2["length"], 0)) return _0x306c3c["vfdAQ"](_0x4db6ac, _0x5295d2);
        _0x306c3c["MOYqq"](_0x4072f4, new Error("Safe-mode Opus encode failed (" + _0xdf3101 + "): " + Buffer["concat"](_0x48e8bf)["toString"]()["slice"](0, 300)));
      }), _0x3e23c3["stdin"]["write"](_0x458d5b), _0x3e23c3["stdin"]["end"]();
    });
  }
}
async function processLosslessVideo(_0x26fba6) {
  const _0x406506 = {
      'qnSVb': "data",
      'NOBnZ': "error",
      'OBFml': "close",
      'zHtbi': function (_0x1ae955) {
        return _0x1ae955();
      },
      'QrcnY': function (_0x11adaf) {
        return _0x11adaf();
      },
      'FlmJk': "copy",
      'XnzTA': "-movflags",
      'lDjXm': "+faststart",
      'ZYUiS': function (_0x70ded7, _0x3169c8, _0x5631a2) {
        return _0x70ded7(_0x3169c8, _0x5631a2);
      },
      'xOlVB': "ffmpeg",
      'HSoic': function (_0x4d529d, _0x43a196) {
        return _0x4d529d + _0x43a196;
      },
      'cUCYg': "ffmpeg produced no output file: ",
      'dualv': function (_0x2f33f5, _0x2e954c) {
        return _0x2f33f5 < _0x2e954c;
      },
      'DwNzV': "ffmpeg output is empty or too small",
      'DRYWc': function (_0x4aed59, _0x2bb4a0) {
        return _0x4aed59 / _0x2bb4a0;
      },
      'AIYfI': function (_0xa12cd7, _0xb422d5) {
        return _0xa12cd7 / _0xb422d5;
      }
    },
    _0x289a2d = Date["now"](),
    _0x3b9d2c = fspath["join"](_0x406506["zHtbi"](tmpdir), "vg_loss_in_" + _0x289a2d + ".bin"),
    _0x2031ac = fspath["join"](_0x406506["QrcnY"](tmpdir), "vg_loss_out_" + _0x289a2d + ".mp4");
  try {
    fs["writeFileSync"](_0x3b9d2c, _0x26fba6);
    const _0x23170b = ['-y', '-v', _0x406506["NOBnZ"], '-i', _0x3b9d2c, '-c', _0x406506["FlmJk"], _0x406506["XnzTA"], _0x406506["lDjXm"], _0x2031ac],
      _0x442384 = _0x406506["ZYUiS"](spawn, _0x406506["xOlVB"], _0x23170b),
      _0xcd9d5 = [];
    await new Promise(_0x12f38b => {
      _0x442384["stderr"]['on'](_0x406506["qnSVb"], _0x19f76c => _0xcd9d5["push"](_0x19f76c)), _0x442384['on'](_0x406506["NOBnZ"], () => _0x12f38b()), _0x442384['on'](_0x406506["OBFml"], () => _0x12f38b());
    });
    if (!fs["existsSync"](_0x2031ac)) throw new Error(_0x406506["HSoic"](_0x406506["cUCYg"], Buffer["concat"](_0xcd9d5)["toString"]()["slice"](0, 400)));
    const _0x293762 = fs["readFileSync"](_0x2031ac);
    if (!_0x293762 || _0x406506["dualv"](_0x293762["length"], 1024)) throw new Error(_0x406506["DwNzV"]);
    return console["log"]("[LOSSLESS] Video out: " + _0x406506["DRYWc"](_0x406506["AIYfI"](_0x293762["length"], 1024), 1024)["toFixed"](2) + " MB (Original Quality)"), _0x293762;
  } finally {
    try {
      fs["unlinkSync"](_0x3b9d2c);
    } catch (_0x54dcbf) {}
    try {
      fs["unlinkSync"](_0x2031ac);
    } catch (_0xd23bf0) {}
  }
}
function mediaSourceFor(_0xe17144) {
  const {
    msg: _0x1c7b75,
    jid: _0x1439c9,
    quoted: _0x398f04
  } = _0xe17144;
  if (!_0x398f04?.["message"]) return null;
  if (_0x398f04["synthetic"]) return {
    'key': _0x1c7b75["key"],
    'message': _0x1c7b75["message"]
  };
  return {
    'key': {
      'remoteJid': _0x398f04["sender"] || _0x1439c9,
      'id': _0x398f04["stanzaId"],
      'fromMe': ![]
    },
    'message': _0x398f04["message"]
  };
}
function displayPrefix(_0x5362d2) {
  const _0xc460af = {
    'OPWXc': function (_0x39c97b, _0x453c5f) {
      return _0x39c97b === _0x453c5f;
    },
    'lWPXk': "none",
    'ZRMyk': function (_0xeddc29, _0x3629e9) {
      return _0xeddc29 == _0x3629e9;
    }
  };
  return _0xc460af["OPWXc"](_0x5362d2, _0xc460af["lWPXk"]) || _0xc460af["OPWXc"](_0x5362d2, '') || _0xc460af["ZRMyk"](_0x5362d2, null) ? '' : _0x5362d2;
}
async function sendGroupStatus(_0x40d920, _0x234f43, {
  text = '',
  mediaBuffer = null,
  mime = '',
  colorArgb = STATUS_BG
}) {
  const _0x3687e5 = {
      'lVgGj': function (_0x355a5b, _0x39322d) {
        return _0x355a5b(_0x39322d);
      },
      'FvkpN': "Story Bot",
      'xiRih': "audio",
      'JWMpu': "ogg",
      'waROd': "opus",
      'dOBHp': "audio/ogg; codecs=opus",
      'VBUfq': "audioMessage",
      'XOwBe': "video",
      'LjoTW': "mp4",
      'OzxJo': "video/mp4",
      'QtGQS': "videoMessage",
      'slHnI': function (_0x285f9b, _0xd9032f) {
        return _0x285f9b || _0xd9032f;
      },
      'VjtYP': "image/jpeg",
      'zbGHR': "imageMessage",
      'rAjpB': function (_0x1b6c60, _0x5bdc9a, _0x35ab68) {
        return _0x1b6c60(_0x5bdc9a, _0x35ab68);
      },
      'bBrVN': function (_0xcd6d1e, _0x1b3077) {
        return _0xcd6d1e === _0x1b3077;
      },
      'nqEAM': function (_0x4e84d9, _0x572909) {
        return _0x4e84d9 >>> _0x572909;
      },
      'mllVd': function (_0x167b8b, _0x4f14db, _0x1139b5, _0x212937) {
        return _0x167b8b(_0x4f14db, _0x1139b5, _0x212937);
      },
      'iUmhS': "Group Story",
      'rXBgd': function (_0x4370c2, _0x112998, _0x163fbd, _0x458133) {
        return _0x4370c2(_0x112998, _0x163fbd, _0x458133);
      }
    },
    _0x3ed719 = _0x3687e5["lVgGj"](jidNormalizedUser, _0x40d920["user"]?.['id']),
    _0x6eaf8 = {
      'forwardingScore': 0x0,
      'featureEligibilities': {
        'canBeReshared': !![],
        'canReceiveMultiReact': !![]
      },
      'pairedMediaType': 0x0,
      'statusSourceType': 0x4,
      'statusAttributions': [{
        'type': 0xa
      }],
      'isGroupStatus': !![],
      'statusAudienceMetadata': {
        'audienceType': 0x1,
        'listEmoji': '',
        'listName': _0x3687e5["FvkpN"]
      }
    };
  if (mediaBuffer) {
    let _0x278830 = {},
      _0x2bd0f0 = '';
    if (mime["startsWith"](_0x3687e5["xiRih"]) || mime["includes"](_0x3687e5["JWMpu"]) || mime["includes"](_0x3687e5["waROd"])) _0x278830 = {
      'audio': mediaBuffer,
      'mimetype': _0x3687e5["dOBHp"],
      'ptt': !![]
    }, _0x2bd0f0 = _0x3687e5["VBUfq"];else mime["startsWith"](_0x3687e5["XOwBe"]) || mime["includes"](_0x3687e5["LjoTW"]) ? (_0x278830 = {
      'video': mediaBuffer,
      'mimetype': _0x3687e5["OzxJo"],
      'caption': text
    }, _0x2bd0f0 = _0x3687e5["QtGQS"]) : (_0x278830 = {
      'image': mediaBuffer,
      'mimetype': _0x3687e5["slHnI"](mime, _0x3687e5["VjtYP"]),
      'caption': text
    }, _0x2bd0f0 = _0x3687e5["zbGHR"]);
    const _0x2def3f = await _0x3687e5["rAjpB"](prepareWAMessageMedia, _0x278830, {
      'upload': _0x40d920["waUploadToServer"]
    });
    _0x3687e5["bBrVN"](_0x2bd0f0, _0x3687e5["VBUfq"]) && (_0x2def3f["audioMessage"]["backgroundArgb"] = _0x3687e5["nqEAM"](colorArgb, 0), _0x2def3f["audioMessage"]["backgroundColor"] = _0x3687e5["nqEAM"](colorArgb, 0));
    _0x2def3f[_0x2bd0f0]["contextInfo"] = _0x6eaf8;
    const _0x56fc35 = {
        'groupStatusMessageV2': {
          'message': _0x2def3f
        }
      },
      _0x2c25e6 = _0x3687e5["mllVd"](generateWAMessageFromContent, _0x234f43, _0x56fc35, {
        'userJid': _0x3ed719
      });
    await _0x40d920["relayMessage"](_0x234f43, _0x2c25e6["message"], {
      'messageId': _0x2c25e6["key"]['id']
    });
  } else {
    const _0x1c8a5d = {
        'extendedTextMessage': {
          'text': _0x3687e5["slHnI"](text, _0x3687e5["iUmhS"]),
          'font': 0x1,
          'backgroundArgb': _0x3687e5["nqEAM"](colorArgb, 0),
          'contextInfo': {
            'forwardingScore': 0x0,
            'featureEligibilities': {
              'canBeReshared': !![],
              'canReceiveMultiReact': !![]
            },
            'pairedMediaType': 0x0,
            'isGroupStatus': !![],
            'statusAttributions': [{
              'type': 0x6,
              'groupStatus': {
                'authorJid': _0x3ed719
              }
            }]
          }
        }
      },
      _0x2c2235 = {
        'groupStatusMessageV2': {
          'message': _0x1c8a5d
        }
      },
      _0x3b20f6 = _0x3687e5["rXBgd"](generateWAMessageFromContent, _0x234f43, _0x2c2235, {
        'userJid': _0x3ed719
      });
    await _0x40d920["relayMessage"](_0x234f43, _0x3b20f6["message"], {
      'messageId': _0x3b20f6["key"]['id']
    });
  }
}
module["exports"] = async _0x563712 => {
  const _0xa2e1f = {
      'XYTOl': function (_0x2c947b, _0x536894) {
        return _0x2c947b(_0x536894);
      },
      'ZEfuH': function (_0x5434eb, _0x495e9c) {
        return _0x5434eb > _0x495e9c;
      },
      'AYPwm': "@g.us",
      'tVAQF': function (_0x2e5924, _0x10629f) {
        return _0x2e5924 && _0x10629f;
      },
      'kzWFC': "\uD83D\uDCE2 Reply to a photo/video or provide text to post to a group status.",
      'FvXDB': function (_0x2b2c81, _0x1a3f43) {
        return _0x2b2c81 && _0x1a3f43;
      },
      'stvMq': function (_0x2ff139, _0x3a5dc4, _0x4e82b7, _0x302143) {
        return _0x2ff139(_0x3a5dc4, _0x4e82b7, _0x302143);
      },
      'qWKVn': function (_0x111732, _0x378406) {
        return _0x111732(_0x378406);
      },
      'xervy': function (_0x59a8f1, _0x3f6703, _0x3624e3) {
        return _0x59a8f1(_0x3f6703, _0x3624e3);
      },
      'zIqlG': "\u2705 Status posted.",
      'JxYsK': function (_0x450120, _0x21289c) {
        return _0x450120(_0x21289c);
      },
      'iaKBd': function (_0x2b8b65, _0x124b4d) {
        return _0x2b8b65 + _0x124b4d;
      },
      'FIjoB': "\u274C Failed: ",
      'hTiel': function (_0x70769f, _0x341f0b) {
        return _0x70769f || _0x341f0b;
      },
      'iLxXB': function (_0x4f2563, _0x5ddeae) {
        return _0x4f2563 === _0x5ddeae;
      },
      'ZSOvC': "conversation",
      'UjrUm': "extendedTextMessage",
      'eiEOW': function (_0x5cec6c, _0xb292, _0x460955) {
        return _0x5cec6c(_0xb292, _0x460955);
      },
      'QTmZJ': function (_0x27e015, _0x5948ca) {
        return _0x27e015(_0x5948ca);
      },
      'PCIBK': function (_0x2c3ff4, _0x327fa0) {
        return _0x2c3ff4 + _0x327fa0;
      },
      'TbDQe': function (_0x47a3ff, _0x4e87d6) {
        return _0x47a3ff(_0x4e87d6);
      },
      'cREFn': function (_0x1baeb8, _0x4e3b85) {
        return _0x1baeb8(_0x4e3b85);
      },
      'AeQCD': function (_0x59d796, _0x554ecb) {
        return _0x59d796(_0x554ecb);
      },
      'ogizy': "\u274C No media found to post.",
      'sVRva': function (_0x258061, _0x24fc7d, _0x17c62f, _0x571b73, _0x345cb7) {
        return _0x258061(_0x24fc7d, _0x17c62f, _0x571b73, _0x345cb7);
      },
      'eoISa': "buffer",
      'IXUTj': function (_0x1ad02f, _0x11ccf6) {
        return _0x1ad02f + _0x11ccf6;
      },
      'qlMCJ': "\u274C Failed to download media: ",
      'yrnkC': function (_0x921d2e, _0x5ce082) {
        return _0x921d2e || _0x5ce082;
      },
      'PRvtp': function (_0x8a2f7c, _0x398262, _0x363aef, _0xa6f4b2) {
        return _0x8a2f7c(_0x398262, _0x363aef, _0xa6f4b2);
      },
      'IKvIH': "image/jpeg",
      'DyxCh': function (_0x3f09d4, _0x397a80) {
        return _0x3f09d4(_0x397a80);
      },
      'cczTf': function (_0xfa67fd, _0x2e7bd9) {
        return _0xfa67fd(_0x2e7bd9);
      },
      'rMqhf': function (_0x985ce, _0x4161c2, _0x5dc93c, _0x1bcadc) {
        return _0x985ce(_0x4161c2, _0x5dc93c, _0x1bcadc);
      },
      'RsyYt': "video/mp4",
      'lImIo': function (_0x54c869, _0x4b86a4) {
        return _0x54c869(_0x4b86a4);
      },
      'VLBEt': function (_0x5753a2, _0x1e92bc) {
        return _0x5753a2(_0x1e92bc);
      },
      'aAfGl': function (_0x7edd0f, _0x1a9757, _0x396167, _0x4ec50f) {
        return _0x7edd0f(_0x1a9757, _0x396167, _0x4ec50f);
      },
      'TcAsY': "audio/ogg; codecs=opus",
      'tDSuF': function (_0x2e141d, _0x2044c5) {
        return _0x2e141d(_0x2044c5);
      },
      'JvAXK': function (_0x5a1043, _0x465f1b) {
        return _0x5a1043(_0x465f1b);
      },
      'XXfxC': function (_0x41db74, _0x5defb6) {
        return _0x41db74(_0x5defb6);
      },
      'TeAUj': "\u2705 Lossless status posted successfully.",
      'YJVkt': "\u274C Status push failed: "
    },
    {
      sock: _0x557a7f,
      msg: _0x4a70f7,
      jid: _0x1ab1ed,
      fromGroup: _0x353dcc,
      reply: _0x4cd97c,
      args: _0xa23d0b,
      react: _0xa92c6a,
      quoted: _0x4996f2,
      prefix: _0x3c7dc5,
      command: _0xb8dedd
    } = _0x563712,
    _0x2b7714 = _0xa2e1f["XYTOl"](displayPrefix, _0x3c7dc5),
    _0x57843a = '' + _0x2b7714 + _0xb8dedd;
  let _0x4297d9 = _0x1ab1ed,
    _0x1ec000 = [..._0xa23d0b];
  _0xa2e1f["ZEfuH"](_0xa23d0b["length"], 0) && /^\d{10,}@g\.us$/["test"](_0xa23d0b[0]) && (_0x4297d9 = _0xa23d0b[0], _0x1ec000 = _0xa23d0b["slice"](1));
  if (!_0x4297d9["endsWith"](_0xa2e1f["AYPwm"])) return _0xa2e1f["XYTOl"](_0x4cd97c, "\u274C A valid group JID is required.\nUsage: `" + _0x57843a + " [groupJid] [caption]`");
  const _0x228d11 = _0x1ec000["join"]('\x20')["trim"]();
  console["log"]("[LOSSLESS] Target: " + _0x4297d9);
  const _0x24375b = _0x4996f2?.["message"] || null,
    _0x230cb8 = !!_0x24375b;
  if (_0xa2e1f["tVAQF"](!_0x230cb8, !_0x228d11)) return _0xa2e1f["XYTOl"](_0x4cd97c, _0xa2e1f["kzWFC"]);
  await _0xa2e1f["XYTOl"](_0xa92c6a, '⏳');
  if (_0xa2e1f["FvXDB"](!_0x230cb8, _0x228d11)) try {
    return await _0xa2e1f["stvMq"](sendGroupStatus, _0x557a7f, _0x4297d9, {
      'text': _0x228d11
    }), await _0xa2e1f["qWKVn"](_0xa92c6a, '✅'), _0xa2e1f["xervy"](setTimeout, () => _0x557a7f["sendMessage"](_0x1ab1ed, {
      'react': {
        'text': '',
        'key': _0x4a70f7["key"]
      }
    })["catch"](() => {}), 3000), _0xa2e1f["qWKVn"](_0x4cd97c, _0xa2e1f["zIqlG"]);
  } catch (_0x4e4ab1) {
    return await _0xa2e1f["JxYsK"](_0xa92c6a, '❌'), _0xa2e1f["JxYsK"](_0x4cd97c, _0xa2e1f["iaKBd"](_0xa2e1f["FIjoB"], _0x4e4ab1["message"]));
  }
  const _0x56cd88 = Object["keys"](_0xa2e1f["hTiel"](_0x24375b, {}))[0] || '';
  if (_0xa2e1f["iLxXB"](_0x56cd88, _0xa2e1f["ZSOvC"]) || _0xa2e1f["iLxXB"](_0x56cd88, _0xa2e1f["UjrUm"])) {
    const _0x40dce8 = _0x24375b["conversation"] || _0x24375b["extendedTextMessage"]?.["text"] || '',
      _0x5ac522 = _0xa2e1f["hTiel"](_0x228d11, _0x40dce8);
    try {
      return await _0xa2e1f["stvMq"](sendGroupStatus, _0x557a7f, _0x4297d9, {
        'text': _0x5ac522
      }), await _0xa2e1f["JxYsK"](_0xa92c6a, '✅'), _0xa2e1f["eiEOW"](setTimeout, () => _0x557a7f["sendMessage"](_0x1ab1ed, {
        'react': {
          'text': '',
          'key': _0x4a70f7["key"]
        }
      })["catch"](() => {}), 3000), _0xa2e1f["QTmZJ"](_0x4cd97c, _0xa2e1f["zIqlG"]);
    } catch (_0x162223) {
      return await _0xa2e1f["QTmZJ"](_0xa92c6a, '❌'), _0xa2e1f["XYTOl"](_0x4cd97c, _0xa2e1f["PCIBK"](_0xa2e1f["FIjoB"], _0x162223["message"]));
    }
  }
  const _0xe39e = _0x56cd88,
    _0x557f07 = _0xa2e1f["TbDQe"](mediaSourceFor, _0x563712);
  if (!_0x557f07) return await _0xa2e1f["cREFn"](_0xa92c6a, '❌'), _0xa2e1f["AeQCD"](_0x4cd97c, _0xa2e1f["ogizy"]);
  let _0x10a9b6;
  try {
    _0x10a9b6 = await _0xa2e1f["sVRva"](downloadMediaMessage, _0x557f07, _0xa2e1f["eoISa"], {}, {
      'logger': _0x557a7f["logger"] || console,
      'reuploadRequest': _0x557a7f["updateMediaMessage"]
    });
  } catch (_0x249f65) {
    return await _0xa2e1f["XYTOl"](_0xa92c6a, '❌'), _0xa2e1f["XYTOl"](_0x4cd97c, _0xa2e1f["IXUTj"](_0xa2e1f["qlMCJ"], _0x249f65["message"]));
  }
  try {
    const _0x451ab6 = !_0x4996f2?.["synthetic"] && _0x24375b?.[_0xe39e]?.["caption"] || '',
      _0x336cb5 = _0xa2e1f["yrnkC"](_0x228d11, _0x451ab6) || '';
    if (/image/i["test"](_0xe39e)) await _0xa2e1f["PRvtp"](sendGroupStatus, _0x557a7f, _0x4297d9, {
      'text': _0x336cb5,
      'mediaBuffer': _0x10a9b6,
      'mime': _0xa2e1f["IKvIH"]
    });else {
      if (/video/i["test"](_0xe39e)) {
        let _0x2c600c;
        try {
          _0x2c600c = await _0xa2e1f["DyxCh"](processLosslessVideo, _0x10a9b6);
        } catch (_0x5e8531) {
          return await _0xa2e1f["QTmZJ"](_0xa92c6a, '❌'), _0xa2e1f["cczTf"](_0x4cd97c, "\u274C Lossless video processing failed.\n_Reason: " + _0x5e8531["message"] + '_');
        }
        await _0xa2e1f["rMqhf"](sendGroupStatus, _0x557a7f, _0x4297d9, {
          'text': _0x336cb5,
          'mediaBuffer': _0x2c600c,
          'mime': _0xa2e1f["RsyYt"]
        });
      } else {
        if (/audio/i["test"](_0xe39e)) {
          let _0x5725a2;
          try {
            _0x5725a2 = await _0xa2e1f["lImIo"](safeToOpus, _0x10a9b6);
          } catch (_0x3ff9df) {
            return await _0xa2e1f["lImIo"](_0xa92c6a, '❌'), _0xa2e1f["VLBEt"](_0x4cd97c, "\u274C Audio processing failed: " + _0x3ff9df["message"]);
          }
          await _0xa2e1f["aAfGl"](sendGroupStatus, _0x557a7f, _0x4297d9, {
            'mediaBuffer': _0x5725a2,
            'mime': _0xa2e1f["TcAsY"]
          });
        } else return await _0xa2e1f["tDSuF"](_0xa92c6a, '❌'), _0xa2e1f["JvAXK"](_0x4cd97c, "\u274C Unsupported media type: `" + _0xe39e + '`');
      }
    }
    return await _0xa2e1f["XXfxC"](_0xa92c6a, '✅'), _0xa2e1f["eiEOW"](setTimeout, () => _0x557a7f["sendMessage"](_0x1ab1ed, {
      'react': {
        'text': '',
        'key': _0x4a70f7["key"]
      }
    })["catch"](() => {}), 3000), _0xa2e1f["VLBEt"](_0x4cd97c, _0xa2e1f["TeAUj"]);
  } catch (_0x16eb01) {
    return console["error"]("[LOSSLESS] Send failed:", _0x16eb01["message"]), await _0xa2e1f["cczTf"](_0xa92c6a, '❌'), _0xa2e1f["DyxCh"](_0x4cd97c, _0xa2e1f["iaKBd"](_0xa2e1f["YJVkt"], _0x16eb01["message"]));
  }
};
