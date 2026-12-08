'use strict';

const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  {
    loadDb,
    saveDb,
    FORBIDDEN
  } = require("../lib/emojiCommand"),
  emojiBlob = require("../lib/emojiBlob.json"),
  validEmojis = new Set(emojiBlob),
  SKIN_TONES = ['🏻', '🏼', '🏽', '🏾', '🏿'],
  stripSkinTone = _0x1a76c1 => {
    let _0x5eb8a0 = _0x1a76c1;
    for (const _0x192fe0 of SKIN_TONES) {
      _0x5eb8a0 = _0x5eb8a0["split"](_0x192fe0)["join"]('');
    }
    return _0x5eb8a0;
  },
  COMMANDS_DIR = path["join"](__dirname, '..', "commands"),
  commandExists = _0x4d9f65 => {
    const _0x43556d = {
      'MRIwZ': function (_0x36208f, _0xd7f9cc) {
        return _0x36208f + _0xd7f9cc;
      },
      'AKXXe': ".js"
    };
    return fs["existsSync"](path["join"](COMMANDS_DIR, _0x43556d["MRIwZ"](_0x4d9f65, _0x43556d["AKXXe"])));
  };
module["exports"] = async _0x28d78b => {
  const _0x16c088 = {
      'tcupL': function (_0x2f6a90, _0x3eac57) {
        return _0x2f6a90(_0x3eac57);
      },
      'RkHio': "\u274C Only owner/sudo can use this command !",
      'oECxM': "set",
      'dqNjt': "del",
      'qlgyE': function (_0x1d83fe, _0x4a0e46) {
        return _0x1d83fe + _0x4a0e46;
      },
      'BHRub': function (_0x10b2d8, _0xa0bc48) {
        return _0x10b2d8 + _0xa0bc48;
      },
      'ePOwh': function (_0x13e870, _0x5e1d0c) {
        return _0x13e870 + _0x5e1d0c;
      },
      'NtPYK': "Usage: *.emojicmd <action>*\n\n",
      'tYfFT': "*Actions:*\n",
      'zdtCQ': "\u2022 `set <emoji> <command>` \u2014 Map emoji to command\n",
      'NQCMl': "\u2022 `del <emoji>`           \u2014 Remove mapping\n\n",
      'aTLJa': "Example: `.emojicmd set \uD83D\uDE02 tag`",
      'qfUDN': function (_0x17a323) {
        return _0x17a323();
      },
      'oEBXm': function (_0x138345, _0x1a7532) {
        return _0x138345 === _0x1a7532;
      },
      'nOUZW': function (_0x4854ef, _0x4fb052) {
        return _0x4854ef || _0x4fb052;
      },
      'IGnWG': function (_0x2dae17, _0x1373e2) {
        return _0x2dae17(_0x1373e2);
      },
      'Pwncs': "\u274C Usage: `.emojicmd set <emoji> <command>`",
      'Vvlcx': function (_0x169691, _0x1e7229) {
        return _0x169691(_0x1e7229);
      },
      'IsWwW': function (_0x2ed806, _0x406063) {
        return _0x2ed806 + _0x406063;
      },
      'xseeW': "\u274C Rejected!\n\n",
      'wOxEU': "Only *one emoji* is allowed.\n",
      'kPmJW': "No words, numbers, abbreviations, or symbols.\n\n",
      'ZDNPs': function (_0x584f01, _0x18a572) {
        return _0x584f01 + _0x18a572;
      },
      'fOuER': function (_0x2092b4, _0x3d9840) {
        return _0x2092b4(_0x3d9840);
      },
      'NSsfK': function (_0x2998fe, _0x558155) {
        return _0x2998fe(_0x558155);
      },
      'LetrN': function (_0x590ed2, _0x5d034e) {
        return _0x590ed2 + _0x5d034e;
      },
      'WsSWG': function (_0x14aae8, _0x5c5bb4) {
        return _0x14aae8 + _0x5c5bb4;
      },
      'chmNr': "\u274C Cannot map to setter commands!",
      'aOGKl': function (_0x3cf630, _0xb30216) {
        return _0x3cf630(_0xb30216);
      },
      'FuUSs': function (_0x353ce3, _0x6816a5) {
        return _0x353ce3(_0x6816a5);
      },
      'axpbQ': "0|1|2|4|3",
      'FwwQB': function (_0x3acfb9, _0x59246a) {
        return _0x3acfb9(_0x59246a);
      },
      'unrxK': "\u274C Usage: `.emojicmd del <emoji>`",
      'IEaVS': function (_0x430893, _0x418ea6) {
        return _0x430893(_0x418ea6);
      },
      'BUcPB': function (_0x1931dd, _0x25cc87) {
        return _0x1931dd(_0x25cc87);
      }
    },
    {
      reply: _0x1604a6,
      isSudo: _0x38d03e,
      args: _0x412fd0
    } = _0x28d78b;
  if (!_0x38d03e) return _0x16c088["tcupL"](_0x1604a6, _0x16c088["RkHio"]);
  const _0x2d1bf4 = (_0x412fd0[0] || '')["toLowerCase"](),
    _0x52544e = _0x412fd0[1],
    _0x359eda = _0x412fd0[2];
  if (!_0x2d1bf4 || ![_0x16c088["oECxM"], _0x16c088["dqNjt"]]["includes"](_0x2d1bf4)) return _0x16c088["tcupL"](_0x1604a6, _0x16c088["qlgyE"](_0x16c088["BHRub"](_0x16c088["ePOwh"](_0x16c088["qlgyE"](_0x16c088["NtPYK"], _0x16c088["tYfFT"]), _0x16c088["zdtCQ"]), _0x16c088["NQCMl"]), _0x16c088["aTLJa"]));
  const _0x35fa93 = _0x16c088["qfUDN"](loadDb);
  if (_0x16c088["oEBXm"](_0x2d1bf4, _0x16c088["oECxM"])) {
    if (_0x16c088["nOUZW"](!_0x52544e, !_0x359eda)) return _0x16c088["IGnWG"](_0x1604a6, _0x16c088["Pwncs"]);
    const _0x3c0d83 = _0x359eda["toLowerCase"](),
      _0x4dfc5f = _0x16c088["Vvlcx"](stripSkinTone, _0x52544e);
    if (!validEmojis["has"](_0x52544e) && !validEmojis["has"](_0x4dfc5f)) return _0x16c088["IGnWG"](_0x1604a6, _0x16c088["qlgyE"](_0x16c088["IsWwW"](_0x16c088["BHRub"](_0x16c088["xseeW"], _0x16c088["wOxEU"]), _0x16c088["kPmJW"]), _0x16c088["aTLJa"]));
    const _0x261d72 = config["prefix"] || '.';
    if (_0x16c088["oEBXm"](_0x52544e, _0x261d72)) return _0x16c088["IGnWG"](_0x1604a6, _0x16c088["ZDNPs"](_0x16c088["qlgyE"]("\u274C Collision detected!\n", _0x52544e + " is currently the bot prefix.\n"), "Change prefix first: .setprefix <new>"));
    if (_0x35fa93[_0x52544e]) return _0x16c088["fOuER"](_0x1604a6, _0x16c088["BHRub"](_0x16c088["qlgyE"]("\u274C Emoji is Already mapped!\n\n", _0x52544e + " \u2192 *" + _0x35fa93[_0x52544e] + "*\n\n"), "Remove it first: .emojicmd del " + _0x52544e));
    const _0x1135ab = Object["keys"](_0x35fa93)["find"](_0xa74dba => _0x35fa93[_0xa74dba] === _0x3c0d83);
    if (_0x1135ab) return _0x16c088["NSsfK"](_0x1604a6, _0x16c088["LetrN"](_0x16c088["WsSWG"]("\u274C Command already taken!\n\n", '*' + _0x3c0d83 + "* is already mapped to " + _0x1135ab + '\x0a\x0a'), "One command = one emoji. No duplicates."));
    if (FORBIDDEN["includes"](_0x3c0d83)) return _0x16c088["tcupL"](_0x1604a6, _0x16c088["chmNr"]);
    if (!_0x16c088["aOGKl"](commandExists, _0x3c0d83)) return _0x16c088["fOuER"](_0x1604a6, "\u274C Command *" + _0x3c0d83 + "* does not exist in the system!");
    return _0x35fa93[_0x52544e] = _0x3c0d83, _0x16c088["FuUSs"](saveDb, _0x35fa93), _0x16c088["FuUSs"](_0x1604a6, '✅\x20' + _0x52544e + " now works as \u2192 *" + _0x3c0d83 + '*');
  }
  if (_0x16c088["oEBXm"](_0x2d1bf4, _0x16c088["dqNjt"])) {
    const _0x1bfa34 = _0x16c088["axpbQ"]["split"]('|');
    let _0x180432 = 0;
    while (!![]) {
      switch (_0x1bfa34[_0x180432++]) {
        case '0':
          if (!_0x52544e) return _0x16c088["FwwQB"](_0x1604a6, _0x16c088["unrxK"]);
          continue;
        case '1':
          if (!_0x35fa93[_0x52544e]) return _0x16c088["IEaVS"](_0x1604a6, '❌\x20' + _0x52544e + " is not mapped!");
          continue;
        case '2':
          delete _0x35fa93[_0x52544e];
          continue;
        case '3':
          return _0x16c088["tcupL"](_0x1604a6, "\u2705 EmojiCmd Removed " + _0x52544e);
        case '4':
          _0x16c088["BUcPB"](saveDb, _0x35fa93);
          continue;
      }
      break;
    }
  }
};
