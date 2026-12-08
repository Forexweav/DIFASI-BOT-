'use strict';

const {
  fetchAnimu
} = require("./animu");
module["exports"] = function makeAnimuCommand(_0x4718a9, _0x9eac4d) {
  const _0xa750cd = {
    'dopqZ': function (_0x3aa269, _0x121bc9) {
      return _0x3aa269(_0x121bc9);
    },
    'xjcFK': function (_0x35b8e7, _0x4acd66) {
      return _0x35b8e7 === _0x4acd66;
    },
    'YGGQS': "sticker",
    'HWXWx': "text",
    'tNMec': function (_0x5b6944, _0x447fe7, _0x353220) {
      return _0x5b6944(_0x447fe7, _0x353220);
    },
    'tpTfP': function (_0x5053ac, _0x1018be) {
      return _0x5053ac(_0x1018be);
    }
  };
  return async _0x2a4fc3 => {
    const {
      sock: _0x284c77,
      msg: _0x131bb9,
      jid: _0x5b3a6b,
      reply: _0x49da04,
      react: _0x1cf1ba
    } = _0x2a4fc3;
    await _0xa750cd["dopqZ"](_0x1cf1ba, _0x9eac4d);
    try {
      const _0x3a5424 = await _0xa750cd["dopqZ"](fetchAnimu, _0x4718a9);
      if (_0xa750cd["xjcFK"](_0x3a5424["type"], _0xa750cd["YGGQS"])) await _0x284c77["sendMessage"](_0x5b3a6b, {
        'sticker': _0x3a5424["buffer"]
      }, {
        'quoted': _0x131bb9
      });else _0xa750cd["xjcFK"](_0x3a5424["type"], _0xa750cd["HWXWx"]) && (await _0x284c77["sendMessage"](_0x5b3a6b, {
        'text': _0x3a5424["text"]
      }, {
        'quoted': _0x131bb9
      }));
      _0xa750cd["tNMec"](setTimeout, () => {
        _0x284c77["sendMessage"](_0x5b3a6b, {
          'react': {
            'text': '',
            'key': _0x131bb9["key"]
          }
        })["catch"](() => {});
      }, 3000);
    } catch (_0x281882) {
      return console["error"]("[ANIMU_" + _0x4718a9["toUpperCase"]() + ']', _0x281882["message"]), await _0xa750cd["tpTfP"](_0x1cf1ba, '❌'), _0xa750cd["tpTfP"](_0x49da04, "\u274C Failed to fetch " + _0x4718a9 + '.');
    }
  };
};
