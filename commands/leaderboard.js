const {
    getTopUsers,
    getUserRank,
    getBalance,
    getUserLid
  } = require("../lib/cloudEconomy"),
  medals = ['🥇', '🥈', '🥉', "4\uFE0F\u20E3", "5\uFE0F\u20E3", "6\uFE0F\u20E3", "7\uFE0F\u20E3", "8\uFE0F\u20E3", "9\uFE0F\u20E3", '🔟'];
module["exports"] = async _0x26c43b => {
  const _0x3a8b23 = {
      'tbQIh': function (_0x30ac9b, _0x145853) {
        return _0x30ac9b(_0x145853);
      },
      'mSVJm': function (_0x5b7d77, _0x54d2d8) {
        return _0x5b7d77(_0x54d2d8);
      },
      'nQVOm': "\u274C No economy data yet.",
      'aLcxW': function (_0x23d6bd, _0x3c208e) {
        return _0x23d6bd(_0x3c208e);
      },
      'AJEoH': function (_0x976974, _0x223e3d) {
        return _0x976974(_0x223e3d);
      },
      'UrICQ': function (_0x49f3e2, _0x5a6ed6) {
        return _0x49f3e2(_0x5a6ed6);
      }
    },
    {
      reply: _0x44292c,
      sender: _0x293c39
    } = _0x26c43b,
    _0x4423ef = await _0x3a8b23["tbQIh"](getTopUsers, 100);
  if (!_0x4423ef["length"]) return _0x3a8b23["mSVJm"](_0x44292c, _0x3a8b23["nQVOm"]);
  const _0xa2ad6c = _0x3a8b23["aLcxW"](getUserLid, _0x293c39),
    _0x169565 = await _0x3a8b23["aLcxW"](getUserRank, _0xa2ad6c),
    _0x5d28f5 = await _0x3a8b23["AJEoH"](getBalance, _0xa2ad6c),
    _0x14749a = [],
    _0x4e47b0 = _0x4423ef["slice"](0, 10)["map"]((_0x57d3c8, _0x101846) => {
      const _0x4f6fd6 = _0x57d3c8["lid"],
        _0xb6c210 = _0x4f6fd6["replace"](/@.*/, '');
      return _0x14749a["push"](_0x4f6fd6), medals[_0x101846] + '\x20@' + _0xb6c210 + " \u2014 $" + _0x57d3c8["balance"]["toLocaleString"]();
    })["join"]('\x0a'),
    _0x11b322 = _0xa2ad6c["replace"](/@.*/, '');
  _0x14749a["push"](_0xa2ad6c), await _0x3a8b23["UrICQ"](_0x44292c, {
    'text': "\uD83C\uDFC6 Leaderboard\n" + _0x4e47b0 + "\n\n\uD83D\uDCCA Your position: #" + _0x169565 + " \u2014 $" + _0x5d28f5["balance"]["toLocaleString"](),
    'mentions': _0x14749a
  });
};
