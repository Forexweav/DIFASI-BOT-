'use strict';

const figlet = require("figlet");
module["exports"] = async _0x3650c8 => {
  const _0x3d71fc = {
      'wjLcc': function (_0x1947c8, _0x30bf18) {
        return _0x1947c8 || _0x30bf18;
      },
      'aSWSq': function (_0xc61456, _0x49684f) {
        return _0xc61456(_0x49684f);
      },
      'bTleK': "\u274C Failed to generate ASCII art. Text might be too long.",
      'TIBOt': function (_0x668e13, _0x42cb13) {
        return _0x668e13(_0x42cb13);
      },
      'LQGmW': function (_0x2c3134, _0x55c7c8) {
        return _0x2c3134 === _0x55c7c8;
      },
      'tPTrn': "none",
      'nncRa': function (_0x5301f7, _0x49316c) {
        return _0x5301f7 === _0x49316c;
      },
      'gCsTb': function (_0x1e5f2a, _0x2c5c59) {
        return _0x1e5f2a == _0x2c5c59;
      },
      'zJePY': "Standard",
      'IoPEL': function (_0x464f34, _0x4092de) {
        return _0x464f34 > _0x4092de;
      },
      'yJyLI': function (_0x591c90, _0x20a10b) {
        return _0x591c90(_0x20a10b);
      }
    },
    {
      args: _0x2655b3,
      reply: _0x39ac88,
      react: _0x563750,
      prefix: _0x1e3b08,
      command: _0x587c26
    } = _0x3650c8,
    _0x13c531 = _0x3d71fc["LQGmW"](_0x1e3b08, _0x3d71fc["tPTrn"]) || _0x3d71fc["nncRa"](_0x1e3b08, '') || _0x3d71fc["gCsTb"](_0x1e3b08, null) ? '' : _0x1e3b08,
    _0x373d6b = '' + _0x13c531 + _0x587c26;
  if (_0x3d71fc["nncRa"](_0x2655b3["length"], 0)) return _0x3d71fc["TIBOt"](_0x39ac88, "\uD83D\uDD24 *ASCII Generator*\n\nUsage: `" + _0x373d6b + " <text>`\nExample: `" + _0x373d6b + " Vanguard`");
  let _0x488f8f = _0x3d71fc["zJePY"],
    _0x51d741 = _0x2655b3["join"]('\x20');
  if (_0x3d71fc["IoPEL"](_0x2655b3["length"], 1)) {
    const _0x4016a0 = _0x2655b3[0]["toLowerCase"]();
    figlet["fontsSync"]()["includes"](_0x4016a0) && (_0x488f8f = _0x4016a0, _0x51d741 = _0x2655b3["slice"](1)["join"]('\x20'));
  }
  await _0x3d71fc["yJyLI"](_0x563750, '⌨️'), figlet["text"](_0x51d741, {
    'font': _0x488f8f
  }, (_0x13a37b, _0x1efd64) => {
    if (_0x3d71fc["wjLcc"](_0x13a37b, !_0x1efd64)) return _0x3d71fc["aSWSq"](_0x39ac88, _0x3d71fc["bTleK"]);
    _0x3d71fc["TIBOt"](_0x39ac88, "```\n" + _0x1efd64 + "\n```");
  });
};
