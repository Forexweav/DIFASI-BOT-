let groupCache = null,
  groupCacheTime = 0;
const CACHE_TTL = 15000,
  getGroups = async _0x4fd781 => {
    const _0x1b9fd3 = {
        'XodZa': function (_0x3cb495, _0x50601d) {
          return _0x3cb495 < _0x50601d;
        },
        'IgVbU': function (_0x328f42, _0x10ddc3) {
          return _0x328f42 - _0x10ddc3;
        },
        'oNIyK': function (_0x2fe5aa, _0x43732b, _0x4ee62a) {
          return _0x2fe5aa(_0x43732b, _0x4ee62a);
        }
      },
      _0x5e30fd = Date["now"]();
    if (groupCache && _0x1b9fd3["XodZa"](_0x1b9fd3["IgVbU"](_0x5e30fd, groupCacheTime), CACHE_TTL)) return groupCache;
    return groupCache = await _0x4fd781["groupFetchAllParticipating"](), groupCacheTime = _0x5e30fd, _0x1b9fd3["oNIyK"](setTimeout, () => {
      groupCache = null, groupCacheTime = 0;
    }, CACHE_TTL), groupCache;
  },
  normalize = _0x187704 => {
    const _0x54b86c = {
      'DxNDq': function (_0x257378, _0x16aec5) {
        return _0x257378(_0x16aec5);
      }
    };
    if (!_0x187704) return '';
    return _0x54b86c["DxNDq"](String, _0x187704)["replace"](/:[0-9]+@/, '@')["replace"](/@.+/, '')["replace"](/[^0-9]/g, '')["trim"]();
  },
  resolveTarget = (_0x4c50af, _0x2a247b, _0x544dcd, _0x1b328d) => {
    const _0x2b7b33 = {
        'MbCbT': function (_0x257b3b, _0x416722) {
          return _0x257b3b(_0x416722);
        },
        'YCWYS': function (_0x5495b9, _0x4701e5) {
          return _0x5495b9 >= _0x4701e5;
        },
        'SwiCp': function (_0x173f68, _0x41ee6f) {
          return _0x173f68 !== _0x41ee6f;
        },
        'zPMXh': function (_0xbdd67a, _0x4f0598) {
          return _0xbdd67a(_0x4f0598);
        }
      },
      _0x273bca = _0x2b7b33["MbCbT"](normalize, _0x1b328d["user"]?.['id']);
    if (_0x4c50af[0]) {
      const _0x1f41d8 = _0x2b7b33["MbCbT"](normalize, _0x4c50af[0]);
      if (_0x1f41d8 && _0x2b7b33["YCWYS"](_0x1f41d8["length"], 7) && _0x2b7b33["SwiCp"](_0x1f41d8, _0x273bca)) return _0x1f41d8;
    }
    if (_0x2a247b?.["sender"]) {
      const _0x5f40f5 = _0x2b7b33["zPMXh"](normalize, _0x2a247b["sender"]);
      if (_0x5f40f5 && _0x2b7b33["SwiCp"](_0x5f40f5, _0x273bca)) return _0x5f40f5;
    }
    const _0x415abb = _0x544dcd["message"] || {};
    for (const _0x189d57 of Object["keys"](_0x415abb)) {
      const _0x20f094 = _0x415abb[_0x189d57]?.["contextInfo"]?.["mentionedJid"];
      if (!_0x20f094) continue;
      for (const _0x4e1b4a of _0x20f094) {
        const _0x4edd8c = _0x2b7b33["zPMXh"](normalize, _0x4e1b4a);
        if (_0x4edd8c && _0x2b7b33["SwiCp"](_0x4edd8c, _0x273bca)) return _0x4edd8c;
      }
    }
    return null;
  };
module["exports"] = async _0x32491a => {
  const _0x54beb4 = {
      'GCxss': function (_0x334d97, _0xa9479f) {
        return _0x334d97(_0xa9479f);
      },
      'YgqrP': function (_0x38ace2, _0x659aed) {
        return _0x38ace2(_0x659aed);
      },
      'oueBS': function (_0x28fc7b, _0x363a6f) {
        return _0x28fc7b === _0x363a6f;
      },
      'SrINU': function (_0x320c70, _0x9f2757) {
        return _0x320c70 === _0x9f2757;
      },
      'CwlST': "gcgc2",
      'OlJNX': function (_0x50ba0a, _0x1659c8, _0x5b0717, _0xbcb7e9, _0x55ea6c) {
        return _0x50ba0a(_0x1659c8, _0x5b0717, _0xbcb7e9, _0x55ea6c);
      },
      'PFiug': function (_0x34802d, _0x4851d4) {
        return _0x34802d(_0x4851d4);
      },
      'yybBc': "\uD83D\uDC65 *GCGC*\n\u274C No target provided\nUsage:\n.gcgc @user\n.gcgc 256xxxxxxxx",
      'CjNzd': "\uD83D\uDC65 *GCGC*\n\u274C Failed to fetch groups",
      'MVGGF': "admin",
      'BvRgr': function (_0x4b32ac, _0x6ed970) {
        return _0x4b32ac === _0x6ed970;
      },
      'bSltw': "superadmin",
      'ZvQdm': function (_0x376d78, _0x3442a3) {
        return _0x376d78(_0x3442a3);
      },
      'fgtXn': function (_0x4640cd, _0x222dbc) {
        return _0x4640cd + _0x222dbc;
      }
    },
    {
      sock: _0x5d4c84,
      msg: _0x3bf010,
      jid: _0x4cb86b,
      reply: _0x119542,
      args: _0x81aea6,
      quoted: _0x70642c,
      command: _0x4b6d7a
    } = _0x32491a,
    _0x579e71 = _0x54beb4["oueBS"](_0x4b6d7a, _0x54beb4["CwlST"]),
    _0x5e1397 = _0x54beb4["OlJNX"](resolveTarget, _0x81aea6, _0x70642c, _0x3bf010, _0x5d4c84);
  if (!_0x5e1397) return _0x54beb4["PFiug"](_0x119542, _0x54beb4["yybBc"]);
  await _0x54beb4["YgqrP"](_0x119542, "\uD83D\uDC65 *GCGC*\n\u23F3 Scanning +" + _0x5e1397 + "...");
  let _0x19f38c;
  try {
    _0x19f38c = await Promise["race"]([_0x54beb4["PFiug"](getGroups, _0x5d4c84), new Promise((_0x185b70, _0x51428d) => setTimeout(() => _0x51428d(new Error("timeout")), 15000))]);
  } catch {
    return _0x54beb4["PFiug"](_0x119542, _0x54beb4["CjNzd"]);
  }
  const _0x5be798 = [];
  for (const [, _0x310eda] of Object["entries"](_0x19f38c)) {
    const _0x4f21c7 = _0x310eda["participants"] || [],
      _0x4b321d = _0x4f21c7["find"](_0x353429 => {
        const _0x20aa3a = _0x54beb4["GCxss"](normalize, _0x353429['id']),
          _0x416cf2 = _0x54beb4["YgqrP"](normalize, _0x353429["lid"]);
        return _0x54beb4["oueBS"](_0x20aa3a, _0x5e1397) || _0x54beb4["SrINU"](_0x416cf2, _0x5e1397);
      });
    _0x4b321d && _0x5be798["push"]({
      'name': _0x310eda["subject"],
      'admin': _0x54beb4["oueBS"](_0x4b321d["admin"], _0x54beb4["MVGGF"]) || _0x54beb4["BvRgr"](_0x4b321d["admin"], _0x54beb4["bSltw"])
    });
  }
  if (!_0x5be798["length"]) return _0x54beb4["ZvQdm"](_0x119542, "\uD83D\uDC65 *GCGC*\n\uD83D\uDE36 No common groups with +" + _0x5e1397);
  const _0x3645f7 = _0x5be798["map"](_0x575011 => (_0x575011["admin"] ? '👑' : '👥') + '\x20' + _0x575011["name"])["join"]('\x0a');
  if (_0x579e71) return _0x54beb4["ZvQdm"](_0x119542, _0x54beb4["fgtXn"]("\uD83D\uDC65 *GCGC2 | +" + _0x5e1397 + '*\x0a', "\uD83D\uDCCA " + _0x5be798["length"] + " common groups\n" + _0x3645f7));
  return _0x54beb4["PFiug"](_0x119542, _0x54beb4["fgtXn"](_0x54beb4["fgtXn"]("\uD83D\uDC65 *GCGC | +" + _0x5e1397 + '*\x0a', "\uD83D\uDCCA Found in *" + _0x5be798["length"] + "* groups\n"), "*Common groups:*\n" + _0x3645f7));
};
