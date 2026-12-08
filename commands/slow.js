const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x1d129f => {
    const _0x48c630 = {
        'AaQei': function (_0x2ec330, _0x2b476e, _0x530164) {
          return _0x2ec330(_0x2b476e, _0x530164);
        },
        'jbsWW': "slow",
        'igzWZ': "video/mp4",
        'ecpdI': "audio",
        'sIKyI': "\u2705 Slowed"
      },
      _0x30e22c = await _0x48c630["AaQei"](processMedia, _0x1d129f, _0x48c630["jbsWW"]);
    if (!_0x30e22c) return;
    const _0x53d968 = _0x30e22c["mimetype"] || _0x48c630["igzWZ"];
    _0x53d968["includes"](_0x48c630["ecpdI"]) ? await _0x1d129f["sock"]["sendMessage"](_0x1d129f["jid"], {
      'audio': _0x30e22c["buffer"],
      'mimetype': _0x53d968
    }, {
      'quoted': _0x1d129f["msg"]
    }) : await _0x1d129f["sock"]["sendMessage"](_0x1d129f["jid"], {
      'video': _0x30e22c["buffer"],
      'caption': _0x48c630["sIKyI"]
    }, {
      'quoted': _0x1d129f["msg"]
    });
  };
exec["name"] = "slow", exec["category"] = "tools", module["exports"] = exec;
