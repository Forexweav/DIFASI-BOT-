const logger = require("./logger"),
  pureReact = async (_0x4bb4ea, _0x8873f4) => {
    const _0x487c6a = {
      'NjLTv': function (_0x2d39ea, _0x52c8a2) {
        return _0x2d39ea === _0x52c8a2;
      },
      'qPHtN': "status@broadcast",
      'kFpoc': function (_0xf75a2f, _0x1556e2) {
        return _0xf75a2f === _0x1556e2;
      },
      'ErOQt': "Rate Limited",
      'qnnyk': "Unknown",
      'uDuFf': function (_0x26a3b6, _0x45f9e6) {
        return _0x26a3b6 === _0x45f9e6;
      }
    };
    if (!_0x8873f4["key"] || _0x8873f4["key"]["fromMe"]) return;
    const _0x1412d6 = _0x8873f4["key"]["remoteJid"];
    if (!_0x1412d6 || _0x487c6a["NjLTv"](_0x1412d6, _0x487c6a["qPHtN"])) return;
    try {
      await _0x4bb4ea["sendMessage"](_0x1412d6, {
        'react': {
          'text': '💙',
          'key': _0x8873f4["key"]
        }
      });
    } catch (_0x404472) {
      const _0xc2b7ad = _0x487c6a["kFpoc"](_0x404472?.["output"]?.["statusCode"], 429) ? _0x487c6a["ErOQt"] : _0x404472?.["message"] || _0x487c6a["qnnyk"];
      logger["debug"]("[ReactMuscle] Failed for " + _0x1412d6 + ':\x20' + _0xc2b7ad), _0x487c6a["uDuFf"](_0x404472?.["output"]?.["statusCode"], 429) && (global["reactRateLimited"] = Date["now"]());
    }
  };
module["exports"] = {
  'pureReact': pureReact
};
