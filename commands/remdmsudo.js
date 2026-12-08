const {
    resolveTarget
  } = require("../lib/resolveTarget"),
  {
    remDMSudo
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x1ef030 => {
  const _0x44ea8e = {
      'eRrzT': function (_0x2afe06, _0x24f683) {
        return _0x2afe06 && _0x24f683;
      },
      'hmXOl': "\u274C *Owner and sudo only*",
      'BTjAg': function (_0x343125, _0x330bdb, _0xd35640, _0x2ed24c, _0x3926b5, _0x2541e9) {
        return _0x343125(_0x330bdb, _0xd35640, _0x2ed24c, _0x3926b5, _0x2541e9);
      },
      'MgMui': "\u274C *No target!* Tag or reply to a user.",
      'DYqbK': function (_0x192987, _0x16bf5f) {
        return _0x192987 + _0x16bf5f;
      },
      'nhiDl': "@s.whatsapp.net",
      'iJGnU': function (_0x24e9e3, _0x56a81c) {
        return _0x24e9e3 === _0x56a81c;
      },
      'rEyIE': "\u274C *Cannot remove dev*",
      'QhmCV': function (_0x4c193c, _0x382c37) {
        return _0x4c193c(_0x382c37);
      }
    },
    {
      sock: _0x431a89,
      jid: _0x317315,
      args: _0x18fe77,
      quoted: _0xd28a10,
      msg: _0x17a7f3,
      isOwner: _0xf7ac5e,
      isSudo: _0x2d4987
    } = _0x1ef030;
  if (_0x44ea8e["eRrzT"](!_0xf7ac5e, !_0x2d4987)) return _0x431a89["sendMessage"](_0x317315, {
    'text': _0x44ea8e["hmXOl"]
  }, {
    'quoted': _0x17a7f3
  });
  const _0x51fa6d = await _0x44ea8e["BTjAg"](resolveTarget, _0x18fe77, _0xd28a10, _0x17a7f3, _0x431a89, _0x317315);
  if (!_0x51fa6d["num"]) return _0x431a89["sendMessage"](_0x317315, {
    'text': _0x44ea8e["MgMui"]
  }, {
    'quoted': _0x17a7f3
  });
  const _0x3711a2 = _0x51fa6d["num"],
    _0x4f3d75 = _0x51fa6d["displayJid"] || _0x44ea8e["DYqbK"](_0x3711a2, _0x44ea8e["nhiDl"]);
  if (_0x44ea8e["iJGnU"](_0x3711a2, DEV)) return _0x431a89["sendMessage"](_0x317315, {
    'text': _0x44ea8e["rEyIE"]
  }, {
    'quoted': _0x17a7f3
  });
  const _0x48ba6c = _0x44ea8e["QhmCV"](remDMSudo, _0x3711a2);
  if (!_0x48ba6c) return _0x431a89["sendMessage"](_0x317315, {
    'text': "\u26A0\uFE0F @" + _0x3711a2 + " not in DM sudo",
    'mentions': [_0x4f3d75]
  }, {
    'quoted': _0x17a7f3
  });
  return _0x431a89["sendMessage"](_0x317315, {
    'text': "\u2705 @" + _0x3711a2 + " removed from DM sudo",
    'mentions': [_0x4f3d75]
  }, {
    'quoted': _0x17a7f3
  });
};
