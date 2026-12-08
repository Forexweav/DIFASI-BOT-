const {
  isSenderAdmin,
  getWarns,
  saveWarns
} = require("../lib/utils");
module["exports"] = async _0xa3f421 => {
  const _0x227278 = {
      'jcsRR': function (_0x51b7e8, _0xd41874) {
        return _0x51b7e8 === _0xd41874;
      },
      'eqEDH': "none",
      'TvChy': function (_0x2bb8e9, _0x8405d7) {
        return _0x2bb8e9 == _0x8405d7;
      },
      'ayiSW': function (_0x524963, _0xf58791) {
        return _0x524963(_0xf58791);
      },
      'IlJVy': "\u274C This command can only be used in groups!",
      'MCuHc': function (_0x3529f5, _0x192e90, _0x34a69c, _0x1fc71d) {
        return _0x3529f5(_0x192e90, _0x34a69c, _0x1fc71d);
      },
      'jCPFv': function (_0xca9bab, _0x1cb500) {
        return _0xca9bab && _0x1cb500;
      },
      'kKnwa': "\u274C Only admins can use this command!",
      'vRNua': "\u2728 There are no warnings to clear in this group.",
      'SFfKu': function (_0x5967b4, _0x3b1da8, _0x3171ba) {
        return _0x5967b4(_0x3b1da8, _0x3171ba);
      },
      'TEWbO': "\u274C Failed to clear the warnings database. Check file permissions.",
      'TZCmH': function (_0x3ea21f, _0x509621) {
        return _0x3ea21f(_0x509621);
      },
      'bGeWo': function (_0x3162c4, _0x8fe4e3) {
        return _0x3162c4 > _0x8fe4e3;
      }
    },
    {
      sock: _0x2669c7,
      reply: _0x372c95,
      jid: _0x5276be,
      fromGroup: _0x570d7d,
      sender: _0x5a0ada,
      isSudo: _0x46b2ad,
      prefix: _0x120b69,
      command: _0x4763bd
    } = _0xa3f421,
    _0x3bb803 = _0x227278["jcsRR"](_0x120b69, _0x227278["eqEDH"]) || _0x227278["jcsRR"](_0x120b69, '') || _0x227278["TvChy"](_0x120b69, null) ? '' : _0x120b69,
    _0x1b0246 = '' + _0x3bb803 + _0x4763bd;
  if (!_0x570d7d) return _0x227278["ayiSW"](_0x372c95, _0x227278["IlJVy"]);
  const _0x239a47 = await _0x227278["MCuHc"](isSenderAdmin, _0x2669c7, _0x5276be, _0x5a0ada);
  if (_0x227278["jCPFv"](!_0x46b2ad, !_0x239a47)) return _0x227278["ayiSW"](_0x372c95, _0x227278["kKnwa"]);
  const _0x573d73 = _0x227278["ayiSW"](getWarns, _0x5276be),
    _0x1df06a = Object["keys"](_0x573d73)["length"];
  if (_0x227278["jcsRR"](_0x1df06a, 0)) return _0x227278["ayiSW"](_0x372c95, _0x227278["vRNua"]);
  const _0x9a89d6 = _0x227278["SFfKu"](saveWarns, _0x5276be, {});
  if (!_0x9a89d6) return _0x227278["ayiSW"](_0x372c95, _0x227278["TEWbO"]);
  return _0x227278["TZCmH"](_0x372c95, "\u2705 Cleared warnings for *" + _0x1df06a + "* user" + (_0x227278["bGeWo"](_0x1df06a, 1) ? 's' : '') + ".\n_The group is now on a clean slate._");
};
