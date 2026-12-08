const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x3c4d3a => {
    const _0x4f2e5e = {
        'bwcYV': function (_0x480d1a, _0x220691, _0x1eedfc) {
          return _0x480d1a(_0x220691, _0x1eedfc);
        },
        'CCnhs': "reverse",
        'UIIMK': "video/mp4",
        'BZbhQ': "audio",
        'tdmSQ': "\u2705 Reversed"
      },
      _0x2b4ff1 = await _0x4f2e5e["bwcYV"](processMedia, _0x3c4d3a, _0x4f2e5e["CCnhs"]);
    if (!_0x2b4ff1) return;
    const _0x447cf8 = _0x2b4ff1["mimetype"] || _0x4f2e5e["UIIMK"];
    _0x447cf8["includes"](_0x4f2e5e["BZbhQ"]) ? await _0x3c4d3a["sock"]["sendMessage"](_0x3c4d3a["jid"], {
      'audio': _0x2b4ff1["buffer"],
      'mimetype': _0x447cf8
    }, {
      'quoted': _0x3c4d3a["msg"]
    }) : await _0x3c4d3a["sock"]["sendMessage"](_0x3c4d3a["jid"], {
      'video': _0x2b4ff1["buffer"],
      'caption': _0x4f2e5e["tdmSQ"]
    }, {
      'quoted': _0x3c4d3a["msg"]
    });
  };
exec["name"] = "reverse", exec["category"] = "tools", module["exports"] = exec;
