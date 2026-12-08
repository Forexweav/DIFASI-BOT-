'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x1edde1) {
  const _0x557d87 = {
    'OiWyu': function (_0x200117, _0x18253e) {
      return _0x200117 === _0x18253e;
    },
    'xmEOk': "none",
    'vaPxV': function (_0x49733f, _0x29bcd4) {
      return _0x49733f == _0x29bcd4;
    }
  };
  return _0x557d87["OiWyu"](_0x1edde1, _0x557d87["xmEOk"]) || _0x557d87["OiWyu"](_0x1edde1, '') || _0x557d87["vaPxV"](_0x1edde1, null) ? '' : _0x1edde1;
}
module["exports"] = async _0x510cd8 => {
  const _0x1d6c73 = {
      'wyORe': function (_0x2637f3, _0x3e9515) {
        return _0x2637f3(_0x3e9515);
      },
      'JdJza': function (_0x216cff, _0x1d15a9) {
        return _0x216cff + _0x1d15a9;
      },
      'IVDhB': function (_0xa5cb37, _0x4120bf) {
        return _0xa5cb37 + _0x4120bf;
      },
      'fiYXJ': function (_0x523c7b, _0x1fb534) {
        return _0x523c7b + _0x1fb534;
      },
      'tQZff': function (_0x5747f5, _0x4b3c4c) {
        return _0x5747f5 + _0x4b3c4c;
      },
      'uTjrp': function (_0xd8882a, _0x82988) {
        return _0xd8882a + _0x82988;
      },
      'mUImE': function (_0x2880bd, _0x3614b2) {
        return _0x2880bd + _0x3614b2;
      },
      'UJlZU': function (_0x530e1a, _0x20d44d) {
        return _0x530e1a(_0x20d44d);
      },
      'SbxPK': function (_0x12a74d, _0x1e8d9c) {
        return _0x12a74d + _0x1e8d9c;
      }
    },
    {
      args: _0x37792b,
      prefix: _0x3bc669,
      command: _0x2f80e7,
      reply: _0x15d0ce
    } = _0x510cd8,
    _0x2552ef = _0x1d6c73["wyORe"](displayPrefix, _0x3bc669),
    _0x2f0c18 = '' + _0x2552ef + _0x2f80e7,
    _0x3504f6 = _0x2552ef + "timezones",
    _0x2b4c77 = _0x2552ef + "settimezone",
    _0x42b825 = _0x37792b["join"]('\x20')["trim"]();
  if (!_0x42b825) return _0x1d6c73["wyORe"](_0x15d0ce, _0x1d6c73["JdJza"](_0x1d6c73["IVDhB"](_0x1d6c73["JdJza"](_0x1d6c73["fiYXJ"](_0x1d6c73["fiYXJ"](_0x1d6c73["JdJza"]("\uD83D\uDD0E *Timezone Search*\n\n", "Usage: `" + _0x2f0c18 + " <city or region>`\n\n"), "Examples:\n"), "\u2022 `" + _0x2f0c18 + " nairobi`\n"), "\u2022 `" + _0x2f0c18 + " kolkata`\n"), "\u2022 `" + _0x2f0c18 + " new york`\n\n"), "Full list: `" + _0x3504f6 + '`'));
  const _0x2d4093 = tzMgr["search"](_0x42b825, 20);
  if (!_0x2d4093["length"]) {
    const _0x223905 = tzMgr["suggest"](_0x42b825, 5);
    if (!_0x223905["length"]) return _0x1d6c73["wyORe"](_0x15d0ce, _0x1d6c73["fiYXJ"](_0x1d6c73["tQZff"]("\u274C No matches for *" + _0x42b825 + "*\n\n", "\u2022 Try a different spelling\n"), "\u2022 Download the full list: `" + _0x3504f6 + '`'));
    return _0x1d6c73["wyORe"](_0x15d0ce, _0x1d6c73["uTjrp"](_0x1d6c73["mUImE"]("\u274C No exact matches for *" + _0x42b825 + "*\n\n", "\uD83E\uDD14 Did you mean:\n"), _0x223905["map"](_0x329c0d => "\u2022 `" + _0x329c0d + '`')["join"]('\x0a')));
  }
  const _0x3af7f2 = _0x2d4093["map"](_0x49e048 => "\u2022 `" + _0x49e048 + '`')["join"]('\x0a');
  return _0x1d6c73["UJlZU"](_0x15d0ce, _0x1d6c73["SbxPK"]("\uD83D\uDD0E *Matches for \"" + _0x42b825 + "\"* (" + _0x2d4093["length"] + ")\n\n" + _0x3af7f2 + '\x0a\x0a', "Set with: `" + _0x2b4c77 + '\x20' + _0x2d4093[0] + '`'));
};
