'use strict';

module["exports"] = async _0x32a288 => {
  const _0xebace0 = {
      'bfSWw': "@g.us",
      'KEASe': function (_0x16a514, _0x5d4371) {
        return _0x16a514(_0x5d4371);
      },
      'jBofD': "\u274C This command can only be used in groups",
      'PKfEq': function (_0x3b7e19, _0x2b5292) {
        return _0x3b7e19 === _0x2b5292;
      },
      'FhTmc': function (_0x4bedd7, _0x16ae0d) {
        return _0x4bedd7(_0x16ae0d);
      },
      'PXMFi': "No description set",
      'wnfOy': function (_0x502aa9, _0x14fca5) {
        return _0x502aa9(_0x14fca5);
      },
      'Fpiqc': function (_0x17092c, _0x1860cc) {
        return _0x17092c(_0x1860cc);
      },
      'nEEGz': "\u274C Failed to get group description"
    },
    {
      sock: _0x5afcbd,
      jid: _0x4b5a96,
      fromGroup: _0x4558f9,
      reply: _0x8519ed
    } = _0x32a288;
  if (!_0x4558f9 && !_0x4b5a96["endsWith"](_0xebace0["bfSWw"])) return _0xebace0["KEASe"](_0x8519ed, _0xebace0["jBofD"]);
  try {
    const _0x173fb7 = await _0x5afcbd["groupMetadata"](_0x4b5a96),
      _0xb6839d = _0x173fb7["desc"];
    if (!_0xb6839d || _0xebace0["PKfEq"](_0xb6839d["trim"](), '')) return _0xebace0["FhTmc"](_0x8519ed, _0xebace0["PXMFi"]);
    return _0xebace0["wnfOy"](_0x8519ed, _0xb6839d);
  } catch (_0x28b101) {
    return _0xebace0["Fpiqc"](_0x8519ed, _0xebace0["nEEGz"]);
  }
};
