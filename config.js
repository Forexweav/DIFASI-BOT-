const {
  getValue,
  setValue
} = require("./lib/configStore");
module["exports"] = new Proxy({}, {
  'get'(_0x14a253, _0x182158) {
    const _0xa4cb1f = {
      'rTsBb': function (_0x4af52b, _0x2ffab5) {
        return _0x4af52b(_0x2ffab5);
      }
    };
    return _0xa4cb1f["rTsBb"](getValue, _0x182158);
  },
  'set'(_0x541a21, _0x22ceaa, _0x2c7c0c) {
    const _0x553021 = {
      'bOHVe': function (_0x5e84f5, _0x5478aa, _0x165d6a) {
        return _0x5e84f5(_0x5478aa, _0x165d6a);
      }
    };
    return _0x553021["bOHVe"](setValue, _0x22ceaa, _0x2c7c0c), !![];
  }
});
