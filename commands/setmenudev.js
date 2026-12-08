'use strict';

const config = require("../config"),
  defaults = require("../defaults"),
  MAX_LEN = 40;
module["exports"] = async _0x266afb => {
  const _0x1a4e8e = {
      'TGGxc': function (_0x33adee, _0x5ac0ee) {
        return _0x33adee(_0x5ac0ee);
      },
      'ftOKi': "\u274C Only *owner* or *sudo* can change the developer name.",
      'LGnIx': function (_0x291483, _0x3b1368) {
        return _0x291483 === _0x3b1368;
      },
      'udBbf': "none",
      'cwRJW': function (_0x17b5b3, _0x3bb21d) {
        return _0x17b5b3 === _0x3bb21d;
      },
      'dZPTz': "YOUR_NAME",
      'inrrO': function (_0x3dbbc6, _0x4e84f1) {
        return _0x3dbbc6(_0x4e84f1);
      },
      'IMpIM': function (_0x3966e9, _0xcd6c8c) {
        return _0x3966e9 + _0xcd6c8c;
      },
      'fhRKE': function (_0x34b576, _0x368568) {
        return _0x34b576 + _0x368568;
      },
      'ywiFS': "\uD83E\uDDD1\u200D\uD83D\uDCBB *Menu Developer*\n\n",
      'GpnEh': "reset",
      'OdBOV': function (_0x58d4c4, _0x4a1c8a) {
        return _0x58d4c4 === _0x4a1c8a;
      },
      'LNlBp': "default",
      'ULQnp': function (_0x5eb6e4, _0x45ec43) {
        return _0x5eb6e4 > _0x45ec43;
      },
      'WUeBY': function (_0x1d0594, _0x3fbb9b) {
        return _0x1d0594(_0x3fbb9b);
      },
      'MOMIC': "\u274C Please provide a valid name."
    },
    {
      reply: _0x4c1a59,
      args: _0x2aa702,
      isSudo: _0x413fdd,
      prefix: _0x5508ab,
      command: _0x1f8246
    } = _0x266afb;
  if (!_0x413fdd) return _0x1a4e8e["TGGxc"](_0x4c1a59, _0x1a4e8e["ftOKi"]);
  const _0x4ef3b2 = _0x1a4e8e["LGnIx"](_0x5508ab, _0x1a4e8e["udBbf"]) || _0x1a4e8e["cwRJW"](_0x5508ab, '') ? '' : _0x5508ab,
    _0x4e1cb0 = '' + _0x4ef3b2 + _0x1f8246,
    _0x42b6c7 = config["developer"] || defaults["developer"] || _0x1a4e8e["dZPTz"];
  if (!_0x2aa702["length"]) return _0x1a4e8e["inrrO"](_0x4c1a59, _0x1a4e8e["IMpIM"](_0x1a4e8e["IMpIM"](_0x1a4e8e["fhRKE"](_0x1a4e8e["ywiFS"], "Current: *" + _0x42b6c7 + "*\n\n"), "\u2022 `" + _0x4e1cb0 + " <new name>` \u2014 set name\n"), "\u2022 `" + _0x4e1cb0 + " reset` \u2014 restore default"));
  const _0x187ce5 = _0x2aa702["join"]('\x20')["trim"]();
  if (_0x1a4e8e["cwRJW"](_0x187ce5["toLowerCase"](), _0x1a4e8e["GpnEh"]) || _0x1a4e8e["OdBOV"](_0x187ce5["toLowerCase"](), _0x1a4e8e["LNlBp"])) return config["developer"] = defaults["developer"] || _0x1a4e8e["dZPTz"], _0x1a4e8e["inrrO"](_0x4c1a59, "\u2705 Developer name reset to *" + config["developer"] + '*.');
  if (_0x1a4e8e["ULQnp"](_0x187ce5["length"], MAX_LEN)) return _0x1a4e8e["inrrO"](_0x4c1a59, "\u274C Name too long \u2014 max 40 characters.");
  if (!_0x187ce5["replace"](/[\s]+/g, '\x20')["trim"]()) return _0x1a4e8e["WUeBY"](_0x4c1a59, _0x1a4e8e["MOMIC"]);
  const _0x30e6e1 = _0x187ce5["replace"](/\s+/g, '\x20');
  return config["developer"] = _0x30e6e1, _0x1a4e8e["WUeBY"](_0x4c1a59, "\u2705 Developer name set to *" + _0x30e6e1 + '*.');
};
