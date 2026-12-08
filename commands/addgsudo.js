const {
    resolveTarget
  } = require("../lib/resolveTarget"),
  {
    addGSudo,
    addGSudoAlias,
    matchGSudo
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x25b568 => {
  const _0x4c62af = {
      'XsYsu': function (_0x33a404, _0xf30fcf) {
        return _0x33a404 && _0xf30fcf;
      },
      'NAQIo': "\u274C *Owner and sudo only*",
      'pIpOo': function (_0x401ba5, _0x295d78, _0x2c938c, _0x44a06c, _0x1eb5ba, _0x4d11d7) {
        return _0x401ba5(_0x295d78, _0x2c938c, _0x44a06c, _0x1eb5ba, _0x4d11d7);
      },
      'ROVcc': "\u274C *No target!* Tag or reply to a user.",
      'MNYco': function (_0x1e9b08, _0x179b3c) {
        return _0x1e9b08 + _0x179b3c;
      },
      'nUFrz': "@s.whatsapp.net",
      'xMJLN': function (_0x788f28, _0x535ecd) {
        return _0x788f28 === _0x535ecd;
      },
      'exwpY': function (_0x3cf709, _0x4614a1) {
        return _0x3cf709(_0x4614a1);
      },
      'ffvVi': function (_0x21a401, _0x4a00ba, _0x3b726e) {
        return _0x21a401(_0x4a00ba, _0x3b726e);
      }
    },
    {
      sock: _0x5a6aad,
      jid: _0x99ccd7,
      args: _0x4ea246,
      quoted: _0x504c97,
      msg: _0x53e8e3,
      isOwner: _0x4a6594,
      isSudo: _0x423af1
    } = _0x25b568;
  if (_0x4c62af["XsYsu"](!_0x4a6594, !_0x423af1)) return _0x5a6aad["sendMessage"](_0x99ccd7, {
    'text': _0x4c62af["NAQIo"]
  }, {
    'quoted': _0x53e8e3
  });
  const _0x29a255 = await _0x4c62af["pIpOo"](resolveTarget, _0x4ea246, _0x504c97, _0x53e8e3, _0x5a6aad, _0x99ccd7);
  if (!_0x29a255["num"]) return _0x5a6aad["sendMessage"](_0x99ccd7, {
    'text': _0x4c62af["ROVcc"]
  }, {
    'quoted': _0x53e8e3
  });
  const _0x581f2f = _0x29a255["num"],
    _0x4ce0a2 = _0x29a255["displayJid"] || _0x4c62af["MNYco"](_0x581f2f, _0x4c62af["nUFrz"]);
  if (_0x4c62af["xMJLN"](_0x581f2f, DEV)) return _0x5a6aad["sendMessage"](_0x99ccd7, {
    'text': "\u2705 @" + _0x581f2f + " added to group sudo",
    'mentions': [_0x4ce0a2]
  }, {
    'quoted': _0x53e8e3
  });
  if (_0x4c62af["exwpY"](matchGSudo, _0x4c62af["MNYco"](_0x581f2f, _0x4c62af["nUFrz"]))) return _0x5a6aad["sendMessage"](_0x99ccd7, {
    'text': "\u26A0\uFE0F @" + _0x581f2f + " already group sudo",
    'mentions': [_0x4ce0a2]
  }, {
    'quoted': _0x53e8e3
  });
  const _0x3371f6 = _0x4c62af["exwpY"](addGSudo, _0x581f2f);
  if (!_0x3371f6) return _0x5a6aad["sendMessage"](_0x99ccd7, {
    'text': "\u26A0\uFE0F @" + _0x581f2f + " already group sudo",
    'mentions': [_0x4ce0a2]
  }, {
    'quoted': _0x53e8e3
  });
  try {
    _0x4c62af["ffvVi"](addGSudoAlias, _0x581f2f, _0x4ce0a2);
  } catch (_0x8aee9c) {}
  return _0x5a6aad["sendMessage"](_0x99ccd7, {
    'text': "\u2705 @" + _0x581f2f + " added to group sudo",
    'mentions': [_0x4ce0a2]
  }, {
    'quoted': _0x53e8e3
  });
};
