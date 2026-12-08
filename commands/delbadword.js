const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module["exports"] = async _0x405160 => {
  const _0x191e1f = {
      'scwfH': function (_0x58f31c, _0x220a4f) {
        return _0x58f31c(_0x220a4f);
      },
      'TsseM': "\u274C This works in groups only",
      'CXaau': function (_0x2affa4, _0x5b6312) {
        return _0x2affa4(_0x5b6312);
      },
      'XYJHE': "\u274C Only sudo/owner can use this command",
      'noZmo': function (_0x1aea87, _0x256df4) {
        return _0x1aea87(_0x256df4);
      },
      'opVbz': "\u274C Give a word to delete\nExample: .delbadword f***",
      'FcESL': function (_0x36f6e5, _0x56325a) {
        return _0x36f6e5(_0x56325a);
      },
      'kYWyC': "\u274C The Word provided was not found",
      'YJzTM': function (_0x2c8c89, _0x37b2b8, _0xfc2a6b) {
        return _0x2c8c89(_0x37b2b8, _0xfc2a6b);
      },
      'xUmrG': function (_0x20cc0e, _0x5aeeee) {
        return _0x20cc0e + _0x5aeeee;
      },
      'mPoOH': function (_0x2b93ac, _0x37f9fc) {
        return _0x2b93ac + _0x37f9fc;
      },
      'fcvhE': "\u2705 Removed: \"",
      'NSgSy': "\uD83D\uDCCB Remaining: "
    },
    {
      reply: _0x59841b,
      jid: _0x222ca9,
      fromGroup: _0x508e9d,
      args: _0x321a7f,
      isSudo: _0x4c2bfe
    } = _0x405160;
  if (!_0x508e9d) return _0x191e1f["scwfH"](_0x59841b, _0x191e1f["TsseM"]);
  if (!_0x4c2bfe) return _0x191e1f["CXaau"](_0x59841b, _0x191e1f["XYJHE"]);
  const _0x25c278 = _0x321a7f[0]?.["toLowerCase"]()["trim"]();
  if (!_0x25c278) return _0x191e1f["noZmo"](_0x59841b, _0x191e1f["opVbz"]);
  const _0x1f1b60 = _0x191e1f["CXaau"](getGroupSettings, _0x222ca9);
  let _0x267dd3 = _0x1f1b60["customBadWords"] || [];
  if (!_0x267dd3["includes"](_0x25c278)) return _0x191e1f["FcESL"](_0x59841b, _0x191e1f["kYWyC"]);
  _0x267dd3 = _0x267dd3["filter"](_0x457bad => _0x457bad !== _0x25c278), _0x191e1f["YJzTM"](saveGroupSettings, _0x222ca9, {
    'customBadWords': _0x267dd3
  }), await _0x191e1f["FcESL"](_0x59841b, _0x191e1f["xUmrG"](_0x191e1f["xUmrG"](_0x191e1f["mPoOH"](_0x191e1f["xUmrG"](_0x191e1f["fcvhE"], _0x25c278), '\x22\x0a'), _0x191e1f["NSgSy"]), _0x267dd3["length"]));
};
