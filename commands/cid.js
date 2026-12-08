module["exports"] = async _0x499348 => {
  const _0x5cdb42 = {
      'reNgL': function (_0x56a93e, _0x11cbc9) {
        return _0x56a93e(_0x11cbc9);
      },
      'qAidN': "\u274C Owner/sudo only!",
      'zzpnO': function (_0xac8754, _0x8d89cc) {
        return _0xac8754(_0x8d89cc);
      },
      'AdsBn': "\uD83D\uDCE2 Usage: .cid <channel_url_or_code>",
      'zsHbK': "whatsapp.com/channel/",
      'urtqF': "invite",
      'VrQyW': function (_0x4a6f4c, _0x13e092) {
        return _0x4a6f4c(_0x13e092);
      },
      'hcSPj': "\u274C Could not fetch channel metadata.",
      'FGbRu': "N/A",
      'gmtfd': "Unknown",
      'LaWZj': "No description available",
      'DQXyE': function (_0x3e222a, _0x32fa33) {
        return _0x3e222a === _0x32fa33;
      },
      'RzonH': "VERIFIED",
      'iqNSd': "\u2705 Verified",
      'YotBv': "\u274C Not Verified",
      'CUuxG': function (_0x4da2d3, _0x199bc8) {
        return _0x4da2d3(_0x199bc8);
      },
      'QZWOP': function (_0x77f20c, _0x4d7479) {
        return _0x77f20c + _0x4d7479;
      },
      'gFWxI': function (_0x308cd7, _0x41c537) {
        return _0x308cd7 + _0x41c537;
      },
      'CpHCP': function (_0x1f8a46, _0xabe88d) {
        return _0x1f8a46 + _0xabe88d;
      },
      'XWQym': function (_0x147e8b, _0x1028bd) {
        return _0x147e8b + _0x1028bd;
      },
      'AxUAo': function (_0x33ac28, _0x2d2e46) {
        return _0x33ac28 + _0x2d2e46;
      },
      'FtpAr': "\uD83D\uDCE2 *CHANNEL INFO*\n\n",
      'qOfkd': function (_0x58a932, _0x59f8ec) {
        return _0x58a932(_0x59f8ec);
      }
    },
    {
      reply: _0x283119,
      args: _0x21b4db,
      isSudo: _0x581737,
      sock: _0x108df5
    } = _0x499348;
  if (!_0x581737) return _0x5cdb42["reNgL"](_0x283119, _0x5cdb42["qAidN"]);
  const _0x279f8b = _0x21b4db[0]?.["trim"]();
  if (!_0x279f8b) return _0x5cdb42["zzpnO"](_0x283119, _0x5cdb42["AdsBn"]);
  await _0x499348["react"]('⏳');
  try {
    let _0x3427ae = _0x279f8b;
    _0x279f8b["includes"](_0x5cdb42["zsHbK"]) && (_0x3427ae = _0x279f8b["split"](_0x5cdb42["zsHbK"])[1]["split"](/[/?]/)[0]);
    const _0x46d65d = await _0x108df5["newsletterMetadata"](_0x5cdb42["urtqF"], _0x3427ae);
    if (!_0x46d65d) return _0x5cdb42["VrQyW"](_0x283119, _0x5cdb42["hcSPj"]);
    const _0x27f451 = _0x46d65d['id'] ? _0x46d65d : _0x46d65d["newsletter"] || _0x46d65d,
      _0x1b7c38 = _0x27f451['id'] || _0x5cdb42["FGbRu"],
      _0x4c1fc0 = _0x27f451["name"] || _0x27f451["subject"] || _0x27f451["title"] || _0x5cdb42["gmtfd"],
      _0x12f02a = _0x27f451["description"] || _0x27f451["desc"] || _0x5cdb42["LaWZj"],
      _0x9e2dff = _0x27f451["subscriberCount"] || _0x27f451["count"] || _0x27f451["followers"] || _0x5cdb42["FGbRu"],
      _0x30990b = _0x5cdb42["DQXyE"](_0x27f451["verification"], _0x5cdb42["RzonH"]) || _0x27f451["isVerified"] ? _0x5cdb42["iqNSd"] : _0x5cdb42["YotBv"],
      _0x650b72 = _0x27f451["state"] || _0x5cdb42["gmtfd"];
    await _0x499348["react"]('✅'), await _0x5cdb42["CUuxG"](_0x283119, _0x5cdb42["QZWOP"](_0x5cdb42["gFWxI"](_0x5cdb42["CpHCP"](_0x5cdb42["XWQym"](_0x5cdb42["XWQym"](_0x5cdb42["AxUAo"](_0x5cdb42["FtpAr"], "\uD83D\uDCDB *Name:* " + _0x4c1fc0 + '\x0a'), "\uD83C\uDD94 *JID:* " + _0x1b7c38 + '\x0a'), "\uD83D\uDC65 *Subscribers:* " + _0x9e2dff + '\x0a'), "\uD83D\uDD30 *Status:* " + _0x30990b + '\x0a'), "\uD83D\uDCCC *State:* " + _0x650b72 + '\x0a\x0a'), "\uD83D\uDCDD *Description:*\n" + _0x12f02a));
  } catch (_0x206e03) {
    console["error"](_0x206e03), await _0x499348["react"]('❌'), await _0x5cdb42["qOfkd"](_0x283119, "\u274C Failed: " + (_0x206e03["message"] || _0x206e03));
  }
};
