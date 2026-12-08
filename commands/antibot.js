'use strict';

const {
  isBotAdmin,
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module["exports"] = async _0x32816c => {
  const _0x52bc2e = {
      'IUHeg': function (_0xfd9057, _0x5b9699) {
        return _0xfd9057(_0x5b9699);
      },
      'dDAho': "\u274C This command can only be used in groups!",
      'mGUlg': "\u274C Only sudo/owner can use this command!",
      'WwqUD': function (_0x4c2172, _0x2d726d, _0x589cee) {
        return _0x4c2172(_0x2d726d, _0x589cee);
      },
      'exjae': function (_0x54bb54, _0x57ff6b) {
        return _0x54bb54 + _0x57ff6b;
      },
      'PvoLO': function (_0x29ca07, _0x20f9d9) {
        return _0x29ca07 + _0x20f9d9;
      },
      'EekOa': "\uD83D\uDEE1\uFE0F *ANTI BOT*\n",
      'orwaU': "\u274C *I need to be an admin first!*\n",
      'SRpmv': "_Make me an admin before enabling_\n",
      'pnwnR': "warn",
      'PTbNH': "delete",
      'jzwrc': "kick",
      'mfUrk': "remove",
      'KELmN': "off",
      'wmTEW': function (_0x576c93, _0x21a904) {
        return _0x576c93(_0x21a904);
      },
      'Aphkt': function (_0x569a30, _0x4f28b6) {
        return _0x569a30 + _0x4f28b6;
      },
      'xXfrk': function (_0x26162b, _0x2607f) {
        return _0x26162b + _0x2607f;
      },
      'ZWUwN': function (_0x2604bc, _0x19fe1c) {
        return _0x2604bc + _0x19fe1c;
      },
      'pzWla': function (_0x275d69, _0x17a2f3) {
        return _0x275d69 + _0x17a2f3;
      },
      'QOykI': function (_0x181a22, _0x1b32db) {
        return _0x181a22 + _0x1b32db;
      },
      'Wfhoh': function (_0x352679, _0x170e83) {
        return _0x352679 + _0x170e83;
      },
      'EXRQg': function (_0x25a851, _0x59f0eb) {
        return _0x25a851 + _0x59f0eb;
      },
      'XePHP': function (_0x44395d, _0x42377f) {
        return _0x44395d + _0x42377f;
      },
      'dTjDE': function (_0x310b69, _0x57aecd) {
        return _0x310b69 + _0x57aecd;
      },
      'rGpQn': "\u274C Usage: *.antibot <action> on/off*\n",
      'LuZpe': "*Actions:*\n",
      'EoyzJ': "\u2022 warn   \u2014 Warn (3 = kick)\n",
      'fscPI': "\u2022 delete \u2014 Silent delete only\n",
      'yhoPQ': "\u2022 remove \u2014 Delete + message + kick\n",
      'iUfTk': "\u2022 kick   \u2014 Silent kick only\n",
      'VkBwK': "\uD83D\uDCCD *Current:* ",
      'pcAwR': "ON \u2705",
      'VvTiB': "OFF \u274C",
      'cHTij': "\u2699\uFE0F *Action:* ",
      'Xftis': "_Example: .antibot warn on_\n",
      'Jmkzg': function (_0x58226e, _0x3e0773) {
        return _0x58226e === _0x3e0773;
      },
      'ULGBf': function (_0x4909f3, _0x331a14) {
        return _0x4909f3(_0x331a14);
      },
      'ihcfG': function (_0x207dad, _0x5d0266) {
        return _0x207dad + _0x5d0266;
      },
      'uBlfR': function (_0x1431d3, _0x17dedc) {
        return _0x1431d3 + _0x17dedc;
      },
      'moLbH': function (_0x3eca87, _0x43f014) {
        return _0x3eca87 + _0x43f014;
      },
      'ubokN': function (_0x4d4d95, _0x107c69) {
        return _0x4d4d95 + _0x107c69;
      },
      'EXDCd': function (_0x23983a, _0x80aed4) {
        return _0x23983a + _0x80aed4;
      },
      'LkpcG': "\u2705 *ON* \u2014 Action: *",
      'byBOY': "_Bot\u2011like behaviour will be ",
      'fnOgx': function (_0x550d9d, _0x25506c) {
        return _0x550d9d === _0x25506c;
      },
      'WHrQZ': "warned (3 = kick)",
      'ltIvV': function (_0x66465f, _0x238d88) {
        return _0x66465f === _0x238d88;
      },
      'vCbPf': "silently deleted",
      'cJxKk': "silently kicked",
      'XhLUK': "deleted + user kicked",
      'lleaE': "\u274C *OFF* \u2014 Bot detection disabled\n"
    },
    {
      reply: _0x2fada3,
      jid: _0x1fc9fd,
      fromGroup: _0x5279e2,
      args: _0x28a3b7,
      isSudo: _0x21b7a7,
      sock: _0x424670
    } = _0x32816c;
  if (!_0x5279e2) return _0x52bc2e["IUHeg"](_0x2fada3, _0x52bc2e["dDAho"]);
  if (!_0x21b7a7) return _0x52bc2e["IUHeg"](_0x2fada3, _0x52bc2e["mGUlg"]);
  const _0x292d1f = await _0x52bc2e["WwqUD"](isBotAdmin, _0x424670, _0x1fc9fd);
  if (!_0x292d1f) return _0x52bc2e["IUHeg"](_0x2fada3, _0x52bc2e["exjae"](_0x52bc2e["PvoLO"](_0x52bc2e["EekOa"], _0x52bc2e["orwaU"]), _0x52bc2e["SRpmv"]));
  const _0x2f496d = _0x28a3b7[0]?.["toLowerCase"](),
    _0x3e4466 = _0x28a3b7[1]?.["toLowerCase"](),
    _0x1be019 = [_0x52bc2e["pnwnR"], _0x52bc2e["PTbNH"], _0x52bc2e["jzwrc"], _0x52bc2e["mfUrk"]],
    _0x5b64e9 = ['on', _0x52bc2e["KELmN"]];
  if (!_0x2f496d || !_0x1be019["includes"](_0x2f496d) || !_0x3e4466 || !_0x5b64e9["includes"](_0x3e4466)) {
    const _0x192086 = _0x52bc2e["IUHeg"](getGroupSettings, _0x1fc9fd);
    return _0x52bc2e["wmTEW"](_0x2fada3, _0x52bc2e["exjae"](_0x52bc2e["Aphkt"](_0x52bc2e["xXfrk"](_0x52bc2e["ZWUwN"](_0x52bc2e["xXfrk"](_0x52bc2e["xXfrk"](_0x52bc2e["pzWla"](_0x52bc2e["QOykI"](_0x52bc2e["Wfhoh"](_0x52bc2e["exjae"](_0x52bc2e["EXRQg"](_0x52bc2e["XePHP"](_0x52bc2e["dTjDE"](_0x52bc2e["EekOa"], _0x52bc2e["rGpQn"]), _0x52bc2e["LuZpe"]), _0x52bc2e["EoyzJ"]), _0x52bc2e["fscPI"]), _0x52bc2e["yhoPQ"]), _0x52bc2e["iUfTk"]), _0x52bc2e["VkBwK"]), _0x192086["antibot"] ? _0x52bc2e["pcAwR"] : _0x52bc2e["VvTiB"]), '\x0a'), _0x52bc2e["cHTij"]), _0x192086["antibotAction"] || _0x52bc2e["pnwnR"]), '\x0a'), _0x52bc2e["Xftis"]));
  }
  _0x52bc2e["WwqUD"](saveGroupSettings, _0x1fc9fd, {
    'antibot': _0x52bc2e["Jmkzg"](_0x3e4466, 'on'),
    'antibotAction': _0x2f496d
  }), await _0x52bc2e["ULGBf"](_0x2fada3, _0x52bc2e["EXRQg"](_0x52bc2e["EekOa"], _0x52bc2e["Jmkzg"](_0x3e4466, 'on') ? _0x52bc2e["ihcfG"](_0x52bc2e["uBlfR"](_0x52bc2e["moLbH"](_0x52bc2e["ubokN"](_0x52bc2e["EXDCd"](_0x52bc2e["LkpcG"], _0x2f496d["toUpperCase"]()), '*\x0a'), _0x52bc2e["byBOY"]), _0x52bc2e["fnOgx"](_0x2f496d, _0x52bc2e["pnwnR"]) ? _0x52bc2e["WHrQZ"] : _0x52bc2e["ltIvV"](_0x2f496d, _0x52bc2e["PTbNH"]) ? _0x52bc2e["vCbPf"] : _0x52bc2e["Jmkzg"](_0x2f496d, _0x52bc2e["jzwrc"]) ? _0x52bc2e["cJxKk"] : _0x52bc2e["XhLUK"]), '_\x0a') : _0x52bc2e["lleaE"]));
};
