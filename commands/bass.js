const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x4f95da => {
    const _0x26995f = {
        'GLkkS': function (_0x411824, _0x5bf0d2, _0x5c4e3a) {
          return _0x411824(_0x5bf0d2, _0x5c4e3a);
        },
        'cnexT': "bass",
        'kMIKB': "audio/mpeg",
        'hfWwA': "video",
        'FHVgE': "\u2705 Bass Boosted"
      },
      _0x2d2ca7 = await _0x26995f["GLkkS"](processMedia, _0x4f95da, _0x26995f["cnexT"]);
    if (!_0x2d2ca7) return;
    const _0x2c33d4 = _0x2d2ca7["mimetype"] || _0x26995f["kMIKB"];
    _0x2c33d4["includes"](_0x26995f["hfWwA"]) ? await _0x4f95da["sock"]["sendMessage"](_0x4f95da["jid"], {
      'video': _0x2d2ca7["buffer"],
      'caption': _0x26995f["FHVgE"]
    }, {
      'quoted': _0x4f95da["msg"]
    }) : await _0x4f95da["sock"]["sendMessage"](_0x4f95da["jid"], {
      'audio': _0x2d2ca7["buffer"],
      'mimetype': _0x2c33d4
    }, {
      'quoted': _0x4f95da["msg"]
    });
  };
exec["name"] = "bass", exec["category"] = "tools", module["exports"] = exec;
