const activePranks = new Map();
module["exports"] = async _0x10bb56 => {
  const _0x4eee17 = {
      'ogOwS': function (_0x57a8bc, _0x337f6d) {
        return _0x57a8bc(_0x337f6d);
      },
      'lKeTZ': "\u274C Only sudo/owner can use this command!",
      'bmwqw': function (_0x11bcb6, _0x5e1020) {
        return _0x11bcb6 === _0x5e1020;
      },
      'SMbdK': "\uD83D\uDE0C No active pranks running right now.",
      'iZyoc': "paused",
      'Xdulw': function (_0x45ae49, _0x238fa3) {
        return _0x45ae49(_0x238fa3);
      }
    },
    {
      reply: _0x555153,
      sock: _0x4ddf28,
      isSudo: _0x28e89f
    } = _0x10bb56;
  if (!_0x28e89f) return _0x4eee17["ogOwS"](_0x555153, _0x4eee17["lKeTZ"]);
  if (_0x4eee17["bmwqw"](activePranks["size"], 0)) return _0x4eee17["ogOwS"](_0x555153, _0x4eee17["SMbdK"]);
  let _0x383630 = 0;
  for (const [_0xd884b3, _0x4edcf8] of activePranks["entries"]()) {
    _0x4eee17["ogOwS"](clearTimeout, _0x4edcf8["timeout"]);
    try {
      await _0x4ddf28["sendPresenceUpdate"](_0x4eee17["iZyoc"], _0xd884b3);
    } catch (_0x5a50ab) {}
    activePranks["delete"](_0xd884b3), _0x383630++;
  }
  await _0x4eee17["Xdulw"](_0x555153, "\u2705 Successfully stopped *0* active prank(s).");
};
