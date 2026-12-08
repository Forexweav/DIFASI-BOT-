const fetch = require("node-fetch");
module["exports"] = async _0x4105e8 => {
  const _0x54c62f = {
      'biVnp': function (_0x6952fa, _0x335107) {
        return _0x6952fa(_0x335107);
      },
      'SvTGz': function (_0xd890c8, _0x2c2ddd) {
        return _0xd890c8(_0x2c2ddd);
      },
      'qsDvc': "No apps found",
      'NclNl': "unknown",
      'Kdehv': "N/A",
      'klKdp': function (_0x4f4015, _0x1d0988) {
        return _0x4f4015 / _0x1d0988;
      },
      'CZuAd': "\u274C App not found. Try another search term."
    },
    {
      sock: _0x25621b,
      msg: _0x52b41b,
      args: _0x5bcd3e,
      prefix: _0x1e2cfe
    } = _0x4105e8,
    _0x4f709a = _0x5bcd3e["join"]('\x20')["trim"]();
  if (!_0x4f709a) return _0x4105e8["reply"]("\uD83D\uDCF1 *App Search*\n\nUsage: " + _0x1e2cfe + "app <app name>\nExample: " + _0x1e2cfe + "app xender");
  try {
    const _0x4a5459 = "https://apiskeith2-production-3020.up.railway.app/search/aptoide?q=" + _0x54c62f["biVnp"](encodeURIComponent, _0x4f709a),
      _0x1b325b = await _0x54c62f["SvTGz"](fetch, _0x4a5459),
      _0x1852c4 = await _0x1b325b["json"]();
    if (!_0x1852c4["status"] || !_0x1852c4["result"]?.["datalist"]?.["list"]?.["length"]) throw new Error(_0x54c62f["qsDvc"]);
    const _0xf27f89 = _0x1852c4["result"]["datalist"]["list"][0],
      {
        name: _0x84ed2,
        size: _0x4624e5,
        icon: _0x24b91,
        file: _0xdd5f91,
        stats: _0x1ce029
      } = _0xf27f89,
      _0xcb3be4 = _0xdd5f91?.["vername"] || _0x54c62f["NclNl"],
      _0x2661b5 = _0x1ce029?.["downloads"] ? _0x1ce029["downloads"]["toLocaleString"]() : _0x54c62f["Kdehv"],
      _0x1a2c99 = _0xdd5f91?.["path"] || _0xdd5f91?.["path_alt"] || '',
      _0x117359 = "\uD83D\uDCF1 *" + _0x84ed2 + "*\n\n\uD83D\uDCE6 *Version:* " + _0xcb3be4 + "\n\uD83D\uDCCF *Size:* " + _0x54c62f["klKdp"](_0x4624e5, 1000000)["toFixed"](1) + " MB\n\u2B07\uFE0F *Downloads:* " + _0x2661b5 + "\n\uD83D\uDD17 *Download:* " + _0x1a2c99;
    await _0x25621b["sendMessage"](_0x52b41b["key"]["remoteJid"], {
      'image': {
        'url': _0x24b91
      },
      'caption': _0x117359
    }, {
      'quoted': _0x52b41b
    });
  } catch (_0x2acc87) {
    _0x4105e8["reply"](_0x54c62f["CZuAd"]);
  }
};
