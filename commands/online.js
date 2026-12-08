const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x57f23d => {
  const _0x256538 = {
      'eAHPE': function (_0x1265b0, _0x333a02) {
        return _0x1265b0 && _0x333a02;
      },
      'tKuSn': function (_0x1453b1, _0x30af6a) {
        return _0x1453b1(_0x30af6a);
      },
      'OVKZn': "\u274C Command restricted to owner and sudos only !",
      'wbJeG': "all",
      'NxxSu': "match_last_seen",
      'lNsTo': "unknown",
      'fJGIl': function (_0xe176ce, _0x3e9a65) {
        return _0xe176ce + _0x3e9a65;
      },
      'nXyrf': function (_0x28ce89, _0x592627) {
        return _0x28ce89(_0x592627);
      },
      'MejMT': function (_0x5892ac, _0x33bca7) {
        return _0x5892ac(_0x33bca7);
      }
    },
    {
      sock: _0xb5c421,
      reply: _0x1db133,
      args: _0x34d918,
      isOwner: _0x18900a,
      isSudo: _0x1b1b27
    } = _0x57f23d;
  if (_0x256538["eAHPE"](!_0x18900a, !_0x1b1b27)) return _0x256538["tKuSn"](_0x1db133, _0x256538["OVKZn"]);
  const _0x5dcb69 = [_0x256538["wbJeG"], _0x256538["NxxSu"]],
    _0x44a0c4 = (_0x34d918[0] || '')["toLowerCase"]()["trim"]();
  try {
    const _0x3e1239 = await _0xb5c421["fetchPrivacySettings"](!![]);
    if (!_0x44a0c4 || !_0x5dcb69["includes"](_0x44a0c4)) {
      const _0x95655a = _0x3e1239?.["online"] || _0x3e1239?.["onlinePrivacy"] || _0x256538["lNsTo"];
      return _0x256538["tKuSn"](_0x1db133, _0x256538["fJGIl"]("Online privacy is currently set to: " + _0x95655a + '\x0a\x0a', "Valid options: all, match_last_seen"));
    }
    return await _0xb5c421["updateOnlinePrivacy"](_0x44a0c4), _0x256538["nXyrf"](_0x1db133, "Online privacy updated to: " + _0x44a0c4);
  } catch (_0x3b62ff) {
    return _0x256538["MejMT"](_0x1db133, "Error: " + _0x3b62ff["message"]);
  }
};
