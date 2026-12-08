module["exports"] = function (_0x59d570) {
  const _0x1311a5 = {
      'OSgzR': function (_0x1f3d81, _0x1ff309) {
        return _0x1f3d81 || _0x1ff309;
      },
      'lENuE': "none",
      'nAbzp': "PK\x03\x04\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0",
      'QpvrI': "binary",
      'LFZcL': "application/zip"
    },
    {
      botName: _0xda07ea,
      p: _0x305407,
      owner: _0x309733,
      senderNum: _0x138a62,
      ping: _0x49f8cd,
      ramPercent: _0x32dff8,
      progressBar: _0x13a736,
      version: _0x5a8095,
      mode: _0x732f2c,
      time: _0x5f515c,
      uptime: _0x339fd2,
      cmdCount: _0x1d5eba,
      quote: _0xce03c6,
      categories: _0x11c35c,
      mentions: _0x362fe7,
      ramLabel: _0x4ff009,
      timezone: _0x3e4cbf,
      developer: _0x458027
    } = _0x59d570;
  let _0x297e73 = "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 *\uD83E\uDD16 " + _0xda07ea + " \uD83E\uDD16*\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83E\uDDD1\u200D\uD83D\uDCBB *Owner:* @" + _0x309733 + "\n\u2503 \uD83D\uDEE0\uFE0F *Prefix:* " + _0x1311a5["OSgzR"](_0x305407, _0x1311a5["lENuE"]) + "\n\u2503 \uD83D\uDC65 *User:* @" + _0x138a62 + "\n\u2503 \uD83D\uDCBE *Host:* Panel\n\u2503 \u26A1 *Speed:* " + _0x49f8cd + "\n\u2503 \uD83D\uDCBF *Ram* : [" + _0x13a736 + ']\x20' + _0x32dff8 + "% \n\u2503 \uD83D\uDCCA *Usage:* " + _0x4ff009 + "\n\u2503 \uD83D\uDCBB *Version:* " + _0x5a8095 + "\n\u2503 \uD83D\uDEE1\uFE0F *Mode:* " + _0x732f2c["toUpperCase"]() + "\n\u2503 \uD83D\uDD50 *Time:* " + _0x5f515c + "\n\u2503 \uD83C\uDF10 *Timezone:* " + _0x3e4cbf + "\n\u2503 \u23F1\uFE0F *Uptime:* " + _0x339fd2 + "\n\u2503 \uD83E\uDDE9 *Modules:* " + _0x1d5eba + "+\n\u2503 \uD83E\uDD64 *Developer:* " + _0x458027 + "\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83D\uDCAC *Quote:*\n\u2503 " + _0xce03c6 + "\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n";
  for (const _0x375faf of _0x11c35c) {
    _0x297e73 += "\u256D\u2500\u2534\u274D\u300C " + _0x375faf["name"] + " \u300D\u274D\n";
    for (const _0x28261a of _0x375faf["commands"]) {
      _0x297e73 += "\u2502\u2605 " + _0x305407 + _0x28261a + '\x0a';
    }
    _0x297e73 += "\u2570\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u274D\n\n";
  }
  _0x297e73 += "> *\uD83E\uDD16 " + _0xda07ea + "* | Made With Love By " + _0x458027;
  const _0x380864 = Buffer["from"](_0x1311a5["nAbzp"], _0x1311a5["QpvrI"]);
  return {
    'document': _0x380864,
    'mimetype': _0x1311a5["LFZcL"],
    'fileName': _0xda07ea["replace"](/ /g, '_') + "_menu.zip",
    'caption': _0x297e73,
    'mentions': _0x362fe7
  };
};
