const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("../lib/configContext");
function getBaseDir() {
  const _0x5379a6 = {
      'blFni': function (_0x4849cd) {
        return _0x4849cd();
      }
    },
    _0x163818 = _0x5379a6["blFni"](get);
  return _0x163818["baseDir"] || path["join"](__dirname, '..');
}
module["exports"] = async _0x54ff8f => {
  const _0xc260fd = {
      'tfzmX': function (_0x4ed0b8, _0x4e87c3) {
        return _0x4ed0b8 && _0x4e87c3;
      },
      'AmujK': function (_0x2fb1da, _0x46730b) {
        return _0x2fb1da(_0x46730b);
      },
      'DKUnm': "\u274C Only owner and sudo can use this command!",
      'RIgWM': "\u274C Please provide a number.\nExample: .setownernumber YOUR_WHATSAPP_NUMBER",
      'dwAni': "\u274C Invalid number!\nOnly digits and + allowed, maximum 20 characters.",
      'VPdoL': function (_0x6c8b8e, _0x3fffeb) {
        return _0x6c8b8e + _0x3fffeb;
      },
      'AfGsj': function (_0x23e588, _0x454fce) {
        return _0x23e588 > _0x454fce;
      },
      'nnnln': function (_0x2aeb50, _0xfd926f) {
        return _0x2aeb50(_0xfd926f);
      },
      'KsaCH': function (_0x34c9ec) {
        return _0x34c9ec();
      },
      'Qjzbo': "data",
      'cGMWW': "config.json",
      'UBzsY': "utf8",
      'ukLZv': function (_0x56844c, _0x321b80) {
        return _0x56844c(_0x321b80);
      }
    },
    {
      reply: _0x351a43,
      args: _0x5a8b2c,
      isOwner: _0x5d572e,
      isSudo: _0xbb6ab8
    } = _0x54ff8f;
  if (_0xc260fd["tfzmX"](!_0x5d572e, !_0xbb6ab8)) return _0xc260fd["AmujK"](_0x351a43, _0xc260fd["DKUnm"]);
  let _0x4e1a30 = _0x5a8b2c["join"]('\x20')["trim"]();
  if (!_0x4e1a30) return _0xc260fd["AmujK"](_0x351a43, _0xc260fd["RIgWM"]);
  let _0x48a967 = _0x4e1a30["replace"](/[^0-9+]/g, '');
  if (!_0x48a967) return _0xc260fd["AmujK"](_0x351a43, _0xc260fd["dwAni"]);
  if (!_0x48a967["startsWith"]('+')) _0x48a967 = _0xc260fd["VPdoL"]('+', _0x48a967);
  if (_0xc260fd["AfGsj"](_0x48a967["length"], 21) || !/^\+\d{1,20}$/["test"](_0x48a967)) return _0xc260fd["nnnln"](_0x351a43, _0xc260fd["dwAni"]);
  const _0x10d4d5 = path["join"](_0xc260fd["KsaCH"](getBaseDir), _0xc260fd["Qjzbo"]),
    _0x2415f6 = path["join"](_0x10d4d5, _0xc260fd["cGMWW"]);
  try {
    fs["mkdirSync"](_0x10d4d5, {
      'recursive': !![]
    });
  } catch (_0x5433d5) {}
  let _0x541efd = {};
  try {
    _0x541efd = JSON["parse"](fs["readFileSync"](_0x2415f6, _0xc260fd["UBzsY"]));
  } catch (_0x32dc73) {}
  return _0x541efd["MyNum"] = _0x48a967, fs["writeFileSync"](_0x2415f6, JSON["stringify"](_0x541efd, null, 2)), _0xc260fd["ukLZv"](_0x351a43, "\u2705 Owner number successfully set to:\n" + _0x48a967);
};
