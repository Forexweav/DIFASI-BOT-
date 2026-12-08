const {
    getDMBanList
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x526581 => {
  const _0x3778be = {
      'jKeWP': function (_0x409dfd, _0x510064) {
        return _0x409dfd && _0x510064;
      },
      'dfMYt': function (_0xe03066, _0x5e76b5) {
        return _0xe03066(_0x5e76b5);
      },
      'hVZSN': "\u274C *owner and sudo!*",
      'dVIwV': function (_0x18c3ae) {
        return _0x18c3ae();
      },
      'cowwU': function (_0x518df0, _0xae0dfb) {
        return _0x518df0 + _0xae0dfb;
      },
      'GtDvs': function (_0x4601b3, _0x42a4ed) {
        return _0x4601b3 + _0x42a4ed;
      },
      'qBBxA': "\uD83D\uDD28 *DM BAN LIST*\n",
      'VJzhg': "\u2705 No users DM banned\n",
      'TPEKh': function (_0x575188, _0x4f9cf2) {
        return _0x575188(_0x4f9cf2);
      },
      'yqVwB': function (_0x1dd47f, _0x5e032a) {
        return _0x1dd47f + _0x5e032a;
      },
      'eGCDy': function (_0xeb36c9, _0x49b640) {
        return _0xeb36c9 + _0x49b640;
      },
      'moKhK': "\uD83D\uDD28 *DM BANS (",
      'axaAy': ")*\n"
    },
    {
      reply: _0x14c395,
      isOwner: _0x3c5ddc,
      isSudo: _0x102a3c
    } = _0x526581;
  if (_0x3778be["jKeWP"](!_0x3c5ddc, !_0x102a3c)) return _0x3778be["dfMYt"](_0x14c395, _0x3778be["hVZSN"]);
  const _0x3f00e8 = _0x3778be["dVIwV"](getDMBanList)["filter"](_0x1a359d => _0x1a359d !== DEV);
  if (!_0x3f00e8["length"]) return _0x3778be["dfMYt"](_0x14c395, _0x3778be["cowwU"](_0x3778be["GtDvs"](_0x3778be["qBBxA"], _0x3778be["VJzhg"]), ''));
  const _0x474db4 = _0x3f00e8["map"]((_0x38df7b, _0x259997) => '' + (_0x259997 + 1) + ". +" + _0x38df7b)["join"]('\x0a');
  await _0x3778be["TPEKh"](_0x14c395, _0x3778be["GtDvs"](_0x3778be["yqVwB"](_0x3778be["eGCDy"](_0x3778be["cowwU"](_0x3778be["yqVwB"](_0x3778be["moKhK"], _0x3f00e8["length"]), _0x3778be["axaAy"]), _0x474db4), '\x0a'), ''));
};
