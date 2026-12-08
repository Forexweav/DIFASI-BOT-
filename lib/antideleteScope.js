const configStore = require("./configStore"),
  defaults = require("../defaults");
function getScopeConfig() {
  const _0x3bab13 = {
      'rlGeO': "antidelete",
      'kDhCm': "antideleteCustom",
      'XAgWH': "off"
    },
    _0xef04f2 = configStore["getValue"](_0x3bab13["rlGeO"]),
    _0x3d7fcc = configStore["getValue"](_0x3bab13["kDhCm"]);
  return {
    'mode': _0xef04f2 ?? defaults["antidelete"] ?? _0x3bab13["XAgWH"],
    'custom': Array["isArray"](_0x3d7fcc) ? _0x3d7fcc : defaults["antideleteCustom"] || []
  };
}
function shouldSave(_0x3dd92e, _0x110253) {
  const _0x39e1b8 = {
    'rSqCc': function (_0x3aac9a) {
      return _0x3aac9a();
    },
    'hlDYe': function (_0x215f30, _0x474b6c) {
      return _0x215f30 === _0x474b6c;
    },
    'fucPf': "all",
    'FTPiu': function (_0x52b9b3, _0x3996d6) {
      return _0x52b9b3 === _0x3996d6;
    },
    'Xnquz': function (_0x23e7f7, _0x546055) {
      return _0x23e7f7 === _0x546055;
    },
    'tZPLj': "off",
    'tQmmF': "dms",
    'dYzUK': "groups"
  };
  if (!_0x3dd92e) return ![];
  const {
    mode: _0x430287,
    custom: _0x11adfb
  } = _0x39e1b8["rSqCc"](getScopeConfig);
  if (_0x11adfb["includes"](_0x3dd92e)) return !![];
  if (_0x39e1b8["hlDYe"](_0x430287, !![]) || _0x39e1b8["hlDYe"](_0x430287, _0x39e1b8["fucPf"]) || _0x39e1b8["FTPiu"](_0x430287, 'on')) return !![];
  if (_0x39e1b8["Xnquz"](_0x430287, ![]) || _0x39e1b8["Xnquz"](_0x430287, _0x39e1b8["tZPLj"])) return ![];
  if (_0x39e1b8["FTPiu"](_0x430287, _0x39e1b8["tQmmF"]) && !_0x110253) return !![];
  if (_0x39e1b8["FTPiu"](_0x430287, _0x39e1b8["dYzUK"]) && _0x110253) return !![];
  return ![];
}
module["exports"] = {
  'shouldSave': shouldSave,
  'getScopeConfig': getScopeConfig
};
