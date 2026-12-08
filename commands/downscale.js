const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x2ac16f => {
    const _0x12f94f = {
      'ADHcn': function (_0x58f0ef, _0x483eb4) {
        return _0x58f0ef === _0x483eb4;
      },
      'MREwb': "downscale360",
      'ccOMl': "360",
      'AypET': function (_0x1d0f94, _0x570da0, _0x555eb6, _0x357fa0) {
        return _0x1d0f94(_0x570da0, _0x555eb6, _0x357fa0);
      },
      'gmPqH': "mp4-downscale"
    };
    let _0x2d0989 = 480;
    if (_0x12f94f["ADHcn"](_0x2ac16f["command"], _0x12f94f["MREwb"]) || _0x12f94f["ADHcn"](_0x2ac16f["args"][0], _0x12f94f["ccOMl"])) _0x2d0989 = 360;
    const _0xf18e40 = await _0x12f94f["AypET"](processMedia, _0x2ac16f, _0x12f94f["gmPqH"], {
      'width': _0x2d0989,
      'height': _0x2d0989
    });
    if (!_0xf18e40) return;
    await _0x2ac16f["sock"]["sendMessage"](_0x2ac16f["jid"], {
      'video': _0xf18e40["buffer"],
      'caption': "\u2705 Downscaled to 480p"
    }, {
      'quoted': _0x2ac16f["msg"]
    });
  };
exec["name"] = "downscale", exec["aliases"] = ["downscale480", "downscale360"], exec["category"] = "tools", module["exports"] = exec;
