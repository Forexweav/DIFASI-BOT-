module["exports"] = async _0x64db4a => {
  const _0x152e89 = {
      'qYShV': function (_0x5190f2, _0x233c13) {
        return _0x5190f2 && _0x233c13;
      },
      'RpAvP': function (_0x5e52ac, _0xcba33e) {
        return _0x5e52ac(_0xcba33e);
      },
      'RtWtQ': "\u274C Command restricted to owner and sudos only !",
      'oGUeJ': "unknown",
      'zDveI': function (_0x415b61, _0x23f5c8) {
        return _0x415b61 + _0x23f5c8;
      },
      'RSVsB': function (_0x259682, _0x389f66) {
        return _0x259682 + _0x389f66;
      }
    },
    {
      sock: _0x442037,
      reply: _0x3a0132,
      isOwner: _0x1cac48,
      isSudo: _0x172bf7
    } = _0x64db4a;
  if (_0x152e89["qYShV"](!_0x1cac48, !_0x172bf7)) return _0x152e89["RpAvP"](_0x3a0132, _0x152e89["RtWtQ"]);
  try {
    const _0x1b6563 = await _0x442037["fetchPrivacySettings"](!![]),
      _0x37e276 = _0x1b6563?.["lastSeenPrivacy"] || _0x1b6563?.["lastSeen"] || _0x152e89["oGUeJ"],
      _0x119e15 = _0x1b6563?.["profilePicturePrivacy"] || _0x1b6563?.["profilePicture"] || _0x152e89["oGUeJ"],
      _0x3d4521 = _0x1b6563?.["onlinePrivacy"] || _0x1b6563?.["online"] || _0x152e89["oGUeJ"],
      _0x5abe56 = _0x1b6563?.["groupAddPrivacy"] || _0x1b6563?.["groupAdd"] || _0x152e89["oGUeJ"],
      _0x2ea21d = _0x152e89["zDveI"](_0x152e89["zDveI"](_0x152e89["RSVsB"](_0x152e89["zDveI"]("*Privacy Settings*\n\n", "Last Seen: " + _0x37e276 + '\x0a'), "Profile Picture: " + _0x119e15 + '\x0a'), "Online: " + _0x3d4521 + '\x0a'), "Group Add: " + _0x5abe56);
    return _0x152e89["RpAvP"](_0x3a0132, _0x2ea21d);
  } catch (_0x44cfd3) {
    return _0x152e89["RpAvP"](_0x3a0132, "\u274C Failed to fetch privacy settings: " + _0x44cfd3["message"]);
  }
};
