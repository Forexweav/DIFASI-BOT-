const googleTTS = require("google-tts-api"),
  {
    execSync
  } = require("child_process"),
  fs = require('fs'),
  path = require("path"),
  tmpDir = path["join"](__dirname, '..', "tmp");
module["exports"] = async _0x63fc66 => {
  const _0x2cc5e3 = {
      'ByZLd': function (_0x135bd2, _0x1beab2) {
        return _0x135bd2 + _0x1beab2;
      },
      'IUOdz': function (_0x1d43aa, _0x2fc49c) {
        return _0x1d43aa + _0x2fc49c;
      },
      'LxgID': function (_0x3d3c56, _0x13ee1f) {
        return _0x3d3c56 + _0x13ee1f;
      },
      'OVQWq': function (_0x5e5098, _0x1a2b29) {
        return _0x5e5098 + _0x1a2b29;
      },
      'QuMHe': function (_0x14af94, _0x2f80fe) {
        return _0x14af94 + _0x2f80fe;
      },
      'Ohdtw': "\u274C Invalid language code! Use exactly two letters after #, e.g. `#fr`",
      'UYwpv': "\u274C Please provide text after the language code.",
      'ePTXs': function (_0x46844d, _0x38c309) {
        return _0x46844d > _0x38c309;
      },
      'OqSSC': "\u274C Text is too long! Maximum 200 characters allowed.",
      'YoHLE': "https://translate.google.com",
      'Sonik': "base64",
      'VjIcJ': function (_0x281e27, _0x22dfa7, _0x354915) {
        return _0x281e27(_0x22dfa7, _0x354915);
      },
      'plupy': "ignore",
      'ruGsm': "audio/ogg; codecs=opus",
      'RCUCx': "[TTS]",
      'EwDcn': "\u274C Failed to generate speech."
    },
    {
      sock: _0x8586b8,
      msg: _0x4b6847,
      args: _0xf75f1f,
      prefix: _0x592d8e
    } = _0x63fc66;
  let _0x1f9815 = _0xf75f1f["join"]('\x20')["trim"]();
  if (!_0x1f9815) return _0x63fc66["reply"](_0x2cc5e3["ByZLd"](_0x2cc5e3["IUOdz"](_0x2cc5e3["LxgID"](_0x2cc5e3["OVQWq"](_0x2cc5e3["LxgID"](_0x2cc5e3["ByZLd"](_0x2cc5e3["QuMHe"]("\uD83D\uDDE3\uFE0F *Text to Speech2*\n\n", "Usage:\n"), _0x592d8e + "tts2 Your text here\n\n"), "For other languages:\n"), _0x592d8e + "tts2 #fr Bonjour\n"), _0x592d8e + "tts2 #hi Namaste\n"), _0x592d8e + "tts2 #sw Habari yako\n\n"), "Only 2\u2011letter language codes after # are accepted."));
  let _0x3203a4 = 'en';
  const _0x440bd7 = _0xf75f1f[0];
  if (_0x440bd7 && _0x440bd7["startsWith"]('#')) {
    const _0x1f20cf = _0x440bd7["slice"](1)["toLowerCase"]();
    if (/^[a-z]{2}$/["test"](_0x1f20cf)) _0x3203a4 = _0x1f20cf, _0x1f9815 = _0xf75f1f["slice"](1)["join"]('\x20')["trim"]();else return _0x63fc66["reply"](_0x2cc5e3["Ohdtw"]);
  }
  if (!_0x1f9815) return _0x63fc66["reply"](_0x2cc5e3["UYwpv"]);
  if (_0x2cc5e3["ePTXs"](_0x1f9815["length"], 200)) return _0x63fc66["reply"](_0x2cc5e3["OqSSC"]);
  let _0xbecf69, _0x84b63d;
  try {
    fs["mkdirSync"](tmpDir, {
      'recursive': !![]
    });
    const _0x21fcd6 = await googleTTS["getAudioBase64"](_0x1f9815, {
        'lang': _0x3203a4,
        'slow': ![],
        'host': _0x2cc5e3["YoHLE"]
      }),
      _0x55dd66 = Buffer["from"](_0x21fcd6, _0x2cc5e3["Sonik"]);
    _0xbecf69 = path["join"](tmpDir, "tts_" + Date["now"]() + ".mp3"), _0x84b63d = path["join"](tmpDir, "tts_" + Date["now"]() + ".ogg"), fs["writeFileSync"](_0xbecf69, _0x55dd66), _0x2cc5e3["VjIcJ"](execSync, "ffmpeg -y -i \"" + _0xbecf69 + "\" -c:a libopus -b:a 16k \"" + _0x84b63d + '\x22', {
      'stdio': _0x2cc5e3["plupy"]
    }), await _0x8586b8["sendMessage"](_0x4b6847["key"]["remoteJid"], {
      'audio': fs["readFileSync"](_0x84b63d),
      'mimetype': _0x2cc5e3["ruGsm"],
      'ptt': !![]
    }, {
      'quoted': _0x4b6847
    });
  } catch (_0x2f00c7) {
    console["error"](_0x2cc5e3["RCUCx"], _0x2f00c7), _0x63fc66["reply"](_0x2cc5e3["EwDcn"]);
  } finally {
    try {
      if (_0xbecf69) fs["unlinkSync"](_0xbecf69);
    } catch (_0x3efd99) {}
    try {
      if (_0x84b63d) fs["unlinkSync"](_0x84b63d);
    } catch (_0x4ed6b2) {}
  }
};
