const axios = require("axios"),
  {
    downloadFromUguu,
    API_URL
  } = require("../lib/convertStudio"),
  exec = async _0x2d8c53 => {
    const _0x42bed0 = {
        'JJPth': "\u274C Usage: `.tts Hello how are you`",
        'bLtoE': "\u23F3 Generating voice...",
        'YkIQg': "VANGUARD-MD",
        'Hvdlq': "TTS failed",
        'cSTXL': function (_0x219150, _0x25d90a) {
          return _0x219150(_0x25d90a);
        },
        'srdiD': "audio/ogg; codecs=opus"
      },
      _0x3aa24b = _0x2d8c53["args"]["join"]('\x20');
    if (!_0x3aa24b) return _0x2d8c53["reply"](_0x42bed0["JJPth"]);
    await _0x2d8c53["reply"](_0x42bed0["bLtoE"]);
    try {
      const _0x2c5cb8 = await axios["post"](API_URL + "/api/convert/tts", {
        'text': _0x3aa24b,
        'lang': 'en',
        'bot': _0x2d8c53["config"]?.["botName"] || _0x42bed0["YkIQg"]
      }, {
        'timeout': 0xea60
      });
      if (!_0x2c5cb8["data"]?.['ok']) throw new Error(_0x2c5cb8["data"]?.["error"] || _0x42bed0["Hvdlq"]);
      const _0x2a8628 = await _0x42bed0["cSTXL"](downloadFromUguu, _0x2c5cb8["data"]["url"]);
      await _0x2d8c53["sock"]["sendMessage"](_0x2d8c53["jid"], {
        'audio': _0x2a8628,
        'mimetype': _0x42bed0["srdiD"],
        'ptt': !![]
      }, {
        'quoted': _0x2d8c53["msg"]
      });
    } catch (_0x254ab3) {
      return _0x2d8c53["reply"]("\u274C TTS error: " + _0x254ab3["message"]);
    }
  };
exec["name"] = "tts", exec["aliases"] = ["say", "voice"], exec["category"] = "tools", module["exports"] = exec;
