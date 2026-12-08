const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  defaults = require("../defaults"),
  CONFIG_FILE = path["join"](__dirname, '..', "data", "config.json");
function saveConfig(_0x1c7482) {
  const _0x39a5ab = {
    'uDDvn': "[SETMENUCONTEXT] save error:"
  };
  try {
    fs["writeFileSync"](CONFIG_FILE, JSON["stringify"](_0x1c7482, null, 2));
  } catch (_0x445ee2) {
    console["error"](_0x39a5ab["uDDvn"], _0x445ee2["message"]);
  }
}
module["exports"] = async _0x507dac => {
  const _0x1220b6 = {
      'dUEeG': function (_0x14e74d, _0x1795bf) {
        return _0x14e74d(_0x1795bf);
      },
      'RgpUZ': "\u274C Only owner/sudo can use this command!",
      'HbKKP': function (_0x469a66, _0x117824) {
        return _0x469a66(_0x117824);
      },
      'TNrLM': "\u274C Please provide a URL.\nExample: .setmenucontext https://your-link.com",
      'XnZVL': "utf8"
    },
    {
      reply: _0x38b43f,
      isSudo: _0x4f2766,
      args: _0x3b6052
    } = _0x507dac;
  if (!_0x4f2766) return _0x1220b6["dUEeG"](_0x38b43f, _0x1220b6["RgpUZ"]);
  const _0x827d82 = _0x3b6052[0]?.["trim"]();
  if (!_0x827d82) return _0x1220b6["HbKKP"](_0x38b43f, _0x1220b6["TNrLM"]);
  let _0x23ea7d;
  try {
    _0x23ea7d = JSON["parse"](fs["readFileSync"](CONFIG_FILE, _0x1220b6["XnZVL"]));
  } catch (_0xa72810) {
    _0x23ea7d = {};
  }
  if (!_0x23ea7d["menuContext"]) _0x23ea7d["menuContext"] = {};
  return _0x23ea7d["menuContext"]["url"] = _0x827d82, config["menuContext"] = _0x23ea7d["menuContext"], _0x1220b6["dUEeG"](saveConfig, _0x23ea7d), _0x1220b6["HbKKP"](_0x38b43f, "\u2705 *Menu ad link updated!*\n\n\uD83D\uDD17 " + _0x827d82);
};
