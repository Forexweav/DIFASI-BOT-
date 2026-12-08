const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x40706e => {
  const _0x2731b3 = {
      'qvyIa': function (_0x3e4eb2, _0x26f540) {
        return _0x3e4eb2 && _0x26f540;
      },
      'ZfqXY': function (_0x4ca889, _0xe9b325) {
        return _0x4ca889(_0xe9b325);
      },
      'hpGWU': "\u274C Command restricted to owner and sudos only !",
      'lqUvT': "all",
      'ezfnr': "contacts",
      'NYcly': "contacts_blacklist",
      'FYTSV': "none",
      'PCtqP': "unknown",
      'yfVjI': function (_0x401abf, _0x9a7438) {
        return _0x401abf(_0x9a7438);
      },
      'RjkYU': function (_0x2c231d, _0x51020a) {
        return _0x2c231d + _0x51020a;
      },
      'vRrll': function (_0x10c3ed, _0x542655) {
        return _0x10c3ed(_0x542655);
      }
    },
    {
      sock: _0x7d303a,
      reply: _0xf3072a,
      args: _0x2f642d,
      isOwner: _0x12f858,
      isSudo: _0x1f6101
    } = _0x40706e;
  if (_0x2731b3["qvyIa"](!_0x12f858, !_0x1f6101)) return _0x2731b3["ZfqXY"](_0xf3072a, _0x2731b3["hpGWU"]);
  const _0x57cf08 = [_0x2731b3["lqUvT"], _0x2731b3["ezfnr"], _0x2731b3["NYcly"], _0x2731b3["FYTSV"]],
    _0x974edd = (_0x2f642d[0] || '')["toLowerCase"]()["trim"]();
  try {
    const _0x3cafe6 = await _0x7d303a["fetchPrivacySettings"](!![]);
    if (!_0x974edd || !_0x57cf08["includes"](_0x974edd)) {
      const _0x165af6 = _0x3cafe6?.["groupAdd"] || _0x3cafe6?.["groupAddPrivacy"] || _0x2731b3["PCtqP"];
      return _0x2731b3["yfVjI"](_0xf3072a, _0x2731b3["RjkYU"]("Group add privacy is currently set to: " + _0x165af6 + '\x0a\x0a', "Valid options: all, contacts, contacts_blacklist, none"));
    }
    return await _0x7d303a["updateGroupsAddPrivacy"](_0x974edd), _0x2731b3["yfVjI"](_0xf3072a, "Group add privacy updated to: " + _0x974edd);
  } catch (_0x5c5fae) {
    return _0x2731b3["vRrll"](_0xf3072a, "Error: " + _0x5c5fae["message"]);
  }
};
