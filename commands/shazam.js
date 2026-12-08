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
async function streamMediaToDisk(_0x5b842f, _0x4bf90f) {
  const _0x4585fb = {
    'MiTmY': function (_0x14b55f, _0x2e71da) {
      return _0x14b55f > _0x2e71da;
    },
    'kfGcV': function (_0x387c6c, _0x355ae3) {
      return _0x387c6c(_0x355ae3);
    },
    'DGzir': function (_0x505234, _0x58f8c3, _0x5a4495) {
      return _0x505234(_0x58f8c3, _0x5a4495);
    },
    'IvLUK': function (_0x6d4ec6, _0x5ae36a) {
      return _0x6d4ec6 > _0x5ae36a;
    },
    'KZgRW': function (_0x409130, _0x38239e) {
      return _0x409130 / _0x38239e;
    },
    'xqTqm': function (_0x5881cf) {
      return _0x5881cf();
    },
    'OWIgL': function (_0x3284bc, _0xb18652, _0x584d66, _0x1c257d) {
      return _0x3284bc(_0xb18652, _0x584d66, _0x1c257d);
    },
    'aIWim': function (_0x2fd0c6, _0x4ff5fe) {
      return _0x2fd0c6 === _0x4ff5fe;
    },
    'lQHSb': "Downloaded file is empty"
  };
  if (!_0x5b842f) return null;
  for (const {
    key: _0xff0898,
    type: _0x9c604d,
    ext: _0x129ccb
  } of MEDIA_TYPES) {
    if (!_0x5b842f[_0xff0898]) continue;
    const _0x435fd0 = _0x5b842f[_0xff0898]?.["fileLength"] ? _0x4585fb["kfGcV"](Number, _0x5b842f[_0xff0898]["fileLength"]) : null;
    if (_0x435fd0 && _0x4585fb["IvLUK"](_0x435fd0, MAX_FILE_SIZE_BYTES)) throw new Error("Media too large (" + _0x4585fb["KZgRW"](_0x4585fb["KZgRW"](_0x435fd0, 1024), 1024)["toFixed"](1) + "MB). Max: " + MAX_FILE_SIZE_MB + 'MB');
    const _0x1bf782 = _0x4bf90f || path["join"](_0x4585fb["xqTqm"](tmpdir), "vanguard_shazam_" + Date["now"]() + _0x129ccb);
    try {
      const _0xd8fc82 = await _0x4585fb["DGzir"](downloadContentFromMessage, _0x5b842f[_0xff0898], _0x9c604d),
        _0x3ef922 = fs["createWriteStream"](_0x1bf782);
      let _0x56ff7a = 0;
      const _0x44189a = new Transform({
        'transform'(_0x2c94f7, _0x510055, _0x389714) {
          _0x56ff7a += _0x2c94f7["length"];
          if (_0x4585fb["MiTmY"](_0x56ff7a, MAX_FILE_SIZE_BYTES)) return _0x3ef922["destroy"](), _0x4585fb["kfGcV"](_0x389714, new Error("Stream exceeded 50MB limit mid-download"));
          _0x4585fb["DGzir"](_0x389714, null, _0x2c94f7);
        }
      });
      await _0x4585fb["OWIgL"](pipeline, _0xd8fc82, _0x44189a, _0x3ef922);
      if (_0x4585fb["aIWim"](fs["statSync"](_0x1bf782)["size"], 0)) throw new Error(_0x4585fb["lQHSb"]);
      return {
        'filePath': _0x1bf782,
        'ext': _0x129ccb,
        'type': _0xff0898
      };
    } catch (_0x2669ba) {
      try {
        fs["unlinkSync"](_0x1bf782);
      } catch (_0x30325c) {}
      throw _0x2669ba;
    }
  }
  return null;
}
function extractAudioFromVideo(_0x416523) {
  const _0x2c92be = {
    'UkRcX': function (_0x5077d7, _0x1f99d5) {
      return _0x5077d7(_0x1f99d5);
    },
    'RewSd': function (_0x699b6d, _0x1dc40e) {
      return _0x699b6d === _0x1dc40e;
    },
    'PzICD': "ffmpeg produced an empty audio file",
    'nJvGj': ".audio.mp3",
    'yhzuz': "-vn",
    'iCxgl': "-acodec",
    'pUyil': "libmp3lame",
    'WlKhZ': "-ar",
    'sPzLK': "44100",
    'kjIDU': "-ac",
    'driOL': "-b:a",
    'iTORR': "128k",
    'tCzkc': "180",
    'voZdc': function (_0x36fc5c, _0xe71c79, _0x35b1fb, _0x41e062, _0xa647ff) {
      return _0x36fc5c(_0xe71c79, _0x35b1fb, _0x41e062, _0xa647ff);
    },
    'hjhOI': "ffmpeg"
  };
  return new Promise((_0x38b747, _0x1cc6c8) => {
    const _0x5054db = {
        'MqFfW': function (_0x552ff5, _0x3b614e) {
          return _0x2c92be["UkRcX"](_0x552ff5, _0x3b614e);
        },
        'xTxUn': function (_0x161edc, _0x2391e1) {
          return _0x2c92be["RewSd"](_0x161edc, _0x2391e1);
        },
        'xzUYx': _0x2c92be["PzICD"],
        'REMqX': function (_0xbea463, _0x2caa72) {
          return _0x2c92be["UkRcX"](_0xbea463, _0x2caa72);
        }
      },
      _0x1f837e = _0x416523["replace"](path["extname"](_0x416523), _0x2c92be["nJvGj"]),
      _0x541096 = ['-y', '-i', _0x416523, _0x2c92be["yhzuz"], _0x2c92be["iCxgl"], _0x2c92be["pUyil"], _0x2c92be["WlKhZ"], _0x2c92be["sPzLK"], _0x2c92be["kjIDU"], '2', _0x2c92be["driOL"], _0x2c92be["iTORR"], '-t', _0x2c92be["tCzkc"], _0x1f837e];
    _0x2c92be["voZdc"](execFile, _0x2c92be["hjhOI"], _0x541096, {
      'timeout': FFMPEG_TIMEOUT_MS
    }, _0x1bb444 => {
      if (_0x1bb444) return _0x5054db["MqFfW"](_0x1cc6c8, new Error("ffmpeg failed: " + _0x1bb444["message"]));
      if (!fs["existsSync"](_0x1f837e) || _0x5054db["xTxUn"](fs["statSync"](_0x1f837e)["size"], 0)) return _0x5054db["MqFfW"](_0x1cc6c8, new Error(_0x5054db["xzUYx"]));
      _0x5054db["REMqX"](_0x38b747, _0x1f837e);
    });
  });
}
async function recogniseWithRetry(_0xe89ea5) {
  const _0x3f2f58 = {
    'cVYqi': function (_0x3a0713, _0x39403a) {
      return _0x3a0713 <= _0x39403a;
    },
    'XKfVg': "en-US",
    'kQCAY': "No match in Shazam response",
    'VKZuK': function (_0x31864c, _0x162a75) {
      return _0x31864c < _0x162a75;
    },
    'EqmGq': function (_0x3b066a, _0x2f23ef) {
      return _0x3b066a - _0x2f23ef;
    },
    'tuATM': function (_0x208826, _0x45c4b3) {
      return _0x208826 / _0x45c4b3;
    },
    'AbtWv': "All Shazam attempts exhausted"
  };
  let _0x3533d9 = null;
  for (let _0x24447c = 1; _0x3f2f58["cVYqi"](_0x24447c, MAX_ATTEMPTS); _0x24447c++) {
    try {
      console["log"]("[shazam] Attempt 1/3");
      const _0x17ba39 = await Promise["race"]([shazam["recognise"](_0xe89ea5, _0x3f2f58["XKfVg"]), new Promise((_0x980be3, _0x496dce) => setTimeout(() => _0x496dce(new Error("Shazam timeout")), SHAZAM_TIMEOUT_MS))]);
      if (_0x17ba39?.["track"]) return _0x17ba39;
      _0x3533d9 = new Error(_0x3f2f58["kQCAY"]);
    } catch (_0x3488cd) {
      _0x3533d9 = _0x3488cd, console["warn"]("[shazam] Attempt 1 failed: " + _0x3488cd["message"]);
    }
    if (_0x3f2f58["VKZuK"](_0x24447c, MAX_ATTEMPTS)) {
      const _0x1c9272 = RETRY_DELAYS_MS[_0x3f2f58["EqmGq"](_0x24447c, 1)] ?? 6000;
      console["log"]("[shazam] Retrying in " + _0x3f2f58["tuATM"](_0x1c9272, 1000) + "s..."), await new Promise(_0x46db39 => setTimeout(_0x46db39, _0x1c9272));
    }
  }
  throw _0x3533d9 ?? new Error(_0x3f2f58["AbtWv"]);
}
function formatResult(_0x37f53b) {
  const _0x16192a = {
      'qENet': "Unknown"
    },
    _0x4b1cb4 = _0x37f53b["sections"]?.["find"](_0x21fc30 => _0x21fc30["type"] === "SONG"),
    _0x919249 = _0x37f53b["title"] || _0x16192a["qENet"],
    _0x495605 = _0x37f53b["subtitle"] || _0x16192a["qENet"],
    _0x2cb1a5 = _0x4b1cb4?.["metadata"]?.["find"](_0x3b56f3 => _0x3b56f3["title"] === "Album")?.["text"] || null,
    _0x400d65 = _0x4b1cb4?.["metadata"]?.["find"](_0x341783 => _0x341783["title"] === "Released")?.["text"] || null,
    _0x2d4cc7 = _0x37f53b["genres"]?.["primary"] || null,
    _0x2cb771 = _0x37f53b["hub"]?.["providers"]?.["find"](_0x485550 => _0x485550["type"] === "SPOTIFY")?.["actions"]?.[0]?.["uri"] || null,
    _0x101888 = ['*' + _0x919249 + '*', "*Artist:* " + _0x495605];
  if (_0x2cb1a5) _0x101888["push"]("\uD83D\uDCBF*Album:* " + _0x2cb1a5);
  if (_0x2d4cc7) _0x101888["push"]("*\uD83D\uDC9DGenre:* " + _0x2d4cc7);
  if (_0x400d65) _0x101888["push"]("\u23F0*Year:* " + _0x400d65);
  if (_0x2cb771) _0x101888["push"]("\n _\u26D3\uFE0F\u200D\uD83D\uDCA5*Spotify:* " + _0x2cb771 + '_');
  return _0x101888["join"]('\x0a');
}
function cleanReason(_0x436f36) {
  const _0x388878 = {
      'vuxgp': function (_0x92dab0, _0x303f4f) {
        return _0x92dab0(_0x303f4f);
      },
      'gHYwN': "too large",
      'qCmEb': "exceeded",
      'fhTcO': "timeout",
      'wSdsZ': "Shazam timed out \u2014 try a shorter or clearer clip",
      'lhrmP': "No match",
      'ZpyMc': "Song not recognized \u2014 try a clearer or longer clip",
      'vkvhR': "ffmpeg",
      'MPRyy': "Could not extract audio from video",
      'qywhd': "empty",
      'PGCNL': "Downloaded file was empty \u2014 media may be corrupted",
      'AyAbQ': "Network error reaching Shazam",
      'zCxJC': "All Shazam",
      'cLKgh': "All retry attempts exhausted without a match"
    },
    _0x443b26 = _0x436f36?.["message"] || _0x388878["vuxgp"](String, _0x436f36);
  if (_0x443b26["includes"](_0x388878["gHYwN"])) return _0x443b26;
  if (_0x443b26["includes"](_0x388878["qCmEb"])) return _0x443b26;
  if (_0x443b26["includes"](_0x388878["fhTcO"])) return _0x388878["wSdsZ"];
  if (_0x443b26["includes"](_0x388878["lhrmP"])) return _0x388878["ZpyMc"];
  if (_0x443b26["includes"](_0x388878["vkvhR"])) return _0x388878["MPRyy"];
  if (_0x443b26["includes"](_0x388878["qywhd"])) return _0x388878["PGCNL"];
  if (/ENOTFOUND|ECONNRESET|network/i["test"](_0x443b26)) return _0x388878["AyAbQ"];
  if (_0x443b26["includes"](_0x388878["zCxJC"])) return _0x388878["cLKgh"];
  return _0x443b26["slice"](0, 120);
}
module["exports"] = async _0x66c0f => {
  const _0x35d391 = {
      'WamWZ': function (_0x32499e) {
        return _0x32499e();
      },
      'lhqep': function (_0x31a3d0, _0x33beee, _0x287b3a) {
        return _0x31a3d0(_0x33beee, _0x287b3a);
      },
      'ThLRR': "too large",
      'depOO': "exceeded",
      'OQnLD': function (_0x2afc9d, _0x2e8040) {
        return _0x2afc9d(_0x2e8040);
      },
      'RbTlr': function (_0x190ad2, _0x1e2c73) {
        return _0x190ad2 && _0x1e2c73;
      },
      'Cmcwd': function (_0x44f563, _0xcbe0c1, _0x3270a0) {
        return _0x44f563(_0xcbe0c1, _0x3270a0);
      },
      'oOpOI': function (_0x1e1237, _0x4397e8) {
        return _0x1e1237(_0x4397e8);
      },
      'UMOXJ': function (_0x5b051e, _0x5022b2) {
        return _0x5b051e === _0x5022b2;
      },
      'oycWf': "videoMessage",
      'KkASs': "[shazam] Error:",
      'FcByq': function (_0x809dfb, _0x6f8c2b) {
        return _0x809dfb(_0x6f8c2b);
      },
      'qEfwr': function (_0x43eb7c, _0x35b1b7) {
        return _0x43eb7c(_0x35b1b7);
      },
      'RjhWE': function (_0x27c966, _0x164655) {
        return _0x27c966 !== _0x164655;
      }
    },
    {
      sock: _0x1dd6be,
      msg: _0x46440c,
      jid: _0x371151,
      quoted: _0xb615d0,
      reply: _0x3e9684,
      prefix: _0x5b810b,
      command: _0x2c0bcd
    } = _0x66c0f,
    _0x26a537 = _0x46440c["message"],
    _0x47088e = _0xb615d0?.["message"] || null,
    _0x5b7a0b = path["join"](_0x35d391["WamWZ"](tmpdir), "vanguard_shazam_" + Date["now"]() + ".tmp");
  let _0x4f28c3 = null;
  try {
    let _0x47868f = null;
    try {
      _0x47868f = await _0x35d391["lhqep"](streamMediaToDisk, _0x26a537, _0x5b7a0b);
    } catch (_0x227f66) {
      if (_0x227f66["message"]["includes"](_0x35d391["ThLRR"]) || _0x227f66["message"]["includes"](_0x35d391["depOO"])) return _0x35d391["OQnLD"](_0x3e9684, '❌\x20' + _0x227f66["message"]);
      throw _0x227f66;
    }
    if (_0x35d391["RbTlr"](!_0x47868f, _0x47088e)) try {
      _0x47868f = await _0x35d391["Cmcwd"](streamMediaToDisk, _0x47088e, _0x5b7a0b);
    } catch (_0x1ca58f) {
      if (_0x1ca58f["message"]["includes"](_0x35d391["ThLRR"]) || _0x1ca58f["message"]["includes"](_0x35d391["depOO"])) return _0x35d391["oOpOI"](_0x3e9684, '❌\x20' + _0x1ca58f["message"]);
      throw _0x1ca58f;
    }
    if (!_0x47868f) return _0x35d391["oOpOI"](_0x3e9684, "\u274C Reply to an audio or video with " + _0x5b810b + _0x2c0bcd);
    _0x4f28c3 = _0x47868f["filePath"];
    _0x35d391["UMOXJ"](_0x47868f["type"], _0x35d391["oycWf"]) && (_0x4f28c3 = await _0x35d391["OQnLD"](extractAudioFromVideo, _0x47868f["filePath"]));
    const _0x11fe73 = await _0x35d391["OQnLD"](recogniseWithRetry, _0x4f28c3);
    await _0x35d391["OQnLD"](_0x3e9684, _0x35d391["oOpOI"](formatResult, _0x11fe73["track"]));
  } catch (_0x40e9b0) {
    console["error"](_0x35d391["KkASs"], _0x40e9b0["message"]), await _0x35d391["FcByq"](_0x3e9684, '❌\x20' + _0x35d391["qEfwr"](cleanReason, _0x40e9b0));
  } finally {
    if (_0x4f28c3 && _0x35d391["RjhWE"](_0x4f28c3, _0x5b7a0b)) try {
      fs["unlinkSync"](_0x4f28c3);
    } catch (_0x405975) {}
    try {
      fs["unlinkSync"](_0x5b7a0b);
    } catch (_0x4b67ee) {}
  }
};
