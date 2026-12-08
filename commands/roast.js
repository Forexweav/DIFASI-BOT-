const fs = require('fs'),
  path = require("path"),
  {
    jidToNum
  } = require("../lib/utils");
module["exports"] = async _0x32a1dc => {
  const _0x39b63b = {
      'TVooz': function (_0x2924f0, _0x1467c1) {
        return _0x2924f0(_0x1467c1);
      },
      'ZhSYG': "\u274C Please mention or reply to someone to roast!\n_Example: .roast @user_",
      'gpjJL': "data",
      'ykabX': "roasts.json",
      'EcPhK': function (_0x4aba03, _0x5c635c) {
        return _0x4aba03(_0x5c635c);
      },
      'AtzEy': "\u274C `data/roasts.json` not found.",
      'lmupg': "utf8",
      'fKdtr': function (_0x250c94, _0x2b4606) {
        return _0x250c94 === _0x2b4606;
      },
      'sDVMF': function (_0x3b1508, _0x32b214) {
        return _0x3b1508(_0x32b214);
      },
      'OYzAY': "\u274C No roasts found in the database.",
      'XNRex': function (_0xb32610, _0x130b4c) {
        return _0xb32610 * _0x130b4c;
      },
      'CJGEM': "Invalid JSON structure",
      'kctTy': "[ROAST_CMD]",
      'EryDk': "\u274C Failed to read roasts. Ensure the JSON format is valid."
    },
    {
      reply: _0x469913,
      mentions: _0x3eb5ad,
      quoted: _0x4ca7c7,
      sender: _0x4ddf8a
    } = _0x32a1dc;
  let _0x3e2618 = _0x3eb5ad?.[0] || null;
  if (!_0x3e2618 && _0x4ca7c7?.["sender"]) _0x3e2618 = _0x4ca7c7["sender"];
  if (!_0x3e2618) return _0x39b63b["TVooz"](_0x469913, _0x39b63b["ZhSYG"]);
  try {
    const _0x39d519 = path["join"](__dirname, '..', _0x39b63b["gpjJL"], _0x39b63b["ykabX"]);
    if (!fs["existsSync"](_0x39d519)) return _0x39b63b["EcPhK"](_0x469913, _0x39b63b["AtzEy"]);
    const _0x2a67b3 = fs["readFileSync"](_0x39d519, _0x39b63b["lmupg"]),
      _0x54363e = JSON["parse"](_0x2a67b3);
    if (!Array["isArray"](_0x54363e) || _0x39b63b["fKdtr"](_0x54363e["length"], 0)) return _0x39b63b["sDVMF"](_0x469913, _0x39b63b["OYzAY"]);
    const _0xb4b355 = Math["floor"](_0x39b63b["XNRex"](Math["random"](), _0x54363e["length"])),
      _0x516cd9 = _0x54363e[_0xb4b355];
    if (!_0x516cd9) throw new Error(_0x39b63b["CJGEM"]);
    const _0x477842 = _0x39b63b["sDVMF"](jidToNum, _0x3e2618),
      _0x1d52eb = _0x39b63b["sDVMF"](jidToNum, _0x4ddf8a);
    await _0x39b63b["TVooz"](_0x469913, {
      'text': "\uD83D\uDD25 *ROAST*\n\n@" + _0x1d52eb + " roasts @" + _0x477842 + ":\n\n_" + _0x516cd9 + '_',
      'mentions': [_0x3e2618, _0x4ddf8a]
    });
  } catch (_0x17b156) {
    return console["error"](_0x39b63b["kctTy"], _0x17b156["message"]), _0x39b63b["TVooz"](_0x469913, _0x39b63b["EryDk"]);
  }
};
