'use strict';

function levenshteinDistance(_0x180840, _0x34cbed) {
  const _0x1a099a = {
    'ePlHR': function (_0xe9d6af, _0x37c2b8) {
      return _0xe9d6af === _0x37c2b8;
    },
    'WoAVN': function (_0x40b8ec, _0x35b291) {
      return _0x40b8ec + _0x35b291;
    },
    'FJaZp': function (_0x83ccb4, _0x2a4b1a) {
      return _0x83ccb4 <= _0x2a4b1a;
    },
    'SWWUI': function (_0x4328cf, _0x100e08) {
      return _0x4328cf <= _0x100e08;
    },
    'nWzet': function (_0x55edd1, _0x4ef6f1) {
      return _0x55edd1 - _0x4ef6f1;
    },
    'XDryY': function (_0x1fcecd, _0x4cacf3) {
      return _0x1fcecd + _0x4cacf3;
    },
    'DUjNr': function (_0x31b56b, _0x38b785) {
      return _0x31b56b - _0x38b785;
    }
  };
  if (_0x1a099a["ePlHR"](_0x180840, _0x34cbed)) return 0;
  if (!_0x180840["length"]) return _0x34cbed["length"];
  if (!_0x34cbed["length"]) return _0x180840["length"];
  const _0x5b0708 = Array["from"]({
    'length': _0x1a099a["WoAVN"](_0x180840["length"], 1)
  }, () => []);
  for (let _0x161363 = 0; _0x1a099a["FJaZp"](_0x161363, _0x180840["length"]); _0x161363++) _0x5b0708[_0x161363][0] = _0x161363;
  for (let _0x2576d9 = 0; _0x1a099a["SWWUI"](_0x2576d9, _0x34cbed["length"]); _0x2576d9++) _0x5b0708[0][_0x2576d9] = _0x2576d9;
  for (let _0x2e4dbe = 1; _0x1a099a["FJaZp"](_0x2e4dbe, _0x180840["length"]); _0x2e4dbe++) {
    for (let _0x972883 = 1; _0x1a099a["SWWUI"](_0x972883, _0x34cbed["length"]); _0x972883++) {
      const _0x3eac29 = _0x1a099a["ePlHR"](_0x180840[_0x1a099a["nWzet"](_0x2e4dbe, 1)], _0x34cbed[_0x1a099a["nWzet"](_0x972883, 1)]) ? 0 : 1;
      _0x5b0708[_0x2e4dbe][_0x972883] = Math["min"](_0x1a099a["WoAVN"](_0x5b0708[_0x1a099a["nWzet"](_0x2e4dbe, 1)][_0x972883], 1), _0x1a099a["XDryY"](_0x5b0708[_0x2e4dbe][_0x1a099a["nWzet"](_0x972883, 1)], 1), _0x1a099a["XDryY"](_0x5b0708[_0x1a099a["nWzet"](_0x2e4dbe, 1)][_0x1a099a["DUjNr"](_0x972883, 1)], _0x3eac29));
    }
  }
  return _0x5b0708[_0x180840["length"]][_0x34cbed["length"]];
}
module["exports"] = levenshteinDistance;
