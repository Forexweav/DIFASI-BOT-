const {
    getGSudoEntries,
    clearGSudo,
    addGSudo,
    addGSudoAlias
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x57c613 => {
  const _0x2a5f33 = {
      'MCXeH': function (_0x586744, _0x46b7ce) {
        return _0x586744 && _0x46b7ce;
      },
      'IGDJg': "\u274C *Owner and sudo only*",
      'LGPoG': function (_0x201f10) {
        return _0x201f10();
      },
      'QWHiH': function (_0x5b96c5, _0x3a912a) {
        return _0x5b96c5(_0x3a912a);
      },
      'amrpp': function (_0x41a927, _0xe32ca2, _0xa61c8d) {
        return _0x41a927(_0xe32ca2, _0xa61c8d);
      },
      'EgaqS': "\u2705 Group sudo cleared"
    },
    {
      sock: _0x10f37d,
      jid: _0x3761ab,
      msg: _0x22a8a4,
      isOwner: _0x4e4145,
      isSudo: _0x20b0d9
    } = _0x57c613;
  if (_0x2a5f33["MCXeH"](!_0x4e4145, !_0x20b0d9)) return _0x10f37d["sendMessage"](_0x3761ab, {
    'text': _0x2a5f33["IGDJg"]
  }, {
    'quoted': _0x22a8a4
  });
  const _0x5893f7 = _0x2a5f33["LGPoG"](getGSudoEntries)["find"](_0x3c5818 => _0x3c5818["num"] === DEV) || null;
  _0x2a5f33["LGPoG"](clearGSudo);
  if (_0x5893f7) {
    _0x2a5f33["QWHiH"](addGSudo, DEV);
    for (const _0x454f5b of _0x5893f7["aliases"] || []) {
      try {
        _0x2a5f33["amrpp"](addGSudoAlias, DEV, _0x454f5b);
      } catch (_0xd453a) {}
    }
  }
  return _0x10f37d["sendMessage"](_0x3761ab, {
    'text': _0x2a5f33["EgaqS"]
  }, {
    'quoted': _0x22a8a4
  });
};
