const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x46964c => {
  const _0x1dfed9 = {
      'kumTA': function (_0x366916, _0x2a3790) {
        return _0x366916(_0x2a3790);
      },
      'VpnSv': "\u274C Owner/Sudo only!",
      'AbOVy': function (_0x13c0e3, _0x117d4a) {
        return _0x13c0e3(_0x117d4a);
      },
      'JgeKI': "\u2705 Promote message reset to default."
    },
    {
      reply: _0x443aba,
      isSudo: _0x370a5c
    } = _0x46964c;
  if (!_0x370a5c) return _0x1dfed9["kumTA"](_0x443aba, _0x1dfed9["VpnSv"]);
  const _0x1d0d55 = config["groupeventsmsg"] || {
    ...defaults["groupeventsmsg"]
  };
  return _0x1d0d55["promote"] = defaults["groupeventsmsg"]["promote"], config["groupeventsmsg"] = _0x1d0d55, _0x1dfed9["AbOVy"](_0x443aba, _0x1dfed9["JgeKI"]);
};
