'use strict';

module["exports"] = async _0x131e50 => {
  const _0x220bd2 = {
      'XwCxR': "@g.us",
      'wucwt': function (_0x29d8ef, _0x219b69) {
        return _0x29d8ef(_0x219b69);
      },
      'eEQzj': "\u274C This command can only be used in groups",
      'IVTTP': function (_0xfebfef, _0x280d19) {
        return _0xfebfef === _0x280d19;
      },
      'UkWiW': function (_0x566a47, _0x527dfb) {
        return _0x566a47(_0x527dfb);
      },
      'dgULK': "No description set",
      'KHnRD': function (_0x8451e5, _0x23353a) {
        return _0x8451e5(_0x23353a);
      },
      'AsiPq': "\u274C Failed to get group description"
    },
    {
      sock: _0x508ce5,
      jid: _0x2a0577,
      fromGroup: _0x17fc27,
      reply: _0xec9a62
    } = _0x131e50;
  if (!_0x17fc27 && !_0x2a0577["endsWith"](_0x220bd2["XwCxR"])) return _0x220bd2["wucwt"](_0xec9a62, _0x220bd2["eEQzj"]);
  try {
    const _0x29fe79 = await _0x508ce5["groupMetadata"](_0x2a0577),
      _0x21b930 = _0x29fe79["desc"];
    if (!_0x21b930 || _0x220bd2["IVTTP"](_0x21b930["trim"](), '')) return _0x220bd2["UkWiW"](_0xec9a62, _0x220bd2["dgULK"]);
    return _0x220bd2["KHnRD"](_0xec9a62, _0x21b930);
  } catch (_0x5f4fd6) {
    return _0x220bd2["wucwt"](_0xec9a62, _0x220bd2["AsiPq"]);
  }
};
