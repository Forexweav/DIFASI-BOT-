const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x21508a => {
    const _0x1ea3c2 = {
        'djbOO': function (_0x2fd2f4, _0x5af0d6, _0x442878) {
          return _0x2fd2f4(_0x5af0d6, _0x442878);
        },
        'KfJtX': "fast",
        'UCIFP': "video/mp4",
        'XdBrQ': "audio",
        'nirsq': "\u2705 Sped Up"
      },
      _0x144181 = await _0x1ea3c2["djbOO"](processMedia, _0x21508a, _0x1ea3c2["KfJtX"]);
    if (!_0x144181) return;
    const _0x3fbcf4 = _0x144181["mimetype"] || _0x1ea3c2["UCIFP"];
    _0x3fbcf4["includes"](_0x1ea3c2["XdBrQ"]) ? await _0x21508a["sock"]["sendMessage"](_0x21508a["jid"], {
      'audio': _0x144181["buffer"],
      'mimetype': _0x3fbcf4
    }, {
      'quoted': _0x21508a["msg"]
    }) : await _0x21508a["sock"]["sendMessage"](_0x21508a["jid"], {
      'video': _0x144181["buffer"],
      'caption': _0x1ea3c2["nirsq"]
    }, {
      'quoted': _0x21508a["msg"]
    });
  };
exec["name"] = "fast", exec["category"] = "tools", module["exports"] = exec;
