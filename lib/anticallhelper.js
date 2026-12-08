const botConfig = require("../config"),
  {
    resolveLid
  } = require("./resolveTarget"),
  DEFAULT_CONFIG = {
    'anticall': {
      'enabled': ![],
      'filter': "all",
      'action': "msg",
      'blacklistAction': "msg",
      'message': "\u274C *Sorry, I don't accept calls.*\n_Please send a message instead._",
      'blacklistMessage': '',
      'customMessageTemplate': "Hey \uD83D\uDC4B\uD83C\uDFFE {callertag}, {me} is away. Your {calltype} call has been declined.",
      'useCustomMessage': ![],
      'notifyOwner': !![],
      'whitelist': [],
      'blacklist': []
    }
  },
  VALID_FILTERS = ["all", "whitelist", "blacklist"],
  VALID_ACTIONS = ["msg", "decline", "block"],
  VALID_MODES = ["off", 'on', "all", "whitelist", "blacklist", "msg", "decline", "block"],
  safeJid = _0x3b971d => {
    const _0x609d03 = {
      'HqfxM': function (_0x5b8849, _0x560903) {
        return _0x5b8849 === _0x560903;
      },
      'LBkUs': "string",
      'wHZkv': function (_0x5cabca, _0x2267ed) {
        return _0x5cabca(_0x2267ed);
      }
    };
    if (!_0x3b971d) return '';
    if (_0x609d03["HqfxM"](typeof _0x3b971d, _0x609d03["LBkUs"])) return _0x3b971d;
    return _0x3b971d['id'] || _0x3b971d["jid"] || _0x609d03["wHZkv"](String, _0x3b971d);
  },
  stripDevice = _0x1328a3 => _0x1328a3 ? _0x1328a3["replace"](/:[0-9]+@/, '@') : null,
  jidToNum = _0x3c81c3 => {
    const _0x2bb89e = {
      'mVQbl': function (_0x11fd2f, _0x6df454) {
        return _0x11fd2f(_0x6df454);
      }
    };
    if (!_0x3c81c3) return '';
    return _0x2bb89e["mVQbl"](safeJid, _0x3c81c3)["split"]('@')[0]["split"](':')[0]["replace"](/[^0-9]/g, '');
  },
  getAntiCallConfig = () => {
    const _0x2636f3 = {
      'azPjQ': function (_0x14967e, _0x46d8bb) {
        return _0x14967e !== _0x46d8bb;
      },
      'FHEuX': "object",
      'OsAVC': "all",
      'pwbXp': "msg"
    };
    let _0x39eca7 = botConfig["anticall"];
    !_0x39eca7 || _0x2636f3["azPjQ"](typeof _0x39eca7, _0x2636f3["FHEuX"]) ? _0x39eca7 = {
      ...DEFAULT_CONFIG["anticall"]
    } : _0x39eca7 = {
      ...DEFAULT_CONFIG["anticall"],
      ..._0x39eca7
    };
    if (!Array["isArray"](_0x39eca7["whitelist"])) _0x39eca7["whitelist"] = [];
    if (!Array["isArray"](_0x39eca7["blacklist"])) _0x39eca7["blacklist"] = [];
    if (!VALID_FILTERS["includes"](_0x39eca7["filter"])) _0x39eca7["filter"] = _0x2636f3["OsAVC"];
    if (!VALID_ACTIONS["includes"](_0x39eca7["action"])) _0x39eca7["action"] = _0x2636f3["pwbXp"];
    if (!VALID_ACTIONS["includes"](_0x39eca7["blacklistAction"])) _0x39eca7["blacklistAction"] = _0x2636f3["pwbXp"];
    return _0x39eca7;
  },
  saveAntiCallConfig = _0x42fb2d => {
    const _0x18bc42 = {
        'fDeeT': function (_0x43092b) {
          return _0x43092b();
        }
      },
      _0x38e805 = {
        ..._0x18bc42["fDeeT"](getAntiCallConfig),
        ..._0x42fb2d
      };
    return botConfig["anticall"] = _0x38e805, !![];
  },
  setFilter = _0x5bf973 => VALID_FILTERS["includes"](_0x5bf973) ? saveAntiCallConfig({
    'filter': _0x5bf973,
    'enabled': !![]
  }) : ![],
  setAction = _0x4180dd => VALID_ACTIONS["includes"](_0x4180dd) ? saveAntiCallConfig({
    'action': _0x4180dd,
    'enabled': !![]
  }) : ![],
  setBlacklistAction = _0x386f44 => VALID_ACTIONS["includes"](_0x386f44) ? saveAntiCallConfig({
    'blacklistAction': _0x386f44
  }) : ![],
  setMode = _0x35a23f => {
    const _0x1a6d6e = {
        'vkZhT': "8|3|4|1|5|7|2|0|6",
        'MXhNi': function (_0x1dddbb, _0x5052a7) {
          return _0x1dddbb === _0x5052a7;
        },
        'gCmfe': "block",
        'hLZZR': function (_0x5e55e9, _0x591de5) {
          return _0x5e55e9(_0x591de5);
        },
        'FuuIM': "all",
        'lLBdn': "whitelist",
        'jKyes': function (_0x2fbade, _0x4ed134) {
          return _0x2fbade === _0x4ed134;
        },
        'ERkKR': "decline",
        'nRZBc': function (_0x20e976, _0x1fae75) {
          return _0x20e976(_0x1fae75);
        },
        'PybXU': function (_0x30942c, _0xe03e3b) {
          return _0x30942c === _0xe03e3b;
        },
        'dCzRK': function (_0x4d20e0, _0x2eeeee) {
          return _0x4d20e0(_0x2eeeee);
        },
        'REhof': function (_0x1e0e1e, _0x46bd80) {
          return _0x1e0e1e(_0x46bd80);
        },
        'kNIuk': function (_0x3f2fb5, _0x46a687) {
          return _0x3f2fb5 === _0x46a687;
        },
        'QhniT': "blacklist",
        'olQON': "msg",
        'xAqKw': function (_0x2edea6, _0xd539f5) {
          return _0x2edea6(_0xd539f5);
        },
        'mLSZu': "off"
      },
      _0x28e62c = _0x1a6d6e["vkZhT"]["split"]('|');
    let _0x418844 = 0;
    while (!![]) {
      switch (_0x28e62c[_0x418844++]) {
        case '0':
          if (_0x1a6d6e["MXhNi"](_0x35a23f, _0x1a6d6e["gCmfe"])) return _0x1a6d6e["hLZZR"](saveAntiCallConfig, {
            'enabled': !![],
            'filter': _0x1a6d6e["FuuIM"],
            'action': _0x1a6d6e["gCmfe"]
          });
          continue;
        case '1':
          if (_0x1a6d6e["MXhNi"](_0x35a23f, _0x1a6d6e["lLBdn"])) return _0x1a6d6e["hLZZR"](saveAntiCallConfig, {
            'enabled': !![],
            'filter': _0x1a6d6e["lLBdn"]
          });
          continue;
        case '2':
          if (_0x1a6d6e["jKyes"](_0x35a23f, _0x1a6d6e["ERkKR"])) return _0x1a6d6e["nRZBc"](saveAntiCallConfig, {
            'enabled': !![],
            'filter': _0x1a6d6e["FuuIM"],
            'action': _0x1a6d6e["ERkKR"]
          });
          continue;
        case '3':
          if (_0x1a6d6e["PybXU"](_0x35a23f, 'on')) return _0x1a6d6e["dCzRK"](saveAntiCallConfig, {
            'enabled': !![]
          });
          continue;
        case '4':
          if (_0x1a6d6e["PybXU"](_0x35a23f, _0x1a6d6e["FuuIM"])) return _0x1a6d6e["REhof"](saveAntiCallConfig, {
            'enabled': !![],
            'filter': _0x1a6d6e["FuuIM"]
          });
          continue;
        case '5':
          if (_0x1a6d6e["kNIuk"](_0x35a23f, _0x1a6d6e["QhniT"])) return _0x1a6d6e["REhof"](saveAntiCallConfig, {
            'enabled': !![],
            'filter': _0x1a6d6e["QhniT"]
          });
          continue;
        case '6':
          return ![];
        case '7':
          if (_0x1a6d6e["kNIuk"](_0x35a23f, _0x1a6d6e["olQON"])) return _0x1a6d6e["xAqKw"](saveAntiCallConfig, {
            'enabled': !![],
            'filter': _0x1a6d6e["FuuIM"],
            'action': _0x1a6d6e["olQON"]
          });
          continue;
        case '8':
          if (_0x1a6d6e["MXhNi"](_0x35a23f, _0x1a6d6e["mLSZu"])) return _0x1a6d6e["dCzRK"](saveAntiCallConfig, {
            'enabled': ![]
          });
          continue;
      }
      break;
    }
  },
  getMode = () => {
    const _0x35834f = {
        'qIsSY': function (_0x2f0f38) {
          return _0x2f0f38();
        },
        'grYxa': "off"
      },
      _0x15ea63 = _0x35834f["qIsSY"](getAntiCallConfig);
    if (!_0x15ea63["enabled"]) return _0x35834f["grYxa"];
    return _0x15ea63["filter"] + '/' + _0x15ea63["action"];
  },
  isEnabled = () => getAntiCallConfig()["enabled"] === !![],
  setCustomMessage = _0x3bc078 => saveAntiCallConfig({
    'customMessageTemplate': _0x3bc078,
    'useCustomMessage': !![]
  }),
  resetMessage = () => saveAntiCallConfig({
    'message': DEFAULT_CONFIG["anticall"]["message"],
    'blacklistMessage': '',
    'customMessageTemplate': DEFAULT_CONFIG["anticall"]["customMessageTemplate"],
    'useCustomMessage': ![]
  }),
  getMessage = () => {
    const _0x1848f9 = {
        'JdIVW': function (_0x54d63f) {
          return _0x54d63f();
        }
      },
      _0x5d37ba = _0x1848f9["JdIVW"](getAntiCallConfig);
    return _0x5d37ba["useCustomMessage"] ? _0x5d37ba["customMessageTemplate"] : _0x5d37ba["message"];
  },
  setBlacklistMessage = _0x3d1683 => saveAntiCallConfig({
    'blacklistMessage': _0x3d1683
  }),
  getBlacklistMessage = () => {
    const _0x23787c = {
        'WdlyF': function (_0xd0b45a) {
          return _0xd0b45a();
        },
        'oaVCF': function (_0x677d48) {
          return _0x677d48();
        }
      },
      _0x351454 = _0x23787c["WdlyF"](getAntiCallConfig);
    return _0x351454["blacklistMessage"] && _0x351454["blacklistMessage"]["trim"]() ? _0x351454["blacklistMessage"] : _0x23787c["oaVCF"](getMessage);
  },
  DEFAULT_VARS = {
    'caller': "@user",
    'callertag': "@user",
    'calltype': "voice",
    'time': "12:00:00",
    'date': "01/01/2026",
    'me': "Owner",
    'mytag': "@owner",
    'botname': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16"
  },
  formatMessage = (_0x4582e9, _0x24b8ee = {}) => {
    const _0xbf4a4e = {
      ...DEFAULT_VARS,
      ..._0x24b8ee
    };
    let _0x343dfa = _0x4582e9;
    for (const [_0x40dc7d, _0x418f76] of Object["entries"](_0xbf4a4e)) {
      _0x343dfa = _0x343dfa["replace"](new RegExp('\x5c{' + _0x40dc7d + '\x5c}', 'gi'), () => _0x418f76 || '');
    }
    return _0x343dfa;
  },
  makeEntry = ({
    num: _0x171dd8,
    lid: _0xab1ba,
    display: _0x5e97c4
  }) => ({
    'num': _0x171dd8 || null,
    'lid': _0xab1ba || null,
    'display': _0x5e97c4 || _0x171dd8 || _0xab1ba || null
  }),
  entriesMatch = (_0x4d4585, _0xb05863) => {
    const _0x5a7d25 = {
      'VMdkk': function (_0x587821, _0x2533e9) {
        return _0x587821 === _0x2533e9;
      },
      'WLSah': function (_0x503b9c, _0x268afa) {
        return _0x503b9c === _0x268afa;
      }
    };
    if (_0x4d4585["lid"] && _0xb05863["lid"] && _0x5a7d25["VMdkk"](_0x4d4585["lid"], _0xb05863["lid"])) return !![];
    if (_0x4d4585["num"] && _0xb05863["phone"] && _0x5a7d25["WLSah"](_0x4d4585["num"], _0xb05863["phone"])) return !![];
    return ![];
  },
  resolveIncoming = async (_0x318220, _0x58c56f) => {
    const _0x5116a9 = {
        'wANyP': function (_0x46c814, _0x2977cd) {
          return _0x46c814(_0x2977cd);
        },
        'YXzKX': "@lid",
        'VMmUB': function (_0x26bcb4, _0x4b1c01) {
          return _0x26bcb4(_0x4b1c01);
        },
        'tEQHD': function (_0x553bb2, _0x1b2d01, _0x66234f) {
          return _0x553bb2(_0x1b2d01, _0x66234f);
        }
      },
      _0x1c1ceb = _0x5116a9["wANyP"](stripDevice, _0x58c56f);
    if (!_0x1c1ceb) return {
      'lid': null,
      'phone': null
    };
    const _0x16822b = _0x1c1ceb["endsWith"](_0x5116a9["YXzKX"]),
      _0x2866aa = _0x5116a9["VMmUB"](jidToNum, _0x1c1ceb);
    let _0x28c142 = null,
      _0x4b00c3 = null;
    if (_0x16822b) {
      _0x28c142 = _0x2866aa;
      try {
        const _0x24dea6 = await _0x5116a9["tEQHD"](resolveLid, _0x318220, _0x1c1ceb);
        if (_0x24dea6) _0x4b00c3 = _0x5116a9["wANyP"](jidToNum, _0x24dea6);
      } catch (_0x5b3c9a) {}
    } else {
      _0x4b00c3 = _0x2866aa;
      try {
        if (_0x318220["signalRepository"]?.["lidMapping"]?.["getLIDForPN"]) {
          const _0x24816f = await _0x318220["signalRepository"]["lidMapping"]["getLIDForPN"](_0x1c1ceb);
          if (_0x24816f) _0x28c142 = _0x5116a9["VMmUB"](jidToNum, _0x24816f);
        }
      } catch (_0x30fb3c) {}
    }
    return {
      'lid': _0x28c142,
      'phone': _0x4b00c3
    };
  },
  getWhitelist = () => getAntiCallConfig()["whitelist"]["slice"](),
  addToWhitelist = _0x537945 => {
    const _0x377a0e = {
      'tvwil': "Invalid entry",
      'LsHPR': function (_0x1172f7) {
        return _0x1172f7();
      },
      'UJjqW': "Already whitelisted",
      'ZIRnJ': function (_0x6554d7, _0x420cd8) {
        return _0x6554d7(_0x420cd8);
      },
      'nJNFi': function (_0x133968, _0x4bb0bb) {
        return _0x133968(_0x4bb0bb);
      },
      'zIPTm': "Write failed"
    };
    if (!_0x537945 || !_0x537945["num"] && !_0x537945["lid"]) return {
      'ok': ![],
      'error': _0x377a0e["tvwil"]
    };
    const _0x3eb7d3 = _0x377a0e["LsHPR"](getAntiCallConfig),
      _0x44d3a9 = _0x3eb7d3["whitelist"]["slice"]();
    if (_0x44d3a9["some"](_0x48d358 => _0x537945["lid"] && _0x48d358["lid"] === _0x537945["lid"] || _0x537945["num"] && _0x48d358["num"] === _0x537945["num"])) return {
      'ok': ![],
      'error': _0x377a0e["UJjqW"]
    };
    _0x44d3a9["push"](_0x377a0e["ZIRnJ"](makeEntry, _0x537945));
    const _0x374e5b = _0x3eb7d3["blacklist"]["filter"](_0x2cd04b => !(_0x537945["lid"] && _0x2cd04b["lid"] === _0x537945["lid"]) && !(_0x537945["num"] && _0x2cd04b["num"] === _0x537945["num"]));
    return _0x377a0e["nJNFi"](saveAntiCallConfig, {
      'whitelist': _0x44d3a9,
      'blacklist': _0x374e5b
    }) ? {
      'ok': !![],
      'entry': _0x377a0e["nJNFi"](makeEntry, _0x537945)
    } : {
      'ok': ![],
      'error': _0x377a0e["zIPTm"]
    };
  },
  removeFromWhitelist = _0xb87e88 => {
    const _0x210638 = {
        'CINoB': function (_0x46328d) {
          return _0x46328d();
        },
        'brSQk': function (_0x528a4d, _0x82ebdc) {
          return _0x528a4d === _0x82ebdc;
        },
        'Jjaxz': "Not in whitelist",
        'mbePm': function (_0x6051be, _0x34f8ad) {
          return _0x6051be(_0x34f8ad);
        },
        'HQrtx': "Write failed"
      },
      _0x4863f2 = _0x210638["CINoB"](getAntiCallConfig),
      _0x394adc = _0x4863f2["whitelist"]["length"],
      _0x2e5666 = _0x4863f2["whitelist"]["filter"](_0x2dfa6b => !(_0xb87e88["lid"] && _0x2dfa6b["lid"] === _0xb87e88["lid"] || _0xb87e88["num"] && _0x2dfa6b["num"] === _0xb87e88["num"]));
    if (_0x210638["brSQk"](_0x2e5666["length"], _0x394adc)) return {
      'ok': ![],
      'error': _0x210638["Jjaxz"]
    };
    return _0x210638["mbePm"](saveAntiCallConfig, {
      'whitelist': _0x2e5666
    }) ? {
      'ok': !![]
    } : {
      'ok': ![],
      'error': _0x210638["HQrtx"]
    };
  },
  clearWhitelist = () => saveAntiCallConfig({
    'whitelist': []
  }),
  getBlacklist = () => getAntiCallConfig()["blacklist"]["slice"](),
  addToBlacklist = _0x5c8471 => {
    const _0x3f1ce3 = {
      'oFkiK': "Invalid entry",
      'FgvUi': function (_0x39f48d) {
        return _0x39f48d();
      },
      'IFsJU': "Already blacklisted",
      'LtTTu': function (_0x442f56, _0x49f418) {
        return _0x442f56(_0x49f418);
      },
      'WQDJo': "Write failed"
    };
    if (!_0x5c8471 || !_0x5c8471["num"] && !_0x5c8471["lid"]) return {
      'ok': ![],
      'error': _0x3f1ce3["oFkiK"]
    };
    const _0x347ce6 = _0x3f1ce3["FgvUi"](getAntiCallConfig),
      _0x18181a = _0x347ce6["blacklist"]["slice"]();
    if (_0x18181a["some"](_0x15b0b5 => _0x5c8471["lid"] && _0x15b0b5["lid"] === _0x5c8471["lid"] || _0x5c8471["num"] && _0x15b0b5["num"] === _0x5c8471["num"])) return {
      'ok': ![],
      'error': _0x3f1ce3["IFsJU"]
    };
    _0x18181a["push"](_0x3f1ce3["LtTTu"](makeEntry, _0x5c8471));
    const _0x460b60 = _0x347ce6["whitelist"]["filter"](_0x48af66 => !(_0x5c8471["lid"] && _0x48af66["lid"] === _0x5c8471["lid"]) && !(_0x5c8471["num"] && _0x48af66["num"] === _0x5c8471["num"]));
    return _0x3f1ce3["LtTTu"](saveAntiCallConfig, {
      'blacklist': _0x18181a,
      'whitelist': _0x460b60
    }) ? {
      'ok': !![],
      'entry': _0x3f1ce3["LtTTu"](makeEntry, _0x5c8471)
    } : {
      'ok': ![],
      'error': _0x3f1ce3["WQDJo"]
    };
  },
  removeFromBlacklist = _0x3d0413 => {
    const _0x3dc54f = {
        'sqaLX': function (_0x460712) {
          return _0x460712();
        },
        'phXpn': function (_0x2805d9, _0x105e28) {
          return _0x2805d9 === _0x105e28;
        },
        'XldST': "Not in blacklist",
        'MHEOE': function (_0x4dbc11, _0x2dcf25) {
          return _0x4dbc11(_0x2dcf25);
        },
        'RsnFi': "Write failed"
      },
      _0x71b8ca = _0x3dc54f["sqaLX"](getAntiCallConfig),
      _0x13ec01 = _0x71b8ca["blacklist"]["length"],
      _0x332a5a = _0x71b8ca["blacklist"]["filter"](_0x2c4641 => !(_0x3d0413["lid"] && _0x2c4641["lid"] === _0x3d0413["lid"] || _0x3d0413["num"] && _0x2c4641["num"] === _0x3d0413["num"]));
    if (_0x3dc54f["phXpn"](_0x332a5a["length"], _0x13ec01)) return {
      'ok': ![],
      'error': _0x3dc54f["XldST"]
    };
    return _0x3dc54f["MHEOE"](saveAntiCallConfig, {
      'blacklist': _0x332a5a
    }) ? {
      'ok': !![]
    } : {
      'ok': ![],
      'error': _0x3dc54f["RsnFi"]
    };
  },
  clearBlacklist = () => saveAntiCallConfig({
    'blacklist': []
  });
function pickCallerTag(_0x21eb94) {
  if (_0x21eb94["lid"]) return {
    'num': _0x21eb94["lid"],
    'jid': _0x21eb94["lid"] + "@lid"
  };
  if (_0x21eb94["phone"]) return {
    'num': _0x21eb94["phone"],
    'jid': _0x21eb94["phone"] + "@s.whatsapp.net"
  };
  return null;
}
async function resolveOwnerIdentity(_0xabac3f, _0x1a0117) {
  const _0x4a6661 = {
    'XMrbS': "undefined",
    'OQSVi': function (_0x1789ab, _0x251411) {
      return _0x1789ab(_0x251411);
    },
    'ZPDCM': function (_0x286361, _0x1f9c15) {
      return _0x286361(_0x1f9c15);
    },
    'DxTav': "Owner",
    'pNniP': function (_0x3710ab, _0x5996ff) {
      return _0x3710ab(_0x5996ff);
    },
    'SSZmK': function (_0x413297, _0x4195ec) {
      return _0x413297(_0x4195ec);
    },
    'sBUkf': function (_0x3f06df, _0x2304a8) {
      return _0x3f06df && _0x2304a8;
    },
    'eTENw': function (_0x6b5508, _0x31c303) {
      return _0x6b5508(_0x31c303);
    }
  };
  let _0x428f0a = '';
  _0x1a0117 && !_0x1a0117["includes"](_0x4a6661["XMrbS"]) && (_0x428f0a = _0x4a6661["OQSVi"](jidToNum, _0x1a0117));
  if (!_0x428f0a) _0x428f0a = _0x4a6661["ZPDCM"](jidToNum, botConfig["ownerNumber"] || '');
  if (!_0x428f0a && _0xabac3f["user"]?.['id']) _0x428f0a = _0x4a6661["ZPDCM"](jidToNum, _0xabac3f["user"]['id']);
  let _0x3cd1f0 = botConfig["ownerName"] || _0xabac3f["user"]?.["name"] || _0xabac3f["user"]?.["notify"] || botConfig["botName"] || _0x4a6661["DxTav"],
    _0x24570b = null;
  if (botConfig["ownerLid"]) _0x24570b = _0x4a6661["pNniP"](jidToNum, botConfig["ownerLid"]);
  if (!_0x24570b && _0xabac3f["user"]?.["lid"]) _0x24570b = _0x4a6661["SSZmK"](jidToNum, _0xabac3f["user"]["lid"]);
  if (_0x4a6661["sBUkf"](!_0x24570b, _0x1a0117) && !_0x1a0117["includes"](_0x4a6661["XMrbS"])) try {
    if (_0xabac3f["signalRepository"]?.["lidMapping"]?.["getLIDForPN"]) {
      const _0x584c02 = await _0xabac3f["signalRepository"]["lidMapping"]["getLIDForPN"](_0x1a0117);
      if (_0x584c02) _0x24570b = _0x4a6661["eTENw"](jidToNum, _0x584c02);
    }
  } catch (_0x51104c) {}
  return {
    'ownerNum': _0x428f0a,
    'ownerLid': _0x24570b,
    'ownerName': _0x3cd1f0
  };
}
function buildOwnerTime(_0xbf3d68) {
  const _0x4bc7b9 = {
    'PXBhI': "Africa/Nairobi",
    'wOCpH': function (_0x386633, _0x2879b0) {
      return _0x386633(_0x2879b0);
    },
    'lZbzq': "./timeZonesManager",
    'qHhBN': "en-GB",
    'EJsuY': "2-digit",
    'ajAgs': "numeric",
    'DmujL': "hour",
    'yeJEA': "minute",
    'AsiSk': "second",
    'pHAak': "day",
    'CjLTF': "month",
    'veGmq': function (_0x45d874, _0xa75c7) {
      return _0x45d874(_0xa75c7);
    },
    'QXjZD': "year",
    'plOrx': function (_0x405396, _0x2a2813) {
      return _0x405396(_0x2a2813);
    }
  };
  let _0x31d47c = _0x4bc7b9["PXBhI"];
  try {
    const _0x510ab0 = _0x4bc7b9["wOCpH"](require, _0x4bc7b9["lZbzq"]);
    _0x31d47c = _0x510ab0["getTzOrDefault"](_0xbf3d68);
  } catch (_0x3ca778) {}
  const _0x5cf6de = new Date();
  try {
    const _0x23eea9 = new Intl["DateTimeFormat"](_0x4bc7b9["qHhBN"], {
        'timeZone': _0x31d47c,
        'day': _0x4bc7b9["EJsuY"],
        'month': _0x4bc7b9["EJsuY"],
        'year': _0x4bc7b9["ajAgs"],
        'hour': _0x4bc7b9["EJsuY"],
        'minute': _0x4bc7b9["EJsuY"],
        'second': _0x4bc7b9["EJsuY"],
        'hour12': ![]
      })["formatToParts"](_0x5cf6de),
      _0x9ff07b = _0x199e3c => (_0x23eea9["find"](_0x2779e4 => _0x2779e4["type"] === _0x199e3c) || {})["value"] || '00';
    return {
      'time': _0x4bc7b9["wOCpH"](_0x9ff07b, _0x4bc7b9["DmujL"]) + ':' + _0x4bc7b9["wOCpH"](_0x9ff07b, _0x4bc7b9["yeJEA"]) + ':' + _0x4bc7b9["wOCpH"](_0x9ff07b, _0x4bc7b9["AsiSk"]),
      'date': _0x4bc7b9["wOCpH"](_0x9ff07b, _0x4bc7b9["pHAak"]) + '/' + _0x4bc7b9["wOCpH"](_0x9ff07b, _0x4bc7b9["CjLTF"]) + '/' + _0x4bc7b9["veGmq"](_0x9ff07b, _0x4bc7b9["QXjZD"]),
      'full': _0x4bc7b9["wOCpH"](_0x9ff07b, _0x4bc7b9["pHAak"]) + '/' + _0x4bc7b9["veGmq"](_0x9ff07b, _0x4bc7b9["CjLTF"]) + '/' + _0x4bc7b9["plOrx"](_0x9ff07b, _0x4bc7b9["QXjZD"]) + '\x20' + _0x4bc7b9["wOCpH"](_0x9ff07b, _0x4bc7b9["DmujL"]) + ':' + _0x4bc7b9["veGmq"](_0x9ff07b, _0x4bc7b9["yeJEA"]) + ':' + _0x4bc7b9["veGmq"](_0x9ff07b, _0x4bc7b9["AsiSk"]),
      'tz': _0x31d47c
    };
  } catch (_0x272696) {
    const _0x4aa7b1 = _0x5cf6de["toISOString"]();
    return {
      'time': _0x4aa7b1["slice"](11, 19),
      'date': _0x4aa7b1["slice"](0, 10),
      'full': _0x4aa7b1,
      'tz': _0x31d47c
    };
  }
}
const handleCall = async (_0x1ccd38, _0x4308e9, _0x1574cc) => {
    const _0x3b62d3 = {
        'tdnNY': function (_0x2a22f8, _0x50354a) {
          return _0x2a22f8 === _0x50354a;
        },
        'hjNIS': "decline",
        'ECfFr': "blacklist_declined",
        'LVveg': "declined",
        'PxxdJ': function (_0x2e91cf, _0x997aff) {
          return _0x2e91cf === _0x997aff;
        },
        'fmkhO': "block",
        'PfQdf': "blacklist_blocked",
        'XBLdV': "blocked",
        'xxskU': function (_0x273019, _0x48ba15, _0x1e2209) {
          return _0x273019(_0x48ba15, _0x1e2209);
        },
        'QlDYU': "blacklist_msg",
        'aWXLS': "declined_with_msg",
        'rsCOj': function (_0x3380e6) {
          return _0x3380e6();
        },
        'ybkJF': function (_0x16b7a6, _0x2d68cd) {
          return _0x16b7a6 !== _0x2d68cd;
        },
        'IQoHP': "offer",
        'zFvoz': "ignored",
        'OIYaa': function (_0x23a3fa, _0x5f1656) {
          return _0x23a3fa === _0x5f1656;
        },
        'wwEAV': "group-call",
        'wolqg': function (_0x254283, _0x4fbbe1, _0x20a2be) {
          return _0x254283(_0x4fbbe1, _0x20a2be);
        },
        'skIAp': "whitelisted",
        'ijVNi': "video",
        'OgMhI': "voice",
        'pquTN': function (_0x39cc78, _0x15efd9) {
          return _0x39cc78(_0x15efd9);
        },
        'uLLir': "unknown",
        'EzxEp': function (_0x3e98ae, _0x575c86) {
          return _0x3e98ae(_0x575c86);
        },
        'doWeA': function (_0x282515, _0x5cb1a6) {
          return _0x282515 === _0x5cb1a6;
        },
        'aVulE': "blacklist",
        'BeCaQ': function (_0x5249b1, _0x3311c0) {
          return _0x5249b1(_0x3311c0);
        }
      },
      _0x57caa7 = _0x3b62d3["rsCOj"](getAntiCallConfig),
      {
        id: _0x5ea925,
        from: _0x2f5215,
        status: _0x1b03c8
      } = _0x4308e9;
    if (_0x3b62d3["ybkJF"](_0x1b03c8, _0x3b62d3["IQoHP"])) return {
      'action': _0x3b62d3["zFvoz"]
    };
    if (!_0x57caa7["enabled"]) return {
      'action': _0x3b62d3["zFvoz"]
    };
    if (_0x3b62d3["OIYaa"](_0x4308e9["isGroup"], !![]) || _0x4308e9["groupJid"]) return {
      'action': _0x3b62d3["zFvoz"],
      'reason': _0x3b62d3["wwEAV"],
      'caller': _0x2f5215
    };
    const _0x36d843 = await _0x3b62d3["wolqg"](resolveIncoming, _0x1ccd38, _0x2f5215),
      _0x5d0653 = _0x57caa7["whitelist"]["some"](_0x34ac07 => entriesMatch(_0x34ac07, _0x36d843)),
      _0x35485e = _0x57caa7["blacklist"]["some"](_0x4afe6 => entriesMatch(_0x4afe6, _0x36d843));
    if (_0x5d0653) return {
      'action': _0x3b62d3["skIAp"],
      'caller': _0x2f5215
    };
    const _0x23dd9f = _0x4308e9["isVideo"] ? _0x3b62d3["ijVNi"] : _0x3b62d3["OgMhI"],
      {
        ownerNum: _0x387357,
        ownerLid: _0x447b39,
        ownerName: _0x2b41ef
      } = await _0x3b62d3["wolqg"](resolveOwnerIdentity, _0x1ccd38, _0x1574cc),
      _0x326e41 = _0x3b62d3["pquTN"](pickCallerTag, _0x36d843),
      _0x1597f7 = _0x326e41 ? '@' + _0x326e41["num"] : _0x3b62d3["uLLir"];
    let _0x5c3317 = '';
    const _0x529080 = [];
    if (_0x326e41) {
      if (!_0x529080["includes"](_0x326e41["jid"])) _0x529080["push"](_0x326e41["jid"]);
    }
    if (_0x387357) {
      const _0x23b239 = _0x387357 + "@s.whatsapp.net";
      if (!_0x529080["includes"](_0x23b239)) _0x529080["push"](_0x23b239);
      _0x5c3317 = '@' + _0x387357;
    }
    if (_0x447b39) {
      const _0xf5d47d = _0x447b39 + "@lid";
      if (!_0x529080["includes"](_0xf5d47d)) _0x529080["push"](_0xf5d47d);
      _0x5c3317 = '@' + _0x447b39;
    }
    const _0x5e2190 = _0x3b62d3["EzxEp"](buildOwnerTime, _0x387357),
      _0x4c9be2 = async ({
        action: _0x57de1a,
        useBlacklistMsg = ![]
      }) => {
        try {
          await _0x1ccd38["rejectCall"](_0x5ea925, _0x2f5215);
        } catch (_0x291522) {}
        if (_0x3b62d3["tdnNY"](_0x57de1a, _0x3b62d3["hjNIS"])) return {
          'action': _0x35485e ? _0x3b62d3["ECfFr"] : _0x3b62d3["LVveg"],
          'caller': _0x2f5215
        };
        if (_0x3b62d3["PxxdJ"](_0x57de1a, _0x3b62d3["fmkhO"])) {
          try {
            await _0x1ccd38["updateBlockStatus"](_0x2f5215, _0x3b62d3["fmkhO"]);
          } catch (_0x3a444b) {}
          if (_0x57caa7["notifyOwner"] && _0x1574cc) try {
            await _0x1ccd38["sendMessage"](_0x1574cc, {
              'text': "\uD83D\uDEAB *Anti-Call Block*\nCaller: " + _0x1597f7 + "\nType: " + _0x23dd9f + "\nTime: " + _0x5e2190["full"] + "  _(" + _0x5e2190['tz'] + ')_',
              'mentions': _0x529080
            });
          } catch (_0x15600c) {}
          return {
            'action': _0x35485e ? _0x3b62d3["PfQdf"] : _0x3b62d3["XBLdV"],
            'caller': _0x2f5215
          };
        }
        const _0x276926 = useBlacklistMsg && _0x57caa7["blacklistMessage"]?.["trim"]() ? _0x57caa7["blacklistMessage"] : _0x57caa7["useCustomMessage"] && _0x57caa7["customMessageTemplate"] ? _0x57caa7["customMessageTemplate"] : _0x57caa7["message"],
          _0x34620e = _0x3b62d3["xxskU"](formatMessage, _0x276926, {
            'caller': _0x1597f7,
            'callertag': _0x1597f7,
            'calltype': _0x23dd9f,
            'time': _0x5e2190["time"],
            'date': _0x5e2190["date"],
            'me': _0x2b41ef,
            'mytag': _0x5c3317,
            'botname': _0x2b41ef
          });
        try {
          await _0x1ccd38["sendMessage"](_0x2f5215, {
            'text': _0x34620e,
            'mentions': _0x529080
          });
        } catch (_0x27aa37) {}
        return {
          'action': _0x35485e ? _0x3b62d3["QlDYU"] : _0x3b62d3["aWXLS"],
          'caller': _0x2f5215
        };
      };
    if (_0x35485e) return _0x3b62d3["EzxEp"](_0x4c9be2, {
      'action': _0x57caa7["blacklistAction"],
      'useBlacklistMsg': !![]
    });
    if (_0x3b62d3["doWeA"](_0x57caa7["filter"], _0x3b62d3["aVulE"])) return {
      'action': _0x3b62d3["zFvoz"],
      'caller': _0x2f5215
    };
    return _0x3b62d3["BeCaQ"](_0x4c9be2, {
      'action': _0x57caa7["action"],
      'useBlacklistMsg': ![]
    });
  },
  getStatus = () => {
    const _0x21bbe6 = {
        'oZIsb': function (_0x3cc519) {
          return _0x3cc519();
        },
        'UyMuC': function (_0x32df23, _0x27074f) {
          return _0x32df23 === _0x27074f;
        },
        'rNNea': function (_0x58931a) {
          return _0x58931a();
        }
      },
      _0x1ef0c4 = _0x21bbe6["oZIsb"](getAntiCallConfig);
    return {
      'enabled': _0x21bbe6["UyMuC"](_0x1ef0c4["enabled"], !![]),
      'mode': _0x21bbe6["oZIsb"](getMode),
      'filter': _0x1ef0c4["filter"],
      'action': _0x1ef0c4["action"],
      'blacklistAction': _0x1ef0c4["blacklistAction"],
      'useCustomMessage': _0x1ef0c4["useCustomMessage"],
      'currentMessage': _0x21bbe6["oZIsb"](getMessage),
      'blacklistMessage': _0x21bbe6["rNNea"](getBlacklistMessage),
      'notifyOwner': _0x1ef0c4["notifyOwner"],
      'whitelistCount': _0x1ef0c4["whitelist"]["length"],
      'blacklistCount': _0x1ef0c4["blacklist"]["length"]
    };
  };
module["exports"] = {
  'getAntiCallConfig': getAntiCallConfig,
  'saveAntiCallConfig': saveAntiCallConfig,
  'setMode': setMode,
  'getMode': getMode,
  'isEnabled': isEnabled,
  'setFilter': setFilter,
  'setAction': setAction,
  'setBlacklistAction': setBlacklistAction,
  'setCustomMessage': setCustomMessage,
  'resetMessage': resetMessage,
  'getMessage': getMessage,
  'setBlacklistMessage': setBlacklistMessage,
  'getBlacklistMessage': getBlacklistMessage,
  'formatMessage': formatMessage,
  'handleCall': handleCall,
  'getStatus': getStatus,
  'getWhitelist': getWhitelist,
  'addToWhitelist': addToWhitelist,
  'removeFromWhitelist': removeFromWhitelist,
  'clearWhitelist': clearWhitelist,
  'getBlacklist': getBlacklist,
  'addToBlacklist': addToBlacklist,
  'removeFromBlacklist': removeFromBlacklist,
  'clearBlacklist': clearBlacklist,
  'makeEntry': makeEntry,
  'entriesMatch': entriesMatch,
  'resolveIncoming': resolveIncoming,
  'DEFAULT_CONFIG': DEFAULT_CONFIG,
  'VALID_FILTERS': VALID_FILTERS,
  'VALID_ACTIONS': VALID_ACTIONS,
  'VALID_MODES': VALID_MODES
};
