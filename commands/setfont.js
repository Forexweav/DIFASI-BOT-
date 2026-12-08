const config = require("../config"),
  FONT_MAPS = require("../lib/fonts.json");
module["exports"] = async _0x55f5f5 => {
  const _0x228dd7 = {
      'MzuGp': function (_0x463b2b, _0x56b28e) {
        return _0x463b2b(_0x56b28e);
      },
      'INIzJ': "\u274C Only sudo/owner can change the font style.",
      'ZHUUj': "default",
      'EhOfi': function (_0x3663f6, _0x509a5d) {
        return _0x3663f6 + _0x509a5d;
      },
      'bNlLt': function (_0x2b6847, _0x44335a) {
        return _0x2b6847 + _0x44335a;
      },
      'SLeRM': function (_0x392c41, _0x323973) {
        return _0x392c41 === _0x323973;
      },
      'hsDRQ': "off",
      'jOFLF': "\u2705 Font styling disabled (default text).",
      'vABjP': function (_0x11cb40, _0x26a5db) {
        return _0x11cb40(_0x26a5db);
      }
    },
    {
      args: _0x1da5f7,
      isSudo: _0x3277cd,
      reply: _0x161cf0
    } = _0x55f5f5;
  if (!_0x3277cd) return _0x228dd7["MzuGp"](_0x161cf0, _0x228dd7["INIzJ"]);
  const _0x4663ea = _0x1da5f7[0]?.["toLowerCase"]();
  if (!_0x4663ea) {
    const _0x12cc50 = config["fontStyle"] || _0x228dd7["ZHUUj"];
    return _0x228dd7["MzuGp"](_0x161cf0, _0x228dd7["EhOfi"](_0x228dd7["bNlLt"](_0x228dd7["EhOfi"](_0x228dd7["EhOfi"]("\uD83C\uDFA8 *Font Styler*\n\n", "Current style: *" + _0x12cc50 + '*\x0a'), "Usage: .setfont <style>\n"), "Styles: " + Object["keys"](FONT_MAPS)["join"](',\x20') + '\x0a'), ".setfont off \u2014 disable styling"));
  }
  if (_0x228dd7["SLeRM"](_0x4663ea, _0x228dd7["hsDRQ"]) || _0x228dd7["SLeRM"](_0x4663ea, _0x228dd7["ZHUUj"])) return config["fontStyle"] = _0x228dd7["ZHUUj"], _0x228dd7["MzuGp"](_0x161cf0, _0x228dd7["jOFLF"]);
  if (!FONT_MAPS[_0x4663ea]) return _0x228dd7["vABjP"](_0x161cf0, "\u274C Unknown style. Available: " + Object["keys"](FONT_MAPS)["join"](',\x20'));
  return config["fontStyle"] = _0x4663ea, _0x228dd7["vABjP"](_0x161cf0, "\u2705 Font style changed to *" + _0x4663ea + '*');
};
