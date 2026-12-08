const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x1ca1b5 => {
  const _0x2c1420 = {
      'tDZNj': function (_0x2e9da4, _0x7c5097) {
        return _0x2e9da4 && _0x7c5097;
      },
      'aIlmH': function (_0x4b622a, _0x1a7163) {
        return _0x4b622a(_0x1a7163);
      },
      'CEmFS': "\u274C Command restricted to owner and sudos only !",
      'YCRGK': "all",
      'kzeiN': "contacts",
      'fhNlA': "contacts_blacklist",
      'HxPnD': "none",
      'tllKP': "unknown",
      'vKrNO': function (_0x1e727a, _0x1ee8e6) {
        return _0x1e727a + _0x1ee8e6;
      }
    },
    {
      sock: _0x526f94,
      reply: _0x57d779,
      args: _0x3d84b9,
      isOwner: _0x38fa90,
      isSudo: _0x2b4426
    } = _0x1ca1b5;
  if (_0x2c1420["tDZNj"](!_0x38fa90, !_0x2b4426)) return _0x2c1420["aIlmH"](_0x57d779, _0x2c1420["CEmFS"]);
  const _0x577eff = [_0x2c1420["YCRGK"], _0x2c1420["kzeiN"], _0x2c1420["fhNlA"], _0x2c1420["HxPnD"]],
    _0x145410 = (_0x3d84b9[0] || '')["toLowerCase"]()["trim"]();
  try {
    const _0x2ff2c7 = await _0x526f94["fetchPrivacySettings"](!![]);
    if (!_0x145410 || !_0x577eff["includes"](_0x145410)) {
      const _0x4a2962 = _0x2ff2c7?.["lastSeen"] || _0x2ff2c7?.["lastSeenPrivacy"] || _0x2c1420["tllKP"];
      return _0x2c1420["aIlmH"](_0x57d779, _0x2c1420["vKrNO"]("Last seen privacy is currently set to: " + _0x4a2962 + '\x0a\x0a', "Valid options: all, contacts, contacts_blacklist, none"));
    }
    return await _0x526f94["updateLastSeenPrivacy"](_0x145410), _0x2c1420["aIlmH"](_0x57d779, "Last seen privacy updated to: " + _0x145410);
  } catch (_0x11204b) {
    return _0x2c1420["aIlmH"](_0x57d779, "Error: " + _0x11204b["message"]);
  }
};
