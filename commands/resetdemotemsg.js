const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x449200 => {
  const _0x30353f = {
      'xhryf': function (_0x2a238b, _0x3ff58c) {
        return _0x2a238b(_0x3ff58c);
      },
      'XjwaO': "\u274C Owner/Sudo only!",
      'ktQWx': "\u2705 Demote message reset to default."
    },
    {
      reply: _0x4c671e,
      isSudo: _0x30bf05
    } = _0x449200;
  if (!_0x30bf05) return _0x30353f["xhryf"](_0x4c671e, _0x30353f["XjwaO"]);
  const _0x5089b7 = config["groupeventsmsg"] || {
    ...defaults["groupeventsmsg"]
  };
  return _0x5089b7["demote"] = defaults["groupeventsmsg"]["demote"], config["groupeventsmsg"] = _0x5089b7, _0x30353f["xhryf"](_0x4c671e, _0x30353f["ktQWx"]);
};
