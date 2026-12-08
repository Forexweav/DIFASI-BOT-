const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x4f2450 => {
  const _0x45570a = {
      'vzepN': function (_0x2a62a9, _0x4ee99b) {
        return _0x2a62a9(_0x4ee99b);
      },
      'gDoIA': "\u274C Owner/Sudo only!",
      'TwsSg': function (_0x3b2803, _0xe186f2) {
        return _0x3b2803 === _0xe186f2;
      },
      'bwAXw': "none",
      'Hhkyu': function (_0x10f3d3, _0x221089) {
        return _0x10f3d3(_0x221089);
      },
      'imIHL': function (_0x46d98b, _0x30c6db) {
        return _0x46d98b + _0x30c6db;
      },
      'PrcDE': "\uD83D\uDCDD *Placeholders:*\n",
      'JHIEi': "`{target}` `{demoter}` `{group}`"
    },
    {
      reply: _0x5a42ce,
      args: _0x417636,
      isSudo: _0xefa459,
      prefix: _0x3f9033,
      command: _0x247d77
    } = _0x4f2450;
  if (!_0xefa459) return _0x45570a["vzepN"](_0x5a42ce, _0x45570a["gDoIA"]);
  const _0x4d2fe6 = _0x45570a["TwsSg"](_0x3f9033, _0x45570a["bwAXw"]) || _0x45570a["TwsSg"](_0x3f9033, '') ? '' : _0x3f9033,
    _0x5d2ad0 = '' + _0x4d2fe6 + _0x247d77,
    _0x236cec = _0x417636["join"]('\x20');
  if (!_0x236cec) return _0x45570a["Hhkyu"](_0x5a42ce, _0x45570a["imIHL"](_0x45570a["imIHL"](_0x45570a["imIHL"]("\u2699\uFE0F *SET DEMOTE MESSAGE*\n\n", "Usage: `" + _0x5d2ad0 + " <text>`\n\n"), _0x45570a["PrcDE"]), _0x45570a["JHIEi"]));
  const _0x3daa48 = config["groupeventsmsg"] || {
    ...defaults["groupeventsmsg"]
  };
  return _0x3daa48["demote"] = _0x236cec, config["groupeventsmsg"] = _0x3daa48, _0x45570a["Hhkyu"](_0x5a42ce, _0x45570a["imIHL"]("\u2705 *DEMOTE MESSAGE UPDATED*\n\n", "\uD83D\uDCDD *Preview:*\n_" + _0x236cec + '_'));
};
