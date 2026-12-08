const googleTTS = require("google-tts-api"),
  {
    execSync
  } = require("child_process"),
  fs = require('fs'),
  path = require("path"),
  tmpDir = path["join"](__dirname, '..', "tmp");
module["exports"] = async _0x6918b6 => {
  const _0x2114d9 = {
      'PyfSc': function (_0x3b9448, _0x2ec52d) {
        return _0x3b9448 + _0x2ec52d;
      },
      'lVCof': function (_0x513bbf, _0x16db03) {
        return _0x513bbf + _0x16db03;
      },
      'lITBG': function (_0x43db97, _0x146fed) {
        return _0x43db97 + _0x146fed;
      },
      'Eqhdf': function (_0x4231c7, _0x3b3311) {
        return _0x4231c7 + _0x3b3311;
      },
      'WMnuu': function (_0x46690f, _0x272207) {
        return _0x46690f + _0x272207;
      },
      'iWgKx': "\u274C Invalid language code! Use exactly two letters after #, e.g. `#fr`",
      'yAiUj': "\u274C Please provide text after the language code.",
      'iqWLz': function (_0x25c00c, _0x2e3f6c) {
        return _0x25c00c > _0x2e3f6c;
      },
      'UIBzQ': "\u274C Text is too long! Maximum 200 characters allowed.",
      'YwFbr': "https://translate.google.com",
      'FzxUM': "base64",
      'klIwg': function (_0x4e93b9, _0x2c6619, _0x4501b4) {
        return _0x4e93b9(_0x2c6619, _0x4501b4);
      },
      'BfvKX': "ignore",
      'iLqcK': "audio/ogg; codecs=opus",
      'OiVcO': "[TTS]",
      'uXYRc': "\u274C Failed to generate speech."
    },
    {
      sock: _0x1d49ab,
      msg: _0xe75057,
      args: _0x117c2c,
      prefix: _0xfc8a97
    } = _0x6918b6;
  let _0x1a3704 = _0x117c2c["join"]('\x20')["trim"]();
  if (!_0x1a3704) return _0x6918b6["reply"](_0x2114d9["PyfSc"](_0x2114d9["lVCof"](_0x2114d9["lITBG"](_0x2114d9["Eqhdf"](_0x2114d9["WMnuu"](_0x2114d9["PyfSc"](_0x2114d9["Eqhdf"]("\uD83D\uDDE3\uFE0F *Text to Speech3*\n\n", "Usage:\n"), _0xfc8a97 + "tts3 Your text here\n\n"), "For other languages:\n"), _0xfc8a97 + "tts3 #fr Bonjour\n"), _0xfc8a97 + "tts3 #hi Namaste\n"), _0xfc8a97 + "tts3 #sw Habari yako\n\n"), "Only 2\u2011letter language codes after # are accepted."));
  let _0x38c48a = 'en';
  const _0x2249fd = _0x117c2c[0];
  if (_0x2249fd && _0x2249fd["startsWith"]('#')) {
    const _0xd68a76 = _0x2249fd["slice"](1)["toLowerCase"]();
    if (/^[a-z]{2}$/["test"](_0xd68a76)) _0x38c48a = _0xd68a76, _0x1a3704 = _0x117c2c["slice"](1)["join"]('\x20')["trim"]();else return _0x6918b6["reply"](_0x2114d9["iWgKx"]);
  }
  if (!_0x1a3704) return _0x6918b6["reply"](_0x2114d9["yAiUj"]);
  if (_0x2114d9["iqWLz"](_0x1a3704["length"], 200)) return _0x6918b6["reply"](_0x2114d9["UIBzQ"]);
  let _0x2eb35b, _0x3d46fc;
  try {
    fs["mkdirSync"](tmpDir, {
      'recursive': !![]
    });
    const _0x2a3717 = await googleTTS["getAudioBase64"](_0x1a3704, {
        'lang': _0x38c48a,
        'slow': ![],
        'host': _0x2114d9["YwFbr"]
      }),
      _0x21e4c6 = Buffer["from"](_0x2a3717, _0x2114d9["FzxUM"]);
    _0x2eb35b = path["join"](tmpDir, "tts_" + Date["now"]() + ".mp3"), _0x3d46fc = path["join"](tmpDir, "tts_" + Date["now"]() + ".ogg"), fs["writeFileSync"](_0x2eb35b, _0x21e4c6), _0x2114d9["klIwg"](execSync, "ffmpeg -y -i \"" + _0x2eb35b + "\" -c:a libopus -b:a 16k \"" + _0x3d46fc + '\x22', {
      'stdio': _0x2114d9["BfvKX"]
    }), await _0x1d49ab["sendMessage"](_0xe75057["key"]["remoteJid"], {
      'audio': fs["readFileSync"](_0x3d46fc),
      'mimetype': _0x2114d9["iLqcK"],
      'ptt': !![]
    }, {
      'quoted': _0xe75057
    });
  } catch (_0x2d3a5e) {
    console["error"](_0x2114d9["OiVcO"], _0x2d3a5e), _0x6918b6["reply"](_0x2114d9["uXYRc"]);
  } finally {
    try {
      if (_0x2eb35b) fs["unlinkSync"](_0x2eb35b);
    } catch (_0x55f3da) {}
    try {
      if (_0x3d46fc) fs["unlinkSync"](_0x3d46fc);
    } catch (_0x5c21c7) {}
  }
};
