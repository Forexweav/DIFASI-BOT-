const fs = require('fs');
module["exports"] = function (_0x49f6f6) {
  const _0x3d6f63 = {
      'XMvHT': function (_0x1ccbdb, _0x2a4b8d) {
        return _0x1ccbdb || _0x2a4b8d;
      },
      'UduBd': "none"
    },
    {
      botName: _0x2e5159,
      p: _0x2e1c25,
      owner: _0xce67f9,
      senderNum: _0xd8e605,
      ping: _0x310e9e,
      ramPercent: _0x4d37da,
      progressBar: _0x4a7e72,
      ramLabel: _0x2b5690,
      version: _0x1bda4b,
      mode: _0x285b8b,
      time: _0x4e20a6,
      uptime: _0x54232c,
      cmdCount: _0x33e186,
      timezone: _0x38d6b6,
      quote: _0x439797,
      categories: _0x2ba4d6,
      mentions: _0x1dc90f,
      menuImagePath: _0x4c42f1,
      developer: _0x384f67
    } = _0x49f6f6;
  let _0xe8a6c4 = "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 *\uD83E\uDD16 " + _0x2e5159 + " \uD83E\uDD16*\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83E\uDDD1\u200D\uD83D\uDCBB *Owner:* @" + _0xce67f9 + "\n\u2503 \uD83D\uDEE0\uFE0F *Prefix:* " + _0x3d6f63["XMvHT"](_0x2e1c25, _0x3d6f63["UduBd"]) + "\n\u2503 \uD83D\uDC65 *User:* @" + _0xd8e605 + "\n\u2503 \uD83D\uDCBE *Host:* Panel\n\u2503 \u26A1 *Speed:* " + _0x310e9e + "\n\u2503 \uD83D\uDCBF *Ram* : [" + _0x4a7e72 + ']\x20' + _0x4d37da + "% \n\u2503 \uD83D\uDCCA *Usage:* " + _0x2b5690 + "\n\u2503 \uD83D\uDCBB *Version:* " + _0x1bda4b + "\n\u2503 \uD83D\uDEE1\uFE0F *Mode:* " + _0x285b8b["toUpperCase"]() + "\n\u2503 \uD83D\uDD50 *Time:* " + _0x4e20a6 + "\n\u2503 \uD83C\uDF10 *Timezone:* " + _0x38d6b6 + "\n\u2503 \u23F1\uFE0F *Uptime:* " + _0x54232c + "\n\u2503 \uD83E\uDDE9 *Modules:* " + _0x33e186 + "+\n\u2503 \uD83E\uDD64 *Developer:* " + _0x384f67 + "\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83D\uDCAC *Quote:*\n\u2503 " + _0x439797 + "\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n";
  for (const _0xa135c of _0x2ba4d6) {
    _0xe8a6c4 += "\u256D\u2500\u2534\u274D\u300C " + _0xa135c["name"] + " \u300D\u274D\n";
    for (const _0x4eb460 of _0xa135c["commands"]) {
      _0xe8a6c4 += "\u2502\u2605 " + _0x2e1c25 + _0x4eb460 + '\x0a';
    }
    _0xe8a6c4 += "\u2570\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u274D\n\n";
  }
  _0xe8a6c4 += "> *\uD83E\uDD16 " + _0x2e5159 + "* | Made With Love By " + _0x384f67;
  const _0x5625ac = {
    'mentions': _0x1dc90f
  };
  return _0x4c42f1 && fs["existsSync"](_0x4c42f1) ? (_0x5625ac["image"] = fs["readFileSync"](_0x4c42f1), _0x5625ac["caption"] = _0xe8a6c4) : _0x5625ac["text"] = _0xe8a6c4, _0x5625ac;
};
