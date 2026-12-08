const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  defaults = require("../defaults"),
  CONFIG_FILE = path["join"](__dirname, '..', "data", "config.json");
function loadConfig() {
  const _0x27f150 = {
    'jtklH': "utf8"
  };
  if (!fs["existsSync"](CONFIG_FILE)) return {
    ...defaults
  };
  return JSON["parse"](fs["readFileSync"](CONFIG_FILE, _0x27f150["jtklH"]));
}
function saveConfig(_0x45b31c) {
  fs["writeFileSync"](CONFIG_FILE, JSON["stringify"](_0x45b31c, null, 2));
}
module["exports"] = async _0x520305 => {
  const _0x2fa207 = {
      'syxOx': function (_0x3d8f40, _0x4fe42b) {
        return _0x3d8f40(_0x4fe42b);
      },
      'oSyPT': "\u274C Only owner/sudo can use this command!",
      'XxHyE': function (_0x312291, _0x5d409c) {
        return _0x312291 < _0x5d409c;
      },
      'tbCsU': function (_0x237095, _0x4a68b) {
        return _0x237095 > _0x4a68b;
      },
      'ilkON': function (_0x367699, _0x1a8537) {
        return _0x367699(_0x1a8537);
      },
      'Mptsb': "\u274C Please provide a style number between 1 and 7.\nExample:.setmenustyle 3 \n*Available Styles\uD83D\uDCA1*\n1-Photo Menu (native) \uD83C\uDF20\n2-Text Only Menu \uD83D\uDCAC\n3-Payment Menu \uD83E\uDEAA\n4-Parchment Scroll \uD83D\uDCDC \n5-Faded Menu \uD83E\uDEE5 \n6-Zip Menu \uD83D\uDCC2\n7-Video Menu \uD83D\uDCFA",
      'hCsjq': function (_0x5b8259) {
        return _0x5b8259();
      },
      'XXWhP': function (_0xa4d57d, _0x5f3541) {
        return _0xa4d57d(_0x5f3541);
      }
    },
    {
      reply: _0x2ae9d5,
      isSudo: _0x40c54d,
      args: _0x1ce6aa
    } = _0x520305;
  if (!_0x40c54d) return _0x2fa207["syxOx"](_0x2ae9d5, _0x2fa207["oSyPT"]);
  const _0x59a1b1 = _0x2fa207["syxOx"](parseInt, _0x1ce6aa[0]);
  if (!_0x59a1b1 || _0x2fa207["XxHyE"](_0x59a1b1, 1) || _0x2fa207["tbCsU"](_0x59a1b1, 7)) return _0x2fa207["ilkON"](_0x2ae9d5, _0x2fa207["Mptsb"]);
  const _0x28653e = config["menuStyle"];
  config["menuStyle"] = _0x59a1b1;
  const _0xf95626 = _0x2fa207["hCsjq"](loadConfig);
  return _0xf95626["menuStyle"] = _0x59a1b1, _0x2fa207["XXWhP"](saveConfig, _0xf95626), _0x2fa207["XXWhP"](_0x2ae9d5, "\u2705 Menu style updated\n*From:* " + _0x28653e + " \u2192 *To:* " + _0x59a1b1);
};
