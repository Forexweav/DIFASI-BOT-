'use strict';

const {
  resolveTarget
} = require("../lib/resolveTarget");
module["exports"] = async _0x5bae86 => {
  const _0x11e4d9 = {
      'RqbFZ': "this chat",
      'ZMCgG': "@g.us",
      'WSMSf': function (_0x3ce946, _0x4fe1a7) {
        return _0x3ce946 >= _0x4fe1a7;
      },
      'sgVCW': function (_0x510e25, _0x53961d, _0x3b6a17, _0x45c0a0, _0x5900e9, _0x2e0507) {
        return _0x510e25(_0x53961d, _0x3b6a17, _0x45c0a0, _0x5900e9, _0x2e0507);
      },
      'SQYkf': function (_0x150904, _0x1813cd) {
        return _0x150904(_0x1813cd);
      },
      'ssbop': "\u274C Could not resolve that phone number. Make sure it is correct.",
      'OpIvW': function (_0x24a0f9, _0x5f0add) {
        return _0x24a0f9 !== _0x5f0add;
      },
      'uCdLJ': "\u2764\uFE0F\u200D\uD83D\uDD25",
      'OfcKS': "\u2764\uFE0F\u200D\uD83E\uDE79",
      'jJYdQ': function (_0x5e3038, _0x62fa9c) {
        return _0x5e3038 === _0x62fa9c;
      },
      'KYYab': function (_0x379a7d, _0x5d536c) {
        return _0x379a7d < _0x5d536c;
      },
      'QJpgn': "\u2764\uFE0F\u200D\uD83D\uDD25 \u2764\uFE0F\u200D\uD83D\uDD25",
      'qQWZt': "[HEART_CMD]",
      'zVDeq': function (_0x1cf7f1, _0x3160fd) {
        return _0x1cf7f1 !== _0x3160fd;
      },
      'PAKRL': function (_0x289900, _0x1b9742) {
        return _0x289900(_0x1b9742);
      }
    },
    {
      sock: _0x2e75cc,
      jid: _0xadd476,
      msg: _0x2aa7cc,
      reply: _0x20d879,
      args = []
    } = _0x5bae86;
  let _0x3bf933 = _0xadd476,
    _0x429912 = _0x11e4d9["RqbFZ"];
  if (args[0] && args[0]["endsWith"](_0x11e4d9["ZMCgG"])) _0x3bf933 = args[0], _0x429912 = _0x3bf933["split"]('@')[0];else {
    if (args[0] && _0x11e4d9["WSMSf"](args[0]["replace"](/\D/g, '')["length"], 7)) {
      const _0x5b449c = await _0x11e4d9["sgVCW"](resolveTarget, args, null, _0x2aa7cc, _0x2e75cc, _0xadd476);
      if (_0x5b449c && _0x5b449c["jid"]) _0x3bf933 = _0x5b449c["realJid"] || _0x5b449c["jid"], _0x429912 = _0x5b449c["num"] || _0x3bf933["split"]('@')[0];else return _0x11e4d9["SQYkf"](_0x20d879, _0x11e4d9["ssbop"]);
    }
  }
  _0x11e4d9["OpIvW"](_0x3bf933, _0xadd476) && (await _0x11e4d9["SQYkf"](_0x20d879, "\u2708\uFE0F *Sending heart animation to:* " + _0x429912));
  const _0xefc8df = ['🤍', '🩶', '🖤', '🤎', '🧡', '💛', '💚', '🩵', '💙', '💜', '🩷', '💓', '💗', '💖', '💘', '💝', '💟', '💕', '💞', '❣️', '❤️', _0x11e4d9["uCdLJ"], _0x11e4d9["OfcKS"], '🫀', '🫶', '💌', '💋'];
  try {
    const _0x16397d = await _0x2e75cc["sendMessage"](_0x3bf933, {
      'text': _0xefc8df[0]
    }, {
      'quoted': _0x11e4d9["jJYdQ"](_0x3bf933, _0xadd476) ? _0x2aa7cc : undefined
    });
    for (let _0xac0b62 = 1; _0x11e4d9["KYYab"](_0xac0b62, _0xefc8df["length"]); _0xac0b62++) {
      await new Promise(_0x3b5764 => setTimeout(_0x3b5764, 600)), await _0x2e75cc["sendMessage"](_0x3bf933, {
        'text': _0xefc8df[_0xac0b62],
        'edit': _0x16397d["key"]
      })["catch"](() => {});
    }
    await new Promise(_0x4f0b56 => setTimeout(_0x4f0b56, 600)), await _0x2e75cc["sendMessage"](_0x3bf933, {
      'text': _0x11e4d9["QJpgn"],
      'edit': _0x16397d["key"]
    })["catch"](() => {});
  } catch (_0x287636) {
    console["error"](_0x11e4d9["qQWZt"], _0x287636["message"]);
    if (_0x11e4d9["zVDeq"](_0x3bf933, _0xadd476)) return _0x11e4d9["PAKRL"](_0x20d879, "\u274C Failed to send. Make sure the bot is in that group or the number is valid.");
  }
};
