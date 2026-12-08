const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x36f17b => {
  const _0x1f5f48 = {
      'QJFKB': function (_0x47bbb5, _0xc7633f) {
        return _0x47bbb5(_0xc7633f);
      },
      'qQHeE': "\u274C Owner/Sudo only!",
      'mQndX': function (_0x115b31, _0x318c08) {
        return _0x115b31 === _0x318c08;
      },
      'dwHzA': "none",
      'kezqq': function (_0x542c58, _0x3de7d3) {
        return _0x542c58 + _0x3de7d3;
      },
      'xcfpH': function (_0x74e6e8, _0x5108e9) {
        return _0x74e6e8 + _0x5108e9;
      },
      'AdNHI': function (_0x5a6d76, _0x1e06c1) {
        return _0x5a6d76 + _0x1e06c1;
      },
      'blMww': "\uD83D\uDCDD *Placeholders:*\n",
      'kUBMG': "`{target}` `{promoter}` `{group}`"
    },
    {
      reply: _0xadaf44,
      args: _0xb342b,
      isSudo: _0x17dd2f,
      prefix: _0x33b754,
      command: _0x265fea
    } = _0x36f17b;
  if (!_0x17dd2f) return _0x1f5f48["QJFKB"](_0xadaf44, _0x1f5f48["qQHeE"]);
  const _0x49f5d0 = _0x1f5f48["mQndX"](_0x33b754, _0x1f5f48["dwHzA"]) || _0x1f5f48["mQndX"](_0x33b754, '') ? '' : _0x33b754,
    _0x129712 = '' + _0x49f5d0 + _0x265fea,
    _0x20ea63 = _0xb342b["join"]('\x20');
  if (!_0x20ea63) return _0x1f5f48["QJFKB"](_0xadaf44, _0x1f5f48["kezqq"](_0x1f5f48["xcfpH"](_0x1f5f48["AdNHI"]("\u2699\uFE0F *SET PROMOTE MESSAGE*\n\n", "Usage: `" + _0x129712 + " <text>`\n\n"), _0x1f5f48["blMww"]), _0x1f5f48["kUBMG"]));
  const _0x18d1f5 = config["groupeventsmsg"] || {
    ...defaults["groupeventsmsg"]
  };
  return _0x18d1f5["promote"] = _0x20ea63, config["groupeventsmsg"] = _0x18d1f5, _0x1f5f48["QJFKB"](_0xadaf44, _0x1f5f48["kezqq"]("\u2705 *PROMOTE MESSAGE UPDATED*\n\n", "\uD83D\uDCDD *Preview:*\n_" + _0x20ea63 + '_'));
};
