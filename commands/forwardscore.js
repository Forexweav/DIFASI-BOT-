'use strict';

function unwrapMessage(_0x4ed270) {
  const _0x53fa0 = {
      'nHjTK': "3|4|0|7|6|5|1|2",
      'YLGou': function (_0x108234, _0x1fb03a) {
        return _0x108234(_0x1fb03a);
      },
      'xBxDq': function (_0x18a237, _0x569eaa) {
        return _0x18a237(_0x569eaa);
      },
      'lRLKg': function (_0x26890b, _0x58fb25) {
        return _0x26890b(_0x58fb25);
      }
    },
    _0x4030a4 = _0x53fa0["nHjTK"]["split"]('|');
  let _0x3b7762 = 0;
  while (!![]) {
    switch (_0x4030a4[_0x3b7762++]) {
      case '0':
        if (_0x4ed270["viewOnceMessage"]) return _0x53fa0["YLGou"](unwrapMessage, _0x4ed270["viewOnceMessage"]["message"]);
        continue;
      case '1':
        if (_0x4ed270["groupStatusMessageV2"]) return _0x53fa0["xBxDq"](unwrapMessage, _0x4ed270["groupStatusMessageV2"]["message"]);
        continue;
      case '2':
        return _0x4ed270;
      case '3':
        if (!_0x4ed270) return null;
        continue;
      case '4':
        if (_0x4ed270["ephemeralMessage"]) return _0x53fa0["lRLKg"](unwrapMessage, _0x4ed270["ephemeralMessage"]["message"]);
        continue;
      case '5':
        if (_0x4ed270["documentWithCaptionMessage"]) return _0x53fa0["lRLKg"](unwrapMessage, _0x4ed270["documentWithCaptionMessage"]["message"]);
        continue;
      case '6':
        if (_0x4ed270["viewOnceMessageV2Extension"]) return _0x53fa0["lRLKg"](unwrapMessage, _0x4ed270["viewOnceMessageV2Extension"]["message"]);
        continue;
      case '7':
        if (_0x4ed270["viewOnceMessageV2"]) return _0x53fa0["YLGou"](unwrapMessage, _0x4ed270["viewOnceMessageV2"]["message"]);
        continue;
    }
    break;
  }
}
module["exports"] = async _0x17bd6d => {
  const _0x314d13 = {
      'EapUd': function (_0x5658ba, _0x484c29) {
        return _0x5658ba === _0x484c29;
      },
      'AzWvP': "none",
      'aHIJM': function (_0x4b1c0b, _0x349ccf) {
        return _0x4b1c0b === _0x349ccf;
      },
      'rKCut': function (_0x110cb4, _0x5c4ba0) {
        return _0x110cb4 == _0x5c4ba0;
      },
      'ZxBrm': function (_0x39ae38, _0x413a12) {
        return _0x39ae38(_0x413a12);
      },
      'QLUsa': "Could not read message content.",
      'YCBBP': "Unknown message type.",
      'aktBX': function (_0x1facdd, _0x52bfab) {
        return _0x1facdd(_0x52bfab);
      },
      'muRdC': function (_0x130934, _0x40600b) {
        return _0x130934 + _0x40600b;
      },
      'fjFkb': function (_0x1df707, _0x5078a4) {
        return _0x1df707 > _0x5078a4;
      },
      'vjiBu': function (_0x3138f3, _0x48e33d) {
        return _0x3138f3 < _0x48e33d;
      },
      'TMWwS': function (_0x13b081, _0x236106) {
        return _0x13b081 >= _0x236106;
      },
      'tvkYq': function (_0x9ae6ca, _0x324df8) {
        return _0x9ae6ca < _0x324df8;
      },
      'UNFld': function (_0x1e989b, _0x2ffbf2) {
        return _0x1e989b === _0x2ffbf2;
      },
      'KWRzj': function (_0x48ba48, _0x5c4d4e) {
        return _0x48ba48 / _0x5c4d4e;
      },
      'fzRWk': function (_0x46e8cc, _0x1a3b75) {
        return _0x46e8cc(_0x1a3b75);
      },
      'INNGX': function (_0x136f86, _0x4915a8) {
        return _0x136f86 + _0x4915a8;
      },
      'SrkQC': "[FORWARDSCORE]",
      'NdApA': function (_0x5a7b36, _0x338cb6) {
        return _0x5a7b36(_0x338cb6);
      }
    },
    {
      reply: _0xb8b884,
      quoted: _0x16bac5,
      msg: _0x3e7354,
      prefix: _0x551bf5,
      command: _0x2145e7
    } = _0x17bd6d,
    _0x1a4ce2 = _0x314d13["EapUd"](_0x551bf5, _0x314d13["AzWvP"]) || _0x314d13["aHIJM"](_0x551bf5, '') || _0x314d13["rKCut"](_0x551bf5, null) ? '' : _0x551bf5,
    _0x5971c8 = '' + _0x1a4ce2 + _0x2145e7,
    _0x227fd4 = _0x16bac5?.["message"] || _0x3e7354["message"];
  if (!_0x227fd4) return _0x314d13["ZxBrm"](_0xb8b884, "\uD83D\uDD01 *Forward Score*\n\nReply to a message with `" + _0x5971c8 + "` to check its forwarding count.");
  try {
    const _0x3bfdd2 = _0x314d13["ZxBrm"](unwrapMessage, _0x227fd4);
    if (!_0x3bfdd2) throw new Error(_0x314d13["QLUsa"]);
    const _0x399006 = Object["keys"](_0x3bfdd2)[0];
    if (!_0x399006) throw new Error(_0x314d13["YCBBP"]);
    const _0x466295 = _0x3bfdd2[_0x399006]?.["contextInfo"] || {},
      _0x2c4da0 = _0x466295["forwardingScore"] || 0,
      _0x380465 = _0x466295["isForwarded"] || ![];
    if (_0x314d13["aHIJM"](_0x2c4da0, 0) && !_0x380465) return _0x314d13["aktBX"](_0xb8b884, _0x314d13["muRdC"](_0x314d13["muRdC"]("\uD83D\uDD01 *Forward Score*\n\n", "\uD83D\uDCE9 *Raw Score:* 0\n"), "_This message has never been forwarded._"));
    let _0x34b26f = '',
      _0x5ef4af = '';
    if (_0x314d13["fjFkb"](_0x2c4da0, 0) && _0x314d13["vjiBu"](_0x2c4da0, 5)) _0x34b26f = "Forwarded " + _0x2c4da0 + " time" + (_0x314d13["fjFkb"](_0x2c4da0, 1) ? 's' : '');else {
      if (_0x314d13["TMWwS"](_0x2c4da0, 5) && _0x314d13["tvkYq"](_0x2c4da0, 127)) _0x34b26f = "Frequently Forwarded (Viral) \uD83D\uDE80";else _0x314d13["UNFld"](_0x2c4da0, 127) ? (_0x34b26f = "Legendary Status (127+) \uD83C\uDF0D", _0x5ef4af = "\n_Note: WhatsApp caps the tracker at 127. This has been forwarded thousands of times._") : _0x34b26f = "Forwarded " + _0x2c4da0 + " times";
    }
    const _0x39ba04 = '🔥'["repeat"](Math["min"](Math["ceil"](_0x314d13["KWRzj"](_0x2c4da0, 2)), 5));
    return _0x314d13["fzRWk"](_0xb8b884, _0x314d13["muRdC"](_0x314d13["INNGX"]("\uD83D\uDD01 *Forward Score*\n\n", "\uD83D\uDCE9 *Raw Score:* " + _0x2c4da0 + '\x0a'), "\uD83C\uDFF7\uFE0F *Status:*  " + _0x39ba04 + _0x5ef4af));
  } catch (_0x9ab498) {
    return console["error"](_0x314d13["SrkQC"], _0x9ab498["message"]), _0x314d13["NdApA"](_0xb8b884, "\u274C Failed to read forward score: " + _0x9ab498["message"]);
  }
};
