const {
    isBotAdmin,
    isSenderAdmin
  } = require("../lib/utils"),
  {
    isActive,
    getInactiveUsers,
    setPendingKick,
    hasPendingKick,
    removePendingKick,
    normalizeJid
  } = require("../lib/activeHelper");
module["exports"] = async _0x2df62e => {
  const _0x24f686 = {
      'Gkvqh': function (_0x797504, _0x4448cc) {
        return _0x797504(_0x4448cc);
      },
      'KitsM': function (_0x1e55e6, _0x37bcf7, _0x30510f) {
        return _0x1e55e6(_0x37bcf7, _0x30510f);
      },
      'KHIYN': function (_0x29e054, _0x2b2b7e) {
        return _0x29e054 === _0x2b2b7e;
      },
      'OHAkA': "\u2705 No inactive users remaining to kick.",
      'fxhSQ': function (_0x41e9b8, _0x1b69cc) {
        return _0x41e9b8 < _0x1b69cc;
      },
      'UzUoo': function (_0x21a252, _0x477d76) {
        return _0x21a252 + _0x477d76;
      },
      'lIiUC': "remove",
      'hBvXU': function (_0x2a0e0c, _0x146f3a) {
        return _0x2a0e0c + _0x146f3a;
      },
      'VPXPM': "\u274C Failed to kick some users: ",
      'vCIBU': function (_0x22e05d, _0x4800df) {
        return _0x22e05d(_0x4800df);
      },
      'ixfcd': "\u274C This command can only be used in groups!",
      'XGOat': function (_0x405d24, _0x19c926) {
        return _0x405d24(_0x19c926);
      },
      'UmIMN': "\u23F3 A kick operation is already pending for this group!\nUse `.cancelkickinactive` to cancel it first.",
      'thvzM': function (_0x1e15e5, _0x429e5e, _0x313c16, _0x1c629b) {
        return _0x1e15e5(_0x429e5e, _0x313c16, _0x1c629b);
      },
      'vmBij': function (_0x422f1b, _0x3f7664) {
        return _0x422f1b && _0x3f7664;
      },
      'ApoJD': "\u274C Only admins can use this command!",
      'WvUeR': function (_0x13e70e, _0x483d5c) {
        return _0x13e70e(_0x483d5c);
      },
      'pbwFF': "\u274C I need to be an admin to kick members!",
      'PKpuq': function (_0x3ca013, _0x800a90) {
        return _0x3ca013(_0x800a90);
      },
      'pPabO': "\u23F8\uFE0F *Active counter is OFF*\nUse `.active on` to enable tracking first.",
      'AmkqW': function (_0x175164, _0x2987d5, _0x2fe5c0) {
        return _0x175164(_0x2987d5, _0x2fe5c0);
      },
      'JiBCe': function (_0x3e482c, _0x58e00a) {
        return _0x3e482c(_0x58e00a);
      },
      'IkesW': "\u2705 No inactive users to kick!\nEveryone has sent at least one message.",
      'YIjAC': function (_0x1f7c6c, _0x31d3f5) {
        return _0x1f7c6c + _0x31d3f5;
      },
      'dENQi': "\u26A0\uFE0F *KICK INACTIVE USERS*\n",
      'mUOmk': "_\u26A0\uFE0F Bot is unaware of users who sent messages before it was an admin or deployed_\n",
      'zRkcY': "Type `.cancelkickinactive` to stop this operation.",
      'wfmUD': function (_0x5a41dc, _0x3115f4, _0x4a4dd7) {
        return _0x5a41dc(_0x3115f4, _0x4a4dd7);
      },
      'wavNl': function (_0x5a8896, _0x438819, _0x5b0b64) {
        return _0x5a8896(_0x438819, _0x5b0b64);
      }
    },
    {
      reply: _0x34436b,
      sock: _0x42a9c7,
      jid: _0x2fc8c6,
      fromGroup: _0x2db0ea,
      sender: _0x588ce1,
      isSudo: _0x27f363
    } = _0x2df62e;
  if (!_0x2db0ea) return _0x24f686["vCIBU"](_0x34436b, _0x24f686["ixfcd"]);
  const _0x17d000 = _0x24f686["Gkvqh"](normalizeJid, _0x2fc8c6);
  if (_0x24f686["vCIBU"](hasPendingKick, _0x17d000)) return _0x24f686["XGOat"](_0x34436b, _0x24f686["UmIMN"]);
  const _0x43b0f4 = await _0x24f686["thvzM"](isSenderAdmin, _0x42a9c7, _0x2fc8c6, _0x588ce1);
  if (_0x24f686["vmBij"](!_0x27f363, !_0x43b0f4)) return _0x24f686["XGOat"](_0x34436b, _0x24f686["ApoJD"]);
  const _0x355654 = await _0x24f686["KitsM"](isBotAdmin, _0x42a9c7, _0x2fc8c6);
  if (!_0x355654) return _0x24f686["WvUeR"](_0x34436b, _0x24f686["pbwFF"]);
  if (!_0x24f686["PKpuq"](isActive, _0x2fc8c6)) return _0x24f686["Gkvqh"](_0x34436b, _0x24f686["pPabO"]);
  const _0x16abaa = await _0x24f686["AmkqW"](getInactiveUsers, _0x42a9c7, _0x2fc8c6);
  if (_0x24f686["KHIYN"](_0x16abaa["length"], 0)) return _0x24f686["JiBCe"](_0x34436b, _0x24f686["IkesW"]);
  const _0x5cbb72 = _0x24f686["UzUoo"](_0x24f686["hBvXU"](_0x24f686["UzUoo"](_0x24f686["YIjAC"](_0x24f686["dENQi"], '\x0a'), "Kicking *" + _0x16abaa["length"] + "* inactive users in *5 seconds*...\n"), _0x24f686["mUOmk"]), _0x24f686["zRkcY"]);
  await _0x24f686["PKpuq"](_0x34436b, _0x5cbb72);
  const _0x411be0 = _0x24f686["wfmUD"](setTimeout, async () => {
    _0x24f686["Gkvqh"](removePendingKick, _0x17d000);
    try {
      const _0x280529 = await _0x24f686["KitsM"](getInactiveUsers, _0x42a9c7, _0x2fc8c6),
        _0x51ca9c = _0x280529["map"](_0x1a2744 => _0x1a2744["jid"]);
      if (_0x24f686["KHIYN"](_0x51ca9c["length"], 0)) {
        await _0x42a9c7["sendMessage"](_0x2fc8c6, {
          'text': _0x24f686["OHAkA"]
        });
        return;
      }
      for (let _0xce7f12 = 0; _0x24f686["fxhSQ"](_0xce7f12, _0x51ca9c["length"]); _0xce7f12 += 10) {
        const _0x4d45ce = _0x51ca9c["slice"](_0xce7f12, _0x24f686["UzUoo"](_0xce7f12, 10));
        await _0x42a9c7["groupParticipantsUpdate"](_0x2fc8c6, _0x4d45ce, _0x24f686["lIiUC"]), await new Promise(_0x54b631 => setTimeout(_0x54b631, 1000));
      }
      await _0x42a9c7["sendMessage"](_0x2fc8c6, {
        'text': "\u2705 Kicked *" + _0x51ca9c["length"] + "* inactive users.\n\uD83D\uDCAC They had 0 recorded messages."
      });
    } catch (_0xbe32a6) {
      await _0x42a9c7["sendMessage"](_0x2fc8c6, {
        'text': _0x24f686["hBvXU"](_0x24f686["VPXPM"], _0xbe32a6["message"])
      });
    }
  }, 10000);
  _0x24f686["wavNl"](setPendingKick, _0x17d000, {
    'timeout': _0x411be0,
    'startedBy': _0x588ce1,
    'count': _0x16abaa["length"],
    'startedAt': Date["now"](),
    'originalJid': _0x2fc8c6
  });
};
