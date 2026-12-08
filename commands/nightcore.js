const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x36042a => {
    const _0x51d6a6 = {
        'PFFUL': function (_0x386533, _0x4f227d, _0x2e9306) {
          return _0x386533(_0x4f227d, _0x2e9306);
        },
        'jKVjq': "nightcore",
        'teSJV': "audio/mpeg",
        'lKxYs': "video",
        'KZjFW': "\u2705 Nightcore"
      },
      _0x5d5362 = await _0x51d6a6["PFFUL"](processMedia, _0x36042a, _0x51d6a6["jKVjq"]);
    if (!_0x5d5362) return;
    const _0x21f2ea = _0x5d5362["mimetype"] || _0x51d6a6["teSJV"];
    _0x21f2ea["includes"](_0x51d6a6["lKxYs"]) ? await _0x36042a["sock"]["sendMessage"](_0x36042a["jid"], {
      'video': _0x5d5362["buffer"],
      'caption': _0x51d6a6["KZjFW"]
    }, {
      'quoted': _0x36042a["msg"]
    }) : await _0x36042a["sock"]["sendMessage"](_0x36042a["jid"], {
      'audio': _0x5d5362["buffer"],
      'mimetype': _0x21f2ea
    }, {
      'quoted': _0x36042a["msg"]
    });
  };
exec["name"] = "nightcore", exec["category"] = "tools", module["exports"] = exec;
