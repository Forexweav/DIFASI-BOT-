const {
  setMode,
  getStatus,
  VALID_MODES
} = require("../lib/anticallhelper");
module["exports"] = async _0x317e4f => {
  const _0x3525c8 = {
      'TIllL': function (_0xd73d1d, _0x4f4f44) {
        return _0xd73d1d(_0x4f4f44);
      },
      'QGGci': "\u274C *ACCESS DENIED*",
      'VTaps': function (_0x55eb2, _0x30effc) {
        return _0x55eb2 + _0x30effc;
      },
      'kqJQr': function (_0x188e91, _0x275a79) {
        return _0x188e91 + _0x275a79;
      },
      'dmPkO': "\uD83D\uDCF5 *ANTI-CALL MODE*\n\n",
      'EeEWf': "*Toggle:* on | off\n",
      'kKtFA': "*Filter:* all | whitelist | blacklist\n",
      'rIcsg': "*Action:* msg | decline | block",
      'CeHSX': function (_0x1ce4b4, _0x4ac61f) {
        return _0x1ce4b4(_0x4ac61f);
      },
      'nuxVJ': function (_0x594c28, _0x1f2f00) {
        return _0x594c28(_0x1f2f00);
      },
      'wgcEC': "\u274C Failed to save mode.",
      'jABdT': function (_0x3274f3) {
        return _0x3274f3();
      },
      'bRaba': function (_0x3dd9dc, _0x23a984) {
        return _0x3dd9dc === _0x23a984;
      },
      'IOFhq': "whitelist",
      'JgyRo': function (_0x2c0738, _0x4ff934) {
        return _0x2c0738 === _0x4ff934;
      },
      'hYBMX': "blacklist",
      'jGKdf': function (_0x1b7e68, _0x1bc43b) {
        return _0x1b7e68 + _0x1bc43b;
      },
      'lEJib': function (_0x3f0a5c, _0x278cf5) {
        return _0x3f0a5c(_0x278cf5);
      }
    },
    {
      reply: _0x428660,
      args: _0x3e3c81,
      isSudo: _0x305c5b
    } = _0x317e4f;
  if (!_0x305c5b) return _0x3525c8["TIllL"](_0x428660, _0x3525c8["QGGci"]);
  const _0x398ce3 = (_0x3e3c81[0] || '')["toLowerCase"]();
  if (!_0x398ce3) return _0x3525c8["TIllL"](_0x428660, _0x3525c8["VTaps"](_0x3525c8["kqJQr"](_0x3525c8["VTaps"](_0x3525c8["dmPkO"], _0x3525c8["EeEWf"]), _0x3525c8["kKtFA"]), _0x3525c8["rIcsg"]));
  if (!VALID_MODES["includes"](_0x398ce3)) return _0x3525c8["CeHSX"](_0x428660, "\u274C Invalid mode *" + _0x398ce3 + "*.\nValid: " + VALID_MODES["join"](',\x20'));
  const _0x30dad5 = _0x3525c8["nuxVJ"](setMode, _0x398ce3);
  if (!_0x30dad5) return _0x3525c8["TIllL"](_0x428660, _0x3525c8["wgcEC"]);
  const _0x5588ae = _0x3525c8["jABdT"](getStatus),
    _0x54a65e = _0x3525c8["bRaba"](_0x398ce3, _0x3525c8["IOFhq"]) ? _0x3525c8["kqJQr"]("\n\nWhitelist: *" + _0x5588ae["whitelistCount"] + "* number(s).", "\n_Add with_ *.anticall whitelist add 256...*") : _0x3525c8["JgyRo"](_0x398ce3, _0x3525c8["hYBMX"]) ? _0x3525c8["VTaps"](_0x3525c8["jGKdf"]("\n\nBlacklist: *" + _0x5588ae["blacklistCount"] + "* number(s).", "\n_Action for these:_ *" + _0x5588ae["blacklistAction"] + '*'), "\n_Add with_ *.anticall blacklist add 256...*") : '';
  return _0x3525c8["lEJib"](_0x428660, "\u2705 Anti-call mode \u2192 *" + _0x5588ae["mode"]["toUpperCase"]() + '*' + _0x54a65e);
};
