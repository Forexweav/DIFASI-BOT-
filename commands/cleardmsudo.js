const {
    getDMSudoEntries,
    clearDMSudo,
    addDMSudo,
    addDMSudoAlias
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x3445c6 => {
  const _0x168310 = {
      'LudQa': function (_0x4a5744, _0xfd2d0c) {
        return _0x4a5744 && _0xfd2d0c;
      },
      'pVJbo': "\u274C *Owner and sudo only*",
      'HPesC': function (_0x12b3c9) {
        return _0x12b3c9();
      },
      'gplry': function (_0x52b2de) {
        return _0x52b2de();
      },
      'ngQOO': function (_0x4ffb23, _0x5adce) {
        return _0x4ffb23(_0x5adce);
      },
      'eniBZ': function (_0x2d2e12, _0x30c0bc, _0x4d11ae) {
        return _0x2d2e12(_0x30c0bc, _0x4d11ae);
      },
      'AxzNK': "\u2705 DM sudo cleared"
    },
    {
      sock: _0x4d4a26,
      jid: _0x2a94fd,
      msg: _0xa27e90,
      isOwner: _0x33c055,
      isSudo: _0x487e97
    } = _0x3445c6;
  if (_0x168310["LudQa"](!_0x33c055, !_0x487e97)) return _0x4d4a26["sendMessage"](_0x2a94fd, {
    'text': _0x168310["pVJbo"]
  }, {
    'quoted': _0xa27e90
  });
  const _0xb6caeb = _0x168310["HPesC"](getDMSudoEntries)["find"](_0x241b73 => _0x241b73["num"] === DEV) || null;
  _0x168310["gplry"](clearDMSudo);
  if (_0xb6caeb) {
    _0x168310["ngQOO"](addDMSudo, DEV);
    for (const _0x2194ba of _0xb6caeb["aliases"] || []) {
      try {
        _0x168310["eniBZ"](addDMSudoAlias, DEV, _0x2194ba);
      } catch (_0x22916c) {}
    }
  }
  return _0x4d4a26["sendMessage"](_0x2a94fd, {
    'text': _0x168310["AxzNK"]
  }, {
    'quoted': _0xa27e90
  });
};
