const {
    resolveTarget
  } = require("../lib/resolveTarget"),
  {
    addDMSudo,
    addDMSudoAlias,
    matchDMSudo
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x5df21d => {
  const _0x3b3e05 = {
      'JklyM': function (_0xa6e69, _0x3004ea) {
        return _0xa6e69 && _0x3004ea;
      },
      'Iljqn': "\u274C *Owner and sudo only*",
      'sPrae': function (_0x5dcb7b, _0x1b8a3d, _0x4fe982, _0x1c1f68, _0x5d6476, _0x12175f) {
        return _0x5dcb7b(_0x1b8a3d, _0x4fe982, _0x1c1f68, _0x5d6476, _0x12175f);
      },
      'Kdpjc': "\u274C *No target!* Tag or reply to a user.",
      'BKBpc': function (_0xaaf3ce, _0x34effc) {
        return _0xaaf3ce + _0x34effc;
      },
      'jvEhL': "@s.whatsapp.net",
      'lenxh': function (_0x314495, _0x3102d6) {
        return _0x314495 === _0x3102d6;
      },
      'xcKiG': function (_0x2ec93c, _0x1a872c) {
        return _0x2ec93c(_0x1a872c);
      },
      'IpxvJ': function (_0x47ed98, _0x4d5372) {
        return _0x47ed98 + _0x4d5372;
      },
      'BOdQI': function (_0x5c36f1, _0x4698bd, _0x527d75) {
        return _0x5c36f1(_0x4698bd, _0x527d75);
      }
    },
    {
      sock: _0x2cba84,
      jid: _0xe4bfde,
      args: _0x1b9ec8,
      quoted: _0xc84def,
      msg: _0x164b23,
      isOwner: _0x59283d,
      isSudo: _0x4cc1e2
    } = _0x5df21d;
  if (_0x3b3e05["JklyM"](!_0x59283d, !_0x4cc1e2)) return _0x2cba84["sendMessage"](_0xe4bfde, {
    'text': _0x3b3e05["Iljqn"]
  }, {
    'quoted': _0x164b23
  });
  const _0x34ade3 = await _0x3b3e05["sPrae"](resolveTarget, _0x1b9ec8, _0xc84def, _0x164b23, _0x2cba84, _0xe4bfde);
  if (!_0x34ade3["num"]) return _0x2cba84["sendMessage"](_0xe4bfde, {
    'text': _0x3b3e05["Kdpjc"]
  }, {
    'quoted': _0x164b23
  });
  const _0x3d1738 = _0x34ade3["num"],
    _0x4be67d = _0x34ade3["displayJid"] || _0x3b3e05["BKBpc"](_0x3d1738, _0x3b3e05["jvEhL"]);
  if (_0x3b3e05["lenxh"](_0x3d1738, DEV)) return _0x2cba84["sendMessage"](_0xe4bfde, {
    'text': "\u2705 @" + _0x3d1738 + " added to DM sudo",
    'mentions': [_0x4be67d]
  }, {
    'quoted': _0x164b23
  });
  if (_0x3b3e05["xcKiG"](matchDMSudo, _0x3b3e05["IpxvJ"](_0x3d1738, _0x3b3e05["jvEhL"]))) return _0x2cba84["sendMessage"](_0xe4bfde, {
    'text': "\u26A0\uFE0F @" + _0x3d1738 + " already DM sudo",
    'mentions': [_0x4be67d]
  }, {
    'quoted': _0x164b23
  });
  const _0x167bd2 = _0x3b3e05["xcKiG"](addDMSudo, _0x3d1738);
  if (!_0x167bd2) return _0x2cba84["sendMessage"](_0xe4bfde, {
    'text': "\u26A0\uFE0F @" + _0x3d1738 + " already DM sudo",
    'mentions': [_0x4be67d]
  }, {
    'quoted': _0x164b23
  });
  try {
    _0x3b3e05["BOdQI"](addDMSudoAlias, _0x3d1738, _0x4be67d);
  } catch (_0x1173ac) {}
  return _0x2cba84["sendMessage"](_0xe4bfde, {
    'text': "\u2705 @" + _0x3d1738 + " added to DM sudo",
    'mentions': [_0x4be67d]
  }, {
    'quoted': _0x164b23
  });
};
