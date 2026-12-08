module["exports"] = async _0x4a35af => {
  const _0x31ea0a = {
      'eeycl': function (_0x30fa6e, _0x469f6a) {
        return _0x30fa6e(_0x469f6a);
      },
      'btEPK': "\u274C Owner/sudo only!",
      'rIGgR': function (_0x7e8230, _0x856cff) {
        return _0x7e8230(_0x856cff);
      },
      'aDoPv': "\uD83D\uDCE2 Usage: .chjid <channel_url_or_code>",
      'svZcE': "whatsapp.com/channel/",
      'tHUub': "invite",
      'EFcjW': function (_0x1ae18e, _0x566979) {
        return _0x1ae18e(_0x566979);
      },
      'AEdOD': "\u274C Could not fetch channel information.",
      'ObqcP': "N/A",
      'VMwEv': "Unknown Channel",
      'DMyZu': function (_0x2e11ca, _0x543468) {
        return _0x2e11ca === _0x543468;
      },
      'tvCNS': "VERIFIED",
      'PXiLG': "\u2705 Verified",
      'NxLMZ': "\u274C Not Verified",
      'iwvjj': "UNKNOWN",
      'zkmdh': "No description available",
      'JERwW': function (_0x504cdd, _0x76343a) {
        return _0x504cdd + _0x76343a;
      },
      'GEWKi': function (_0x55868f, _0x8e85b9) {
        return _0x55868f + _0x8e85b9;
      },
      'PIeJb': "chjid error:",
      'RxXhB': "Unknown error"
    },
    {
      reply: _0x238ded,
      args: _0x5d77b2,
      isSudo: _0x2486d2,
      sock: _0x57aaa2
    } = _0x4a35af;
  if (!_0x2486d2) return _0x31ea0a["eeycl"](_0x238ded, _0x31ea0a["btEPK"]);
  const _0x4af644 = _0x5d77b2[0]?.["trim"]();
  if (!_0x4af644) return _0x31ea0a["rIGgR"](_0x238ded, _0x31ea0a["aDoPv"]);
  await _0x4a35af["react"]('⏳');
  try {
    let _0x5f4847 = _0x4af644;
    _0x4af644["includes"](_0x31ea0a["svZcE"]) && (_0x5f4847 = _0x4af644["split"](_0x31ea0a["svZcE"])[1]["split"](/[/?]/)[0]);
    const _0x15fc54 = await _0x57aaa2["newsletterMetadata"](_0x31ea0a["tHUub"], _0x5f4847);
    if (!_0x15fc54) return _0x31ea0a["EFcjW"](_0x238ded, _0x31ea0a["AEdOD"]);
    const _0x1db078 = _0x15fc54["subscribers_count"] || _0x15fc54["subscribersCount"] || _0x15fc54["thread_metadata"]?.["subscribers_count"] || _0x15fc54["state"]?.["subscribers_count"] || _0x31ea0a["ObqcP"],
      _0x1c19c2 = _0x15fc54["name"]?.["text"] || _0x15fc54["thread_metadata"]?.["name"]?.["text"] || _0x31ea0a["VMwEv"],
      _0x503a8c = _0x15fc54['id'] || _0x31ea0a["ObqcP"],
      _0x21bcbd = _0x31ea0a["DMyZu"](_0x15fc54["verification"], _0x31ea0a["tvCNS"]) ? _0x31ea0a["PXiLG"] : _0x31ea0a["NxLMZ"],
      _0x15121b = _0x15fc54["state"]?.["type"] || _0x15fc54["thread_metadata"]?.["state"]?.["type"] || _0x31ea0a["iwvjj"],
      _0x57e2d4 = _0x15fc54["thread_metadata"]?.["description"]?.["text"] || _0x15fc54["description"]?.["text"] || _0x31ea0a["zkmdh"];
    await _0x4a35af["react"]('✅'), await _0x31ea0a["rIGgR"](_0x238ded, _0x31ea0a["JERwW"](_0x31ea0a["GEWKi"](_0x31ea0a["GEWKi"](_0x31ea0a["GEWKi"](_0x31ea0a["GEWKi"](_0x31ea0a["GEWKi"]("\uD83D\uDCE2 *CHANNEL INFO*\n\n", "\uD83D\uDCDB *Name:* " + _0x1c19c2 + '\x0a'), "\uD83C\uDD94 *JID:* " + _0x503a8c + '\x0a'), "\uD83D\uDC65 *Subscribers:* " + _0x1db078 + '\x0a'), "\uD83D\uDD30 *Status:* " + _0x21bcbd + '\x0a'), "\uD83D\uDCCC *State:* " + _0x15121b + '\x0a\x0a'), "\uD83D\uDCDD *Description:*\n" + _0x57e2d4));
  } catch (_0x1ab224) {
    console["error"](_0x31ea0a["PIeJb"], _0x1ab224), await _0x4a35af["react"]('❌'), await _0x31ea0a["EFcjW"](_0x238ded, "\u274C Failed: " + (_0x1ab224["message"] || _0x31ea0a["RxXhB"]));
  }
};
