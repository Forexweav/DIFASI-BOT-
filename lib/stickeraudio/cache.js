'use strict';

const TTL = 300000,
  selections = new Map();
function key(_0x193105, _0x5e26d8) {
  const _0x4b9331 = {
    'eLbJa': function (_0x528398, _0x4d827f) {
      return _0x528398 || _0x4d827f;
    },
    'QyhmP': function (_0xa6634c, _0x20bf92) {
      return _0xa6634c || _0x20bf92;
    }
  };
  return _0x4b9331["eLbJa"](_0x193105, '') + ':' + _0x4b9331["QyhmP"](_0x5e26d8, '');
}
function setSelection(_0xc4761a, _0x4f6fb5, _0x375925, _0xdc9d97) {
  const _0x2b5fdd = {
      'OFGkz': function (_0x3f3985, _0x562866, _0x2a6670) {
        return _0x3f3985(_0x562866, _0x2a6670);
      },
      'qfHbR': function (_0x2875d1, _0x349740) {
        return _0x2875d1 + _0x349740;
      },
      'GEvyA': function (_0x595a41, _0x3d2a44) {
        return _0x595a41 === _0x3d2a44;
      },
      'UadcM': "audio"
    },
    _0x153854 = _0x2b5fdd["OFGkz"](key, _0xc4761a, _0x4f6fb5),
    _0x1b2e74 = selections["get"](_0x153854) || {
      'expiresAt': _0x2b5fdd["qfHbR"](Date["now"](), TTL)
    };
  if (_0x2b5fdd["GEvyA"](_0x375925, _0x2b5fdd["UadcM"])) _0x1b2e74["audio"] = _0xdc9d97;else _0x1b2e74["visual"] = _0xdc9d97;
  _0x1b2e74["expiresAt"] = _0x2b5fdd["qfHbR"](Date["now"](), TTL), selections["set"](_0x153854, _0x1b2e74);
}
function getSelection(_0x5046b7, _0x407ea5) {
  const _0x2fbe20 = {
      'PRhOA': function (_0x4cbed6, _0x1495af, _0x4a4802) {
        return _0x4cbed6(_0x1495af, _0x4a4802);
      },
      'kjPQz': function (_0xf71b07, _0x3d8a73) {
        return _0xf71b07 <= _0x3d8a73;
      }
    },
    _0x2a25ad = _0x2fbe20["PRhOA"](key, _0x5046b7, _0x407ea5),
    _0x33ffda = selections["get"](_0x2a25ad);
  if (!_0x33ffda) return null;
  if (_0x2fbe20["kjPQz"](_0x33ffda["expiresAt"], Date["now"]())) return selections["delete"](_0x2a25ad), null;
  return _0x33ffda;
}
function clearSelection(_0x174134, _0x5d0cf6) {
  const _0x1d1002 = {
    'HoeZI': function (_0x1be9a4, _0x292ce4, _0x1a6b53) {
      return _0x1be9a4(_0x292ce4, _0x1a6b53);
    }
  };
  return selections["delete"](_0x1d1002["HoeZI"](key, _0x174134, _0x5d0cf6));
}
module["exports"] = {
  'TTL': TTL,
  'setSelection': setSelection,
  'getSelection': getSelection,
  'clearSelection': clearSelection
};
