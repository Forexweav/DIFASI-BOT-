const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x535d8a => {
  const _0x3487cd = {
      'DbjOz': function (_0x1d1ea7, _0x415f89) {
        return _0x1d1ea7 && _0x415f89;
      },
      'IVgET': function (_0x9b6d97, _0x499dc8) {
        return _0x9b6d97(_0x499dc8);
      },
      'xqicS': "\u274C Only sudo/owner can use this command!",
      'bmjbK': function (_0xdcb2be, _0x39a343) {
        return _0xdcb2be === _0x39a343;
      },
      'mveAG': "none",
      'vJRFT': function (_0x51fe1d, _0xb98c9a) {
        return _0x51fe1d === _0xb98c9a;
      },
      'khOqK': function (_0x1c542f, _0x33a89a) {
        return _0x1c542f != _0x33a89a;
      },
      'DhcrK': function (_0x175bf4, _0x501c63) {
        return _0x175bf4(_0x501c63);
      },
      'QYbuE': function (_0x7576f7, _0x26b791) {
        return _0x7576f7 + _0x26b791;
      },
      'JSWEm': function (_0xe0e67c, _0x31ce12) {
        return _0xe0e67c + _0x31ce12;
      },
      'tYHAp': function (_0x38da80, _0x3738ed) {
        return _0x38da80 + _0x3738ed;
      },
      'haQif': function (_0x475738, _0x887403) {
        return _0x475738 + _0x887403;
      },
      'ccHIe': "\u270F\uFE0F *ANTI-EDIT*\n\n",
      'DtEjx': "OFF",
      'GpKDf': "status",
      'pSrVU': function (_0xcd8428, _0x2b9d36) {
        return _0xcd8428(_0x2b9d36);
      },
      'dgsLS': "enable",
      'anzdg': "true",
      'dqRyk': "off",
      'ULhou': function (_0x5d82f0, _0x41d92e) {
        return _0x5d82f0 === _0x41d92e;
      },
      'UUkaa': "disable",
      'mrZNE': "false",
      'OHXxw': function (_0x39941f, _0x13f2da) {
        return _0x39941f(_0x13f2da);
      },
      'sdCuz': function (_0x37a687, _0x4b74e2) {
        return _0x37a687 + _0x4b74e2;
      },
      'IowGt': function (_0x15f5d5, _0x414a88) {
        return _0x15f5d5 + _0x414a88;
      },
      'DlAxe': "\u274C Failed to toggle anti-edit: "
    },
    {
      reply: _0x13936a,
      args: _0x455937,
      isSudo: _0x4471c5,
      fromMe: _0x410ed5,
      prefix: _0x232c62,
      command: _0x2684b7
    } = _0x535d8a;
  if (_0x3487cd["DbjOz"](!_0x4471c5, !_0x410ed5)) return _0x3487cd["IVgET"](_0x13936a, _0x3487cd["xqicS"]);
  const _0xa66693 = _0x3487cd["bmjbK"](_0x232c62, _0x3487cd["mveAG"]) || _0x3487cd["vJRFT"](_0x232c62, '') ? '' : _0x232c62,
    _0x5c34b1 = '' + _0xa66693 + _0x2684b7,
    _0x5ea746 = _0x3487cd["khOqK"](config["antiedit"], null) ? config["antiedit"] : defaults["antiedit"] ?? ![],
    _0x4412c2 = (_0x455937[0] || '')["toLowerCase"]();
  if (!_0x4412c2) return _0x3487cd["DhcrK"](_0x13936a, _0x3487cd["QYbuE"](_0x3487cd["JSWEm"](_0x3487cd["tYHAp"](_0x3487cd["haQif"](_0x3487cd["ccHIe"], "Current: *" + (_0x5ea746 ? 'ON' : _0x3487cd["DtEjx"]) + "*\n\n"), "\u2022 `" + _0x5c34b1 + " on`  \u2014 enable\n"), "\u2022 `" + _0x5c34b1 + " off` \u2014 disable\n"), "\u2022 `" + _0x5c34b1 + " status` \u2014 show current"));
  if (_0x3487cd["vJRFT"](_0x4412c2, _0x3487cd["GpKDf"])) return _0x3487cd["pSrVU"](_0x13936a, "\u270F\uFE0F Anti-edit is currently *" + (_0x5ea746 ? 'ON' : _0x3487cd["DtEjx"]) + '*');
  let _0x154a43 = null;
  if (_0x3487cd["bmjbK"](_0x4412c2, 'on') || _0x3487cd["bmjbK"](_0x4412c2, _0x3487cd["dgsLS"]) || _0x3487cd["bmjbK"](_0x4412c2, _0x3487cd["anzdg"]) || _0x3487cd["bmjbK"](_0x4412c2, '1')) _0x154a43 = !![];
  if (_0x3487cd["bmjbK"](_0x4412c2, _0x3487cd["dqRyk"]) || _0x3487cd["ULhou"](_0x4412c2, _0x3487cd["UUkaa"]) || _0x3487cd["vJRFT"](_0x4412c2, _0x3487cd["mrZNE"]) || _0x3487cd["bmjbK"](_0x4412c2, '0')) _0x154a43 = ![];
  if (_0x3487cd["ULhou"](_0x154a43, null)) return _0x3487cd["OHXxw"](_0x13936a, _0x3487cd["sdCuz"]("\u274C Invalid argument: *" + _0x4412c2 + "*\n\n", "Use `" + _0x5c34b1 + " on`, `" + _0x5c34b1 + " off`, or `" + _0x5c34b1 + " status`"));
  if (_0x3487cd["bmjbK"](_0x154a43, _0x5ea746)) return _0x3487cd["pSrVU"](_0x13936a, "\u2139\uFE0F Anti-edit is already *" + (_0x154a43 ? 'ON' : _0x3487cd["DtEjx"]) + '*');
  try {
    return config["antiedit"] = _0x154a43, _0x3487cd["IVgET"](_0x13936a, "\u2705 Anti-edit is now *" + (_0x154a43 ? 'ON' : _0x3487cd["DtEjx"]) + '*');
  } catch (_0x21c2c4) {
    return _0x3487cd["OHXxw"](_0x13936a, _0x3487cd["IowGt"](_0x3487cd["DlAxe"], _0x21c2c4["message"]));
  }
};
