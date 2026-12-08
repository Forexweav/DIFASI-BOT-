const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
module["exports"] = async _0x59d85d => {
  const _0x3faa5f = {
      'AJNnK': function (_0x58f83d, _0x4169c4) {
        return _0x58f83d(_0x4169c4);
      },
      'cTpnR': function (_0x4d19ae, _0x51c112) {
        return _0x4d19ae === _0x51c112;
      },
      'ATbOx': "superadmin",
      'EGhet': function (_0x130952, _0x513cb3) {
        return _0x130952 && _0x513cb3;
      },
      'FcUMm': "\u274C Groups only!",
      'JyqGB': function (_0xe0c388, _0x197d28, _0x273bb9) {
        return _0xe0c388(_0x197d28, _0x273bb9);
      },
      'uMuVF': "\u274C _Bot must be admin!_",
      'VajmG': function (_0x36c4fe, _0x40ce5a, _0x2e8f7d, _0x52d83c) {
        return _0x36c4fe(_0x40ce5a, _0x2e8f7d, _0x52d83c);
      },
      'uRCfp': function (_0x45d235, _0x3e891c) {
        return _0x45d235 && _0x3e891c;
      },
      'BMKIJ': function (_0x43cab6, _0x5c8d31) {
        return _0x43cab6(_0x5c8d31);
      },
      'lXiEu': "\u274C _Admins only!_",
      'FcXNq': "\u2139\uFE0F _No members to kick!_",
      'DEEsG': function (_0x87ef10, _0xbbb094) {
        return _0x87ef10 + _0xbbb094;
      },
      'qUWsT': function (_0x6e0e70, _0x517880) {
        return _0x6e0e70 + _0x517880;
      },
      'aFzOw': "\uD83D\uDEAB *KICK ALL*\n",
      'bDvaL': "\u23F3 _Kicking ",
      'Guavf': " members..._\n",
      'qHvTw': function (_0x291b82, _0x11a794) {
        return _0x291b82 < _0x11a794;
      },
      'hQgeH': "remove",
      'dVUWc': function (_0x2ebda9, _0x381c2a) {
        return _0x2ebda9 < _0x381c2a;
      },
      'IfvGa': function (_0x25383b, _0x5cac78) {
        return _0x25383b + _0x5cac78;
      },
      'MofIc': function (_0x53b2d1, _0x510497) {
        return _0x53b2d1 + _0x510497;
      },
      'uVTfx': function (_0x28b825, _0x20fa5b) {
        return _0x28b825 + _0x20fa5b;
      },
      'OSiem': "\uD83D\uDEAB *KICK ALL \u2014 DONE*\n",
      'DsWxQ': "\u2705 *Kicked:* ",
      'bVJSA': function (_0x1cfeb7, _0x78fca8) {
        return _0x1cfeb7 > _0x78fca8;
      },
      'vbdsb': function (_0x5449fe, _0x445ff6) {
        return _0x5449fe + _0x445ff6;
      },
      'fQxjU': function (_0x22ef30, _0x2c71d0) {
        return _0x22ef30 + _0x2c71d0;
      },
      'ySQxY': "\u274C *Failed:* ",
      'EqDTD': "\uD83D\uDEE1\uFE0F _Creators + bot preserved_\n",
      'rcKoV': "\u274C _Failed: "
    },
    {
      sock: _0x1b0c62,
      jid: _0x398d60,
      reply: _0x7a31a2,
      fromGroup: _0x2242a7,
      isSudo: _0x535223,
      sender: _0x3fdc13
    } = _0x59d85d;
  if (!_0x2242a7) return _0x3faa5f["AJNnK"](_0x7a31a2, _0x3faa5f["FcUMm"]);
  const _0x2ed8d7 = await _0x3faa5f["JyqGB"](isBotAdmin, _0x1b0c62, _0x398d60);
  if (!_0x2ed8d7) return _0x3faa5f["AJNnK"](_0x7a31a2, _0x3faa5f["uMuVF"]);
  const _0x366dae = await _0x3faa5f["VajmG"](isSenderAdmin, _0x1b0c62, _0x398d60, _0x3fdc13);
  if (_0x3faa5f["uRCfp"](!_0x535223, !_0x366dae)) return _0x3faa5f["BMKIJ"](_0x7a31a2, _0x3faa5f["lXiEu"]);
  try {
    const _0x49a308 = await _0x1b0c62["groupMetadata"](_0x398d60),
      _0x53e47d = _0x3faa5f["AJNnK"](jidToNum, _0x1b0c62["user"]?.['id'] || ''),
      _0xa583b3 = _0x49a308["participants"]["filter"](_0x107448 => {
        const _0x32a2e6 = _0x3faa5f["AJNnK"](jidToNum, _0x107448['id'] || ''),
          _0x13b382 = _0x3faa5f["cTpnR"](_0x107448["admin"], _0x3faa5f["ATbOx"]),
          _0x13da0b = _0x3faa5f["cTpnR"](_0x32a2e6, _0x53e47d);
        return _0x3faa5f["EGhet"](!_0x13b382, !_0x13da0b);
      })["map"](_0x3ddf81 => _0x3ddf81['id']);
    if (!_0xa583b3["length"]) return _0x3faa5f["AJNnK"](_0x7a31a2, _0x3faa5f["FcXNq"]);
    await _0x3faa5f["AJNnK"](_0x7a31a2, _0x3faa5f["DEEsG"](_0x3faa5f["qUWsT"](_0x3faa5f["qUWsT"](_0x3faa5f["qUWsT"](_0x3faa5f["aFzOw"], _0x3faa5f["bDvaL"]), _0xa583b3["length"]), _0x3faa5f["Guavf"]), ''));
    let _0x13e723 = 0,
      _0x1fd4ba = 0;
    const _0x36bdbf = 5;
    for (let _0x46858e = 0; _0x3faa5f["qHvTw"](_0x46858e, _0xa583b3["length"]); _0x46858e += _0x36bdbf) {
      const _0x3922f2 = _0xa583b3["slice"](_0x46858e, _0x3faa5f["qUWsT"](_0x46858e, _0x36bdbf));
      try {
        await _0x1b0c62["groupParticipantsUpdate"](_0x398d60, _0x3922f2, _0x3faa5f["hQgeH"]), _0x13e723 += _0x3922f2["length"];
      } catch (_0x3f61b0) {
        _0x1fd4ba += _0x3922f2["length"];
      }
      _0x3faa5f["dVUWc"](_0x3faa5f["qUWsT"](_0x46858e, _0x36bdbf), _0xa583b3["length"]) && (await new Promise(_0x2e9c65 => setTimeout(_0x2e9c65, 1500)));
    }
    await _0x3faa5f["BMKIJ"](_0x7a31a2, _0x3faa5f["DEEsG"](_0x3faa5f["IfvGa"](_0x3faa5f["qUWsT"](_0x3faa5f["IfvGa"](_0x3faa5f["MofIc"](_0x3faa5f["uVTfx"](_0x3faa5f["OSiem"], _0x3faa5f["DsWxQ"]), _0x13e723), '\x0a'), _0x3faa5f["bVJSA"](_0x1fd4ba, 0) ? _0x3faa5f["vbdsb"](_0x3faa5f["fQxjU"](_0x3faa5f["ySQxY"], _0x1fd4ba), '\x0a') : ''), _0x3faa5f["EqDTD"]), ''));
  } catch (_0x5cb5a2) {
    await _0x3faa5f["AJNnK"](_0x7a31a2, _0x3faa5f["DEEsG"](_0x3faa5f["fQxjU"](_0x3faa5f["rcKoV"], _0x5cb5a2["message"]), '_'));
  }
};
