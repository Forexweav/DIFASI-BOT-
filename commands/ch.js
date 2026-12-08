const config = require("../config");
module["exports"] = async _0xe488e1 => {
  const _0x46928e = {
      'hNQau': function (_0x5b4952, _0x1f8e26) {
        return _0x5b4952(_0x1f8e26);
      },
      'WhwUx': "\u274C This command is only for Owner/Sudo users!",
      'glLpf': function (_0x289e17, _0x11f341) {
        return _0x289e17 + _0x11f341;
      },
      'Yxpwo': function (_0x524b5c, _0xbe225f) {
        return _0x524b5c + _0xbe225f;
      },
      'nEiog': function (_0x3491ce, _0x4cb89e) {
        return _0x3491ce < _0x4cb89e;
      },
      'kbzMS': "\u274C Missing arguments!\nUse: `.ch <link> <emoji> <count>`",
      'lLIBD': function (_0x1320b4, _0x541b58) {
        return _0x1320b4(_0x541b58);
      },
      'InevC': "whatsapp.com/channel/",
      'FoZhY': "\u274C Please provide a valid WhatsApp Channel link.",
      'yRHbg': function (_0x442b38, _0x3c9097) {
        return _0x442b38(_0x3c9097);
      },
      'zMdfW': function (_0x505d1f, _0x43bc95) {
        return _0x505d1f <= _0x43bc95;
      },
      'UzMyQ': "\u274C Count must be a valid number greater than 0.",
      'CvdgQ': function (_0x14778a, _0x379b00) {
        return _0x14778a > _0x379b00;
      },
      'DINVz': function (_0x16a21b, _0x3f30dd) {
        return _0x16a21b(_0x3f30dd);
      },
      'cSHOX': "\u26A0\uFE0F Count too high. Limited to maximum 500 reactions to avoid ban.",
      'xIMah': function (_0x178078, _0x3fbc59) {
        return _0x178078 || _0x3fbc59;
      },
      'iwLut': function (_0x4a12a4, _0x4a57a3) {
        return _0x4a12a4(_0x4a57a3);
      },
      'sIIvD': "\u274C Invalid channel link. Could not extract IDs.",
      'KrBcK': "invite",
      'KfXmu': function (_0x2314e8, _0x371a85) {
        return _0x2314e8(_0x371a85);
      },
      'VBKYt': function (_0x17d5ab, _0x4db978) {
        return _0x17d5ab + _0x4db978;
      },
      'oyxJX': function (_0x5770cb, _0x4f77e0) {
        return _0x5770cb + _0x4f77e0;
      },
      'tkmux': function (_0x855f2e, _0x3e7395) {
        return _0x855f2e + _0x3e7395;
      },
      'SMtfW': "Unknown",
      'ZJmoP': function (_0x3d3536, _0x26b7ff) {
        return _0x3d3536 <= _0x26b7ff;
      },
      'ptQdJ': function (_0xa8a419, _0x2e695d) {
        return _0xa8a419(_0x2e695d);
      },
      'BlPBv': function (_0x74465b, _0x20b1fc) {
        return _0x74465b + _0x20b1fc;
      },
      'AUbVd': "[CH ERROR]",
      'mTrtR': "Unknown error"
    },
    {
      sock: _0x1e1c51,
      args: _0x4ad8fe,
      isSudo: _0x456af7,
      reply: _0x3a11db,
      command: _0x4f682e
    } = _0xe488e1;
  if (!_0x456af7) return _0x46928e["hNQau"](_0x3a11db, _0x46928e["WhwUx"]);
  const _0x5a2a77 = _0x4ad8fe["join"]('\x20')["trim"]();
  if (!_0x5a2a77) return _0x46928e["hNQau"](_0x3a11db, _0x46928e["glLpf"](_0x46928e["glLpf"](_0x46928e["glLpf"](_0x46928e["Yxpwo"]("\uD83D\uDE80 *Channel Reaction Bomb*\n\n", "Usage: *." + _0x4f682e + "* <channel link> <emoji> <count>\n\n"), "Example:\n"), "*.ch* https://whatsapp.com/channel/xxxxxx/123 \uD83D\uDD25 50\n\n"), "_Max limit: 500 reactions_"));
  const _0x5bc36d = _0x5a2a77["split"](/\s+/);
  if (_0x46928e["nEiog"](_0x5bc36d["length"], 3)) return _0x46928e["hNQau"](_0x3a11db, _0x46928e["kbzMS"]);
  const _0x474bb3 = _0x5bc36d[0],
    _0x9d8904 = _0x5bc36d[1];
  let _0x19a5f6 = _0x46928e["lLIBD"](parseInt, _0x5bc36d[2]);
  if (!_0x474bb3["includes"](_0x46928e["InevC"])) return _0x46928e["hNQau"](_0x3a11db, _0x46928e["FoZhY"]);
  if (_0x46928e["yRHbg"](isNaN, _0x19a5f6) || _0x46928e["zMdfW"](_0x19a5f6, 0)) return _0x46928e["hNQau"](_0x3a11db, _0x46928e["UzMyQ"]);
  _0x46928e["CvdgQ"](_0x19a5f6, 500) && (_0x19a5f6 = 500, await _0x46928e["DINVz"](_0x3a11db, _0x46928e["cSHOX"]));
  const _0x13b988 = _0x474bb3["split"]('/'),
    _0x577e78 = _0x13b988[4],
    _0x389afe = _0x13b988[5];
  if (_0x46928e["xIMah"](!_0x577e78, !_0x389afe)) return _0x46928e["iwLut"](_0x3a11db, _0x46928e["sIIvD"]);
  try {
    const _0x34e6a3 = await _0x1e1c51["newsletterMetadata"](_0x46928e["KrBcK"], _0x577e78);
    await _0x46928e["KfXmu"](_0x3a11db, _0x46928e["VBKYt"](_0x46928e["oyxJX"](_0x46928e["tkmux"](_0x46928e["Yxpwo"]("\uD83D\uDE80 *Starting Reaction Bomb...*\n\n", "\uD83D\uDCFA Channel: *" + (_0x34e6a3["name"] || _0x46928e["SMtfW"]) + '*\x0a'), "\uD83D\uDE00 Emoji: " + _0x9d8904 + '\x0a'), "\uD83D\uDD22 Count: " + _0x19a5f6 + '\x0a\x0a'), "Please wait..."));
    let _0x29874e = 0;
    for (let _0x4ec063 = 1; _0x46928e["ZJmoP"](_0x4ec063, _0x19a5f6); _0x4ec063++) {
      try {
        await _0x1e1c51["newsletterReactMessage"](_0x34e6a3['id'], _0x389afe, _0x9d8904), _0x29874e++, await new Promise(_0x400609 => setTimeout(_0x400609, 350));
      } catch (_0x364404) {
        console["error"]("Reaction 1 failed:", _0x364404["message"]);
      }
    }
    await _0x46928e["ptQdJ"](_0x3a11db, _0x46928e["VBKYt"](_0x46928e["BlPBv"](_0x46928e["tkmux"]("\u2705 *Reaction Bomb Completed!*\n\n", "\uD83D\uDCFA Channel: " + (_0x34e6a3["name"] || _0x577e78) + '\x0a'), "\uD83D\uDE00 Emoji: " + _0x9d8904 + '\x0a'), "\u2705 Sent: *0/" + _0x19a5f6 + "* reactions"));
  } catch (_0x1859f1) {
    console["error"](_0x46928e["AUbVd"], _0x1859f1), await _0x46928e["lLIBD"](_0x3a11db, "\u274C Operation failed: " + (_0x1859f1["message"] || _0x46928e["mTrtR"]));
  }
};
