const os = require('os'),
  {
    execSync
  } = require("child_process");
module["exports"] = async _0x3079da => {
  const _0x1db2d1 = {
      'ZblgP': function (_0x3dc991, _0x5c3982) {
        return _0x3dc991(_0x5c3982);
      },
      'kGCMf': "date",
      'wsSOp': "uptime -p 2>/dev/null || uptime",
      'RbsrF': "cat /etc/timezone 2>/dev/null || date +%Z",
      'qxdsU': function (_0x5d3532, _0x4222f7) {
        return _0x5d3532 / _0x4222f7;
      },
      'yByrI': function (_0x2ca9bf, _0x20da0b) {
        return _0x2ca9bf % _0x20da0b;
      },
      'MfDwy': function (_0x201fb2, _0x57c926) {
        return _0x201fb2 + _0x57c926;
      },
      'kswhU': function (_0x4635e8, _0x13181c) {
        return _0x4635e8 + _0x13181c;
      },
      'tpkdj': function (_0x392d30, _0x9836f7) {
        return _0x392d30 + _0x9836f7;
      },
      'cnFBW': function (_0x5011ae, _0x8928ad) {
        return _0x5011ae / _0x8928ad;
      },
      'uEHuU': function (_0x533c5c, _0x57f94a) {
        return _0x533c5c(_0x57f94a);
      }
    },
    {
      reply: _0x161224
    } = _0x3079da;
  try {
    const _0x42f0c3 = _0x1db2d1["ZblgP"](execSync, _0x1db2d1["kGCMf"])["toString"]()["trim"](),
      _0x25185f = _0x1db2d1["ZblgP"](execSync, _0x1db2d1["wsSOp"])["toString"]()["trim"](),
      _0x3d6c80 = _0x1db2d1["ZblgP"](execSync, _0x1db2d1["RbsrF"])["toString"]()["trim"](),
      _0x54a9eb = Math["floor"](process["uptime"]()),
      _0x232a95 = Math["floor"](_0x1db2d1["qxdsU"](_0x54a9eb, 3600)),
      _0xb7b034 = Math["floor"](_0x1db2d1["qxdsU"](_0x1db2d1["yByrI"](_0x54a9eb, 3600), 60)),
      _0x3364a3 = _0x1db2d1["yByrI"](_0x54a9eb, 60),
      _0xb3f499 = _0x1db2d1["MfDwy"](_0x1db2d1["MfDwy"](_0x1db2d1["MfDwy"](_0x1db2d1["MfDwy"](_0x1db2d1["kswhU"](_0x1db2d1["MfDwy"](_0x1db2d1["tpkdj"]("\uD83D\uDDA5\uFE0F *VPS SYSTEM TIME*\n\n", "*System Date:* " + _0x42f0c3 + '\x0a'), "*Timezone:* " + _0x3d6c80 + '\x0a'), "*Host:* " + os["hostname"]() + '\x0a'), "*Platform:* " + os["platform"]() + '\x20' + os["arch"]() + '\x0a'), "*System Uptime:* " + _0x25185f + '\x0a'), "*Bot Uptime:* " + _0x232a95 + 'h\x20' + _0xb7b034 + 'm\x20' + _0x3364a3 + 's\x0a'), "*RAM:* " + _0x1db2d1["cnFBW"](_0x1db2d1["qxdsU"](_0x1db2d1["qxdsU"](os["totalmem"](), 1024), 1024), 1024)["toFixed"](2) + " GB");
    return _0x1db2d1["uEHuU"](_0x161224, _0xb3f499);
  } catch (_0x212980) {
    return _0x1db2d1["ZblgP"](_0x161224, "\u274C ostime error: " + _0x212980["message"]);
  }
};
