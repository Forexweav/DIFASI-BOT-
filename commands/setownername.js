const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("../lib/configContext");
function getBaseDir() {
  const _0x47d397 = {
      'HHQuI': function (_0x8b138f) {
        return _0x8b138f();
      }
    },
    _0x4c2c50 = _0x47d397["HHQuI"](get);
  return _0x4c2c50["baseDir"] || path["join"](__dirname, '..');
}
module["exports"] = async _0x167444 => {
  const _0x558901 = {
      'rbDRs': function (_0x1fd366, _0x3f039c) {
        return _0x1fd366 && _0x3f039c;
      },
      'FRwFS': function (_0x489085, _0x1d4988) {
        return _0x489085(_0x1d4988);
      },
      'spuaJ': "\u274C Only owner and sudo can use this command!",
      'GAwhq': function (_0x2fb547, _0x4bb2ba) {
        return _0x2fb547(_0x4bb2ba);
      },
      'txmgD': "\u274C Please provide a name.\nExample: .setownername YOUR_NAME",
      'wTuhV': function (_0x56ba1b, _0x3afbb4) {
        return _0x56ba1b > _0x3afbb4;
      },
      'tXpgJ': "\u274C Name is too long!\nMaximum 24 characters allowed.",
      'TDhJj': function (_0x4364cd) {
        return _0x4364cd();
      },
      'NXwSz': "data",
      'UXbpB': "config.json",
      'ayUVu': "utf8"
    },
    {
      reply: _0x42064c,
      args: _0x1ea5b4,
      isOwner: _0x3f9520,
      isSudo: _0x1bccb6
    } = _0x167444;
  if (_0x558901["rbDRs"](!_0x3f9520, !_0x1bccb6)) return _0x558901["FRwFS"](_0x42064c, _0x558901["spuaJ"]);
  const _0x59d3f7 = _0x1ea5b4["join"]('\x20')["trim"]();
  if (!_0x59d3f7) return _0x558901["GAwhq"](_0x42064c, _0x558901["txmgD"]);
  if (_0x558901["wTuhV"](_0x59d3f7["length"], 24)) return _0x558901["FRwFS"](_0x42064c, _0x558901["tXpgJ"]);
  const _0x4d6236 = path["join"](_0x558901["TDhJj"](getBaseDir), _0x558901["NXwSz"]),
    _0x49de5d = path["join"](_0x4d6236, _0x558901["UXbpB"]);
  try {
    fs["mkdirSync"](_0x4d6236, {
      'recursive': !![]
    });
  } catch (_0xa20ca2) {}
  let _0x4aef12 = {};
  try {
    _0x4aef12 = JSON["parse"](fs["readFileSync"](_0x49de5d, _0x558901["ayUVu"]));
  } catch (_0x19ed01) {}
  return _0x4aef12["MyName"] = _0x59d3f7, fs["writeFileSync"](_0x49de5d, JSON["stringify"](_0x4aef12, null, 2)), _0x558901["GAwhq"](_0x42064c, "\u2705 Owner name successfully set to:\n" + _0x59d3f7);
};
