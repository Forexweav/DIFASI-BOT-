const {
    getBalance,
    setBalance,
    updateCooldown,
    getUserLid
  } = require("../lib/cloudEconomy"),
  config = require("../config"),
  defaults = require("../defaults"),
  {
    randInt,
    randItem
  } = require("../lib/utils"),
  jobs = ["delivered packages \uD83D\uDCE6", "fixed computers \uD83D\uDCBB", "drove a taxi \uD83D\uDE95", "cooked at a restaurant \uD83C\uDF73", "taught students \uD83D\uDCDA", "sold vegetables at the market \uD83E\uDD66", "worked as a security guard \uD83D\uDEE1\uFE0F", "washed cars \uD83D\uDE97", "designed a website \uD83C\uDF10", "repaired phones \uD83D\uDCF1", "did graphic design \uD83C\uDFA8", "wrote articles for a blog \u270D\uFE0F", "worked as a DJ \uD83C\uDFA7", "cut hair at a barbershop \uD83D\uDC88", "fixed motorbikes \uD83C\uDFCD\uFE0F"];
module["exports"] = async _0x5f4950 => {
  const _0x1e0ace = {
      'YGeDx': function (_0x5d2e4b, _0x45e0ef) {
        return _0x5d2e4b(_0x45e0ef);
      },
      'AgfDS': function (_0x2c79c6, _0x11e4a8) {
        return _0x2c79c6(_0x11e4a8);
      },
      'LijWZ': function (_0x22f0c3, _0x202331) {
        return _0x22f0c3 * _0x202331;
      },
      'AVWTT': function (_0x59523c, _0x2b04ab) {
        return _0x59523c - _0x2b04ab;
      },
      'Qwopg': function (_0x15e1a2, _0x1c9ad6) {
        return _0x15e1a2 < _0x1c9ad6;
      },
      'HNZiR': function (_0x2e9be2, _0x32ae17) {
        return _0x2e9be2 / _0x32ae17;
      },
      'tNwzg': function (_0x25c738, _0x4ed516) {
        return _0x25c738 - _0x4ed516;
      },
      'lmayd': function (_0x374985, _0x453e52, _0x3f3943) {
        return _0x374985(_0x453e52, _0x3f3943);
      },
      'XuAWh': function (_0x4dd667, _0x408a23) {
        return _0x4dd667(_0x408a23);
      },
      'tIVnP': function (_0x21f3b5, _0x128fcb) {
        return _0x21f3b5 + _0x128fcb;
      },
      'bytCx': function (_0x23a3d4, _0x13a988, _0x21a4e3) {
        return _0x23a3d4(_0x13a988, _0x21a4e3);
      },
      'PgFTo': "lastWork",
      'vpwIt': function (_0x1146a7, _0x138ce0) {
        return _0x1146a7(_0x138ce0);
      },
      'cQvhm': function (_0xf728ac, _0x473342) {
        return _0xf728ac + _0x473342;
      }
    },
    {
      reply: _0x453915,
      sender: _0x5e27b5
    } = _0x5f4950,
    _0x495e8f = _0x1e0ace["YGeDx"](getUserLid, _0x5e27b5),
    _0xe3cfa1 = await _0x1e0ace["AgfDS"](getBalance, _0x495e8f),
    _0x201867 = Date["now"](),
    _0x259561 = _0x1e0ace["LijWZ"](_0x1e0ace["LijWZ"](60, 60), 1000);
  if (_0xe3cfa1["lastWork"]) {
    const _0xcdb97d = _0x1e0ace["AVWTT"](_0x201867, new Date(_0xe3cfa1["lastWork"])["getTime"]());
    if (_0x1e0ace["Qwopg"](_0xcdb97d, _0x259561)) {
      const _0x57fb3b = Math["floor"](_0x1e0ace["HNZiR"](_0x1e0ace["tNwzg"](_0x259561, _0xcdb97d), 60000));
      return _0x1e0ace["YGeDx"](_0x453915, "\u23F3 Already worked! Try again in " + _0x57fb3b + 'm');
    }
  }
  const _0x58d79b = config["workMinReward"] || defaults["workMinReward"] || 10,
    _0x2544ed = config["workMaxReward"] || defaults["workMaxReward"] || 100,
    _0x415429 = _0x1e0ace["lmayd"](randInt, _0x58d79b, _0x2544ed),
    _0x4e1fcb = _0x1e0ace["XuAWh"](randItem, jobs),
    _0x514b8e = _0x1e0ace["tIVnP"](_0xe3cfa1["balance"], _0x415429);
  await _0x1e0ace["bytCx"](setBalance, _0x495e8f, _0x514b8e), await _0x1e0ace["lmayd"](updateCooldown, _0x495e8f, _0x1e0ace["PgFTo"]);
  const _0xb230fa = _0x495e8f["replace"](/@.*/, '');
  await _0x1e0ace["vpwIt"](_0x453915, {
    'text': _0x1e0ace["tIVnP"](_0x1e0ace["cQvhm"]("\uD83D\uDCBC @" + _0xb230fa + '\x20' + _0x4e1fcb + " and earned +$" + _0x415429 + '\x0a', "\uD83D\uDCB0 New balance: $" + _0x514b8e["toLocaleString"]() + '\x0a'), "\u23F0 Work again in 1 hour"),
    'mentions': [_0x5e27b5]
  });
};
