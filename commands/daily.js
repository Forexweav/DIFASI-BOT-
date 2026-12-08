const {
    getBalance,
    setBalance,
    getUserLid
  } = require("../lib/cloudEconomy"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x5b9750 => {
  const _0xc333ff = {
      'TTNDP': function (_0x33911d, _0x305e60) {
        return _0x33911d(_0x305e60);
      },
      'NzNzB': function (_0x5ad86f, _0x50df59) {
        return _0x5ad86f * _0x50df59;
      },
      'RLGbN': function (_0x540839, _0x4b05cc) {
        return _0x540839 * _0x4b05cc;
      },
      'xzSYI': function (_0x43888e, _0x31239f) {
        return _0x43888e - _0x31239f;
      },
      'gPwBy': function (_0x4f6860, _0x123137) {
        return _0x4f6860 < _0x123137;
      },
      'NtzpN': function (_0x26e42b, _0x50070f) {
        return _0x26e42b / _0x50070f;
      },
      'uJBpV': function (_0x48a75a, _0x421ed1) {
        return _0x48a75a - _0x421ed1;
      },
      'UWKRX': function (_0x10d77d, _0x1c2b87) {
        return _0x10d77d / _0x1c2b87;
      },
      'cCgtt': function (_0x284f76, _0x41d4dd) {
        return _0x284f76 % _0x41d4dd;
      },
      'cxDeX': function (_0x4619c7, _0xb442ba) {
        return _0x4619c7(_0xb442ba);
      },
      'riDIp': function (_0x23b333, _0x2a6e32) {
        return _0x23b333 + _0x2a6e32;
      },
      'CjZNj': function (_0x178fd9, _0x136f12, _0x2bd393) {
        return _0x178fd9(_0x136f12, _0x2bd393);
      },
      'ZRqvd': "../lib/cloudEconomy",
      'aErFw': function (_0x44b5e2, _0x3f3a16) {
        return _0x44b5e2(_0x3f3a16);
      },
      'Zwcxo': "lastDaily"
    },
    {
      reply: _0x2c1b54,
      sender: _0x58de23
    } = _0x5b9750,
    _0xedc525 = _0xc333ff["TTNDP"](getUserLid, _0x58de23),
    _0x2adc9c = await _0xc333ff["TTNDP"](getBalance, _0xedc525),
    _0x1d26ae = Date["now"](),
    _0x1accce = _0xc333ff["NzNzB"](_0xc333ff["RLGbN"](_0xc333ff["RLGbN"](24, 60), 60), 1000);
  if (_0x2adc9c["lastDaily"]) {
    const _0x25aab2 = _0xc333ff["xzSYI"](_0x1d26ae, new Date(_0x2adc9c["lastDaily"])["getTime"]());
    if (_0xc333ff["gPwBy"](_0x25aab2, _0x1accce)) {
      const _0x41d2df = Math["floor"](_0xc333ff["NtzpN"](_0xc333ff["uJBpV"](_0x1accce, _0x25aab2), 3600000)),
        _0x289107 = Math["floor"](_0xc333ff["UWKRX"](_0xc333ff["cCgtt"](_0xc333ff["uJBpV"](_0x1accce, _0x25aab2), 3600000), 60000));
      return _0xc333ff["cxDeX"](_0x2c1b54, "\u23F3 Daily already claimed! Come back in " + _0x41d2df + 'h\x20' + _0x289107 + 'm');
    }
  }
  const _0xc00893 = config["dailyReward"] || defaults["dailyReward"] || 100,
    _0x2c4f25 = _0xc333ff["riDIp"](_0x2adc9c["balance"], _0xc00893);
  await _0xc333ff["CjZNj"](setBalance, _0xedc525, _0x2c4f25);
  const _0x58f49f = _0xc333ff["TTNDP"](require, _0xc333ff["ZRqvd"])["getDB"]?.() || null;
  _0xc333ff["aErFw"](require, _0xc333ff["ZRqvd"])["updateCooldown"]?.(_0xedc525, _0xc333ff["Zwcxo"]);
  const _0x4a2d6e = _0xedc525["replace"](/@.*/, '');
  await _0xc333ff["TTNDP"](_0x2c1b54, {
    'text': "\uD83C\uDF81 Daily reward: +$" + _0xc00893 + "\n\uD83D\uDCB0 New balance: $" + _0x2c4f25["toLocaleString"]() + '\x0a@' + _0x4a2d6e,
    'mentions': [_0x58de23]
  });
};
