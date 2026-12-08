module["exports"] = async _0x224747 => {
  const _0x117767 = {
      'AqbEF': function (_0x1f29e3, _0x494f14) {
        return _0x1f29e3(_0x494f14);
      },
      'AMtma': "\u274CCommand Restricted to Owner/sudo only!",
      'bggTz': function (_0x683f8f, _0x30b03d) {
        return _0x683f8f(_0x30b03d);
      },
      'qyDgz': "\u274C _Usage: .channeljid <channel link>_",
      'hByIO': "whatsapp.com/channel/",
      'xrRDC': "\u274C Invalid channel link!",
      'oYqFV': "invite",
      'liBEf': function (_0x5a8e3e, _0x3d9a9d) {
        return _0x5a8e3e(_0x3d9a9d);
      },
      'ryMjv': function (_0x36bfb2, _0x9ee771) {
        return _0x36bfb2 + _0x9ee771;
      },
      'SAiAX': function (_0x599721, _0x4d0600) {
        return _0x599721 + _0x4d0600;
      },
      'dHHws': function (_0x2b3b47, _0x5369f8) {
        return _0x2b3b47 + _0x5369f8;
      },
      'iadLh': function (_0x360c1c, _0x46d70f) {
        return _0x360c1c + _0x46d70f;
      },
      'oSkEH': "\uD83D\uDCE2 *Channel JID*\n",
      'cYQcO': "Unknown",
      'wwZRv': function (_0x5557cc, _0x4d7f97) {
        return _0x5557cc(_0x4d7f97);
      },
      'uRBxE': "\u274C Failed to fetch : "
    },
    {
      sock: _0x13e641,
      reply: _0x4ed0a4,
      args: _0x3a06f0,
      isSudo: _0x2d6055
    } = _0x224747;
  if (!_0x2d6055) return _0x117767["AqbEF"](_0x4ed0a4, _0x117767["AMtma"]);
  const _0x54b4e9 = _0x3a06f0[0];
  if (!_0x54b4e9) return _0x117767["bggTz"](_0x4ed0a4, _0x117767["qyDgz"]);
  try {
    const _0x1c0c8a = _0x54b4e9["split"](_0x117767["hByIO"])[1]?.["trim"]();
    if (!_0x1c0c8a) return _0x117767["AqbEF"](_0x4ed0a4, _0x117767["xrRDC"]);
    const _0x1ead93 = await _0x13e641["newsletterMetadata"](_0x117767["oYqFV"], _0x1c0c8a);
    await _0x117767["liBEf"](_0x4ed0a4, _0x117767["ryMjv"](_0x117767["SAiAX"](_0x117767["dHHws"](_0x117767["SAiAX"](_0x117767["iadLh"](_0x117767["ryMjv"](_0x117767["oSkEH"], '`'), _0x1ead93['id']), '`\x0a'), '_'), _0x1ead93["name"] || _0x117767["cYQcO"]), '_'));
  } catch (_0x3f4254) {
    await _0x117767["wwZRv"](_0x4ed0a4, _0x117767["SAiAX"](_0x117767["uRBxE"], _0x3f4254["message"]));
  }
};
