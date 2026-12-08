'use strict';

module["exports"] = async _0x16929f => {
  const _0x6852ef = {
      'PuWRO': function (_0x13436c, _0x264ece) {
        return _0x13436c(_0x264ece);
      },
      'dMIYq': "\u274C Provide text or reply to a message."
    },
    {
      args: _0x27048d,
      reply: _0x111180,
      quoted: _0x106844
    } = _0x16929f;
  let _0x3c6db8 = _0x27048d["join"]('\x20') || _0x106844?.["message"]?.["conversation"] || _0x106844?.["message"]?.["extendedTextMessage"]?.["text"];
  if (!_0x3c6db8) return _0x6852ef["PuWRO"](_0x111180, _0x6852ef["dMIYq"]);
  const _0x29e4dc = _0x3c6db8["trim"]()["split"](/\s+/)["length"],
    _0x18c74a = _0x3c6db8["length"],
    _0x5d351a = _0x3c6db8["split"]('\x0a')["length"];
  return _0x6852ef["PuWRO"](_0x111180, "\uD83D\uDCDD *Text Statistics*\n\n\uD83D\uDCD6 *Words:* " + _0x29e4dc + "\n\uD83D\uDD24 *Characters:* " + _0x18c74a + "\n\uD83D\uDCD1 *Lines:* " + _0x5d351a);
};
