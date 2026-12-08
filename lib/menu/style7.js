const fs = require('fs');
module["exports"] = function (_0x45c761) {
  const _0x1b004b = {
      'penvL': function (_0x3e0341, _0x1c817c) {
        return _0x3e0341 || _0x1c817c;
      },
      'hLHie': "none",
      'jnGuO': "video/mp4"
    },
    {
      botName: _0x1fcb36,
      p: _0x528b16,
      ping: _0xa6e6bd,
      ramPercent: _0x455d26,
      progressBar: _0xc6348e,
      ramLabel: _0x1a5119,
      version: _0x5393c4,
      mode: _0xc3c703,
      time: _0x282bff,
      uptime: _0x463e97,
      cmdCount: _0x1c287e,
      quote: _0x481ae2,
      timezone: _0x3d3df4,
      categories: _0x3e7dbc,
      menuVideoPath: _0x412ff2,
      developer: _0x49405b
    } = _0x45c761;
  let _0x32b029 = "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83E\uDD16 " + _0x1fcb36 + " \uD83E\uDD16\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83D\uDEE0\uFE0F Prefix: " + _0x1b004b["penvL"](_0x528b16, _0x1b004b["hLHie"]) + "\n\u2503 \uD83D\uDCBE Host: Panel\n\u2503 \u26A1 Speed: " + _0xa6e6bd + "\n\u2503 \uD83D\uDCBF Ram : [" + _0xc6348e + ']\x20' + _0x455d26 + "% \n\u2503 \uD83D\uDCCA *Usage:* " + _0x1a5119 + "\n\u2503 \uD83D\uDCBB Version: " + _0x5393c4 + "\n\u2503 \uD83D\uDEE1\uFE0F Mode: " + _0xc3c703["toUpperCase"]() + "\n\u2503 \uD83D\uDD50 Time: " + _0x282bff + "\n\u2503 \uD83C\uDF10 *Timezone:* " + _0x3d3df4 + "\n\u2503 \u23F1\uFE0F Uptime: " + _0x463e97 + "\n\u2503 \uD83E\uDDE9 Modules: " + _0x1c287e + "+\n\u2503 \uD83E\uDD64 Developer: " + _0x49405b + "\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83D\uDCAC Quote:\n\u2503 " + _0x481ae2 + "\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n";
  for (const _0x23729a of _0x3e7dbc) {
    _0x32b029 += "\u256D\u2500\u2534\u274D\u300C " + _0x23729a["name"] + " \u300D\u274D\n";
    for (const _0x12440d of _0x23729a["commands"]) {
      _0x32b029 += "\u2502\u2605 " + _0x528b16 + _0x12440d + '\x0a';
    }
    _0x32b029 += "\u2570\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u274D\n\n";
  }
  return _0x32b029 += '>\x20' + _0x1fcb36 + " | Made With Love By " + _0x49405b, _0x412ff2 && fs["existsSync"](_0x412ff2) ? {
    'video': fs["readFileSync"](_0x412ff2),
    'caption': _0x32b029,
    'mimetype': _0x1b004b["jnGuO"]
  } : {
    'text': _0x32b029
  };
};
