const {
    fetchEduData
  } = require("../lib/eduHelper"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x33ce43 => {
  const _0xd06117 = {
      'EhYhO': function (_0x4ca49b, _0xe2bcc6) {
        return _0x4ca49b(_0xe2bcc6);
      },
      'ifrxK': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'SEAhY': function (_0x328b1e, _0x385b41) {
        return _0x328b1e(_0x385b41);
      },
      'VbdYG': function (_0x425302, _0x11e70a, _0x424dcc) {
        return _0x425302(_0x11e70a, _0x424dcc);
      },
      'RZtDf': "/fruit",
      'YozwL': function (_0x13754a, _0x21c7e1) {
        return _0x13754a + _0x21c7e1;
      },
      'ApJel': function (_0x3cb1e3, _0x224acb) {
        return _0x3cb1e3 + _0x224acb;
      },
      'HUztG': function (_0x1931df, _0x539a8f) {
        return _0x1931df + _0x539a8f;
      },
      'cDpQU': function (_0x37300e, _0x4e4097) {
        return _0x37300e + _0x4e4097;
      },
      'eZGFB': function (_0x493d3a, _0x5c07fb) {
        return _0x493d3a + _0x5c07fb;
      },
      'mmJOw': function (_0x2d0c4b, _0x1d4762) {
        return _0x2d0c4b + _0x1d4762;
      },
      'neQCC': function (_0xa676c2, _0x3557dd) {
        return _0xa676c2(_0x3557dd);
      },
      'AMjKE': function (_0x105454, _0x244af2) {
        return _0x105454(_0x244af2);
      },
      'ucyDM': function (_0xc5c69e, _0x475205) {
        return _0xc5c69e(_0x475205);
      }
    },
    {
      args: _0x411ff4,
      reply: _0x45f83f,
      react: _0x55db82,
      prefix: _0x5dc470
    } = _0x33ce43,
    _0x571105 = _0x411ff4["join"]('\x20')["trim"]();
  if (!_0x571105) return _0xd06117["EhYhO"](_0x45f83f, "\u274C Usage: " + _0x5dc470 + "fruitinfo <fruit name>\nExample: " + _0x5dc470 + "fruitinfo lemon");
  const _0x1dee46 = config["botName"] || defaults["botName"] || _0xd06117["ifrxK"];
  await _0xd06117["SEAhY"](_0x55db82, '🔍');
  try {
    const _0x150ba5 = await _0xd06117["VbdYG"](fetchEduData, _0xd06117["RZtDf"], _0x571105),
      _0x4ba0e6 = _0xd06117["YozwL"](_0xd06117["ApJel"](_0xd06117["HUztG"](_0xd06117["cDpQU"](_0xd06117["eZGFB"](_0xd06117["ApJel"](_0xd06117["cDpQU"](_0xd06117["YozwL"](_0xd06117["mmJOw"]("\uD83C\uDF4B *" + _0x150ba5["name"] + '*\x0a', "\uD83D\uDCDA Family: " + _0x150ba5["family"] + '\x0a'), "\uD83E\uDDEC Genus: " + _0x150ba5["genus"] + '\x0a'), "\uD83D\uDCCB Order: " + _0x150ba5["order"] + '\x0a'), "\uD83D\uDD25 Calories: " + _0x150ba5["nutritions"]["calories"] + " kcal\n"), "\uD83E\uDDC8 Fat: " + _0x150ba5["nutritions"]["fat"] + 'g\x0a'), "\uD83C\uDF6C Sugar: " + _0x150ba5["nutritions"]["sugar"] + 'g\x0a'), "\uD83C\uDF5E Carbs: " + _0x150ba5["nutritions"]["carbohydrates"] + 'g\x0a'), "\uD83D\uDCAA Protein: " + _0x150ba5["nutritions"]["protein"] + "g\n\n"), "> _Powered by " + _0x1dee46 + '_');
    await _0xd06117["EhYhO"](_0x45f83f, _0x4ba0e6), await _0xd06117["neQCC"](_0x55db82, '✅');
  } catch (_0xb02afe) {
    await _0xd06117["AMjKE"](_0x55db82, '❌'), await _0xd06117["ucyDM"](_0x45f83f, '❌\x20' + _0xb02afe["message"]);
  }
};
