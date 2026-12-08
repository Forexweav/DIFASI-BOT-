const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module["exports"] = async _0x4cd9c6 => {
  const _0x818751 = {
      'ooFFG': function (_0x1158a4, _0x2336de) {
        return _0x1158a4(_0x2336de);
      },
      'hrRWM': "\u274C This command can only be used in groups!",
      'BoSvy': function (_0x479ca3, _0x475a78, _0x3eabc4, _0x83f2eb) {
        return _0x479ca3(_0x475a78, _0x3eabc4, _0x83f2eb);
      },
      'xgxwA': function (_0xfda1dd, _0x389cde) {
        return _0xfda1dd && _0x389cde;
      },
      'JBAFV': function (_0x4f0b35, _0xeddac4) {
        return _0x4f0b35(_0xeddac4);
      },
      'TjIyu': "\u274C Only admins can use this command!",
      'YLLHH': function (_0x1fcc54, _0x2cc883, _0x1a4ed8) {
        return _0x1fcc54(_0x2cc883, _0x1a4ed8);
      },
      'LAjAA': function (_0x4bed7f, _0x35c07e) {
        return _0x4bed7f(_0x35c07e);
      },
      'arbOf': "\u274C I need to be an admin to change the group name!",
      'kJyIw': function (_0x18be10, _0x30816c) {
        return _0x18be10(_0x30816c);
      },
      'BpOlY': "\u274C Provide a new group name!\n_Example: .setgroupname My Group_",
      'HfRaB': function (_0xec5382, _0x20d685) {
        return _0xec5382 > _0x20d685;
      },
      'FArnh': function (_0x299873, _0x39e25e) {
        return _0x299873(_0x39e25e);
      },
      'WOqmV': "\u274C Group name too long! Maximum 100 characters.",
      'voRuo': "\u2705 _Mission Completed Successfully_",
      'oWBNF': function (_0x4f9286, _0x456436) {
        return _0x4f9286(_0x456436);
      },
      'RtaMy': function (_0x2d5c39, _0x49a9c0) {
        return _0x2d5c39 + _0x49a9c0;
      },
      'CnMLF': "\u274C Failed to change group name: "
    },
    {
      reply: _0x3a2e0a,
      sock: _0x46dd17,
      jid: _0x1cfb96,
      fromGroup: _0xdc1d30,
      sender: _0x5735de,
      args: _0x4629eb,
      isSudo: _0x3bcd98
    } = _0x4cd9c6;
  if (!_0xdc1d30) return _0x818751["ooFFG"](_0x3a2e0a, _0x818751["hrRWM"]);
  const _0x49e790 = await _0x818751["BoSvy"](isSenderAdmin, _0x46dd17, _0x1cfb96, _0x5735de);
  if (_0x818751["xgxwA"](!_0x3bcd98, !_0x49e790)) return _0x818751["JBAFV"](_0x3a2e0a, _0x818751["TjIyu"]);
  const _0x58701a = await _0x818751["YLLHH"](isBotAdmin, _0x46dd17, _0x1cfb96);
  if (!_0x58701a) return _0x818751["LAjAA"](_0x3a2e0a, _0x818751["arbOf"]);
  const _0x39ed9d = _0x4629eb["join"]('\x20')["trim"]();
  if (!_0x39ed9d) return _0x818751["kJyIw"](_0x3a2e0a, _0x818751["BpOlY"]);
  if (_0x818751["HfRaB"](_0x39ed9d["length"], 100)) return _0x818751["FArnh"](_0x3a2e0a, _0x818751["WOqmV"]);
  try {
    await _0x46dd17["groupUpdateSubject"](_0x1cfb96, _0x39ed9d), await _0x818751["JBAFV"](_0x3a2e0a, _0x818751["voRuo"]);
  } catch (_0x11f016) {
    await _0x818751["oWBNF"](_0x3a2e0a, _0x818751["RtaMy"](_0x818751["CnMLF"], _0x11f016["message"]));
  }
};
