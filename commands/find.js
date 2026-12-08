const fs = require('fs'),
  path = require("path"),
  {
    tmpdir
  } = require('os'),
  {
    execFile
  } = require("child_process"),
  {
    pipeline
  } = require("stream/promises"),
  {
    Transform
  } = require("stream"),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    Shazam
  } = require("node-shazam"),
  shazam = new Shazam(),
  MEDIA_TYPES = [{
    'key': "audioMessage",
    'type': "audio",
    'ext': ".mp3"
  }, {
    'key': "videoMessage",
    'type': "video",
    'ext': ".mp4"
  }],
  MAX_FILE_SIZE_MB = 50,
  MAX_FILE_SIZE_BYTES = 52428800,
  SHAZAM_TIMEOUT_MS = 25000,
  FFMPEG_TIMEOUT_MS = 90000,
  RETRY_DELAYS_MS = [3000, 6000],
  MAX_ATTEMPTS = 3;
async function streamMediaToDisk(_0x2881b3, _0x4015fe) {
  const _0x2b8c6f = {
    'GYCNN': function (_0x1ea314, _0x3a0a1f) {
      return _0x1ea314 > _0x3a0a1f;
    },
    'aTFrv': function (_0x5e2b6d, _0x19525b) {
      return _0x5e2b6d(_0x19525b);
    },
    'uQroT': function (_0xbf13f6, _0x46129e, _0x4d0518) {
      return _0xbf13f6(_0x46129e, _0x4d0518);
    },
    'LVhnc': function (_0x81c18d, _0xd14622) {
      return _0x81c18d(_0xd14622);
    },
    'klPqC': function (_0x223655, _0x5e91df) {
      return _0x223655 / _0x5e91df;
    },
    'LhYMS': function (_0x4fcb05, _0x2649b6) {
      return _0x4fcb05 / _0x2649b6;
    },
    'hhTqI': function (_0x1c6535) {
      return _0x1c6535();
    },
    'NMUCe': function (_0xdeeb8f, _0x5c4f5e, _0x444e4c, _0x6b76a3) {
      return _0xdeeb8f(_0x5c4f5e, _0x444e4c, _0x6b76a3);
    },
    'ZhrAA': function (_0xcdc44d, _0x590fe2) {
      return _0xcdc44d === _0x590fe2;
    },
    'uZPEV': "Downloaded file is empty"
  };
  if (!_0x2881b3) return null;
  for (const {
    key: _0x4c4b72,
    type: _0x445f3d,
    ext: _0x25df43
  } of MEDIA_TYPES) {
    if (!_0x2881b3[_0x4c4b72]) continue;
    const _0x2f9bd6 = _0x2881b3[_0x4c4b72]?.["fileLength"] ? _0x2b8c6f["LVhnc"](Number, _0x2881b3[_0x4c4b72]["fileLength"]) : null;
    if (_0x2f9bd6 && _0x2b8c6f["GYCNN"](_0x2f9bd6, MAX_FILE_SIZE_BYTES)) throw new Error("Media too large (" + _0x2b8c6f["klPqC"](_0x2b8c6f["LhYMS"](_0x2f9bd6, 1024), 1024)["toFixed"](1) + "MB). Max: " + MAX_FILE_SIZE_MB + 'MB');
    const _0xb1d2ba = _0x4015fe || path["join"](_0x2b8c6f["hhTqI"](tmpdir), "vanguard_shazam_" + Date["now"]() + _0x25df43);
    try {
      const _0x56f5a5 = await _0x2b8c6f["uQroT"](downloadContentFromMessage, _0x2881b3[_0x4c4b72], _0x445f3d),
        _0x3a6ebd = fs["createWriteStream"](_0xb1d2ba);
      let _0x2390ee = 0;
      const _0x4fad5c = new Transform({
        'transform'(_0x13fcd3, _0x130546, _0x57ffba) {
          _0x2390ee += _0x13fcd3["length"];
          if (_0x2b8c6f["GYCNN"](_0x2390ee, MAX_FILE_SIZE_BYTES)) return _0x3a6ebd["destroy"](), _0x2b8c6f["aTFrv"](_0x57ffba, new Error("Stream exceeded 50MB limit mid-download"));
          _0x2b8c6f["uQroT"](_0x57ffba, null, _0x13fcd3);
        }
      });
      await _0x2b8c6f["NMUCe"](pipeline, _0x56f5a5, _0x4fad5c, _0x3a6ebd);
      if (_0x2b8c6f["ZhrAA"](fs["statSync"](_0xb1d2ba)["size"], 0)) throw new Error(_0x2b8c6f["uZPEV"]);
      return {
        'filePath': _0xb1d2ba,
        'ext': _0x25df43,
        'type': _0x4c4b72
      };
    } catch (_0x54b972) {
      try {
        fs["unlinkSync"](_0xb1d2ba);
      } catch (_0x1897fb) {}
      throw _0x54b972;
    }
  }
  return null;
}
function extractAudioFromVideo(_0x7f0d03) {
  const _0x1c7d6c = {
    'qZmdV': function (_0x1310ce, _0xd94692) {
      return _0x1310ce(_0xd94692);
    },
    'ZmpmQ': function (_0x4e5f57, _0x277aae) {
      return _0x4e5f57 === _0x277aae;
    },
    'LKOPx': function (_0x42033d, _0x1f9fa2) {
      return _0x42033d(_0x1f9fa2);
    },
    'pweFp': "ffmpeg produced an empty audio file",
    'OHvQk': ".audio.mp3",
    'RFREx': "-vn",
    'VBpKU': "-acodec",
    'Lovxo': "libmp3lame",
    'EsMxg': "-ar",
    'IkoRb': "44100",
    'ZiOwj': "-ac",
    'HLnJG': "-b:a",
    'nqZKL': "128k",
    'hKHiC': "180",
    'YnvBY': function (_0x4afa86, _0x1193fc, _0x504a49, _0x48f381, _0x2e09f1) {
      return _0x4afa86(_0x1193fc, _0x504a49, _0x48f381, _0x2e09f1);
    },
    'AtLpa': "ffmpeg"
  };
  return new Promise((_0x1eacf3, _0x5d6a0f) => {
    const _0x464f67 = {
        'oPxnD': function (_0x45a791, _0x29ce68) {
          return _0x1c7d6c["qZmdV"](_0x45a791, _0x29ce68);
        },
        'lgUGR': function (_0x237191, _0x185377) {
          return _0x1c7d6c["ZmpmQ"](_0x237191, _0x185377);
        },
        'nuzgS': function (_0x2679b1, _0x1d2742) {
          return _0x1c7d6c["LKOPx"](_0x2679b1, _0x1d2742);
        },
        'AgxYM': _0x1c7d6c["pweFp"]
      },
      _0xcafcde = _0x7f0d03["replace"](path["extname"](_0x7f0d03), _0x1c7d6c["OHvQk"]),
      _0x2d5f3e = ['-y', '-i', _0x7f0d03, _0x1c7d6c["RFREx"], _0x1c7d6c["VBpKU"], _0x1c7d6c["Lovxo"], _0x1c7d6c["EsMxg"], _0x1c7d6c["IkoRb"], _0x1c7d6c["ZiOwj"], '2', _0x1c7d6c["HLnJG"], _0x1c7d6c["nqZKL"], '-t', _0x1c7d6c["hKHiC"], _0xcafcde];
    _0x1c7d6c["YnvBY"](execFile, _0x1c7d6c["AtLpa"], _0x2d5f3e, {
      'timeout': FFMPEG_TIMEOUT_MS
    }, _0xe34750 => {
      if (_0xe34750) return _0x464f67["oPxnD"](_0x5d6a0f, new Error("ffmpeg failed: " + _0xe34750["message"]));
      if (!fs["existsSync"](_0xcafcde) || _0x464f67["lgUGR"](fs["statSync"](_0xcafcde)["size"], 0)) return _0x464f67["nuzgS"](_0x5d6a0f, new Error(_0x464f67["AgxYM"]));
      _0x464f67["oPxnD"](_0x1eacf3, _0xcafcde);
    });
  });
}
async function recogniseWithRetry(_0x2cfe80) {
  const _0x246d79 = {
    'jpQoj': function (_0x4e0cdd, _0x4568c6) {
      return _0x4e0cdd <= _0x4568c6;
    },
    'OZTXM': "en-US",
    'YvFTm': "No match in Shazam response",
    'OsWuZ': function (_0x3a3ad6, _0x5f3bbe) {
      return _0x3a3ad6 < _0x5f3bbe;
    },
    'kbBUi': function (_0x42931d, _0x59f9ce) {
      return _0x42931d - _0x59f9ce;
    },
    'LhizS': function (_0x1a00d6, _0x3bc098) {
      return _0x1a00d6 / _0x3bc098;
    },
    'xNqiH': "All Shazam attempts exhausted"
  };
  let _0x310024 = null;
  for (let _0xc10d66 = 1; _0x246d79["jpQoj"](_0xc10d66, MAX_ATTEMPTS); _0xc10d66++) {
    try {
      console["log"]("[shazam] Attempt 1/3");
      const _0x2398e9 = await Promise["race"]([shazam["recognise"](_0x2cfe80, _0x246d79["OZTXM"]), new Promise((_0x281a60, _0x56a5b6) => setTimeout(() => _0x56a5b6(new Error("Shazam timeout")), SHAZAM_TIMEOUT_MS))]);
      if (_0x2398e9?.["track"]) return _0x2398e9;
      _0x310024 = new Error(_0x246d79["YvFTm"]);
    } catch (_0x644fab) {
      _0x310024 = _0x644fab, console["warn"]("[shazam] Attempt 1 failed: " + _0x644fab["message"]);
    }
    if (_0x246d79["OsWuZ"](_0xc10d66, MAX_ATTEMPTS)) {
      const _0x17df83 = RETRY_DELAYS_MS[_0x246d79["kbBUi"](_0xc10d66, 1)] ?? 6000;
      console["log"]("[shazam] Retrying in " + _0x246d79["LhizS"](_0x17df83, 1000) + "s..."), await new Promise(_0x211b23 => setTimeout(_0x211b23, _0x17df83));
    }
  }
  throw _0x310024 ?? new Error(_0x246d79["xNqiH"]);
}
function formatResult(_0xf0b9ca) {
  const _0x2c7c75 = {
      'mkedJ': "Unknown"
    },
    _0x273238 = _0xf0b9ca["sections"]?.["find"](_0x265304 => _0x265304["type"] === "SONG"),
    _0x49c403 = _0xf0b9ca["title"] || _0x2c7c75["mkedJ"],
    _0xafcf96 = _0xf0b9ca["subtitle"] || _0x2c7c75["mkedJ"],
    _0x3716b2 = _0x273238?.["metadata"]?.["find"](_0x1b232a => _0x1b232a["title"] === "Album")?.["text"] || null,
    _0x371ff2 = _0x273238?.["metadata"]?.["find"](_0x4b9922 => _0x4b9922["title"] === "Released")?.["text"] || null,
    _0x3f0801 = _0xf0b9ca["genres"]?.["primary"] || null,
    _0x5def5b = _0xf0b9ca["hub"]?.["providers"]?.["find"](_0x4bccb2 => _0x4bccb2["type"] === "SPOTIFY")?.["actions"]?.[0]?.["uri"] || null,
    _0xcaf81a = ['*' + _0x49c403 + '*', "*Artist:* " + _0xafcf96];
  if (_0x3716b2) _0xcaf81a["push"]("\uD83D\uDCBF*Album:* " + _0x3716b2);
  if (_0x3f0801) _0xcaf81a["push"]("*\uD83D\uDC9DGenre:* " + _0x3f0801);
  if (_0x371ff2) _0xcaf81a["push"]("\u23F0*Year:* " + _0x371ff2);
  if (_0x5def5b) _0xcaf81a["push"]("\n _\u26D3\uFE0F\u200D\uD83D\uDCA5*Spotify:* " + _0x5def5b + '_');
  return _0xcaf81a["join"]('\x0a');
}
function cleanReason(_0x40b9f1) {
  const _0x4062e7 = {
      'WHfZs': function (_0x494444, _0x58bf6e) {
        return _0x494444(_0x58bf6e);
      },
      'RxODj': "too large",
      'INjde': "exceeded",
      'TzEcT': "timeout",
      'GpPRr': "Shazam timed out \u2014 try a shorter or clearer clip",
      'keZar': "No match",
      'vjmfI': "Song not recognized \u2014 try a clearer or longer clip",
      'JTNdD': "ffmpeg",
      'vZYTD': "Could not extract audio from video",
      'DZLPl': "empty",
      'OAyYf': "Downloaded file was empty \u2014 media may be corrupted",
      'oKhGS': "Network error reaching Shazam",
      'MuZgz': "All Shazam",
      'sTumO': "All retry attempts exhausted without a match"
    },
    _0x2c606f = _0x40b9f1?.["message"] || _0x4062e7["WHfZs"](String, _0x40b9f1);
  if (_0x2c606f["includes"](_0x4062e7["RxODj"])) return _0x2c606f;
  if (_0x2c606f["includes"](_0x4062e7["INjde"])) return _0x2c606f;
  if (_0x2c606f["includes"](_0x4062e7["TzEcT"])) return _0x4062e7["GpPRr"];
  if (_0x2c606f["includes"](_0x4062e7["keZar"])) return _0x4062e7["vjmfI"];
  if (_0x2c606f["includes"](_0x4062e7["JTNdD"])) return _0x4062e7["vZYTD"];
  if (_0x2c606f["includes"](_0x4062e7["DZLPl"])) return _0x4062e7["OAyYf"];
  if (/ENOTFOUND|ECONNRESET|network/i["test"](_0x2c606f)) return _0x4062e7["oKhGS"];
  if (_0x2c606f["includes"](_0x4062e7["MuZgz"])) return _0x4062e7["sTumO"];
  return _0x2c606f["slice"](0, 120);
}
module["exports"] = async _0x270cfd => {
  const _0x40028f = {
      'LNRxW': function (_0x28a95c) {
        return _0x28a95c();
      },
      'XhAOV': function (_0x4a74e5, _0x5d25a3, _0x7ca40e) {
        return _0x4a74e5(_0x5d25a3, _0x7ca40e);
      },
      'GhMFd': "too large",
      'BMPFp': "exceeded",
      'SZipE': function (_0x404383, _0x37248d) {
        return _0x404383(_0x37248d);
      },
      'pPXOk': function (_0x4e8352, _0x1fd29d) {
        return _0x4e8352 && _0x1fd29d;
      },
      'YrQvI': function (_0x407772, _0x378301) {
        return _0x407772 === _0x378301;
      },
      'zYuYo': "videoMessage",
      'DCQaI': function (_0x42523e, _0x349ad8) {
        return _0x42523e(_0x349ad8);
      },
      'Txofa': function (_0x10bc3c, _0x47c2c2) {
        return _0x10bc3c(_0x47c2c2);
      },
      'ECdDS': function (_0x4a38a0, _0x2bddf4) {
        return _0x4a38a0(_0x2bddf4);
      },
      'VZvvb': function (_0x54fb22, _0x2c32f1) {
        return _0x54fb22(_0x2c32f1);
      },
      'Zxwli': "[shazam] Error:",
      'ilEUh': function (_0x4399ae, _0x1564eb) {
        return _0x4399ae(_0x1564eb);
      },
      'vJcFp': function (_0x1d5af0, _0x2fcc47) {
        return _0x1d5af0(_0x2fcc47);
      },
      'kkDfp': function (_0x13dfb7, _0x4b4160) {
        return _0x13dfb7 !== _0x4b4160;
      }
    },
    {
      sock: _0x3fa64f,
      msg: _0xfa1f1f,
      jid: _0x1d5e25,
      quoted: _0x3b2d4e,
      reply: _0x365d48,
      prefix: _0x18893d,
      command: _0x4733c6
    } = _0x270cfd,
    _0x557bd0 = _0xfa1f1f["message"],
    _0x2c197a = _0x3b2d4e?.["message"] || null,
    _0x367480 = path["join"](_0x40028f["LNRxW"](tmpdir), "vanguard_shazam_" + Date["now"]() + ".tmp");
  let _0x339ee1 = null;
  try {
    let _0x4714c2 = null;
    try {
      _0x4714c2 = await _0x40028f["XhAOV"](streamMediaToDisk, _0x557bd0, _0x367480);
    } catch (_0x60ee8b) {
      if (_0x60ee8b["message"]["includes"](_0x40028f["GhMFd"]) || _0x60ee8b["message"]["includes"](_0x40028f["BMPFp"])) return _0x40028f["SZipE"](_0x365d48, '❌\x20' + _0x60ee8b["message"]);
      throw _0x60ee8b;
    }
    if (_0x40028f["pPXOk"](!_0x4714c2, _0x2c197a)) try {
      _0x4714c2 = await _0x40028f["XhAOV"](streamMediaToDisk, _0x2c197a, _0x367480);
    } catch (_0x9a95e2) {
      if (_0x9a95e2["message"]["includes"](_0x40028f["GhMFd"]) || _0x9a95e2["message"]["includes"](_0x40028f["BMPFp"])) return _0x40028f["SZipE"](_0x365d48, '❌\x20' + _0x9a95e2["message"]);
      throw _0x9a95e2;
    }
    if (!_0x4714c2) return _0x40028f["SZipE"](_0x365d48, "\u274C Reply to an audio or video with " + _0x18893d + _0x4733c6);
    _0x339ee1 = _0x4714c2["filePath"];
    _0x40028f["YrQvI"](_0x4714c2["type"], _0x40028f["zYuYo"]) && (_0x339ee1 = await _0x40028f["DCQaI"](extractAudioFromVideo, _0x4714c2["filePath"]));
    const _0x17501d = await _0x40028f["Txofa"](recogniseWithRetry, _0x339ee1);
    await _0x40028f["ECdDS"](_0x365d48, _0x40028f["VZvvb"](formatResult, _0x17501d["track"]));
  } catch (_0x4307f0) {
    console["error"](_0x40028f["Zxwli"], _0x4307f0["message"]), await _0x40028f["ilEUh"](_0x365d48, '❌\x20' + _0x40028f["vJcFp"](cleanReason, _0x4307f0));
  } finally {
    if (_0x339ee1 && _0x40028f["kkDfp"](_0x339ee1, _0x367480)) try {
      fs["unlinkSync"](_0x339ee1);
    } catch (_0x570944) {}
    try {
      fs["unlinkSync"](_0x367480);
    } catch (_0x41538d) {}
  }
};
