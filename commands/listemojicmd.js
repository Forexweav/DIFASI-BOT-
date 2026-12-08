'use strict';

const {
  loadDb
} = require("../lib/emojiCommand");
module["exports"] = async _0x36968f => {
  const _0xe6e701 = {
      'CFiZv': function (_0x1f67d4) {
        return _0x1f67d4();
      },
      'abFdt': function (_0x3fbb89, _0x30df47) {
        return _0x3fbb89(_0x30df47);
      },
      'aUUNU': "\uD83D\uDCED No emoji commands set!\n\nUse `.emojicmd set <emoji> <command>`",
      'OCxkh': "\uD83C\uDFAD *Emoji Commands*\n\n"
    },
    {
      reply: _0x472b17
    } = _0x36968f,
    _0x5bf3a0 = _0xe6e701["CFiZv"](loadDb),
    _0x4c8030 = Object["entries"](_0x5bf3a0);
  if (!_0x4c8030["length"]) return _0xe6e701["abFdt"](_0x472b17, _0xe6e701["aUUNU"]);
  let _0x317645 = _0xe6e701["OCxkh"];
  return _0x4c8030["forEach"](([_0x9ed5f8, _0x1b4a76]) => {
    _0x317645 += _0x9ed5f8 + " \u2192 *" + _0x1b4a76 + '*\x0a';
  }), _0xe6e701["abFdt"](_0x472b17, _0x317645);
};
