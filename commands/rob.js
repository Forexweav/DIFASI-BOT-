const {
    getBalance,
    addBalance,
    getUserLid
  } = require("../lib/cloudEconomy"),
  {
    resolveTarget
  } = require("../lib/resolveTarget"),
  config = require("../config"),
  defaults = require("../defaults"),
  robCooldowns = new Map(),
  ROB_COOLDOWN = 1800000;
module["exports"] = async _0x2aa723 => {
  const _0x5666f1 = {
      'EVjqC': function (_0xc40011, _0x347a02, _0x270147, _0x94fd1d, _0x3103f3, _0x13858f) {
        return _0xc40011(_0x347a02, _0x270147, _0x94fd1d, _0x3103f3, _0x13858f);
      },
      'rJlse': function (_0x590b60, _0x571f52) {
        return _0x590b60(_0x571f52);
      },
      'HkonU': function (_0x26d387, _0x22a07e) {
        return _0x26d387 === _0x22a07e;
      },
      'ZKRvG': function (_0x48cb3d, _0x43f5cb) {
        return _0x48cb3d(_0x43f5cb);
      },
      'UCTbj': function (_0x10458e, _0x310d59) {
        return _0x10458e(_0x310d59);
      },
      'frbHP': "\u274C Mention or reply to someone to rob.",
      'wQZLm': function (_0x450c89, _0x2c1b10) {
        return _0x450c89(_0x2c1b10);
      },
      'acQDC': function (_0x511784, _0x23e0c0) {
        return _0x511784 + _0x23e0c0;
      },
      'GTCde': ":rob",
      'Kvtdh': function (_0xd2c3b9, _0x59bc33) {
        return _0xd2c3b9 < _0x59bc33;
      },
      'aabJq': function (_0x5786d9, _0x2c494b) {
        return _0x5786d9 - _0x2c494b;
      },
      'tjuxu': function (_0x1ceb9d, _0x525ea6) {
        return _0x1ceb9d / _0x525ea6;
      },
      'hpilP': function (_0x369965, _0x414b6e) {
        return _0x369965 - _0x414b6e;
      },
      'zYYtC': function (_0x5be629, _0x2f480f) {
        return _0x5be629(_0x2f480f);
      },
      'ceUPQ': function (_0x44d5a5, _0x2c1021) {
        return _0x44d5a5(_0x2c1021);
      },
      'FioDk': function (_0x4a09ce, _0x453728) {
        return _0x4a09ce < _0x453728;
      },
      'mgoDp': function (_0x45ed9a, _0x4b57fc) {
        return _0x45ed9a * _0x4b57fc;
      },
      'seYGN': function (_0x190824, _0x5587e9, _0x2222da) {
        return _0x190824(_0x5587e9, _0x2222da);
      },
      'IYvdp': function (_0x539880, _0x35689d, _0x3c26c3) {
        return _0x539880(_0x35689d, _0x3c26c3);
      },
      'wyGlA': function (_0x27693f, _0x58aee9) {
        return _0x27693f(_0x58aee9);
      },
      'VRAjn': function (_0x54c529, _0xf4dc3b) {
        return _0x54c529 * _0xf4dc3b;
      }
    },
    {
      reply: _0x3ad700,
      sock: _0x2ddc48,
      msg: _0x20940b,
      sender: _0x44b8d2,
      mentions: _0x17941c,
      quoted: _0x94dbb0,
      args: _0x4d7342
    } = _0x2aa723;
  let _0x1ac117 = null,
    _0x4f8548 = null;
  if (_0x17941c?.[0] || _0x94dbb0?.["sender"]) {
    const _0x25f849 = await _0x5666f1["EVjqC"](resolveTarget, _0x4d7342, _0x94dbb0, _0x20940b, _0x2ddc48, _0x20940b["key"]["remoteJid"]);
    _0x25f849?.["displayJid"] && (_0x1ac117 = _0x5666f1["rJlse"](getUserLid, _0x25f849["jid"]), _0x4f8548 = _0x25f849["displayJid"]);
  }
  if (!_0x1ac117 || _0x5666f1["HkonU"](_0x1ac117, _0x5666f1["ZKRvG"](getUserLid, _0x44b8d2))) return _0x5666f1["UCTbj"](_0x3ad700, _0x5666f1["frbHP"]);
  const _0x21177c = _0x5666f1["wQZLm"](getUserLid, _0x44b8d2),
    _0x4b278f = Date["now"](),
    _0x553760 = _0x5666f1["acQDC"](_0x21177c, _0x5666f1["GTCde"]),
    _0x2bea33 = robCooldowns["get"](_0x553760) || 0;
  if (_0x5666f1["Kvtdh"](_0x5666f1["aabJq"](_0x4b278f, _0x2bea33), ROB_COOLDOWN)) {
    const _0x5b4e09 = Math["floor"](_0x5666f1["tjuxu"](_0x5666f1["aabJq"](ROB_COOLDOWN, _0x5666f1["hpilP"](_0x4b278f, _0x2bea33)), 60000));
    return _0x5666f1["zYYtC"](_0x3ad700, "\u23F3 Lay low! Try again in " + _0x5b4e09 + 'm');
  }
  const _0x526844 = await _0x5666f1["ceUPQ"](getBalance, _0x21177c),
    _0x4c77ea = await _0x5666f1["zYYtC"](getBalance, _0x1ac117);
  if (_0x5666f1["FioDk"](_0x4c77ea["balance"], 100)) return _0x5666f1["UCTbj"](_0x3ad700, {
    'text': "\uD83D\uDCB8 @" + _0x1ac117["replace"](/@.*/, '') + " is broke!",
    'mentions': [_0x4f8548]
  });
  const _0x536190 = config["robSuccessChance"] || defaults["robSuccessChance"] || 0.5,
    _0x10db1e = _0x5666f1["Kvtdh"](Math["random"](), _0x536190);
  if (_0x10db1e) {
    const _0x2319a7 = Math["floor"](_0x5666f1["mgoDp"](_0x4c77ea["balance"], _0x5666f1["acQDC"](_0x5666f1["mgoDp"](Math["random"](), 0.3), 0.1)));
    await _0x5666f1["seYGN"](addBalance, _0x21177c, _0x2319a7), await _0x5666f1["IYvdp"](addBalance, _0x1ac117, -_0x2319a7), robCooldowns["set"](_0x553760, _0x4b278f), await _0x5666f1["wyGlA"](_0x3ad700, {
      'text': "\uD83E\uDDB9 @" + _0x21177c["replace"](/@.*/, '') + " robbed @" + _0x1ac117["replace"](/@.*/, '') + " of $" + _0x2319a7,
      'mentions': [_0x44b8d2, _0x4f8548]
    });
  } else {
    const _0x379815 = Math["floor"](_0x5666f1["VRAjn"](_0x526844["balance"], 0.1));
    await _0x5666f1["IYvdp"](addBalance, _0x21177c, -_0x379815), robCooldowns["set"](_0x553760, _0x4b278f), await _0x5666f1["UCTbj"](_0x3ad700, {
      'text': "\uD83D\uDEA8 @" + _0x21177c["replace"](/@.*/, '') + " got caught! Fine -$" + _0x379815,
      'mentions': [_0x44b8d2]
    });
  }
};
