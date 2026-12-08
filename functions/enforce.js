'use strict';

const STATE_WORDS = new Set(['on', "off", "enable", "enabled", "disable", "disabled", "true", "false", "yes", 'no']),
  ACTION_WORDS = new Set(["warn", "delete", "del", "kick", "remove", 'rm']),
  STATE_ALIAS = {
    'enable': 'on',
    'enabled': 'on',
    'true': 'on',
    'yes': 'on',
    'disable': "off",
    'disabled': "off",
    'false': "off",
    'no': "off"
  },
  ACTION_ALIAS = {
    'del': "delete",
    'rm': "remove"
  };
function parseEnforcerArgs(_0x39cef7, _0x32290a, _0x1ce426) {
  const _0x435da4 = {
      'EBPOu': function (_0x599766, _0x127d89) {
        return _0x599766 || _0x127d89;
      },
      'bbNnK': function (_0x617568, _0xbd3008) {
        return _0x617568(_0xbd3008);
      },
      'KOUeN': function (_0x38c3d9, _0x1a75ce) {
        return _0x38c3d9 || _0x1a75ce;
      },
      'qpWxm': function (_0x3c1a74, _0x4a62de) {
        return _0x3c1a74 + _0x4a62de;
      },
      'LpwhV': "Action",
      'MURaX': "warn",
      'flFqQ': "\u274C No option provided.",
      'oruri': function (_0x3cb4f1, _0x274082) {
        return _0x3cb4f1(_0x274082);
      },
      'VLgfc': function (_0x5d65a6, _0x3c3ce6) {
        return _0x5d65a6 === _0x3c3ce6;
      },
      'EpQfo': "help",
      'JXUGG': function (_0x2fe8da, _0x496c16) {
        return _0x2fe8da === _0x496c16;
      },
      'hXeKP': "status",
      'fJAgr': "\uD83D\uDCD6 *Available options:*",
      'wFvhg': function (_0x370eb4, _0xc5bd73) {
        return _0x370eb4(_0xc5bd73);
      },
      'ZPQmu': function (_0x4a9877, _0x19975c) {
        return _0x4a9877 + _0x19975c;
      },
      'CKCur': function (_0x446844, _0x55e7ec) {
        return _0x446844 + _0x55e7ec;
      },
      'eOBKy': "\u274C Unknown option",
      'SGCGO': function (_0x133af7, _0x5e3530) {
        return _0x133af7 > _0x5e3530;
      },
      'tGnUk': ": *",
      'dfjkf': function (_0x377548, _0x40f1fc) {
        return _0x377548 && _0x40f1fc;
      },
      'WPQBL': function (_0x48a79a, _0x23a798) {
        return _0x48a79a && _0x23a798;
      },
      'DUhtA': function (_0x371382, _0xfc8ddf) {
        return _0x371382 === _0xfc8ddf;
      },
      'TablQ': function (_0x5a880c, _0x223499) {
        return _0x5a880c && _0x223499;
      },
      'Punam': function (_0x1c61b2, _0x445d88) {
        return _0x1c61b2 === _0x445d88;
      },
      'LAlcT': "\u274C Invalid usage."
    },
    _0x313ae3 = Array["isArray"](_0x39cef7) ? _0x39cef7 : [],
    _0xaa6384 = _0x435da4["EBPOu"](_0x32290a, {}),
    _0x4339c5 = _0x435da4["bbNnK"](String, _0x435da4["KOUeN"](_0x1ce426, '')),
    _0x24d639 = _0xaa6384[_0x435da4["qpWxm"](_0x4339c5, _0x435da4["LpwhV"])] || _0x435da4["MURaX"];
  if (!_0x313ae3["length"]) return {
    'error': !![],
    'replyText': _0x435da4["flFqQ"]
  };
  const _0x36ec03 = _0x435da4["oruri"](String, _0x313ae3[0])["toLowerCase"]();
  if (_0x435da4["VLgfc"](_0x36ec03, _0x435da4["EpQfo"]) || _0x435da4["JXUGG"](_0x36ec03, _0x435da4["hXeKP"])) return {
    'error': !![],
    'replyText': _0x435da4["fJAgr"]
  };
  let _0x6d7945 = null,
    _0x438238 = null;
  const _0x5748ee = [];
  for (const _0x461c92 of _0x313ae3) {
    const _0x103826 = _0x435da4["wFvhg"](String, _0x461c92)["toLowerCase"]();
    if (STATE_WORDS["has"](_0x103826)) {
      _0x6d7945 = STATE_ALIAS[_0x103826] || _0x103826;
      continue;
    }
    if (ACTION_WORDS["has"](_0x103826)) {
      _0x438238 = ACTION_ALIAS[_0x103826] || _0x103826;
      continue;
    }
    _0x5748ee["push"](_0x461c92);
  }
  if (_0x5748ee["length"]) return {
    'error': !![],
    'replyText': _0x435da4["ZPQmu"](_0x435da4["qpWxm"](_0x435da4["qpWxm"](_0x435da4["CKCur"](_0x435da4["eOBKy"], _0x435da4["SGCGO"](_0x5748ee["length"], 1) ? 's' : ''), _0x435da4["tGnUk"]), _0x5748ee["join"](',\x20')), '*')
  };
  if (_0x435da4["dfjkf"](_0x438238, !_0x6d7945)) return {
    'enabled': !![],
    'action': _0x438238
  };
  if (_0x435da4["WPQBL"](_0x6d7945, !_0x438238)) return {
    'enabled': _0x435da4["DUhtA"](_0x6d7945, 'on'),
    'action': _0x24d639
  };
  if (_0x435da4["TablQ"](_0x6d7945, _0x438238)) return {
    'enabled': _0x435da4["Punam"](_0x6d7945, 'on'),
    'action': _0x438238
  };
  return {
    'error': !![],
    'replyText': _0x435da4["LAlcT"]
  };
}
module["exports"] = {
  'parseEnforcerArgs': parseEnforcerArgs
};
