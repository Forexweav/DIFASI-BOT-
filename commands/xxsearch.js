const {
    fetchJSON
  } = require("../lib/videoHelper"),
  {
    isSenderAdmin
  } = require("../lib/utils");
module["exports"] = async _0xf0d689 => {
  const _0x3f8c65 = {
      'wcWjy': function (_0x274e01, _0x1c14e9) {
        return _0x274e01 + _0x1c14e9;
      },
      'wXRkG': function (_0x15773c, _0x36cb07) {
        return _0x15773c && _0x36cb07;
      },
      'LmqDx': function (_0x397f4b, _0x1f73e5, _0x109f96, _0x211b6b) {
        return _0x397f4b(_0x1f73e5, _0x109f96, _0x211b6b);
      },
      'lEZXp': function (_0x112c25, _0x4d03c7) {
        return _0x112c25(_0x4d03c7);
      },
      'YyGOL': "\u274C Only admins/sudo can use video commands in groups.",
      'RFLwD': function (_0x59d78d, _0x28c433) {
        return _0x59d78d(_0x28c433);
      },
      'GaSFi': function (_0x238ea4, _0x1a1c06, _0x2241b9) {
        return _0x238ea4(_0x1a1c06, _0x2241b9);
      },
      'gsZmm': "/search/xvideos",
      'bSmqy': function (_0x23445f, _0x4457ea) {
        return _0x23445f === _0x4457ea;
      },
      'OaAPK': "\uD83C\uDFA5 No videos found.",
      'rlrtq': function (_0x5ca73a, _0x548d52) {
        return _0x5ca73a > _0x548d52;
      },
      'IXPBQ': function (_0x24d3a1, _0x1ca432) {
        return _0x24d3a1 + _0x1ca432;
      },
      'DgGck': "...",
      'LFNWT': function (_0xa3b612, _0x56e33d) {
        return _0xa3b612(_0x56e33d);
      },
      'PLGsw': function (_0x1e8902, _0x50205c) {
        return _0x1e8902(_0x50205c);
      }
    },
    {
      args: _0x1b08ca,
      reply: _0x37e267,
      react: _0x1a3d4a,
      prefix: _0x44f086,
      fromGroup: _0x2e3698,
      isOwner: _0x45685b,
      isSudo: _0x4f9263,
      sock: _0x422c94,
      jid: _0x14fba9,
      sender: _0x48cf1d
    } = _0xf0d689;
  if (_0x3f8c65["wXRkG"](_0x2e3698, !_0x45685b) && !_0x4f9263) {
    const _0x1ed73b = await _0x3f8c65["LmqDx"](isSenderAdmin, _0x422c94, _0x14fba9, _0x48cf1d)["catch"](() => ![]);
    if (!_0x1ed73b) return _0x3f8c65["lEZXp"](_0x37e267, _0x3f8c65["YyGOL"]);
  }
  const _0x13353f = _0x1b08ca["join"]('\x20')["trim"]();
  if (!_0x13353f) return _0x3f8c65["RFLwD"](_0x37e267, "\uD83C\uDFA5 Usage: " + _0x44f086 + "xxsearch <query>\nExample: " + _0x44f086 + "xxsearch porn");
  await _0x3f8c65["lEZXp"](_0x1a3d4a, '🔍');
  try {
    const _0xbd2c1b = await _0x3f8c65["GaSFi"](fetchJSON, _0x3f8c65["gsZmm"], _0x13353f);
    if (!Array["isArray"](_0xbd2c1b) || _0x3f8c65["bSmqy"](_0xbd2c1b["length"], 0)) return _0x3f8c65["RFLwD"](_0x37e267, _0x3f8c65["OaAPK"]);
    let _0xd061d5 = "\uD83C\uDFAC *XxVideo Search Results*\n\n";
    _0xbd2c1b["slice"](0, 5)["forEach"]((_0x2b067f, _0x5de7ce) => {
      _0xd061d5 += _0x3f8c65["wcWjy"](_0x5de7ce, 1) + ". *" + _0x2b067f["title"] + '*\x0a', _0xd061d5 += '⏱\x20' + _0x2b067f["duration"] + " | \uD83D\uDD17 " + _0x2b067f["url"] + '\x0a\x0a';
    }), _0xd061d5 += "\uD83D\uDCE5 Use " + _0x44f086 + "xxdl <url> to download.\n> _Powered by \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_";
    if (_0x3f8c65["rlrtq"](_0xd061d5["length"], 3500)) _0xd061d5 = _0x3f8c65["IXPBQ"](_0xd061d5["substring"](0, 3400), _0x3f8c65["DgGck"]);
    await _0x3f8c65["lEZXp"](_0x37e267, _0xd061d5), await _0x3f8c65["lEZXp"](_0x1a3d4a, '✅');
  } catch (_0x479d2d) {
    await _0x3f8c65["LFNWT"](_0x1a3d4a, '❌'), await _0x3f8c65["PLGsw"](_0x37e267, '❌\x20' + _0x479d2d["message"]);
  }
};
