const {
    isBotAdmin,
    isSenderAdmin,
    getWarnCount,
    setWarnCount,
    jidToNum
  } = require("../lib/utils"),
  MAX_WARNS = 3;
module["exports"] = async _0x8a2ff4 => {
  const _0x36e080 = {
      'YelFD': function (_0x5828f0, _0x2d79ac) {
        return _0x5828f0(_0x2d79ac);
      },
      'wrdyA': "\u274C This command can only be used in groups!",
      'eWaXp': function (_0x3800df, _0x34ab05, _0x336295, _0x109145) {
        return _0x3800df(_0x34ab05, _0x336295, _0x109145);
      },
      'bNamt': function (_0x5473ab, _0x39bf4b) {
        return _0x5473ab && _0x39bf4b;
      },
      'ZsCst': function (_0x3f4fc7, _0x3da026) {
        return _0x3f4fc7(_0x3da026);
      },
      'UIDMD': "\u274C Only admins can use this command!",
      'JVJMq': function (_0x45a2e3, _0x379098, _0x56f3f7) {
        return _0x45a2e3(_0x379098, _0x56f3f7);
      },
      'qLYxx': "\u274C I need to be an admin to warn members!",
      'lMKIx': "\u274C Mention or reply to someone to warn!\n_Example: .warn @user_",
      'Kyeqy': function (_0x17689c, _0x5de86b) {
        return _0x17689c === _0x5de86b;
      },
      'ObBzv': "\u274C You cannot warn yourself!",
      'hBfsf': "No reason provided",
      'aPRcw': function (_0x1b343c, _0x3f35e1) {
        return _0x1b343c + _0x3f35e1;
      },
      'ICpYj': function (_0x3d3522, _0x3c92a5) {
        return _0x3d3522 >= _0x3c92a5;
      },
      'nyQvj': function (_0x140ea5, _0x41de7f, _0xd1155f, _0x316ab7) {
        return _0x140ea5(_0x41de7f, _0xd1155f, _0x316ab7);
      },
      'zvghw': "remove",
      'ckRgU': function (_0x1be28e, _0x27c2a1) {
        return _0x1be28e + _0x27c2a1;
      },
      'yquwH': "\uD83D\uDEA8 @",
      'KPqWB': " kicked after *",
      'KBxuv': " warnings*\n",
      'aNCjC': "\uD83D\uDCDD _",
      'yACpp': function (_0x4cfa68, _0x1ad065) {
        return _0x4cfa68 + _0x1ad065;
      },
      'yDedU': function (_0x1f05f4, _0x257bbf) {
        return _0x1f05f4 + _0x257bbf;
      },
      'CxcHe': function (_0x190ee1, _0x527638) {
        return _0x190ee1 + _0x527638;
      },
      'dFvxL': function (_0x541b39, _0x5513ad) {
        return _0x541b39 + _0x5513ad;
      },
      'GErYU': function (_0x1902cc, _0x1c7fb8) {
        return _0x1902cc + _0x1c7fb8;
      },
      'GYoUX': "\u26A0\uFE0F *Warning ",
      'IiFwO': "* \u2014 @",
      'zAtUj': function (_0x5410cc, _0x220c92) {
        return _0x5410cc - _0x220c92;
      },
      'kLABZ': "\uD83D\uDEA8 _One more warning = kick!_"
    },
    {
      reply: _0x61010f,
      sock: _0x9176c9,
      jid: _0x3021d6,
      fromGroup: _0x2142ec,
      sender: _0x47b8cb,
      mentions: _0x430774,
      quoted: _0x55bada,
      args: _0x4548b7,
      isSudo: _0x1f3f36
    } = _0x8a2ff4;
  if (!_0x2142ec) return _0x36e080["YelFD"](_0x61010f, _0x36e080["wrdyA"]);
  const _0x18be0c = await _0x36e080["eWaXp"](isSenderAdmin, _0x9176c9, _0x3021d6, _0x47b8cb);
  if (_0x36e080["bNamt"](!_0x1f3f36, !_0x18be0c)) return _0x36e080["ZsCst"](_0x61010f, _0x36e080["UIDMD"]);
  const _0x4c345d = await _0x36e080["JVJMq"](isBotAdmin, _0x9176c9, _0x3021d6);
  if (!_0x4c345d) return _0x36e080["ZsCst"](_0x61010f, _0x36e080["qLYxx"]);
  let _0x51202f = _0x430774?.[0] || null;
  if (!_0x51202f && _0x55bada?.["sender"]) _0x51202f = _0x55bada["sender"];
  if (!_0x51202f) return _0x36e080["ZsCst"](_0x61010f, _0x36e080["lMKIx"]);
  if (_0x36e080["Kyeqy"](_0x51202f, _0x47b8cb)) return _0x36e080["ZsCst"](_0x61010f, _0x36e080["ObBzv"]);
  const _0xceb8f6 = _0x36e080["YelFD"](jidToNum, _0x51202f),
    _0x48194a = _0x4548b7["join"]('\x20')["replace"](/@\d+/g, '')["trim"]() || _0x36e080["hBfsf"],
    _0xb38bb6 = _0x36e080["JVJMq"](getWarnCount, _0x3021d6, _0xceb8f6),
    _0x44a91d = _0x36e080["aPRcw"](_0xb38bb6, 1);
  _0x36e080["eWaXp"](setWarnCount, _0x3021d6, _0xceb8f6, _0x44a91d);
  if (_0x36e080["ICpYj"](_0x44a91d, MAX_WARNS)) {
    _0x36e080["nyQvj"](setWarnCount, _0x3021d6, _0xceb8f6, 0);
    try {
      await _0x9176c9["groupParticipantsUpdate"](_0x3021d6, [_0x51202f], _0x36e080["zvghw"]);
    } catch (_0x1e6822) {}
    return _0x36e080["ZsCst"](_0x61010f, {
      'text': _0x36e080["aPRcw"](_0x36e080["aPRcw"](_0x36e080["aPRcw"](_0x36e080["aPRcw"](_0x36e080["ckRgU"](_0x36e080["aPRcw"](_0x36e080["aPRcw"](_0x36e080["yquwH"], _0xceb8f6), _0x36e080["KPqWB"]), MAX_WARNS), _0x36e080["KBxuv"]), _0x36e080["aNCjC"]), _0x48194a), '_'),
      'mentions': [_0x51202f]
    });
  }
  await _0x36e080["YelFD"](_0x61010f, {
    'text': _0x36e080["yACpp"](_0x36e080["yDedU"](_0x36e080["ckRgU"](_0x36e080["CxcHe"](_0x36e080["dFvxL"](_0x36e080["yDedU"](_0x36e080["yACpp"](_0x36e080["aPRcw"](_0x36e080["yACpp"](_0x36e080["GErYU"](_0x36e080["GYoUX"], _0x44a91d), '/'), MAX_WARNS), _0x36e080["IiFwO"]), _0xceb8f6), '\x0a'), _0x36e080["aNCjC"]), _0x48194a), '_\x0a'), _0x36e080["Kyeqy"](_0x44a91d, _0x36e080["zAtUj"](MAX_WARNS, 1)) ? _0x36e080["kLABZ"] : ''),
    'mentions': [_0x51202f]
  });
};
