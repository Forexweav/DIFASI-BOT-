const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x2f80c0 => {
  const _0x1794f3 = {
      'DHEpu': function (_0x1f495c, _0x5b5a19) {
        return _0x1f495c(_0x5b5a19);
      },
      'lWJZX': "\u274C Only sudo/owner can use this command!",
      'fNzyF': "off",
      'xxTJR': function (_0x26871e, _0x29d71b) {
        return _0x26871e + _0x29d71b;
      },
      'LMQoe': function (_0x3fc883, _0x596d1f) {
        return _0x3fc883 + _0x596d1f;
      },
      'VaKMO': function (_0x1d52af, _0x230b36) {
        return _0x1d52af + _0x230b36;
      },
      'MpRZD': function (_0x5e74c9, _0x29fdb5) {
        return _0x5e74c9 + _0x29fdb5;
      },
      'BrrNU': function (_0x5162d2, _0xa9345) {
        return _0x5162d2 + _0xa9345;
      },
      'tsLVi': "\uD83D\uDE00 *AUTO REACT STATUS*\n",
      'LAQqI': "\u274C Usage: *.autoreactstatus on/off*\n",
      'AujXK': "\uD83D\uDCCD *Current:* ",
      'zHhRl': "OFF",
      'TRIbC': "\uD83D\uDE00 *Emojis:* ",
      'ROBPa': "\uD83D\uDCA1 Change emojis with *.statusemoji*\n",
      'xepLR': function (_0x2b2ca2, _0x2cc5c5) {
        return _0x2b2ca2 === _0x2cc5c5;
      },
      'kCJiA': function (_0xc76caa, _0x55b365) {
        return _0xc76caa + _0x55b365;
      },
      'nVEGo': function (_0x14a0ce, _0x10394e) {
        return _0x14a0ce + _0x10394e;
      },
      'sDnPw': function (_0x480656, _0x52cdb9) {
        return _0x480656 + _0x52cdb9;
      },
      'iykiK': "\u2705 *ON* \u2014 Bot will react to statuses with: ",
      'lArTX': "\u274C *OFF* \u2014 Bot will not react to statuses\n"
    },
    {
      reply: _0x3003d2,
      args: _0x75b58,
      isSudo: _0x48f960
    } = _0x2f80c0;
  if (!_0x48f960) return _0x1794f3["DHEpu"](_0x3003d2, _0x1794f3["lWJZX"]);
  const _0x10a00c = _0x75b58[0]?.["toLowerCase"]();
  if (!_0x10a00c || !['on', _0x1794f3["fNzyF"]]["includes"](_0x10a00c)) {
    const _0x2c42d2 = config["autoReactStatus"] ?? defaults["autoReactStatus"],
      _0x5b2c3a = (config["statusEmojis"] || defaults["statusEmojis"])["join"]('\x20');
    return _0x1794f3["DHEpu"](_0x3003d2, _0x1794f3["xxTJR"](_0x1794f3["LMQoe"](_0x1794f3["VaKMO"](_0x1794f3["LMQoe"](_0x1794f3["VaKMO"](_0x1794f3["xxTJR"](_0x1794f3["MpRZD"](_0x1794f3["xxTJR"](_0x1794f3["BrrNU"](_0x1794f3["tsLVi"], _0x1794f3["LAQqI"]), _0x1794f3["AujXK"]), _0x2c42d2 ? 'ON' : _0x1794f3["zHhRl"]), '\x0a'), _0x1794f3["TRIbC"]), _0x5b2c3a), '\x0a'), _0x1794f3["ROBPa"]), ''));
  }
  config["autoReactStatus"] = _0x1794f3["xepLR"](_0x10a00c, 'on');
  const _0x185845 = (config["statusEmojis"] || defaults["statusEmojis"])["join"]('\x20');
  await _0x1794f3["DHEpu"](_0x3003d2, _0x1794f3["kCJiA"](_0x1794f3["kCJiA"](_0x1794f3["tsLVi"], config["autoReactStatus"] ? _0x1794f3["nVEGo"](_0x1794f3["sDnPw"](_0x1794f3["iykiK"], _0x185845), '\x0a') : _0x1794f3["lArTX"]), ''));
};
