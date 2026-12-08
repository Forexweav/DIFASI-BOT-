const {
    saveGroupSettings,
    getGroupSettings
  } = require("../lib/utils"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0xc60a7f => {
  const _0xe4991f = {
      'FACZj': function (_0x23fee4, _0x48a42f) {
        return _0x23fee4(_0x48a42f);
      },
      'QPSik': "\u274C Groups only!",
      'tpaSd': "\u274C Owner/sudo only!",
      'qVVkn': "\uD83D\uDD17 Anti Link",
      'dqnTd': "\uD83D\uDDBC\uFE0F Anti Media",
      'VPONN': "\uD83C\uDFAD Anti Sticker",
      'pAHiy': "\uD83E\uDD2C Anti Badword",
      'UvMYA': "\uD83D\uDCE2 Anti Group Mention",
      'qUbIW': "\uD83D\uDC4B Welcome",
      'gWrFJ': "\uD83D\uDC4B Goodbye",
      'eMPGY': function (_0x10c9da, _0x1b9e98, _0x4d303a) {
        return _0x10c9da(_0x1b9e98, _0x4d303a);
      },
      'HWoLR': "warn",
      'BOXFn': "groupstore",
      'YEqTo': "warns.json",
      'SvPDI': function (_0x5da4d0, _0x35490c) {
        return _0x5da4d0(_0x35490c);
      },
      'jtXbV': function (_0x2987aa, _0x2c4e2b) {
        return _0x2987aa + _0x2c4e2b;
      },
      'VuEKp': function (_0x2059de, _0x4fc3a8) {
        return _0x2059de + _0x4fc3a8;
      },
      'WAirj': "\uD83D\uDD04 *GROUP RESET*\n",
      'rmFYG': "\u2139\uFE0F _Nothing was ON \u2014 already clean!_\n",
      'vilfY': function (_0xef49da, _0x3091d4) {
        return _0xef49da + _0x3091d4;
      },
      'aBgMg': function (_0x1e4d1e, _0x3f3828) {
        return _0x1e4d1e + _0x3f3828;
      },
      'WVqgu': function (_0x5c6f52, _0x16a628) {
        return _0x5c6f52 + _0x16a628;
      },
      'HUrws': function (_0x9f3f9f, _0x2fea24) {
        return _0x9f3f9f + _0x2fea24;
      },
      'fGzGH': "\u2705 *All settings reset!*\n",
      'ICZlC': "\uD83D\uDDD1\uFE0F *Warns cleared!*\n",
      'JoKil': "*Was ON:*\n"
    },
    {
      reply: _0x4a65c6,
      jid: _0x149d3b,
      fromGroup: _0x4a9375,
      isSudo: _0x1d8547,
      sock: _0x150cc3
    } = _0xc60a7f;
  if (!_0x4a9375) return _0xe4991f["FACZj"](_0x4a65c6, _0xe4991f["QPSik"]);
  if (!_0x1d8547) return _0xe4991f["FACZj"](_0x4a65c6, _0xe4991f["tpaSd"]);
  const _0x1ef5cc = _0xe4991f["FACZj"](getGroupSettings, _0x149d3b),
    _0x373a6e = [];
  if (_0x1ef5cc["antilink"]) _0x373a6e["push"](_0xe4991f["qVVkn"]);
  if (_0x1ef5cc["antimedia"]) _0x373a6e["push"](_0xe4991f["dqnTd"]);
  if (_0x1ef5cc["antisticker"]) _0x373a6e["push"](_0xe4991f["VPONN"]);
  if (_0x1ef5cc["antibadword"]) _0x373a6e["push"](_0xe4991f["pAHiy"]);
  if (_0x1ef5cc["antigroupmention"]) _0x373a6e["push"](_0xe4991f["UvMYA"]);
  if (_0x1ef5cc["welcome"]) _0x373a6e["push"](_0xe4991f["qUbIW"]);
  if (_0x1ef5cc["goodbye"]) _0x373a6e["push"](_0xe4991f["gWrFJ"]);
  _0xe4991f["eMPGY"](saveGroupSettings, _0x149d3b, {
    'antilink': ![],
    'antilinkAction': _0xe4991f["HWoLR"],
    'antimedia': ![],
    'antimediaAction': _0xe4991f["HWoLR"],
    'antisticker': ![],
    'antistickerAction': _0xe4991f["HWoLR"],
    'antibadword': ![],
    'antibadwordAction': _0xe4991f["HWoLR"],
    'antigroupmention': ![],
    'antigroupmentionAction': _0xe4991f["HWoLR"],
    'welcome': ![],
    'welcomeMsg': null,
    'goodbye': ![],
    'goodbyeMsg': null
  });
  try {
    const _0x599115 = path["join"](__dirname, '..', _0xe4991f["BOXFn"], _0x149d3b, _0xe4991f["YEqTo"]);
    if (fs["existsSync"](_0x599115)) fs["unlinkSync"](_0x599115);
  } catch (_0x15ce7d) {}
  if (!_0x373a6e["length"]) return _0xe4991f["SvPDI"](_0x4a65c6, _0xe4991f["jtXbV"](_0xe4991f["VuEKp"](_0xe4991f["WAirj"], _0xe4991f["rmFYG"]), ''));
  await _0xe4991f["FACZj"](_0x4a65c6, _0xe4991f["vilfY"](_0xe4991f["vilfY"](_0xe4991f["jtXbV"](_0xe4991f["aBgMg"](_0xe4991f["WVqgu"](_0xe4991f["HUrws"](_0xe4991f["WAirj"], _0xe4991f["fGzGH"]), _0xe4991f["ICZlC"]), _0xe4991f["JoKil"]), _0x373a6e["map"](_0x218087 => '•\x20' + _0x218087)["join"]('\x0a')), '\x0a'), ''));
};
