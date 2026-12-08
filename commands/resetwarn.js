const {
  isSenderAdmin,
  getWarnCount,
  setWarnCount,
  jidToNum
} = require("../lib/utils");
module["exports"] = async _0x48a838 => {
  const _0x4ac656 = {
      'MbIxF': function (_0xf94763, _0x26f660) {
        return _0xf94763 === _0x26f660;
      },
      'jTclh': "none",
      'lPXAN': function (_0xf3cca, _0x56c1ac) {
        return _0xf3cca == _0x56c1ac;
      },
      'uFiMS': function (_0x2b68a0, _0x4530a2) {
        return _0x2b68a0(_0x4530a2);
      },
      'cRJTd': "\u274C This command can only be used in groups!",
      'AuyHT': function (_0x121941, _0x47fc22, _0x413066, _0x2ae6e5) {
        return _0x121941(_0x47fc22, _0x413066, _0x2ae6e5);
      },
      'gYjWe': function (_0x36c1e5, _0xe04110) {
        return _0x36c1e5 && _0xe04110;
      },
      'bHxgo': "\u274C Only admins can use this command!",
      'PODaR': function (_0x4b0c73, _0x25f450, _0x20867b) {
        return _0x4b0c73(_0x25f450, _0x20867b);
      },
      'ViSlw': function (_0x21a644, _0x51cff7, _0x504e60, _0x53dfb2) {
        return _0x21a644(_0x51cff7, _0x504e60, _0x53dfb2);
      }
    },
    {
      reply: _0x2dee5e,
      sock: _0x42695d,
      jid: _0x3adcf1,
      fromGroup: _0x166383,
      sender: _0x6b7794,
      mentions: _0x4b5edb,
      quoted: _0x200fac,
      isSudo: _0x275065,
      prefix: _0x232061,
      command: _0x4ad950
    } = _0x48a838,
    _0x179da1 = _0x4ac656["MbIxF"](_0x232061, _0x4ac656["jTclh"]) || _0x4ac656["MbIxF"](_0x232061, '') || _0x4ac656["lPXAN"](_0x232061, null) ? '' : _0x232061,
    _0x1350da = '' + _0x179da1 + _0x4ad950;
  if (!_0x166383) return _0x4ac656["uFiMS"](_0x2dee5e, _0x4ac656["cRJTd"]);
  const _0x5c71fd = await _0x4ac656["AuyHT"](isSenderAdmin, _0x42695d, _0x3adcf1, _0x6b7794);
  if (_0x4ac656["gYjWe"](!_0x275065, !_0x5c71fd)) return _0x4ac656["uFiMS"](_0x2dee5e, _0x4ac656["bHxgo"]);
  let _0x254eac = _0x4b5edb?.[0] || null;
  if (!_0x254eac && _0x200fac?.["sender"]) _0x254eac = _0x200fac["sender"];
  if (!_0x254eac) return _0x4ac656["uFiMS"](_0x2dee5e, "\u274C Mention or reply to someone to reset their warnings!\n_Example: " + _0x1350da + " @user_");
  const _0x374251 = _0x4ac656["uFiMS"](jidToNum, _0x254eac),
    _0x586a30 = _0x4ac656["PODaR"](getWarnCount, _0x3adcf1, _0x374251);
  if (_0x4ac656["MbIxF"](_0x586a30, 0)) return _0x4ac656["uFiMS"](_0x2dee5e, {
    'text': "\u2139\uFE0F @" + _0x374251 + " already has *0* warnings.",
    'mentions': [_0x254eac]
  });
  return _0x4ac656["ViSlw"](setWarnCount, _0x3adcf1, _0x374251, 0), _0x4ac656["uFiMS"](_0x2dee5e, {
    'text': "\u2705 Warnings for @" + _0x374251 + " have been reset to *0*.\n_Previous count: " + _0x586a30 + '_',
    'mentions': [_0x254eac]
  });
};
