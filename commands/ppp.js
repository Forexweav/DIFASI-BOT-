const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x6f95e7 => {
  const _0x125d8a = {
      'xdAHy': function (_0x2b5179, _0x1d818c) {
        return _0x2b5179 && _0x1d818c;
      },
      'IBzgb': function (_0x234a83, _0x548978) {
        return _0x234a83(_0x548978);
      },
      'WDXgy': "\u274C Command restricted to owner and sudos only !",
      'jFGNR': "all",
      'fhueq': "contacts",
      'vMHwr': "contacts_blacklist",
      'aXZXV': "none",
      'AkzWN': "unknown",
      'zjSta': function (_0x4c47ef, _0x6c3c95) {
        return _0x4c47ef + _0x6c3c95;
      },
      'fBnJk': function (_0x5057c1, _0x2cf24e) {
        return _0x5057c1(_0x2cf24e);
      },
      'GJmCd': function (_0x4b5678, _0x289729) {
        return _0x4b5678(_0x289729);
      }
    },
    {
      sock: _0x59a78b,
      reply: _0x437343,
      args: _0x4aadfb,
      isOwner: _0x112d9a,
      isSudo: _0x1578ea
    } = _0x6f95e7;
  if (_0x125d8a["xdAHy"](!_0x112d9a, !_0x1578ea)) return _0x125d8a["IBzgb"](_0x437343, _0x125d8a["WDXgy"]);
  const _0x2f4cda = [_0x125d8a["jFGNR"], _0x125d8a["fhueq"], _0x125d8a["vMHwr"], _0x125d8a["aXZXV"]],
    _0x419490 = (_0x4aadfb[0] || '')["toLowerCase"]()["trim"]();
  try {
    const _0xfbb54 = await _0x59a78b["fetchPrivacySettings"](!![]);
    if (!_0x419490 || !_0x2f4cda["includes"](_0x419490)) {
      const _0x2912a9 = _0xfbb54?.["profilePicture"] || _0xfbb54?.["profilePicturePrivacy"] || _0x125d8a["AkzWN"];
      return _0x125d8a["IBzgb"](_0x437343, _0x125d8a["zjSta"]("Profile picture privacy is currently set to: " + _0x2912a9 + '\x0a\x0a', "Valid options: all, contacts, contacts_blacklist, none"));
    }
    return await _0x59a78b["updateProfilePicturePrivacy"](_0x419490), _0x125d8a["fBnJk"](_0x437343, "Profile picture privacy updated to: " + _0x419490);
  } catch (_0x355b9f) {
    return _0x125d8a["GJmCd"](_0x437343, "Error: " + _0x355b9f["message"]);
  }
};
