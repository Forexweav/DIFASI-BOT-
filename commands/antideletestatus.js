const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  CONFIG_FILE = path["join"](__dirname, '..', "data", "config.json");
module["exports"] = async _0x32a235 => {
  const _0x15fff2 = {
      'DCfWC': function (_0x136158, _0x5f0f82) {
        return _0x136158(_0x5f0f82);
      },
      'jyAmy': "\u274C Command for Owner/sudo only!",
      'oQLiv': "off",
      'SLDAT': "OFF",
      'trcIC': function (_0x4b190d, _0x4000af) {
        return _0x4b190d + _0x4000af;
      },
      'MyLOL': function (_0x420e90, _0x5e5cd1) {
        return _0x420e90 + _0x5e5cd1;
      },
      'VPCpd': function (_0x4b9136, _0x45eeb2) {
        return _0x4b9136 === _0x45eeb2;
      },
      'vSOMD': function (_0x33e559, _0x1cd455) {
        return _0x33e559 + _0x1cd455;
      },
      'TndEG': "\u274C Failed to save config: ",
      'OqElb': "ON \u2705",
      'sFzFt': "OFF \u274C",
      'CMjAF': function (_0xc5b96e, _0x2c6770) {
        return _0xc5b96e(_0x2c6770);
      }
    },
    {
      reply: _0x3c7216,
      args: _0x12ebbb,
      isSudo: _0x47ff7e
    } = _0x32a235;
  if (!_0x47ff7e) return _0x15fff2["DCfWC"](_0x3c7216, _0x15fff2["jyAmy"]);
  const _0x1be6e3 = _0x12ebbb[0]?.["toLowerCase"]();
  if (!_0x1be6e3 || !['on', _0x15fff2["oQLiv"]]["includes"](_0x1be6e3)) {
    const _0x37919b = config["antideleteStatus"] ? 'ON' : _0x15fff2["SLDAT"];
    return _0x15fff2["DCfWC"](_0x3c7216, _0x15fff2["trcIC"](_0x15fff2["MyLOL"]("\uD83D\uDEE1\uFE0F *Status Antidelete*\n", "Usage: .antideletestatus on/off\n"), "\uD83D\uDCCD Current: " + _0x37919b));
  }
  config["antideleteStatus"] = _0x15fff2["VPCpd"](_0x1be6e3, 'on');
  try {
    fs["writeFileSync"](CONFIG_FILE, JSON["stringify"](config, null, 2));
  } catch (_0x1b9a5d) {
    return _0x15fff2["DCfWC"](_0x3c7216, _0x15fff2["vSOMD"](_0x15fff2["TndEG"], _0x1b9a5d["message"]));
  }
  const _0x29ac09 = config["antideleteStatus"] ? _0x15fff2["OqElb"] : _0x15fff2["sFzFt"];
  return _0x15fff2["CMjAF"](_0x3c7216, "\uD83D\uDEE1\uFE0F *Status Antidelete* is now *" + _0x29ac09 + '*');
};
