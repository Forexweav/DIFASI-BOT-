const axios = require("axios");
module["exports"] = async _0x5daf39 => {
  const _0x3cee2b = {
      'KqfUn': function (_0x53c86d, _0x2ff36c) {
        return _0x53c86d > _0x2ff36c;
      },
      'RdvhP': "@s.whatsapp.net",
      'Znazr': "@g.us",
      'RqMLu': "image",
      'eFZKd': "https://i.imgur.com/2wzGhpF.jpeg",
      'sRoAx': function (_0x1895ac, _0x400283) {
        return _0x1895ac(_0x400283);
      },
      'iTsqE': "arraybuffer"
    },
    {
      sock: _0x3734f8,
      msg: _0x3dcda3,
      jid: _0xbbccd1,
      sender: _0x273285,
      senderNum: _0x544f36,
      mentions: _0x4e12d5,
      quoted: _0x3c42c8,
      reply: _0x954055
    } = _0x5daf39;
  let _0x52f3f4 = null;
  if (_0x3cee2b["KqfUn"](_0x4e12d5?.["length"], 0)) _0x52f3f4 = _0x4e12d5[0];else _0x3c42c8?.["sender"] && (_0x52f3f4 = _0x3c42c8["sender"]);
  const _0x29acd2 = !_0x52f3f4;
  if (_0x29acd2) _0x52f3f4 = _0x273285;
  const _0x289dbd = _0x52f3f4["replace"](/:[0-9]+@/, '@')["replace"](_0x3cee2b["RdvhP"], '')["replace"](_0x3cee2b["Znazr"], '')["trim"]();
  let _0x323312;
  try {
    _0x323312 = await _0x3734f8["profilePictureUrl"](_0x52f3f4, _0x3cee2b["RqMLu"]);
  } catch (_0x54cf2d) {
    _0x323312 = _0x3cee2b["eFZKd"];
  }
  try {
    const {
      data: _0x1777ed
    } = await axios["get"]("https://some-random-api.com/canvas/overlay/wasted?avatar=" + _0x3cee2b["sRoAx"](encodeURIComponent, _0x323312), {
      'responseType': _0x3cee2b["iTsqE"],
      'timeout': 0x3a98
    });
    await _0x3734f8["sendMessage"](_0xbbccd1, {
      'image': Buffer["from"](_0x1777ed),
      'caption': _0x29acd2 ? "\uD83D\uDC40\uD83D\uDDFF @" + _0x289dbd + " wasted their own self Bruh \uD83E\uDEE9\uD83D\uDE02\n_reply or tag a victim next time_" : "\u26B0\uFE0F *WASTED* \u2014 @" + _0x289dbd + " \uD83D\uDC80\n_Rest in pieces_ \uD83E\uDEA6",
      'mentions': [_0x52f3f4]
    }, {
      'quoted': _0x3dcda3
    });
  } catch (_0x4b1547) {
    await _0x3cee2b["sRoAx"](_0x954055, "\u274C Failed to create wasted image: " + _0x4b1547["message"]);
  }
};
