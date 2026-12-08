'use strict';

const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x274593 => {
  const _0x5a25d3 = {
      'Mmvwi': function (_0x59eb54, _0x533598) {
        return _0x59eb54 === _0x533598;
      },
      'xTTBr': "none",
      'stCzo': function (_0x521dfb, _0x5326d2) {
        return _0x521dfb == _0x5326d2;
      },
      'LbZBZ': function (_0x3834a1, _0x11d328) {
        return _0x3834a1(_0x11d328);
      },
      'LYgrH': function (_0x420ce2, _0x4c806f) {
        return _0x420ce2 === _0x4c806f;
      },
      'Eoeee': "extendedTextMessage",
      'EpYHu': "conversation",
      'TLCcQ': "\u274C Empty text status.",
      'VjRBl': function (_0x17f297, _0x3f7623) {
        return _0x17f297(_0x3f7623);
      },
      'AvMtG': "imageMessage",
      'RIZTS': "videoMessage",
      'sqBDK': "audioMessage",
      'VAmyp': function (_0x3fb362, _0x20bcab) {
        return _0x3fb362(_0x20bcab);
      },
      'QfwsV': "\u274C Not a supported status type (Image, Video, Audio, Text).",
      'yKxEJ': function (_0x5b8026, _0x434f67) {
        return _0x5b8026(_0x434f67);
      },
      'WNpXg': "Message",
      'PrfhE': function (_0xa325ab, _0x54ad32, _0x3fc82c) {
        return _0xa325ab(_0x54ad32, _0x3fc82c);
      },
      'vFgON': "Empty buffer \u2014 status may have expired",
      'ROjrI': function (_0x56c945, _0x1a252e) {
        return _0x56c945 === _0x1a252e;
      },
      'CkBCH': function (_0x405154, _0x2ce257) {
        return _0x405154 || _0x2ce257;
      },
      'SaCND': "\uD83D\uDDBC\uFE0F *Saved Image Status*",
      'WKEhj': "\uD83C\uDFA5 *Saved Video Status*",
      'LUUJl': "audio/mp4",
      'QNhIi': function (_0x47cd77, _0x26ac44) {
        return _0x47cd77(_0x26ac44);
      },
      'ZxGUv': "[SAVEGS]",
      'djlaM': function (_0x3164f2, _0x3dc3fb) {
        return _0x3164f2(_0x3dc3fb);
      },
      'oRPPn': function (_0x2f1d9e, _0x2f57d9) {
        return _0x2f1d9e + _0x2f57d9;
      }
    },
    {
      sock: _0x1a96a2,
      msg: _0x3e1dc1,
      jid: _0x49afed,
      quoted: _0x476f89,
      reply: _0x544102,
      react: _0x41d8c9,
      prefix: _0x3acf0e,
      command: _0x553425
    } = _0x274593,
    _0x588085 = _0x5a25d3["Mmvwi"](_0x3acf0e, _0x5a25d3["xTTBr"]) || _0x5a25d3["Mmvwi"](_0x3acf0e, '') || _0x5a25d3["stCzo"](_0x3acf0e, null) ? '' : _0x3acf0e,
    _0x11f673 = '' + _0x588085 + _0x553425;
  if (!_0x476f89 || !_0x476f89["message"]) return _0x5a25d3["LbZBZ"](_0x544102, "\uD83D\uDCE5 *Save Group Status*\n\nReply to a group status with `" + _0x11f673 + "` to save it.");
  let _0x567861 = _0x476f89["message"];
  _0x567861["groupStatusMessageV2"]?.["message"] && (_0x567861 = _0x567861["groupStatusMessageV2"]["message"]);
  const _0x2440b3 = Object["keys"](_0x567861)[0];
  if (_0x5a25d3["LYgrH"](_0x2440b3, _0x5a25d3["Eoeee"]) || _0x5a25d3["LYgrH"](_0x2440b3, _0x5a25d3["EpYHu"])) {
    const _0x2b47db = _0x567861["conversation"] || _0x567861["extendedTextMessage"]?.["text"];
    if (!_0x2b47db) return _0x5a25d3["LbZBZ"](_0x544102, _0x5a25d3["TLCcQ"]);
    return await _0x5a25d3["VjRBl"](_0x41d8c9, '✅'), _0x5a25d3["VjRBl"](_0x544102, "\uD83D\uDCDD *Saved Text Status:*\n\n" + _0x2b47db);
  }
  if (![_0x5a25d3["AvMtG"], _0x5a25d3["RIZTS"], _0x5a25d3["sqBDK"]]["includes"](_0x2440b3)) return _0x5a25d3["VAmyp"](_0x544102, _0x5a25d3["QfwsV"]);
  await _0x5a25d3["yKxEJ"](_0x41d8c9, '⏳');
  try {
    const _0x3c5797 = _0x567861[_0x2440b3],
      _0x465bdc = _0x2440b3["replace"](_0x5a25d3["WNpXg"], ''),
      _0x516494 = await _0x5a25d3["PrfhE"](downloadContentFromMessage, _0x3c5797, _0x465bdc),
      _0xe160b0 = [];
    for await (const _0x2d66b0 of _0x516494) _0xe160b0["push"](_0x2d66b0);
    const _0xd58d36 = Buffer["concat"](_0xe160b0);
    if (!_0xd58d36["length"]) throw new Error(_0x5a25d3["vFgON"]);
    const _0x3afd73 = _0x3c5797["caption"] || '';
    if (_0x5a25d3["ROjrI"](_0x2440b3, _0x5a25d3["AvMtG"])) await _0x1a96a2["sendMessage"](_0x49afed, {
      'image': _0xd58d36,
      'caption': _0x5a25d3["CkBCH"](_0x3afd73, _0x5a25d3["SaCND"])
    }, {
      'quoted': _0x3e1dc1
    });else _0x5a25d3["ROjrI"](_0x2440b3, _0x5a25d3["RIZTS"]) ? await _0x1a96a2["sendMessage"](_0x49afed, {
      'video': _0xd58d36,
      'caption': _0x5a25d3["CkBCH"](_0x3afd73, _0x5a25d3["WKEhj"])
    }, {
      'quoted': _0x3e1dc1
    }) : await _0x1a96a2["sendMessage"](_0x49afed, {
      'audio': _0xd58d36,
      'mimetype': _0x5a25d3["LUUJl"],
      'ptt': _0x3c5797["ptt"] || ![]
    }, {
      'quoted': _0x3e1dc1
    });
    await _0x5a25d3["QNhIi"](_0x41d8c9, '✅'), _0x5a25d3["PrfhE"](setTimeout, () => {
      _0x1a96a2["sendMessage"](_0x49afed, {
        'react': {
          'text': '',
          'key': _0x3e1dc1["key"]
        }
      })["catch"](() => {});
    }, 3000);
  } catch (_0x172931) {
    return console["error"](_0x5a25d3["ZxGUv"], _0x172931["message"]), await _0x5a25d3["VjRBl"](_0x41d8c9, '❌'), _0x5a25d3["djlaM"](_0x544102, _0x5a25d3["oRPPn"](_0x5a25d3["oRPPn"]("\u274C Failed to save status.\n\n", "_Reason: " + _0x172931["message"] + "_\n\n"), "\uD83D\uDCA1 Statuses expire after 24 hours."));
  }
};
