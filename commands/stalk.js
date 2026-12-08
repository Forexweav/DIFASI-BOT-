const fs = require('fs'),
  path = require("path"),
  NO_DP = path["join"](__dirname, '..', "assets", "nodp.jpeg");
let groupCache = null,
  groupCacheTime = 0;
const CACHE_TTL = 15000,
  getGroups = async _0x4a492f => {
    const _0x5b5770 = {
        'ifDaA': function (_0x17b1c5, _0x34d97e) {
          return _0x17b1c5 < _0x34d97e;
        },
        'MLpSP': function (_0x4fdf0f, _0x3931e4) {
          return _0x4fdf0f - _0x3931e4;
        },
        'aPkXG': function (_0x53fe1f, _0x2e4979, _0x4a3816) {
          return _0x53fe1f(_0x2e4979, _0x4a3816);
        }
      },
      _0xb183a2 = Date["now"]();
    if (groupCache && _0x5b5770["ifDaA"](_0x5b5770["MLpSP"](_0xb183a2, groupCacheTime), CACHE_TTL)) return groupCache;
    return groupCache = await _0x4a492f["groupFetchAllParticipating"](), groupCacheTime = Date["now"](), _0x5b5770["aPkXG"](setTimeout, () => {
      groupCache = null, groupCacheTime = 0;
    }, CACHE_TTL), groupCache;
  },
  resolveTarget = (_0xf85e21, _0x42cc41, _0x32ed7a) => {
    const _0x56a47e = {
      'UhqvF': function (_0x41bdae, _0x5a81a1) {
        return _0x41bdae >= _0x5a81a1;
      },
      'NGjVy': function (_0x5614b1, _0x278298) {
        return _0x5614b1 + _0x278298;
      },
      'Afiqi': "@s.whatsapp.net",
      'jMdxL': function (_0x496364, _0x571777) {
        return _0x496364 || _0x571777;
      }
    };
    if (_0xf85e21[0]) {
      const _0x442c4f = _0xf85e21[0]["replace"](/[^0-9]/g, '')["trim"]();
      if (_0x56a47e["UhqvF"](_0x442c4f["length"], 7)) return _0x56a47e["NGjVy"](_0x442c4f, _0x56a47e["Afiqi"]);
    }
    if (_0x42cc41?.["sender"]) {
      const _0x4a84b5 = _0x42cc41["sender"]["replace"](/:[0-9]+@/, '@');
      if (_0x4a84b5["endsWith"](_0x56a47e["Afiqi"])) return _0x4a84b5;
    }
    const _0x38629e = _0x32ed7a["message"];
    for (const _0x3db19b of Object["keys"](_0x56a47e["jMdxL"](_0x38629e, {}))) {
      const _0x166f4f = _0x38629e[_0x3db19b]?.["contextInfo"]?.["mentionedJid"];
      if (_0x166f4f?.["length"]) return _0x166f4f[0];
    }
    return null;
  };
module["exports"] = async _0x15ab71 => {
  const _0x31c496 = {
      'WnIiC': function (_0x208dfc, _0x481ee4) {
        return _0x208dfc === _0x481ee4;
      },
      'rGrwV': function (_0x3b408e, _0x79ecb) {
        return _0x3b408e + _0x79ecb;
      },
      'KYcyf': function (_0x17738f, _0x3e556c) {
        return _0x17738f === _0x3e556c;
      },
      'uZqLK': function (_0x4d5a72, _0x428854) {
        return _0x4d5a72 + _0x428854;
      },
      'HJfJw': function (_0x1b0525, _0x4d13de, _0x58c425, _0x355f78) {
        return _0x1b0525(_0x4d13de, _0x58c425, _0x355f78);
      },
      'NdEOw': function (_0x1afe5d, _0x5dd7e9) {
        return _0x1afe5d(_0x5dd7e9);
      },
      'QeyBn': function (_0xaf5cb0, _0x1ea298) {
        return _0xaf5cb0 + _0x1ea298;
      },
      'bqMIq': function (_0x35a410, _0x11f0a5) {
        return _0x35a410 + _0x11f0a5;
      },
      'bpjYo': function (_0x2290aa, _0x4df517) {
        return _0x2290aa + _0x4df517;
      },
      'lmdyA': function (_0x1f59bf, _0xed90f9) {
        return _0x1f59bf + _0xed90f9;
      },
      'pvWir': function (_0x59b564, _0x3ac840) {
        return _0x59b564 + _0x3ac840;
      },
      'KLcep': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'VCSnb': "\u2503 \uD83D\uDD0D *STALK*\n",
      'EYcwJ': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'NPALk': "\u2503 \u274C *No target found!*\n",
      'yLdzf': "\u2503 _Tag, reply or provide number_\n",
      'SjsnN': "\u2503 _Example: .stalk YOUR_WHATSAPP_NUMBER_\n",
      'yICKj': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
      'yLSdn': "@s.whatsapp.net",
      'HmfmS': function (_0x36f35d, _0x43d93a) {
        return _0x36f35d(_0x43d93a);
      },
      'Qyjze': function (_0xbfb643, _0x59b342) {
        return _0xbfb643 + _0x59b342;
      },
      'NSWpJ': function (_0x140fe4, _0x25976b) {
        return _0x140fe4 + _0x25976b;
      },
      'qElJh': function (_0x4f917c, _0xb594aa) {
        return _0x4f917c + _0xb594aa;
      },
      'AizoW': "\u2503 \u274C *+",
      'bUHJn': "* is not on WhatsApp!\n",
      'KkmTs': function (_0x56a655, _0x322b31) {
        return _0x56a655(_0x322b31);
      },
      'NBiDs': function (_0x364513, _0x113346) {
        return _0x364513 + _0x113346;
      },
      'JSGKt': function (_0x4ab0ae, _0x4317d3) {
        return _0x4ab0ae + _0x4317d3;
      },
      'dpUTf': function (_0x19c589, _0x47a621) {
        return _0x19c589 + _0x47a621;
      },
      'VsHfD': function (_0xec83ff, _0x734d15) {
        return _0xec83ff + _0x734d15;
      },
      'lUWuf': function (_0x44076c, _0x448104) {
        return _0x44076c + _0x448104;
      },
      'fvNfI': function (_0x159bbc, _0x29cbfb) {
        return _0x159bbc + _0x29cbfb;
      },
      'UsbsY': "\u2503 \u23F3 *Gathering intelligence...*\n",
      'RNrXm': "\u2503 _+",
      'bGwEh': "image",
      'SPoSP': function (_0x4c9417, _0x22e596) {
        return _0x4c9417(_0x22e596);
      },
      'MhFPl': function (_0x70da16, _0x5759b8) {
        return _0x70da16 === _0x5759b8;
      },
      'bLHQr': "fulfilled",
      'ZCwKJ': "admin",
      'zuWAL': "superadmin",
      'gDaXU': "\u2503 _No common groups_",
      'bntUM': function (_0x3f643b, _0x7812ff) {
        return _0x3f643b + _0x7812ff;
      },
      'AnYGb': function (_0x498f18, _0x186152) {
        return _0x498f18 + _0x186152;
      },
      'djfrI': function (_0x31473c, _0x27b5c7) {
        return _0x31473c + _0x27b5c7;
      },
      'bZzFR': function (_0x15abea, _0x51fa11) {
        return _0x15abea + _0x51fa11;
      },
      'PVwqj': function (_0x48e25c, _0xdaa2f1) {
        return _0x48e25c + _0xdaa2f1;
      },
      'IOjAP': function (_0x5b34ec, _0x4bdc0c) {
        return _0x5b34ec + _0x4bdc0c;
      },
      'KmjrL': function (_0x44e44b, _0x1eae85) {
        return _0x44e44b + _0x1eae85;
      },
      'YdldZ': function (_0x128fd3, _0x1abab2) {
        return _0x128fd3 + _0x1abab2;
      },
      'VbwtP': function (_0x48ca5d, _0x7d6a6a) {
        return _0x48ca5d + _0x7d6a6a;
      },
      'YbEaz': function (_0x43298e, _0x2e39a0) {
        return _0x43298e + _0x2e39a0;
      },
      'VYRot': function (_0x3fa65f, _0x28b6f7) {
        return _0x3fa65f + _0x28b6f7;
      },
      'Emhlo': "\u2503 \uD83D\uDD0D *STALK REPORT*\n",
      'hjeRO': "\u2503 \uD83D\uDCF1 *Number:* +",
      'TNoMS': "\u2503 \uD83D\uDCAC *Bio:* ",
      'UMqHh': function (_0x547f5a, _0x58e01a) {
        return _0x547f5a || _0x58e01a;
      },
      'fjzLx': "_No bio set_",
      'HEsyY': "\u2503 \uD83D\uDDBC\uFE0F *DP:* ",
      'zavtn': "Found \u2705",
      'bRsgc': "None \u274C",
      'VaioK': "\u2503 \uD83D\uDC65 *Common Groups:* "
    },
    {
      sock: _0x104dfd,
      msg: _0x4cd26a,
      jid: _0x1c6da9,
      reply: _0x80477a,
      args: _0x307566,
      quoted: _0x3df5fe
    } = _0x15ab71,
    _0xed35fa = _0x31c496["HJfJw"](resolveTarget, _0x307566, _0x3df5fe, _0x4cd26a);
  if (!_0xed35fa) return _0x31c496["NdEOw"](_0x80477a, _0x31c496["QeyBn"](_0x31c496["rGrwV"](_0x31c496["bqMIq"](_0x31c496["bpjYo"](_0x31c496["QeyBn"](_0x31c496["lmdyA"](_0x31c496["pvWir"](_0x31c496["KLcep"], _0x31c496["VCSnb"]), _0x31c496["EYcwJ"]), _0x31c496["KLcep"]), _0x31c496["NPALk"]), _0x31c496["yLdzf"]), _0x31c496["SjsnN"]), _0x31c496["yICKj"]));
  const _0x444cf3 = _0xed35fa["replace"](_0x31c496["yLSdn"], '')["replace"](/:[0-9]+@/, '')["trim"]();
  try {
    const _0x2c3f58 = await _0x104dfd["onWhatsApp"](_0xed35fa);
    if (!_0x2c3f58?.[0]?.["exists"]) return _0x31c496["HmfmS"](_0x80477a, _0x31c496["uZqLK"](_0x31c496["rGrwV"](_0x31c496["Qyjze"](_0x31c496["bpjYo"](_0x31c496["uZqLK"](_0x31c496["NSWpJ"](_0x31c496["qElJh"](_0x31c496["KLcep"], _0x31c496["VCSnb"]), _0x31c496["EYcwJ"]), _0x31c496["KLcep"]), _0x31c496["AizoW"]), _0x444cf3), _0x31c496["bUHJn"]), _0x31c496["yICKj"]));
  } catch (_0x1bb7db) {}
  await _0x31c496["KkmTs"](_0x80477a, _0x31c496["NBiDs"](_0x31c496["JSGKt"](_0x31c496["dpUTf"](_0x31c496["NBiDs"](_0x31c496["JSGKt"](_0x31c496["VsHfD"](_0x31c496["lUWuf"](_0x31c496["fvNfI"](_0x31c496["KLcep"], _0x31c496["VCSnb"]), _0x31c496["EYcwJ"]), _0x31c496["KLcep"]), _0x31c496["UsbsY"]), _0x31c496["RNrXm"]), _0x444cf3), '_\x0a'), _0x31c496["yICKj"]));
  const [_0x54bd8d, _0x325bc9, _0x2ea4d5] = await Promise["allSettled"]([_0x104dfd["profilePictureUrl"](_0xed35fa, _0x31c496["bGwEh"])["catch"](() => null), _0x104dfd["fetchStatus"](_0xed35fa)["catch"](() => null), Promise["race"]([_0x31c496["SPoSP"](getGroups, _0x104dfd), new Promise((_0x1dc400, _0xd6e8f2) => setTimeout(() => _0xd6e8f2(new Error("timeout")), 15000))])["catch"](() => null)]),
    _0x54b4a1 = _0x31c496["MhFPl"](_0x54bd8d["status"], _0x31c496["bLHQr"]) ? _0x54bd8d["value"] : null,
    _0x34e0e0 = _0x31c496["KYcyf"](_0x325bc9["status"], _0x31c496["bLHQr"]) ? _0x325bc9["value"] : null,
    _0xdf8a4 = _0x31c496["MhFPl"](_0x2ea4d5["status"], _0x31c496["bLHQr"]) ? _0x2ea4d5["value"] : null,
    _0x196b0c = _0x34e0e0?.["status"] || _0x34e0e0?.["text"] || null,
    _0x20d3f7 = [];
  if (_0xdf8a4) for (const [_0x1cddfc, _0x22c6b9] of Object["entries"](_0xdf8a4)) {
    const _0x479994 = (_0x22c6b9["participants"] || [])["some"](_0x579d42 => {
      const _0x41f764 = (_0x579d42['id'] || '')["replace"](/:[0-9]+@/, '@');
      return _0x31c496["WnIiC"](_0x41f764, _0xed35fa) || _0x41f764["startsWith"](_0x31c496["rGrwV"](_0x444cf3, '@'));
    });
    if (_0x479994) {
      const _0x5b549b = (_0x22c6b9["participants"] || [])["find"](_0x39dcd7 => {
          const _0x17ad05 = (_0x39dcd7['id'] || '')["replace"](/:[0-9]+@/, '@');
          return _0x31c496["KYcyf"](_0x17ad05, _0xed35fa) || _0x17ad05["startsWith"](_0x31c496["uZqLK"](_0x444cf3, '@'));
        }),
        _0x4cd5ab = _0x31c496["MhFPl"](_0x5b549b?.["admin"], _0x31c496["ZCwKJ"]) || _0x31c496["WnIiC"](_0x5b549b?.["admin"], _0x31c496["zuWAL"]);
      _0x20d3f7["push"]({
        'name': _0x22c6b9["subject"],
        'isAdmin': _0x4cd5ab,
        'members': _0x22c6b9["participants"]?.["length"] || 0
      });
    }
  }
  const _0xcb0e9f = _0x20d3f7["length"] ? _0x20d3f7["map"](_0x7459f9 => '┃\x20' + (_0x7459f9["isAdmin"] ? '👑' : '👥') + '\x20' + _0x7459f9["name"] + " _(" + _0x7459f9["members"] + " members)_")["join"]('\x0a') : _0x31c496["gDaXU"],
    _0xadcf77 = _0x31c496["VsHfD"](_0x31c496["bntUM"](_0x31c496["lmdyA"](_0x31c496["AnYGb"](_0x31c496["qElJh"](_0x31c496["djfrI"](_0x31c496["bZzFR"](_0x31c496["bqMIq"](_0x31c496["QeyBn"](_0x31c496["qElJh"](_0x31c496["PVwqj"](_0x31c496["IOjAP"](_0x31c496["KmjrL"](_0x31c496["YdldZ"](_0x31c496["VbwtP"](_0x31c496["YdldZ"](_0x31c496["AnYGb"](_0x31c496["YbEaz"](_0x31c496["VYRot"](_0x31c496["KLcep"], _0x31c496["Emhlo"]), _0x31c496["EYcwJ"]), _0x31c496["KLcep"]), _0x31c496["hjeRO"]), _0x444cf3), '\x0a'), _0x31c496["TNoMS"]), _0x31c496["UMqHh"](_0x196b0c, _0x31c496["fjzLx"])), '\x0a'), _0x31c496["HEsyY"]), _0x54b4a1 ? _0x31c496["zavtn"] : _0x31c496["bRsgc"]), '\x0a'), '┃\x0a'), _0x31c496["VaioK"]), _0x20d3f7["length"]), '\x0a'), _0xcb0e9f), '\x0a'), _0x31c496["yICKj"]);
  try {
    if (_0x54b4a1) await _0x104dfd["sendMessage"](_0x1c6da9, {
      'image': {
        'url': _0x54b4a1
      },
      'caption': _0xadcf77,
      'mentions': [_0xed35fa]
    }, {
      'quoted': _0x4cd26a
    });else {
      const _0x4def4c = fs["existsSync"](NO_DP) ? fs["readFileSync"](NO_DP) : null;
      _0x4def4c ? await _0x104dfd["sendMessage"](_0x1c6da9, {
        'image': _0x4def4c,
        'caption': _0xadcf77,
        'mentions': [_0xed35fa]
      }, {
        'quoted': _0x4cd26a
      }) : await _0x104dfd["sendMessage"](_0x1c6da9, {
        'text': _0xadcf77,
        'mentions': [_0xed35fa]
      }, {
        'quoted': _0x4cd26a
      });
    }
  } catch (_0x2d0fad) {
    await _0x31c496["HmfmS"](_0x80477a, _0xadcf77);
  }
};
