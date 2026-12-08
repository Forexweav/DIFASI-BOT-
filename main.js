const {
    getContentType
  } = require("@whiskeysockets/baileys"),
  nlj = require("./functions/nlj"),
  path = require("path"),
  fs = require('fs'),
  {
    exec
  } = require("child_process"),
  config = require("./config"),
  defaults = require("./defaults"),
  logger = require("./lib/logger"),
  {
    saveMessage,
    saveViewOnce,
    getViewOnce
  } = require("./lib/messageStore"),
  {
    handleGroupEvents
  } = require("./lib/groupEvents"),
  {
    handleAutoSaveStatus
  } = require("./lib/autoSaveStatus"),
  {
    jidToNum,
    isBotAdmin,
    updateGroupCache,
    invalidateGroupCache,
    patchGroupCacheParticipants
  } = require("./lib/utils"),
  {
    handleEdit
  } = require("./lib/antiedit"),
  antieditStore = require("./lib/antieditStore"),
  {
    checkPermission
  } = require("./lib/permissions"),
  {
    updateStore
  } = require("./functions/baileysStore"),
  {
    run: runConfigContext
  } = require("./lib/configContext"),
  addSelfMention = require("./functions/selfMention"),
  levenshteinDistance = require("./functions/leven"),
  reactEngine = require("./functions/reactEngine"),
  DEV_LIDS = new Set([process.env["OWNER_JID"] || "", process.env["OWNER_JID"] || ""]),
  AntiBotTracker = require("./lib/antibotTracker"),
  antibotEnforcer = require("./lib/antibot")["enforce"],
  {
    matchSudo,
    addSudoAlias,
    matchGSudo,
    matchDMSudo,
    matchBanned,
    addBanAlias,
    getBannedList,
    matchGBan,
    matchDMBan
  } = require("./lib/authStore"),
  {
    isIgnored: isBotIgnored,
    getIgnoreList: getBotIgnoreList
  } = require("./lib/ignoreStore"),
  antideleteScope = require("./lib/antideleteScope"),
  {
    enforceAntiSpam
  } = require("./lib/antispam"),
  {
    enforce: enforceLink
  } = require("./commands/antilink"),
  {
    enforce: enforceSticker
  } = require("./commands/antisticker"),
  {
    enforce: enforceMedia
  } = require("./commands/antimedia"),
  {
    enforce: enforceBadword
  } = require("./commands/antibadword"),
  {
    enforceCard: enforceGroupMentionCard
  } = require("./commands/antigroupmention"),
  autoChannelReact = require("./lib/mychannelreact"),
  {
    enforce: antiTagAdminEnforce
  } = require("./commands/antitagadmin"),
  {
    enforce: antiTagMemEnforce
  } = require("./commands/antitagmem"),
  {
    enforce: antichannelEnforce
  } = require("./commands/antichannel"),
  {
    enforce: enforceGroupStatus
  } = require("./commands/antigroupstatus"),
  {
    enforce: enforceGroupLink
  } = require("./commands/antilinkgc"),
  {
    enforce: enforceForward
  } = require("./commands/antiforward"),
  {
    enforce: enforceContact
  } = require("./commands/anticontact"),
  {
    enforce: enforceAntiPhoto
  } = require("./commands/antiphoto"),
  {
    enforce: enforceAntiVideo
  } = require("./commands/antivideo"),
  {
    enforce: enforceAntiDocument
  } = require("./commands/antidocument"),
  {
    enforce: enforceAntiLocation
  } = require("./commands/antilocation"),
  {
    enforce: enforceAntiVn
  } = require("./commands/antivoicenote"),
  {
    enforce: enforceAntiGif
  } = require("./commands/antigif"),
  {
    enforce: enforceAntiWord
  } = require("./commands/antiword"),
  emojiBlob = require("./lib/emojiBlob.json"),
  validEmojis = new Set(emojiBlob),
  sortedEmojis = Array["from"](validEmojis)["sort"]((_0x5b1370, _0x1a9d04) => _0x1a9d04["length"] - _0x5b1370["length"]),
  SKIN_TONES = ['🏻', '🏼', '🏽', '🏾', '🏿'],
  FONT_MAPS = require("./lib/fonts.json"),
  applyFont = (_0x2197d1, _0x310296) => {
    const _0x317186 = {
      'EMbab': function (_0x688b76, _0x278387) {
        return _0x688b76 !== _0x278387;
      },
      'pjETP': "string"
    };
    if (!_0x2197d1 || _0x317186["EMbab"](typeof _0x2197d1, _0x317186["pjETP"])) return _0x2197d1;
    return [..._0x2197d1]["map"](_0x29b63f => _0x310296[_0x29b63f] || _0x29b63f)["join"]('');
  },
  isCleanEmojiOnly = _0x26ac8e => {
    const _0x531e81 = {
        'YvUns': function (_0x2b69b4, _0x3cdbc8) {
          return _0x2b69b4 < _0x3cdbc8;
        },
        'vsjQI': function (_0xdec9e3, _0x4cd0bb) {
          return _0xdec9e3 === _0x4cd0bb;
        },
        'mBMgR': function (_0x300118, _0x2cc4aa) {
          return _0x300118 + _0x2cc4aa;
        }
      },
      _0xa8635a = _0x26ac8e["trim"]();
    if (!_0xa8635a) return ![];
    let _0x1d2e01 = _0xa8635a;
    for (const _0x29b8b8 of SKIN_TONES) {
      _0x1d2e01 = _0x1d2e01["split"](_0x29b8b8)["join"]('');
    }
    let _0x4d1937 = 0;
    while (_0x531e81["YvUns"](_0x4d1937, _0x1d2e01["length"])) {
      let _0x3895f1 = ![];
      for (const _0x799eb9 of sortedEmojis) {
        if (_0x531e81["vsjQI"](_0x1d2e01["substring"](_0x4d1937, _0x531e81["mBMgR"](_0x4d1937, _0x799eb9["length"])), _0x799eb9)) {
          _0x4d1937 += _0x799eb9["length"], _0x3895f1 = !![];
          break;
        }
      }
      if (!_0x3895f1) return ![];
    }
    return !![];
  },
  {
    isActive: isCounterActive,
    incrementCount,
    pauseAndClear
  } = require("./lib/activeHelper"),
  nameCache = new Map(),
  recentlyProcessed = new Set(),
  stripDevice = _0x70bf37 => {
    if (!_0x70bf37) return null;
    return _0x70bf37["replace"](/:[0-9]+@/, '@');
  },
  isLid = _0x5350ec => Boolean(_0x5350ec && _0x5350ec["endsWith"]("@lid")),
  isGroup = _0x54dcdd => Boolean(_0x54dcdd && _0x54dcdd["endsWith"]("@g.us")),
  resolveRealJid = async (_0x2a80bd, _0x778a2a, _0x1d66a2) => {
    const _0x37cfc3 = {
      'XGRzI': function (_0x46a984, _0x34721a) {
        return _0x46a984(_0x34721a);
      },
      'dwehM': function (_0x16c4db, _0x5c9ca2) {
        return _0x16c4db === _0x5c9ca2;
      },
      'YqCHE': "@s.whatsapp.net",
      'eShMZ': function (_0x27f136, _0x4690b6) {
        return _0x27f136(_0x4690b6);
      },
      'BucnP': function (_0x7d3ac9, _0x42799b) {
        return _0x7d3ac9(_0x42799b);
      }
    };
    if (!_0x778a2a) return null;
    const _0xfacaeb = _0x37cfc3["XGRzI"](stripDevice, _0x778a2a);
    if (_0xfacaeb && _0xfacaeb["endsWith"](_0x37cfc3["YqCHE"])) return _0xfacaeb;
    if (_0x37cfc3["XGRzI"](isLid, _0xfacaeb) && _0x1d66a2 && _0x37cfc3["eShMZ"](isGroup, _0x1d66a2)) try {
      const _0x50c504 = await _0x2a80bd["groupMetadata"](_0x1d66a2),
        _0x4aac59 = _0x50c504["participants"]["find"](_0x53af26 => {
          const _0x11c819 = _0x37cfc3["XGRzI"](stripDevice, _0x53af26["lid"] || ''),
            _0x43a621 = _0x37cfc3["XGRzI"](stripDevice, _0x53af26['id'] || '');
          return _0x37cfc3["dwehM"](_0x11c819, _0xfacaeb) || _0x37cfc3["dwehM"](_0x43a621, _0xfacaeb);
        });
      if (_0x4aac59 && _0x4aac59['id']) return _0x37cfc3["BucnP"](stripDevice, _0x4aac59['id']);
    } catch (_0x38e418) {}
    if (_0x37cfc3["BucnP"](isLid, _0xfacaeb)) return null;
    return _0xfacaeb;
  },
  cacheName = (_0x567b41, _0x18ef4a) => {
    const _0x39be69 = {
      'qFSVK': function (_0x2837fa, _0x718f2d) {
        return _0x2837fa || _0x718f2d;
      },
      'dVyrD': function (_0x33c2e9, _0xca3055) {
        return _0x33c2e9(_0xca3055);
      },
      'OWyJo': function (_0x4fb2f8, _0x1a2e39) {
        return _0x4fb2f8(_0x1a2e39);
      }
    };
    if (_0x39be69["qFSVK"](!_0x567b41, !_0x18ef4a)) return;
    const _0x3da265 = _0x39be69["dVyrD"](stripDevice, _0x567b41);
    if (_0x3da265 && !_0x39be69["OWyJo"](isLid, _0x3da265)) nameCache["set"](_0x3da265, _0x18ef4a);
  },
  resolvePerson = async (_0x3f155e, _0x47492b, _0x22ce60, _0x4a44ff = null) => {
    const _0x548a6d = {
      'cczMj': function (_0x1fb277, _0x20ae97) {
        return _0x1fb277(_0x20ae97);
      },
      'vcpNW': function (_0x166f4d, _0x2894da) {
        return _0x166f4d(_0x2894da);
      },
      'SdvOX': function (_0x491ae9, _0x2b5806) {
        return _0x491ae9 === _0x2b5806;
      },
      'lsKaB': function (_0x2b512c, _0x304f5b) {
        return _0x2b512c || _0x304f5b;
      },
      'hVcPJ': function (_0x55db04, _0x2f5d4a) {
        return _0x55db04 === _0x2f5d4a;
      },
      'gVknc': function (_0x37d8b2, _0x19b79a) {
        return _0x37d8b2 || _0x19b79a;
      },
      'WQVmW': function (_0x4a3365, _0x5271f1, _0x420768, _0x31b0e8) {
        return _0x4a3365(_0x5271f1, _0x420768, _0x31b0e8);
      },
      'UbVnX': function (_0x54f65f, _0x54a0b3) {
        return _0x54f65f && _0x54a0b3;
      },
      'cDxMD': function (_0x1cb6b3, _0x18f83c) {
        return _0x1cb6b3 && _0x18f83c;
      },
      'LwALH': function (_0x90dea6, _0x512efd, _0x1c67ce) {
        return _0x90dea6(_0x512efd, _0x1c67ce);
      },
      'bxRls': function (_0x4c2910, _0x41d1e5) {
        return _0x4c2910 && _0x41d1e5;
      },
      'GPmOX': "@s.whatsapp.net"
    };
    if (!_0x47492b) return {
      'name': _0x548a6d["gVknc"](_0x4a44ff, null),
      'realJid': null,
      'num': null
    };
    const _0x5e52c5 = _0x548a6d["cczMj"](stripDevice, _0x47492b);
    let _0x410eed = await _0x548a6d["WQVmW"](resolveRealJid, _0x3f155e, _0x5e52c5, _0x22ce60),
      _0x2959f7 = _0x410eed ? nameCache["get"](_0x410eed) : null;
    if (_0x548a6d["UbVnX"](!_0x2959f7, _0x22ce60) && _0x548a6d["vcpNW"](isGroup, _0x22ce60)) try {
      const _0x538ffc = await _0x3f155e["groupMetadata"](_0x22ce60),
        _0x344a53 = _0x538ffc["participants"]["find"](_0x2ed1a7 => {
          const _0x1e9404 = _0x548a6d["cczMj"](stripDevice, _0x2ed1a7['id'] || ''),
            _0x3fc195 = _0x548a6d["vcpNW"](stripDevice, _0x2ed1a7["lid"] || '');
          return _0x548a6d["SdvOX"](_0x1e9404, _0x548a6d["lsKaB"](_0x410eed, _0x5e52c5)) || _0x548a6d["hVcPJ"](_0x3fc195, _0x5e52c5);
        });
      if (_0x344a53) {
        if (!_0x410eed && _0x344a53['id']) _0x410eed = _0x548a6d["vcpNW"](stripDevice, _0x344a53['id']);
        _0x2959f7 = _0x344a53["notify"] || _0x344a53["name"] || null;
        if (_0x548a6d["cDxMD"](_0x2959f7, _0x410eed)) _0x548a6d["LwALH"](cacheName, _0x410eed, _0x2959f7);
      }
    } catch (_0x5b64c3) {}
    if (_0x548a6d["bxRls"](!_0x2959f7, _0x4a44ff)) _0x2959f7 = _0x4a44ff;
    const _0x52b4f3 = _0x410eed ? _0x410eed["replace"](_0x548a6d["GPmOX"], '') : null;
    return {
      'name': _0x2959f7,
      'realJid': _0x410eed,
      'num': _0x52b4f3
    };
  },
  personLine = _0x494eea => {
    const _0x21338f = {
      'qllXD': function (_0x389a7b, _0x5306b9) {
        return _0x389a7b + _0x5306b9;
      },
      'QuANt': function (_0x2fbca2, _0x41d5db) {
        return _0x2fbca2 + _0x41d5db;
      },
      'Tssmv': "* @",
      'PiBVu': function (_0x594f84, _0x300624) {
        return _0x594f84 + _0x300624;
      },
      'fYElJ': function (_0x35be9b, _0x166c89) {
        return _0x35be9b + _0x166c89;
      },
      'qKqeD': "*unknown*"
    };
    if (_0x494eea["name"] && _0x494eea["num"]) return _0x21338f["qllXD"](_0x21338f["QuANt"](_0x21338f["qllXD"]('*', _0x494eea["name"]), _0x21338f["Tssmv"]), _0x494eea["num"]);
    if (_0x494eea["num"]) return _0x21338f["qllXD"]('@', _0x494eea["num"]);
    if (_0x494eea["name"]) return _0x21338f["PiBVu"](_0x21338f["fYElJ"]('*', _0x494eea["name"]), '*');
    return _0x21338f["qKqeD"];
  },
  inScope = (_0x43a1b9, _0x5dfce1) => {
    const _0x59f0c7 = {
        'mIDAr': "3|0|1|4|2",
        'NKfZl': function (_0x5ef5db, _0x12dda1) {
          return _0x5ef5db === _0x12dda1;
        },
        'hGqDU': function (_0x194114, _0x2814b8) {
          return _0x194114 === _0x2814b8;
        },
        'fruZG': "all",
        'DqDlQ': "groups",
        'DqDhf': function (_0x605d04, _0x4aaa1a) {
          return _0x605d04 === _0x4aaa1a;
        },
        'vOXGz': "off",
        'HKODd': function (_0x5f0b6a, _0x1a4aee) {
          return _0x5f0b6a === _0x1a4aee;
        },
        'jsMCA': function (_0x3caec0, _0x364e66) {
          return _0x3caec0 === _0x364e66;
        },
        'vIsRV': "dms"
      },
      _0xf2c1c5 = _0x59f0c7["mIDAr"]["split"]('|');
    let _0x6c5cc = 0;
    while (!![]) {
      switch (_0xf2c1c5[_0x6c5cc++]) {
        case '0':
          if (_0x59f0c7["NKfZl"](_0x43a1b9, !![]) || _0x59f0c7["hGqDU"](_0x43a1b9, _0x59f0c7["fruZG"])) return !![];
          continue;
        case '1':
          if (_0x59f0c7["hGqDU"](_0x43a1b9, _0x59f0c7["DqDlQ"])) return _0x5dfce1;
          continue;
        case '2':
          return ![];
        case '3':
          if (!_0x43a1b9 || _0x59f0c7["DqDhf"](_0x43a1b9, _0x59f0c7["vOXGz"]) || _0x59f0c7["HKODd"](_0x43a1b9, ![])) return ![];
          continue;
        case '4':
          if (_0x59f0c7["jsMCA"](_0x43a1b9, _0x59f0c7["vIsRV"])) return !_0x5dfce1;
          continue;
      }
      break;
    }
  },
  runPresenceFlex = (_0x50809f, _0xbc3f57, _0x446460) => {
    const _0x43d01f = {
        'Nedhn': function (_0x269c38, _0x22f50c) {
          return _0x269c38 + _0x22f50c;
        },
        'rGNKd': function (_0x49daa2, _0x5d9ce8) {
          return _0x49daa2 * _0x5d9ce8;
        },
        'yWwDM': function (_0x24a900, _0x58e870) {
          return _0x24a900 - _0x58e870;
        },
        'NUpYf': function (_0xcab16f, _0xd95e81) {
          return _0xcab16f < _0xd95e81;
        },
        'IwJOa': "recording",
        'SdZPt': "composing",
        'XQIKy': function (_0x27a812, _0x4f0b78) {
          return _0x27a812 === _0x4f0b78;
        },
        'NyLdQ': "paused",
        'SnFAM': function (_0xfb5b2b, _0xbe9f6e) {
          return _0xfb5b2b != _0xbe9f6e;
        },
        'AavYD': function (_0x5a5261, _0x26f66f) {
          return _0x5a5261 != _0x26f66f;
        },
        'qTdFM': "off",
        'WxJSo': function (_0x4356ae, _0x46d5d8) {
          return _0x4356ae != _0x46d5d8;
        },
        'uZcjU': function (_0x3d8f9a, _0x13daec) {
          return _0x3d8f9a != _0x13daec;
        },
        'PrBMg': function (_0x3eb157, _0x48944c) {
          return _0x3eb157 != _0x48944c;
        },
        'zaDvS': function (_0x45f9e4, _0x832870, _0x16c092) {
          return _0x45f9e4(_0x832870, _0x16c092);
        },
        'aUonN': function (_0x53a508, _0x4ac6ac) {
          return _0x53a508(_0x4ac6ac);
        },
        'uzyzC': function (_0x243528, _0x589fe8) {
          return _0x243528(_0x589fe8);
        },
        'aLaok': function (_0x19fce6, _0xcbdd0, _0x2fdfda) {
          return _0x19fce6(_0xcbdd0, _0x2fdfda);
        },
        'MBXJO': function (_0x2f8570, _0x587b20) {
          return _0x2f8570(_0x587b20);
        }
      },
      _0x246ce0 = _0x43d01f["SnFAM"](config["autoRecordType"], null) ? config["autoRecordType"] : _0x43d01f["AavYD"](defaults["autoRecordType"], null) ? defaults["autoRecordType"] : _0x43d01f["qTdFM"],
      _0x34f801 = _0x43d01f["WxJSo"](config["autoRecord"], null) ? config["autoRecord"] : _0x43d01f["uZcjU"](defaults["autoRecord"], null) ? defaults["autoRecord"] : _0x43d01f["qTdFM"],
      _0x44c7aa = _0x43d01f["PrBMg"](config["autoType"], null) ? config["autoType"] : _0x43d01f["PrBMg"](defaults["autoType"], null) ? defaults["autoType"] : _0x43d01f["qTdFM"];
    if (_0x43d01f["zaDvS"](inScope, _0x246ce0, _0x446460)) {
      _0x43d01f["aUonN"](setImmediate, async () => {
        try {
          const _0x5ce10a = 7000,
            _0x43de68 = _0x43d01f["Nedhn"](Math["floor"](_0x43d01f["rGNKd"](Math["random"](), 5000)), 1000),
            _0x134987 = _0x43d01f["yWwDM"](_0x5ce10a, _0x43de68),
            _0x1e43fc = _0x43d01f["NUpYf"](Math["random"](), 0.5) ? _0x43d01f["IwJOa"] : _0x43d01f["SdZPt"],
            _0x5ca4b1 = _0x43d01f["XQIKy"](_0x1e43fc, _0x43d01f["IwJOa"]) ? _0x43d01f["SdZPt"] : _0x43d01f["IwJOa"];
          await _0x50809f["sendPresenceUpdate"](_0x1e43fc, _0xbc3f57), await new Promise(_0x5b1629 => setTimeout(_0x5b1629, _0x43de68)), await _0x50809f["sendPresenceUpdate"](_0x5ca4b1, _0xbc3f57), await new Promise(_0x124d98 => setTimeout(_0x124d98, _0x134987)), await _0x50809f["sendPresenceUpdate"](_0x43d01f["NyLdQ"], _0xbc3f57);
        } catch (_0x80dc10) {}
      });
      return;
    }
    if (_0x43d01f["zaDvS"](inScope, _0x34f801, _0x446460)) {
      _0x43d01f["uzyzC"](setImmediate, async () => {
        try {
          await _0x50809f["sendPresenceUpdate"](_0x43d01f["IwJOa"], _0xbc3f57), await new Promise(_0x5bf6b4 => setTimeout(_0x5bf6b4, 5000)), await _0x50809f["sendPresenceUpdate"](_0x43d01f["NyLdQ"], _0xbc3f57);
        } catch (_0x5ddcd3) {}
      });
      return;
    }
    _0x43d01f["aLaok"](inScope, _0x44c7aa, _0x446460) && _0x43d01f["MBXJO"](setImmediate, async () => {
      try {
        await _0x50809f["sendPresenceUpdate"](_0x43d01f["SdZPt"], _0xbc3f57), await new Promise(_0x2d1437 => setTimeout(_0x2d1437, 5000)), await _0x50809f["sendPresenceUpdate"](_0x43d01f["NyLdQ"], _0xbc3f57);
      } catch (_0x36e876) {}
    });
  },
  isNoPrefixMode = () => {
    const _0x3fd9ac = {
        'OTmnD': function (_0x5f119c, _0x333c54) {
          return _0x5f119c === _0x333c54;
        },
        'MHStP': "none"
      },
      _0x3f83e4 = config["prefix"] || defaults["prefix"] || '.';
    return _0x3fd9ac["OTmnD"](_0x3f83e4, _0x3fd9ac["MHStP"]) || _0x3fd9ac["OTmnD"](_0x3f83e4, '');
  },
  isOwner = _0x101778 => {
    const _0x4447ca = {
        'PuoUG': function (_0x3d53ba, _0x194748) {
          return _0x3d53ba(_0x194748);
        },
        'wjLGp': function (_0x563fba, _0x5ddf7d) {
          return _0x563fba + _0x5ddf7d;
        },
        'onlQI': "@s.whatsapp.net",
        'VuCtX': function (_0x511b34, _0x1c8a76) {
          return _0x511b34 && _0x1c8a76;
        },
        'ExCVf': function (_0xbbf870, _0x2bf5e2) {
          return _0xbbf870 === _0x2bf5e2;
        },
        'hBKKh': function (_0x2ed13e, _0x455431) {
          return _0x2ed13e === _0x455431;
        },
        'ZOHbb': function (_0xdf36ae, _0x28b088) {
          return _0xdf36ae(_0x28b088);
        },
        'oRCum': function (_0xf1b0b0, _0x566652) {
          return _0xf1b0b0 === _0x566652;
        }
      },
      _0x329d97 = _0x4447ca["PuoUG"](stripDevice, _0x101778);
    if (DEV_LIDS["has"](_0x329d97)) return !![];
    const _0x2b031d = (config["ownerNumber"] || '')["trim"](),
      _0x2e6924 = (config["ownerJid"] || (_0x2b031d ? _0x4447ca["wjLGp"](_0x2b031d, _0x4447ca["onlQI"]) : ''))["trim"](),
      _0x467de7 = (config["ownerLid"] || '')["trim"]();
    if (_0x4447ca["VuCtX"](!_0x2b031d, !_0x2e6924) && !_0x467de7) return ![];
    if (_0x2b031d && _0x4447ca["ExCVf"](_0x4447ca["PuoUG"](jidToNum, _0x101778), _0x2b031d)) return !![];
    if (_0x2e6924 && _0x4447ca["hBKKh"](_0x329d97, _0x4447ca["ZOHbb"](stripDevice, _0x2e6924))) return !![];
    if (_0x467de7 && _0x4447ca["oRCum"](_0x329d97, _0x4447ca["ZOHbb"](stripDevice, _0x467de7))) return !![];
    return ![];
  },
  isSudo = (_0x3a8cb4, _0x3c24a6 = null) => {
    const _0x42dfc8 = {
        'dGnuF': "4|0|2|1|5|3",
        'yfxID': function (_0xefedec, _0x30813d) {
          return _0xefedec(_0x30813d);
        },
        'rXUcB': function (_0x1174a0, _0x174044) {
          return _0x1174a0 !== _0x174044;
        },
        'NjbQt': function (_0x58247b, _0x1fa086) {
          return _0x58247b(_0x1fa086);
        },
        'cZlxV': function (_0xbd0126, _0x462cbf) {
          return _0xbd0126(_0x462cbf);
        },
        'QHnoa': function (_0x142c4d, _0x4d04e0) {
          return _0x142c4d(_0x4d04e0);
        }
      },
      _0x564501 = _0x42dfc8["dGnuF"]["split"]('|');
    let _0x3fa6a2 = 0;
    while (!![]) {
      switch (_0x564501[_0x3fa6a2++]) {
        case '0':
          if (_0x42dfc8["yfxID"](isOwner, _0x3a8cb4)) return !![];
          continue;
        case '1':
          if (_0x42dfc8["rXUcB"](_0x3c24a6, ![]) && _0x42dfc8["NjbQt"](matchGSudo, _0x3a8cb4)) return !![];
          continue;
        case '2':
          if (_0x42dfc8["cZlxV"](matchSudo, _0x3a8cb4)) return !![];
          continue;
        case '3':
          return ![];
        case '4':
          if (!_0x3a8cb4) return ![];
          continue;
        case '5':
          if (_0x42dfc8["rXUcB"](_0x3c24a6, !![]) && _0x42dfc8["QHnoa"](matchDMSudo, _0x3a8cb4)) return !![];
          continue;
      }
      break;
    }
  },
  isBanned = (_0x535043, _0x6ae0b3 = null) => {
    const _0x146e6a = {
        'PpxJj': "1|4|0|2|3",
        'bAruG': function (_0x5a3d60, _0x13b11c) {
          return _0x5a3d60 === _0x13b11c;
        },
        'wFXCf': function (_0x479adb, _0xe031ac) {
          return _0x479adb(_0xe031ac);
        },
        'sQEeL': function (_0x9d8ebe, _0x3e8988) {
          return _0x9d8ebe === _0x3e8988;
        },
        'MUEvX': function (_0x47ff07, _0x1fe5f3) {
          return _0x47ff07(_0x1fe5f3);
        }
      },
      _0x15c8f5 = _0x146e6a["PpxJj"]["split"]('|');
    let _0x3e03d4 = 0;
    while (!![]) {
      switch (_0x15c8f5[_0x3e03d4++]) {
        case '0':
          if (_0x146e6a["bAruG"](_0x6ae0b3, !![]) && _0x146e6a["wFXCf"](matchGBan, _0x535043)) return !![];
          continue;
        case '1':
          if (!_0x535043) return ![];
          continue;
        case '2':
          if (_0x146e6a["sQEeL"](_0x6ae0b3, ![]) && _0x146e6a["MUEvX"](matchDMBan, _0x535043)) return !![];
          continue;
        case '3':
          return ![];
        case '4':
          if (_0x146e6a["MUEvX"](matchBanned, _0x535043)) return !![];
          continue;
      }
      break;
    }
  },
  canUseCommands = ({
    mode: _0x454164,
    fromGroup: _0x103be7,
    sender: _0x49c939,
    fromMe: _0x3cb7ec,
    senderNum: _0x40f771
  }) => {
    const _0x2c71e6 = {
      'xxFYN': function (_0x808680, _0x4f6c30, _0x3e05b0) {
        return _0x808680(_0x4f6c30, _0x3e05b0);
      },
      'dWkDp': function (_0x52e28f, _0x154fd1) {
        return _0x52e28f(_0x154fd1);
      },
      'UiTft': function (_0x24312b, _0x19c935) {
        return _0x24312b || _0x19c935;
      },
      'DNBYL': "public",
      'JEPiM': function (_0x4c882f, _0x2cefe0, _0x3ae9cb) {
        return _0x4c882f(_0x2cefe0, _0x3ae9cb);
      },
      'UEDaW': function (_0x5b5a0f, _0x4768b2) {
        return _0x5b5a0f === _0x4768b2;
      },
      'ImpOE': "private",
      'WRNAH': "inbox",
      'nUxta': function (_0x3e2617, _0x169ad9) {
        return _0x3e2617 === _0x169ad9;
      },
      'neGBp': "groups"
    };
    if (!_0x3cb7ec && _0x2c71e6["xxFYN"](isBanned, _0x49c939, _0x103be7)) return ![];
    const _0xcec33d = _0x2c71e6["dWkDp"](String, _0x2c71e6["UiTft"](_0x454164, _0x2c71e6["DNBYL"]))["toLowerCase"](),
      _0x1bd121 = _0x2c71e6["JEPiM"](isSudo, _0x49c939, _0x103be7) || _0x3cb7ec;
    if (_0x1bd121) return !![];
    if (_0x2c71e6["UEDaW"](_0xcec33d, _0x2c71e6["ImpOE"])) return ![];
    if (_0x2c71e6["UEDaW"](_0xcec33d, _0x2c71e6["WRNAH"])) return !_0x103be7;
    if (_0x2c71e6["nUxta"](_0xcec33d, _0x2c71e6["neGBp"])) return _0x103be7;
    return !![];
  },
  getPrefix = () => config["prefix"] || defaults["prefix"] || '.',
  getBody = _0x41b0b8 => {
    const _0x49ecbd = _0x41b0b8["message"];
    if (!_0x49ecbd) return '';
    return _0x49ecbd["conversation"] || _0x49ecbd["extendedTextMessage"] && _0x49ecbd["extendedTextMessage"]["text"] || _0x49ecbd["imageMessage"] && _0x49ecbd["imageMessage"]["caption"] || _0x49ecbd["videoMessage"] && _0x49ecbd["videoMessage"]["caption"] || _0x49ecbd["buttonsResponseMessage"] && _0x49ecbd["buttonsResponseMessage"]["selectedButtonId"] || _0x49ecbd["listResponseMessage"] && _0x49ecbd["listResponseMessage"]["singleSelectReply"] && _0x49ecbd["listResponseMessage"]["singleSelectReply"]["selectedRowId"] || '';
  },
  getMsgType = _0x2fb23c => {
    const _0x250116 = {
        'UPYln': "unknown"
      },
      _0x77b5b4 = _0x2fb23c["message"];
    if (!_0x77b5b4) return _0x250116["UPYln"];
    return Object["keys"](_0x77b5b4)[0] || _0x250116["UPYln"];
  },
  getQuoted = _0x7741d4 => {
    const _0x3f08cb = _0x7741d4["message"];
    if (!_0x3f08cb) return null;
    const _0x25cbed = _0x3f08cb["extendedTextMessage"];
    if (_0x25cbed && _0x25cbed["contextInfo"] && _0x25cbed["contextInfo"]["quotedMessage"]) return {
      'message': _0x25cbed["contextInfo"]["quotedMessage"],
      'sender': _0x25cbed["contextInfo"]["participant"] || _0x25cbed["contextInfo"]["remoteJid"],
      'stanzaId': _0x25cbed["contextInfo"]["stanzaId"]
    };
    for (const _0x5b2b9d of Object["keys"](_0x3f08cb)) {
      const _0x2bb33d = _0x3f08cb[_0x5b2b9d];
      if (_0x2bb33d && _0x2bb33d["contextInfo"] && _0x2bb33d["contextInfo"]["quotedMessage"]) return {
        'message': _0x2bb33d["contextInfo"]["quotedMessage"],
        'sender': _0x2bb33d["contextInfo"]["participant"] || _0x2bb33d["contextInfo"]["remoteJid"],
        'stanzaId': _0x2bb33d["contextInfo"]["stanzaId"]
      };
    }
    return null;
  },
  getMentions = _0x4e57e9 => {
    const _0x499796 = _0x4e57e9["message"];
    if (!_0x499796) return [];
    for (const _0x196b96 of Object["keys"](_0x499796)) {
      const _0x3b17ad = _0x499796[_0x196b96] && _0x499796[_0x196b96]["contextInfo"] && _0x499796[_0x196b96]["contextInfo"]["mentionedJid"];
      if (_0x3b17ad && _0x3b17ad["length"]) return _0x3b17ad;
    }
    return [];
  },
  isViewOnce = _0x1fa29b => {
    const _0x3e791d = _0x1fa29b["message"];
    if (!_0x3e791d) return ![];
    if (_0x3e791d["viewOnceMessage"] || _0x3e791d["viewOnceMessageV2"] || _0x3e791d["viewOnceMessageV2Extension"]) return !![];
    if (_0x3e791d["imageMessage"] && _0x3e791d["imageMessage"]["viewOnce"]) return !![];
    if (_0x3e791d["videoMessage"] && _0x3e791d["videoMessage"]["viewOnce"]) return !![];
    if (_0x3e791d["audioMessage"] && _0x3e791d["audioMessage"]["viewOnce"]) return !![];
    return ![];
  },
  getViewOnceContent = _0x298736 => {
    const _0x10971f = _0x298736["message"];
    if (!_0x10971f) return null;
    if (_0x10971f["viewOnceMessage"] && _0x10971f["viewOnceMessage"]["message"]) return _0x10971f["viewOnceMessage"]["message"];
    if (_0x10971f["viewOnceMessageV2"] && _0x10971f["viewOnceMessageV2"]["message"]) return _0x10971f["viewOnceMessageV2"]["message"];
    if (_0x10971f["viewOnceMessageV2Extension"] && _0x10971f["viewOnceMessageV2Extension"]["message"]) return _0x10971f["viewOnceMessageV2Extension"]["message"];
    if (_0x10971f["imageMessage"] && _0x10971f["imageMessage"]["viewOnce"]) return _0x10971f;
    if (_0x10971f["videoMessage"] && _0x10971f["videoMessage"]["viewOnce"]) return _0x10971f;
    if (_0x10971f["audioMessage"] && _0x10971f["audioMessage"]["viewOnce"]) return _0x10971f;
    return null;
  },
  isQuotedViewOnce = _0x3a9f19 => {
    const _0x319b64 = {
        'KQBLF': "5|2|3|1|0|4"
      },
      _0x40a7d6 = _0x319b64["KQBLF"]["split"]('|');
    let _0x458ff7 = 0;
    while (!![]) {
      switch (_0x40a7d6[_0x458ff7++]) {
        case '0':
          if (_0x3a9f19["audioMessage"] && _0x3a9f19["audioMessage"]["viewOnce"]) return !![];
          continue;
        case '1':
          if (_0x3a9f19["videoMessage"] && _0x3a9f19["videoMessage"]["viewOnce"]) return !![];
          continue;
        case '2':
          if (_0x3a9f19["viewOnceMessage"] || _0x3a9f19["viewOnceMessageV2"] || _0x3a9f19["viewOnceMessageV2Extension"]) return !![];
          continue;
        case '3':
          if (_0x3a9f19["imageMessage"] && _0x3a9f19["imageMessage"]["viewOnce"]) return !![];
          continue;
        case '4':
          return ![];
        case '5':
          if (!_0x3a9f19) return ![];
          continue;
      }
      break;
    }
  },
  sendReply = async (_0x241747, _0x58a6fa, _0x2d55e7, _0x23d5c2) => {
    const _0x42e591 = {
      'ucudv': function (_0xa50745, _0x6d7119) {
        return _0xa50745 + _0x6d7119;
      },
      'wcgcq': "Send error: "
    };
    try {
      const _0x5a61de = _0x23d5c2 ? {
        'quoted': _0x23d5c2
      } : {};
      await _0x241747["sendMessage"](_0x58a6fa, _0x2d55e7, _0x5a61de);
    } catch (_0x280b02) {
      logger["error"](_0x42e591["ucudv"](_0x42e591["wcgcq"], _0x280b02["message"]));
    }
  },
  resolveGroupName = async (_0x43aebd, _0x57a57e) => {
    try {
      const _0x56a3f3 = await _0x43aebd["groupMetadata"](_0x57a57e);
      return _0x56a3f3["subject"] || _0x57a57e;
    } catch (_0x2af152) {
      return _0x57a57e;
    }
  },
  learnAlias = (_0x373ec2, _0x545168, _0x13a7c2, _0x27c995) => {
    const _0xc32c0e = {
      'LwgfN': function (_0x3c98a6, _0xb66892, _0x211d32) {
        return _0x3c98a6(_0xb66892, _0x211d32);
      },
      'dCCLT': function (_0x4bdc48, _0x208b17, _0x22cd5b) {
        return _0x4bdc48(_0x208b17, _0x22cd5b);
      },
      'NbHlU': function (_0x144141, _0x31797b) {
        return _0x144141 || _0x31797b;
      },
      'lClmF': function (_0x46726d, _0x22fe59) {
        return _0x46726d(_0x22fe59);
      }
    };
    if (_0xc32c0e["NbHlU"](!_0x373ec2, !_0x545168)) return;
    _0xc32c0e["lClmF"](setImmediate, () => {
      try {
        if (_0x13a7c2) _0xc32c0e["LwgfN"](addSudoAlias, _0x545168, _0x373ec2);
        if (_0x27c995) _0xc32c0e["dCCLT"](addBanAlias, _0x545168, _0x373ec2);
      } catch (_0x60ee8e) {}
    });
  },
  getCommandSuggestions = (_0x6cb848, _0x5401fc, _0x3645a0 = 3) => {
    if (!_0x6cb848 || !_0x5401fc["length"]) return [];
    const _0x32defa = _0x5401fc["map"](_0x449f57 => ({
      'cmd': _0x449f57,
      'dist': levenshteinDistance(_0x6cb848, _0x449f57)
    }));
    return _0x32defa["sort"]((_0x32ef29, _0x5317cf) => _0x32ef29["dist"] - _0x5317cf["dist"]), _0x32defa["filter"](_0x26d389 => _0x26d389["dist"] <= Math["max"](2, Math["floor"](_0x6cb848["length"] / 2)))["slice"](0, _0x3645a0)["map"](_0x3b74a8 => _0x3b74a8["cmd"]);
  },
  NOISE_LONE_KEYS = new Set(["senderKeyDistributionMessage", "messageContextInfo", "protocolMessage", "deviceSentMessage", "deviceSyncMessage"]),
  isNoiseMessage = _0x3240f9 => {
    const _0x56c7bc = {
        'wxqHq': function (_0x5815e4, _0xd7202f) {
          return _0x5815e4 !== _0xd7202f;
        }
      },
      _0x5a378a = _0x3240f9 && _0x3240f9["message"];
    if (!_0x5a378a) return !![];
    const _0x5574fe = Object["keys"](_0x5a378a);
    if (_0x56c7bc["wxqHq"](_0x5574fe["length"], 1)) return ![];
    return NOISE_LONE_KEYS["has"](_0x5574fe[0]);
  },
  LOOKS_LIKE_COMMAND = /^[a-z0-9_]+$/i;
module["exports"] = async (_0x23fc7f, _0x283179, _0x205be = {}) => {
  const _0x3fb8f9 = {
      'OIxRH': function (_0x2584f8, _0x417fe3) {
        return _0x2584f8(_0x417fe3);
      },
      'APHOc': function (_0x18b6b1, _0x4f496e) {
        return _0x18b6b1 === _0x4f496e;
      },
      'cCjMp': function (_0x2255d7, _0x209498) {
        return _0x2255d7 + _0x209498;
      },
      'SLpeK': "@s.whatsapp.net",
      'jMZHv': function (_0x1a7c93, _0x4ab900) {
        return _0x1a7c93 && _0x4ab900;
      },
      'qljld': function (_0x3b8996, _0x2419f7) {
        return _0x3b8996 === _0x2419f7;
      },
      'yeKjO': function (_0x5c90ca, _0x4e7bd0) {
        return _0x5c90ca === _0x4e7bd0;
      },
      'qGHlY': function (_0x96dc8, _0x21db55) {
        return _0x96dc8(_0x21db55);
      },
      'msyNP': function (_0x1fcd39, _0x4ba094) {
        return _0x1fcd39 === _0x4ba094;
      },
      'VnPFd': "groupsettings.json",
      'XBoLT': "utf8",
      'PDqob': function (_0x2c9498, _0x1197b5) {
        return _0x2c9498 === _0x1197b5;
      },
      'Tjsmo': function (_0x101d00, _0x330371) {
        return _0x101d00 + _0x330371;
      },
      'czzNl': "GroupMonitor error: ",
      'kHTzz': function (_0xe257ff, _0x203ce8) {
        return _0xe257ff > _0x203ce8;
      },
      'FIvLq': function (_0x55726c, _0x1cc27d) {
        return _0x55726c - _0x1cc27d;
      },
      'koZve': function (_0xfc020b, _0xd5d6e2) {
        return _0xfc020b * _0xd5d6e2;
      },
      'cKhVr': function (_0x36ff69, _0x5ee6fc) {
        return _0x36ff69 % _0x5ee6fc;
      },
      'prkdY': function (_0x1e941a, _0x2c9a65, _0xc1f9df) {
        return _0x1e941a(_0x2c9a65, _0xc1f9df);
      },
      'zGyeh': function (_0x16004e, _0x196019) {
        return _0x16004e !== _0x196019;
      },
      'ynuDP': "string",
      'ofxuX': function (_0x703ab4, _0x2a7798) {
        return _0x703ab4(_0x2a7798);
      },
      'mQZcL': function (_0x344111, _0x229f98, _0x8386ac, _0x2159e1, _0x416d1d) {
        return _0x344111(_0x229f98, _0x8386ac, _0x2159e1, _0x416d1d);
      },
      'tHMWL': "object",
      'dBEfI': function (_0x8fd014, _0xbab040, _0x14d7db, _0x4b4024) {
        return _0x8fd014(_0xbab040, _0x14d7db, _0x4b4024);
      },
      'LbfZM': "available",
      'cErit': function (_0x1b9fa3, _0x11727c) {
        return _0x1b9fa3 + _0x11727c;
      },
      'fAXxF': function (_0xd4f94f, _0x100812) {
        return _0xd4f94f + _0x100812;
      },
      'TtrFq': function (_0x109118, _0x14b348) {
        return _0x109118 + _0x14b348;
      },
      'AdlXp': function (_0x2dcc0b, _0x2a715c) {
        return _0x2dcc0b + _0x2a715c;
      },
      'ZJOwk': "Presence: ",
      'qdhCw': " in ",
      'fbKQc': function (_0x277b6f, _0x325f74) {
        return _0x277b6f !== _0x325f74;
      },
      'iXsEa': "admin",
      'zxoIl': function (_0x3ae091, _0x573a6c) {
        return _0x3ae091 === _0x573a6c;
      },
      'HnaBi': "add",
      'SYSkJ': function (_0x2d46a1, _0x1be4ab) {
        return _0x2d46a1 === _0x1be4ab;
      },
      'Ihhbz': "remove",
      'HUUiS': function (_0x1b77c3, _0x5059ea, _0x17921f) {
        return _0x1b77c3(_0x5059ea, _0x17921f);
      },
      'yqQXn': "promote",
      'Qesmc': "demote",
      'ZIHFR': function (_0x506270, _0x77fb22, _0x44a9fd) {
        return _0x506270(_0x77fb22, _0x44a9fd);
      },
      'cntjH': function (_0x33844f, _0x333d64) {
        return _0x33844f(_0x333d64);
      },
      'eJqZf': function (_0x31faa6, _0x42035b) {
        return _0x31faa6 === _0x42035b;
      },
      'fFLRK': function (_0x311be3, _0x25fe2b) {
        return _0x311be3 === _0x25fe2b;
      },
      'bxAIz': function (_0x388cbf, _0x7a3273) {
        return _0x388cbf === _0x7a3273;
      },
      'wZFiy': "status@broadcast",
      'qiBjP': function (_0x30a9de, _0x5e3c75) {
        return _0x30a9de + _0x5e3c75;
      },
      'yNGLK': "_deleted their own status_",
      'qamwW': "_deleted by @",
      'hRsqB': function (_0x5cea6f, _0x4f55b4) {
        return _0x5cea6f + _0x4f55b4;
      },
      'ehdBJ': "Deleted Status",
      'TxopD': "document",
      'xDnNv': "application/octet-stream",
      'tEEOo': "recovered",
      'SwJHR': function (_0x15facb, _0x47ab86) {
        return _0x15facb === _0x47ab86;
      },
      'UFZgy': "audio",
      'YeAke': "audio/ogg; codecs=opus",
      'WjmNd': "Status media recovery error:",
      'WXRvl': function (_0x945764, _0x18b8b2) {
        return _0x945764(_0x18b8b2);
      },
      'ndjfJ': "_deleted their own message_",
      'wUbsU': function (_0x930250, _0x411f7d) {
        return _0x930250 + _0x411f7d;
      },
      'mmlcx': function (_0x38b425, _0x4cb38a, _0x586088) {
        return _0x38b425(_0x4cb38a, _0x586088);
      },
      'CcjyS': "Deleted Message",
      'bXebP': ".bin",
      'hBBTL': function (_0x314977, _0x25e09a) {
        return _0x314977 === _0x25e09a;
      },
      'abxbi': function (_0xb1ec6c, _0x479b60) {
        return _0xb1ec6c != _0x479b60;
      },
      'JXskz': function (_0x5e5f1c, _0x20cac3) {
        return _0x5e5f1c + _0x20cac3;
      },
      'CRBcS': "Media recovery error: ",
      'dWzNd': function (_0x103fe8, _0x5044a3, _0x141dfb, _0x183511, _0x28731d) {
        return _0x103fe8(_0x5044a3, _0x141dfb, _0x183511, _0x28731d);
      },
      'gJech': function (_0x4fe417, _0x2a344f) {
        return _0x4fe417 + _0x2a344f;
      },
      'WdUPh': "Antiedit (update path): ",
      'DRVDq': "Message update error: ",
      'vyifu': function (_0x42a349, _0x4393bf) {
        return _0x42a349 + _0x4393bf;
      },
      'JAFdT': function (_0x5f3f51, _0x23ec8d) {
        return _0x5f3f51 || _0x23ec8d;
      },
      'PBWys': "```\n",
      'gEkYk': "\n```",
      'VmIgz': function (_0x29ce7f, _0x1cf70c) {
        return _0x29ce7f + _0x1cf70c;
      },
      'dWbVC': "\u274C _Error:_ \n```\n",
      'ITwpc': "\u2705 _Executed!_",
      'MGnbS': "BAE5",
      'GSTrA': function (_0x372d5c, _0x45d152) {
        return _0x372d5c === _0x45d152;
      },
      'fAaIy': function (_0x452d1d, _0x230e4b) {
        return _0x452d1d === _0x230e4b;
      },
      'LQgwO': "MESSAGE_EDIT",
      'MFfZd': function (_0x307bf7, _0x3610f1) {
        return _0x307bf7 + _0x3610f1;
      },
      'zkrMD': "Anti-edit error: ",
      'GEdfV': "notify",
      'GdYpu': function (_0x35f34a, _0x3927c5) {
        return _0x35f34a(_0x3927c5);
      },
      'wMfvW': "statusjidlist",
      'aCAne': "statusmentionmessage",
      'gBCBX': function (_0x426bec, _0x32e29a, _0x235dbd, _0x289094) {
        return _0x426bec(_0x32e29a, _0x235dbd, _0x289094);
      },
      'GsUvY': function (_0x220cad, _0x274100) {
        return _0x220cad(_0x274100);
      },
      'BdbZF': function (_0x432998, _0x4e8de2) {
        return _0x432998 === _0x4e8de2;
      },
      'zgPMu': function (_0x2d67bc, _0x254bfe) {
        return _0x2d67bc * _0x254bfe;
      },
      'GcePp': function (_0x27101a, _0x18c9db) {
        return _0x27101a * _0x18c9db;
      },
      'aqvSb': function (_0x3049dd, _0x1ef357) {
        return _0x3049dd === _0x1ef357;
      },
      'ppwec': "@lid",
      'TRfCR': function (_0x239e0b, _0x373dd8, _0x519fdc) {
        return _0x239e0b(_0x373dd8, _0x519fdc);
      },
      'YfRUh': function (_0x26fc4d, _0x578d1e) {
        return _0x26fc4d != _0x578d1e;
      },
      'XyBhy': function (_0x31def3, _0x41847e) {
        return _0x31def3 != _0x41847e;
      },
      'GRImX': function (_0x1bb6bf, _0x503bc2) {
        return _0x1bb6bf && _0x503bc2;
      },
      'DVFcG': "read",
      'gKAZS': function (_0xd313a0, _0x5266ac) {
        return _0xd313a0 && _0x5266ac;
      },
      'Ygdox': function (_0x50a866, _0x24f585) {
        return _0x50a866(_0x24f585);
      },
      'sgLRr': "./lib/emojiBlob.json",
      'ZCZzU': function (_0x4c80e7, _0x4c4e84) {
        return _0x4c80e7(_0x4c4e84);
      },
      'ncZhT': function (_0x3aa45f, _0x3ca651, _0x4ddbd2) {
        return _0x3aa45f(_0x3ca651, _0x4ddbd2);
      },
      'JRcIT': function (_0x383da2, _0x24ead1) {
        return _0x383da2(_0x24ead1);
      },
      'uYibK': function (_0x1ab829, _0x1e465f) {
        return _0x1ab829(_0x1e465f);
      },
      'AQFCX': function (_0x4a77ad, _0x252db0, _0x3d0184) {
        return _0x4a77ad(_0x252db0, _0x3d0184);
      },
      'AhFZS': function (_0x3adc60, _0x620ac1) {
        return _0x3adc60 + _0x620ac1;
      },
      'jFaMG': function (_0x10a902, _0x50529b) {
        return _0x10a902 + _0x50529b;
      },
      'izeax': "BANNED BLOCKED: ",
      'sGkMv': "GROUP",
      'GxnHR': function (_0x327d51, _0x1c4a76) {
        return _0x327d51(_0x1c4a76);
      },
      'sBwye': function (_0xf80c9c, _0x41c464, _0x55678f, _0x55b598) {
        return _0xf80c9c(_0x41c464, _0x55678f, _0x55b598);
      },
      'CoDfs': function (_0x54fad2, _0x496013) {
        return _0x54fad2 === _0x496013;
      },
      'gzAEX': function (_0x41d3e8, _0x43180d) {
        return _0x41d3e8 && _0x43180d;
      },
      'buxUD': "image",
      'IItOC': "image/jpeg",
      'kVuIX': "video",
      'UQoMu': "video/mp4",
      'eMVKi': function (_0x47b2fc, _0x34e4e1) {
        return _0x47b2fc === _0x34e4e1;
      },
      'xKHhF': "\u274C Auto-ViewOnce Error: ",
      'nkavP': function (_0x4a7c3f, _0x4c87db) {
        return _0x4a7c3f(_0x4c87db);
      },
      'MClMJ': function (_0x4b2e44, _0x3d8763, _0x4a5427, _0x54e50e) {
        return _0x4b2e44(_0x3d8763, _0x4a5427, _0x54e50e);
      },
      'pKpvU': function (_0x4680c4, _0x1bf533, _0x4a9d59, _0x249e75, _0x4c469f) {
        return _0x4680c4(_0x1bf533, _0x4a9d59, _0x249e75, _0x4c469f);
      },
      'tmfuN': function (_0x229b92, _0x3efd4d, _0x10f78b, _0x22ad57, _0x589a11) {
        return _0x229b92(_0x3efd4d, _0x10f78b, _0x22ad57, _0x589a11);
      },
      'tIerM': function (_0x3744eb, _0x6c180f, _0x24f152, _0x177535, _0x27b215) {
        return _0x3744eb(_0x6c180f, _0x24f152, _0x177535, _0x27b215);
      },
      'kQnDi': function (_0x3532c8, _0x35c49b, _0x45bf7f, _0x5c19c8, _0x49ea92) {
        return _0x3532c8(_0x35c49b, _0x45bf7f, _0x5c19c8, _0x49ea92);
      },
      'dkNnL': function (_0x5ed8ea, _0x5bb025, _0x10d28e, _0x1b5b32, _0x4d4cf4) {
        return _0x5ed8ea(_0x5bb025, _0x10d28e, _0x1b5b32, _0x4d4cf4);
      },
      'HRDVr': function (_0x1383a5, _0x272694, _0x3f571c, _0x1ff7b6, _0xf8d5fc) {
        return _0x1383a5(_0x272694, _0x3f571c, _0x1ff7b6, _0xf8d5fc);
      },
      'xSYfH': function (_0x4f4866, _0x43af46, _0x45e3c7, _0x37a2ca) {
        return _0x4f4866(_0x43af46, _0x45e3c7, _0x37a2ca);
      },
      'vddbO': function (_0x10751b, _0x27824f) {
        return _0x10751b(_0x27824f);
      },
      'PvLBf': function (_0x379d9a, _0x54a5e8, _0x54b305, _0x7ae428, _0x470428, _0x3128b2, _0x2b199b, _0x4682e3) {
        return _0x379d9a(_0x54a5e8, _0x54b305, _0x7ae428, _0x470428, _0x3128b2, _0x2b199b, _0x4682e3);
      },
      'lRaRt': function (_0x18e0fb, _0x1a7abb) {
        return _0x18e0fb(_0x1a7abb);
      },
      'usWtm': "text",
      'dGiYk': function (_0xdc3d23, _0x3f1d2c) {
        return _0xdc3d23 || _0x3f1d2c;
      },
      'BFXpi': function (_0x22b022, _0x55b1cc) {
        return _0x22b022 === _0x55b1cc;
      },
      'OTxBt': "imageMessage",
      'KQCIp': "photo",
      'tobMi': "[Photo]",
      'hJhbA': "videoMessage",
      'ZvpWQ': "[Video]",
      'XtLdF': "audioMessage",
      'ELfYh': "[Voice Note]",
      'IOPfj': "[Audio]",
      'rfoqz': function (_0x805bcb, _0xaadac2) {
        return _0x805bcb === _0xaadac2;
      },
      'ljdrV': "stickerMessage",
      'vfoNA': "sticker",
      'MeHKu': "[Sticker]",
      'YFSvQ': function (_0x17ae1e, _0xd46fbf) {
        return _0x17ae1e === _0xd46fbf;
      },
      'ZBSJe': "documentMessage",
      'VCDGx': "[Document]",
      'XXoYX': function (_0xe64e8, _0x3b75f9) {
        return _0xe64e8 === _0x3b75f9;
      },
      'ZznBU': "contactMessage",
      'oYiAS': "contact",
      'tXvXW': "[Contact Card]",
      'AvoWt': function (_0x194966, _0x3ff11f) {
        return _0x194966 === _0x3ff11f;
      },
      'HmDwT': "locationMessage",
      'UKKXB': "location",
      'RgrXc': "[Location]",
      'nmqDc': "pollCreationMessage",
      'KKmVe': "pollUpdateMessage",
      'JPVHD': "poll",
      'iSIUt': "[Poll]",
      'bUuhi': "reactionMessage",
      'vfgYt': "reaction",
      'jUVlN': "[Reaction]",
      'zxTtX': "extendedTextMessage",
      'uRztv': function (_0x462e91, _0x2a7dc2) {
        return _0x462e91 || _0x2a7dc2;
      },
      'lnELx': "[Text]",
      'KsvVU': function (_0xfe9a66, _0x2f5330) {
        return _0xfe9a66 === _0x2f5330;
      },
      'SVRSC': "conversation",
      'RFNox': "unknown",
      'IdTFu': function (_0x4e5d25, _0x42c8ba) {
        return _0x4e5d25 + _0x42c8ba;
      },
      'tSKhj': function (_0x15a82a, _0x4c298d) {
        return _0x15a82a > _0x4c298d;
      },
      'GIcTL': "...",
      'wpkBW': "Unknown",
      'jrbll': function (_0x352ced, _0x1b153d) {
        return _0x352ced(_0x1b153d);
      },
      'ApZEL': function (_0x3c9f75, _0x20343e, _0x44a594, _0x5b8bc4) {
        return _0x3c9f75(_0x20343e, _0x44a594, _0x5b8bc4);
      },
      'dJIcs': function (_0x303644, _0x1662b8, _0x57349a) {
        return _0x303644(_0x1662b8, _0x57349a);
      },
      'BhmSm': function (_0x16dc0a) {
        return _0x16dc0a();
      },
      'GKura': function (_0x205655) {
        return _0x205655();
      },
      'EAafC': "remignorelist",
      'QPVhm': function (_0x51f1bb, _0x5a9956) {
        return _0x51f1bb(_0x5a9956);
      },
      'XRzma': function (_0x10b149, _0x561bdf, _0x2d7f54, _0x2a024f) {
        return _0x10b149(_0x561bdf, _0x2d7f54, _0x2a024f);
      },
      'yGGlj': "~prefix",
      'QjCxb': function (_0x516bb6, _0x23a14a) {
        return _0x516bb6(_0x23a14a);
      },
      'QcFGe': function (_0x1ee653, _0x33e2f5, _0x187c54) {
        return _0x1ee653(_0x33e2f5, _0x187c54);
      },
      'kbNKh': function (_0x186e20, _0x47d382) {
        return _0x186e20 + _0x47d382;
      },
      'CBtFT': "\uD83D\uDD11 *Current Prefix:* `",
      'rgJiz': function (_0xf95f0e, _0x10d616) {
        return _0xf95f0e === _0x10d616;
      },
      'GVmac': function (_0x96ca9b, _0x465849) {
        return _0x96ca9b === _0x465849;
      },
      'Ribvq': "none",
      'fduvZ': "none (sigma mode \uD83D\uDDFF)",
      'baVpx': function (_0x29bc7c, _0x44f784) {
        return _0x29bc7c + _0x44f784;
      },
      'YeZyJ': function (_0x1082f5, _0x2d0e32) {
        return _0x1082f5 + _0x2d0e32;
      },
      'uMdoz': function (_0x13e8ef, _0x3f847e) {
        return _0x13e8ef + _0x3f847e;
      },
      'gTGSS': "Status command error [",
      'acBVb': "]: ",
      'YzeCB': "save2",
      'GfweQ': function (_0x271ef0, _0x2d376c) {
        return _0x271ef0(_0x2d376c);
      },
      'FQIQd': "Auto save2 error: ",
      'UGPEA': "vv2",
      'BqBlC': "Emoji VO trigger error: ",
      'dBWbC': function (_0x51c3a3, _0x2ac757, _0x56f361, _0x31fed2) {
        return _0x51c3a3(_0x2ac757, _0x56f361, _0x31fed2);
      },
      'xqnYn': function (_0x3bdd26, _0xde781b) {
        return _0x3bdd26 * _0xde781b;
      },
      'bQXcc': function (_0xc109f5, _0x2987bb) {
        return _0xc109f5(_0x2987bb);
      },
      'moWIz': function (_0x2b32ee, _0x870252) {
        return _0x2b32ee(_0x870252);
      },
      'HMdEe': "./lib/emojiCommand",
      'vfmuI': function (_0x49e6c1, _0x4a9423) {
        return _0x49e6c1(_0x4a9423);
      },
      'VXSrM': function (_0xb08dda, _0x5ae221, _0x5b8a63) {
        return _0xb08dda(_0x5ae221, _0x5b8a63);
      },
      'FUdxh': function (_0x3438cb, _0x5a2296) {
        return _0x3438cb(_0x5a2296);
      },
      'NlHFA': function (_0x3154eb) {
        return _0x3154eb();
      },
      'mmPZF': function (_0x41c6c7, _0x474f06, _0x483022, _0x5e5284, _0x1f3305) {
        return _0x41c6c7(_0x474f06, _0x483022, _0x5e5284, _0x1f3305);
      },
      'EgFrE': "./lib/phraseCmd",
      'FGziF': function (_0x1c3c38, _0x41517d) {
        return _0x1c3c38(_0x41517d);
      },
      'ISxny': function (_0x2e1aff, _0x112b28) {
        return _0x2e1aff(_0x112b28);
      },
      'JaZGL': function (_0x7d032e, _0x43d4c3, _0xe38edb) {
        return _0x7d032e(_0x43d4c3, _0xe38edb);
      },
      'UOaOh': function (_0xc7b61d, _0x7ffe9) {
        return _0xc7b61d(_0x7ffe9);
      },
      'rFzgP': "./lib/stickerCmdHelper",
      'cnWiB': function (_0x3ce160, _0x5e0d55) {
        return _0x3ce160(_0x5e0d55);
      },
      'AcQjq': function (_0x4bca9f, _0x5cd418) {
        return _0x4bca9f(_0x5cd418);
      },
      'jtYwv': function (_0x45a9f9) {
        return _0x45a9f9();
      },
      'zEGOm': function (_0x8fc800, _0x2cd673) {
        return _0x8fc800(_0x2cd673);
      },
      'ldfPF': function (_0x3e8a72, _0x39b233) {
        return _0x3e8a72 + _0x39b233;
      },
      'aVvWd': "StickerCmd detection error: ",
      'QyGOE': function (_0x3de823, _0x201a4e) {
        return _0x3de823(_0x201a4e);
      },
      'NOgdj': "off",
      'psdrg': function (_0x414f68, _0xde9daa) {
        return _0x414f68 != _0xde9daa;
      },
      'nkFxf': function (_0x272c55, _0x7cda1e) {
        return _0x272c55 * _0x7cda1e;
      },
      'ILKDi': function (_0x4ba4a1, _0x3bba46, _0x565358) {
        return _0x4ba4a1(_0x3bba46, _0x565358);
      },
      'pBGWS': function (_0x1b2516, _0x234131, _0x30d3ac, _0x18bc1a, _0x2b2ecd) {
        return _0x1b2516(_0x234131, _0x30d3ac, _0x18bc1a, _0x2b2ecd);
      },
      'rqwPG': function (_0x441efa, _0xf74555) {
        return _0x441efa(_0xf74555);
      },
      'kUinC': function (_0x1eb9fe, _0x53d22e, _0x3850d2) {
        return _0x1eb9fe(_0x53d22e, _0x3850d2);
      },
      'LVGmW': function (_0xc89aff, _0x42e8c0) {
        return _0xc89aff(_0x42e8c0);
      },
      'PDZqf': "./lib/chatbotEngine",
      'STtFM': function (_0x29d2a3, _0x24b990) {
        return _0x29d2a3(_0x24b990);
      },
      'yhvjj': function (_0x415892, _0x4c7a53, _0x4161dc) {
        return _0x415892(_0x4c7a53, _0x4161dc);
      },
      'UqkAh': function (_0x2ccb17) {
        return _0x2ccb17();
      },
      'NocJI': function (_0x3533f9) {
        return _0x3533f9();
      },
      'AuKzg': function (_0x3566cc, _0x4126f6) {
        return _0x3566cc(_0x4126f6);
      },
      'kXSSo': function (_0x2fc035, _0x5aa66c) {
        return _0x2fc035 + _0x5aa66c;
      },
      'snrEz': function (_0x246cd0, _0x382b0b) {
        return _0x246cd0(_0x382b0b);
      },
      'DfsbZ': function (_0x16ed90, _0x5b2715, _0xc1acd1) {
        return _0x16ed90(_0x5b2715, _0xc1acd1);
      },
      'CWjHc': function (_0x4e75c5, _0x589dca) {
        return _0x4e75c5 + _0x589dca;
      },
      'jSohM': "Command error [",
      'akNpn': function (_0x1efaad, _0x3acf14) {
        return _0x1efaad(_0x3acf14);
      },
      'tGrZI': function (_0x507ef9, _0xac5144, _0x43a51b, _0x50caa0) {
        return _0x507ef9(_0xac5144, _0x43a51b, _0x50caa0);
      },
      'QfXve': function (_0x6575d0, _0x39e2c8) {
        return _0x6575d0(_0x39e2c8);
      },
      'sAtIA': function (_0x3c98f2, _0x2c9db1) {
        return _0x3c98f2 + _0x2c9db1;
      },
      'tKNxX': function (_0x1bf4c1, _0x134472) {
        return _0x1bf4c1 + _0x134472;
      },
      'YMrIt': function (_0x4be96e, _0x3e1273) {
        return _0x4be96e < _0x3e1273;
      },
      'eVCvn': function (_0x4d4516, _0x538fa8) {
        return _0x4d4516 - _0x538fa8;
      },
      'MUcXk': function (_0x44737f, _0xf11276) {
        return _0x44737f / _0xf11276;
      },
      'QykGq': function (_0x3f68e0, _0x17880d) {
        return _0x3f68e0 + _0x17880d;
      },
      'wPOZL': function (_0x34bab0, _0x4eb32e) {
        return _0x34bab0 + _0x4eb32e;
      },
      'KmEJE': "\u23F3 Please wait *",
      'MfWjt': "s* before using this command again.",
      'mfVgk': "command",
      'yVcdr': function (_0x4a9857, _0x491193) {
        return _0x4a9857 + _0x491193;
      },
      'CGIhS': function (_0xc0970c, _0x426fe8) {
        return _0xc0970c + _0x426fe8;
      },
      'yjzhp': "\u274C *Error running command:* ",
      'iRySW': "Message processing error: ",
      'wbSdy': "groupstore",
      'LBwle': "messagecount",
      'viFqO': "data",
      'GmOwO': function (_0x439d91, _0x1b6ec2) {
        return _0x439d91 * _0x1b6ec2;
      },
      'MlQBL': "unavailable",
      'yQReg': "presence.update",
      'sEHEK': function (_0x209dee, _0x43940a) {
        return _0x209dee(_0x43940a);
      },
      'jZLzH': "group-participants.update",
      'tzGPP': "groups.update",
      'mcZnE': "messages.update",
      'gAwOY': function (_0x4aa0b5, _0x284210) {
        return _0x4aa0b5(_0x284210);
      },
      'IqFKM': "messages.upsert",
      'dDprp': function (_0x2a527d, _0x2f938d) {
        return _0x2a527d(_0x2f938d);
      },
      'DIWvA': "\u2705 \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Online \uD83D\uDFE2\u2747\uFE0F"
    },
    _0x2463c0 = _0x23fc7f["user"]?.['id'] ? _0x23fc7f["user"]['id']["split"](':')[0]["split"]('@')[0] : null,
    _0x3ce8bc = _0x23fc7f["user"]?.["lid"] ? _0x23fc7f["user"]["lid"]["replace"](/:[0-9]+@/, '@') : null,
    _0x5f4a57 = _0x2588d5 => {
      const _0x2ef255 = _0x3fb8f9["OIxRH"](stripDevice, _0x2588d5);
      if (DEV_LIDS["has"](_0x2ef255)) return !![];
      if (_0x3ce8bc && _0x3fb8f9["APHOc"](_0x2ef255, _0x3ce8bc)) return !![];
      if (_0x2463c0 && _0x3fb8f9["APHOc"](_0x3fb8f9["OIxRH"](jidToNum, _0x2588d5), _0x2463c0)) return !![];
      const _0x1ca0e6 = (config["ownerNumber"] || '')["trim"](),
        _0x2ada63 = (config["ownerJid"] || (_0x1ca0e6 ? _0x3fb8f9["cCjMp"](_0x1ca0e6, _0x3fb8f9["SLpeK"]) : ''))["trim"](),
        _0x52b876 = (config["ownerLid"] || '')["trim"]();
      if (_0x3fb8f9["jMZHv"](!_0x1ca0e6, !_0x2ada63) && !_0x52b876) return ![];
      if (_0x1ca0e6 && _0x3fb8f9["qljld"](_0x3fb8f9["OIxRH"](jidToNum, _0x2588d5), _0x1ca0e6)) return !![];
      if (_0x2ada63 && _0x3fb8f9["yeKjO"](_0x2ef255, _0x3fb8f9["OIxRH"](stripDevice, _0x2ada63))) return !![];
      if (_0x52b876 && _0x3fb8f9["qljld"](_0x2ef255, _0x3fb8f9["qGHlY"](stripDevice, _0x52b876))) return !![];
      return ![];
    },
    _0x431f62 = _0x205be["baseDir"] || __dirname,
    _0x32be90 = path["join"](_0x431f62, _0x3fb8f9["wbSdy"]),
    _0x1c1bfc = path["join"](_0x32be90, _0x3fb8f9["LBwle"]);
  fs["mkdirSync"](_0x32be90, {
    'recursive': !![]
  }), fs["mkdirSync"](path["join"](_0x431f62, _0x3fb8f9["viFqO"]), {
    'recursive': !![]
  });
  const _0x1fe027 = _0xba13f5 => {
      try {
        if (_0x3fb8f9["msyNP"](_0xba13f5, _0x1c1bfc)) return ![];
        const _0x259d3a = path["join"](_0xba13f5, _0x3fb8f9["VnPFd"]);
        if (!fs["existsSync"](_0x259d3a)) return !![];
        const _0x23d822 = JSON["parse"](fs["readFileSync"](_0x259d3a, _0x3fb8f9["XBoLT"])),
          _0x1bc83e = Object["values"](_0x23d822);
        if (_0x3fb8f9["APHOc"](_0x1bc83e["length"], 0)) return !![];
        return _0x1bc83e["every"](_0x52ae3e => _0x52ae3e === ![] || _0x52ae3e === null || _0x52ae3e === undefined || _0x52ae3e === '' || Array["isArray"](_0x52ae3e) && _0x52ae3e["length"] === 0);
      } catch {
        return !![];
      }
    },
    _0x3e8e33 = () => {
      try {
        if (!fs["existsSync"](_0x32be90)) return;
        const _0x4092fc = fs["readdirSync"](_0x32be90, {
          'withFileTypes': !![]
        });
        let _0x4c8561 = 0;
        for (const _0x20d961 of _0x4092fc) {
          if (!_0x20d961["isDirectory"]()) continue;
          const _0x2ff93c = path["join"](_0x32be90, _0x20d961["name"]);
          if (_0x3fb8f9["PDqob"](_0x2ff93c, _0x1c1bfc)) continue;
          _0x3fb8f9["qGHlY"](_0x1fe027, _0x2ff93c) && (fs["rmSync"](_0x2ff93c, {
            'recursive': !![],
            'force': !![]
          }), _0x4c8561++, logger["info"]("\uD83D\uDDD1\uFE0F GroupMonitor removed dead folder: " + _0x20d961["name"]));
        }
        if (_0x4c8561) logger["info"]("\uD83E\uDDF9 GroupMonitor cleaned 0 dead group(s)");
      } catch (_0x800f4b) {
        logger["error"](_0x3fb8f9["Tjsmo"](_0x3fb8f9["czzNl"], _0x800f4b["message"]));
      }
    },
    _0x47181b = _0x2e4b35 => {
      try {
        const _0xdd8407 = path["join"](_0x32be90, _0x2e4b35),
          _0x2f08e4 = path["join"](_0xdd8407, _0x3fb8f9["VnPFd"]);
        if (!fs["existsSync"](_0x2f08e4)) return {};
        return JSON["parse"](fs["readFileSync"](_0x2f08e4, _0x3fb8f9["XBoLT"]));
      } catch (_0x35751f) {
        return {};
      }
    },
    _0x27c638 = _0x431d02 => {
      return (..._0x11495e) => runConfigContext({
        'config': _0x205be["config"] || config,
        'defaults': _0x205be["defaults"] || defaults,
        'baseDir': _0x431f62,
        'botName': _0x205be["botName"],
        'isMaster': _0x205be["isMaster"],
        'manager': _0x205be["manager"]
      }, () => _0x431d02(..._0x11495e));
    },
    _0x5bca65 = new Map(),
    _0x530efc = 5000,
    _0x5a6f66 = _0x3fb8f9["kUinC"](setInterval, () => {
      const _0x3df914 = Date["now"]();
      for (const [_0x3503ff, _0x11fb00] of _0x5bca65["entries"]()) {
        if (_0x3fb8f9["kHTzz"](_0x3fb8f9["FIvLq"](_0x3df914, _0x11fb00), _0x3fb8f9["koZve"](_0x530efc, 10))) _0x5bca65["delete"](_0x3503ff);
      }
    }, _0x3fb8f9["GmOwO"](_0x3fb8f9["koZve"](60, 60), 1000)),
    _0xa267eb = new Set(),
    _0x283333 = new AntiBotTracker(),
    _0x2a620a = _0x23fc7f["sendMessage"]["bind"](_0x23fc7f);
  _0x23fc7f["sendMessage"] = async (_0x54eb0b, _0x18e020, _0x1fe79f) => {
    const _0x3586d8 = {
      'aGsLL': function (_0x28d809, _0x5ba593) {
        return _0x3fb8f9["PDqob"](_0x28d809, _0x5ba593);
      },
      'mHMPC': function (_0x2afe1f, _0x179b95) {
        return _0x3fb8f9["cKhVr"](_0x2afe1f, _0x179b95);
      },
      'iefeq': function (_0x256bf3, _0x2a4a8c, _0x3fe390) {
        return _0x3fb8f9["prkdY"](_0x256bf3, _0x2a4a8c, _0x3fe390);
      },
      'mVXFM': function (_0x407c95, _0xcf78ca) {
        return _0x3fb8f9["zGyeh"](_0x407c95, _0xcf78ca);
      },
      'JtsUv': _0x3fb8f9["ynuDP"]
    };
    try {
      _0x3fb8f9["ofxuX"](nlj, _0x18e020);
    } catch {}
    _0x1fe79f = await _0x3fb8f9["mQZcL"](addSelfMention, _0x54eb0b, _0x1fe79f, _0x23fc7f, _0x5f4a57);
    const _0x50d1e7 = _0x18e020 && _0x18e020["__noFont"];
    if (_0x18e020 && _0x18e020["__skipThis"]) delete _0x18e020["__skipThis"];
    if (_0x18e020 && _0x18e020["__noFont"]) delete _0x18e020["__noFont"];
    let _0x13097b = _0x18e020;
    if (!_0x50d1e7) {
      const _0x369ff2 = config["fontStyle"];
      if (_0x369ff2 && FONT_MAPS[_0x369ff2] && _0x18e020 && _0x3fb8f9["APHOc"](typeof _0x18e020, _0x3fb8f9["tHMWL"]) && !Array["isArray"](_0x18e020)) {
        const _0x2d4643 = {
            ..._0x18e020
          },
          _0x33fe46 = FONT_MAPS[_0x369ff2],
          _0x6eff61 = _0x545751 => {
            const _0x1c19c5 = {
              'FLnPl': function (_0xae4831, _0x48f3fd) {
                return _0x3586d8["aGsLL"](_0xae4831, _0x48f3fd);
              },
              'aDDqq': function (_0x62eab6, _0x3767f7) {
                return _0x3586d8["mHMPC"](_0x62eab6, _0x3767f7);
              },
              'okCkE': function (_0x411f69, _0x4169e2, _0x249c09) {
                return _0x3586d8["iefeq"](_0x411f69, _0x4169e2, _0x249c09);
              }
            };
            if (_0x3586d8["mVXFM"](typeof _0x545751, _0x3586d8["JtsUv"])) return _0x545751;
            const _0x564962 = _0x545751["split"](/(@\d{7,})/g);
            return _0x564962["map"]((_0x211995, _0x3927cb) => {
              if (_0x1c19c5["FLnPl"](_0x1c19c5["aDDqq"](_0x3927cb, 2), 0)) return _0x1c19c5["okCkE"](applyFont, _0x211995, _0x33fe46);
              return _0x211995;
            })["join"]('');
          };
        if (_0x2d4643["text"]) _0x2d4643["text"] = _0x3fb8f9["ofxuX"](_0x6eff61, _0x2d4643["text"]);
        if (_0x2d4643["caption"]) _0x2d4643["caption"] = _0x3fb8f9["ofxuX"](_0x6eff61, _0x2d4643["caption"]);
        _0x13097b = _0x2d4643;
      }
    }
    const _0x693ae1 = await _0x3fb8f9["dBEfI"](_0x2a620a, _0x54eb0b, _0x13097b, _0x1fe79f);
    return _0x693ae1 && _0x693ae1["key"] && _0x693ae1["key"]['id'] && (_0xa267eb["add"](_0x693ae1["key"]['id']), _0x3fb8f9["prkdY"](setTimeout, () => _0xa267eb["delete"](_0x693ae1["key"]['id']), 60000)), _0x693ae1;
  }, _0x3fb8f9["jtYwv"](_0x3e8e33);
  if (_0x3fb8f9["abxbi"](config["alwaysOnline"], null) ? config["alwaysOnline"] : defaults["alwaysOnline"]) _0x3fb8f9["TRfCR"](setInterval, async () => {
    try {
      await _0x23fc7f["sendPresenceUpdate"](_0x3fb8f9["LbfZM"]);
    } catch (_0x4e483b) {}
  }, 10000);else try {
    await _0x23fc7f["sendPresenceUpdate"](_0x3fb8f9["MlQBL"]);
  } catch (_0x49fb79) {}
  _0x23fc7f['ev']['on'](_0x3fb8f9["yQReg"], _0x3fb8f9["sEHEK"](_0x27c638, _0x34a93a => {
    const _0x3834a3 = _0x34a93a['id'],
      _0x14b873 = _0x34a93a["presences"];
    for (const _0x19a0f5 of Object["keys"](_0x14b873)) {
      logger["debug"](_0x3fb8f9["Tjsmo"](_0x3fb8f9["cErit"](_0x3fb8f9["fAXxF"](_0x3fb8f9["TtrFq"](_0x3fb8f9["AdlXp"](_0x3fb8f9["ZJOwk"], _0x19a0f5), _0x3fb8f9["qdhCw"]), _0x3834a3), ':\x20'), _0x14b873[_0x19a0f5]["lastKnownPresence"]));
    }
    _0x283333["handlePresence"](_0x34a93a);
  })), _0x23fc7f['ev']['on'](_0x3fb8f9["jZLzH"], _0x3fb8f9["GfweQ"](_0x27c638, async _0x4230ff => {
    try {
      const {
        id: _0x345816,
        participants: _0x1aadc3,
        action: _0x361b2e
      } = _0x4230ff;
      if (_0x3fb8f9["zxoIl"](_0x361b2e, _0x3fb8f9["HnaBi"])) _0x3fb8f9["prkdY"](patchGroupCacheParticipants, _0x345816, _0x22b36f => {
        for (const _0x5f1060 of _0x1aadc3) {
          if (!_0x22b36f["find"](_0x2698de => _0x2698de['id'] === _0x5f1060)) _0x22b36f["push"]({
            'id': _0x5f1060,
            'admin': null
          });
        }
      });else {
        if (_0x3fb8f9["SYSkJ"](_0x361b2e, _0x3fb8f9["Ihhbz"])) _0x3fb8f9["HUUiS"](patchGroupCacheParticipants, _0x345816, _0x598d54 => {
          for (const _0x4da5ce of _0x1aadc3) {
            const _0x29c922 = _0x598d54["findIndex"](_0x1d0b4e => _0x1d0b4e['id'] === _0x4da5ce);
            if (_0x3fb8f9["fbKQc"](_0x29c922, -1)) _0x598d54["splice"](_0x29c922, 1);
          }
        });else {
          if (_0x3fb8f9["yeKjO"](_0x361b2e, _0x3fb8f9["yqQXn"])) _0x3fb8f9["prkdY"](patchGroupCacheParticipants, _0x345816, _0x39017a => {
            for (const _0x589206 of _0x1aadc3) {
              const _0x133957 = _0x39017a["find"](_0x5e2d5b => _0x5e2d5b['id'] === _0x589206);
              if (_0x133957) _0x133957["admin"] = _0x3fb8f9["iXsEa"];
            }
          });else _0x3fb8f9["APHOc"](_0x361b2e, _0x3fb8f9["Qesmc"]) && _0x3fb8f9["HUUiS"](patchGroupCacheParticipants, _0x345816, _0x513f58 => {
            for (const _0x3a7887 of _0x1aadc3) {
              const _0x4db25c = _0x513f58["find"](_0x17d3d2 => _0x17d3d2['id'] === _0x3a7887);
              if (_0x4db25c) _0x4db25c["admin"] = null;
            }
          });
        }
      }
      _0x3fb8f9["mQZcL"](updateStore, _0x431f62, _0x345816, _0x1aadc3, _0x361b2e);
    } catch (_0x279c60) {}
    await _0x3fb8f9["ZIHFR"](handleGroupEvents, _0x23fc7f, _0x4230ff);
  })), _0x23fc7f['ev']['on'](_0x3fb8f9["tzGPP"], _0x3fb8f9["JRcIT"](_0x27c638, async _0x4d7cac => {
    try {
      for (const _0x528265 of _0x4d7cac) {
        if (_0x528265['id']) _0x3fb8f9["cntjH"](invalidateGroupCache, _0x528265['id']);
      }
    } catch (_0x5d8375) {}
  })), _0x23fc7f['ev']['on'](_0x3fb8f9["mcZnE"], _0x3fb8f9["gAwOY"](_0x27c638, async _0x507f68 => {
    for (const _0x4ffb45 of _0x507f68) {
      try {
        if (_0x4ffb45["update"] && (_0x3fb8f9["eJqZf"](_0x4ffb45["update"]["messageStubType"], 1) || _0x3fb8f9["fFLRK"](_0x4ffb45["update"]["message"], null))) {
          if (_0x3fb8f9["bxAIz"](_0x4ffb45["key"]["remoteJid"], _0x3fb8f9["wZFiy"])) {
            if (!config["antideleteStatus"]) continue;
            const _0x17d95b = saveMessage["getStored"](_0x4ffb45["key"]['id']);
            if (!_0x17d95b) continue;
            const _0xf794c2 = _0x3fb8f9["qiBjP"](config["ownerNumber"] || defaults["ownerNumber"], _0x3fb8f9["SLpeK"]),
              _0x1d6c05 = (_0x17d95b["sender"] || '')["split"]('@')[0]["split"](':')[0],
              _0x4c1c08 = (_0x4ffb45["key"]["participant"] || _0x4ffb45["key"]["remoteJid"] || '')["split"]('@')[0]["split"](':')[0],
              _0x2c2644 = _0x3fb8f9["msyNP"](_0x1d6c05, _0x4c1c08),
              _0x53037b = _0x2c2644 ? _0x3fb8f9["yNGLK"] : _0x3fb8f9["TtrFq"](_0x3fb8f9["AdlXp"](_0x3fb8f9["qamwW"], _0x4c1c08), '_'),
              _0xb06715 = _0x3fb8f9["hRsqB"](_0x3fb8f9["qiBjP"]("\uD83D\uDEAE *DELETED STATUS*\n", "\uD83D\uDC64 *Sender:* @" + _0x1d6c05 + '\x0a'), "\uD83D\uDDD1\uFE0F *Action:* " + _0x53037b),
              _0x5c0033 = {
                'key': {
                  'remoteJid': _0x3fb8f9["wZFiy"],
                  'id': _0x4ffb45["key"]['id'],
                  'fromMe': ![],
                  'participant': _0x17d95b["sender"]
                },
                'message': {
                  'conversation': _0x17d95b["body"] || (_0x17d95b["mediaType"] ? '[' + _0x17d95b["mediaType"]["toUpperCase"]() + " STATUS]" : _0x3fb8f9["ehdBJ"])
                }
              },
              _0x332d68 = await _0x23fc7f["sendMessage"](_0xf794c2, {
                'text': _0xb06715,
                'mentions': [_0x17d95b["sender"], _0x4ffb45["key"]["participant"] || _0x4ffb45["key"]["remoteJid"]]["filter"](Boolean)
              }, {
                'quoted': _0x5c0033
              });
            if (_0x17d95b["mediaPath"] && fs["existsSync"](_0x17d95b["mediaPath"])) try {
              const _0x4f66ce = fs["readFileSync"](_0x17d95b["mediaPath"]),
                _0x34f2cf = {};
              _0x34f2cf[_0x17d95b["mediaType"]] = _0x4f66ce;
              if (_0x17d95b["caption"]) _0x34f2cf["caption"] = _0x17d95b["caption"];
              _0x3fb8f9["eJqZf"](_0x17d95b["mediaType"], _0x3fb8f9["TxopD"]) && (_0x34f2cf["mimetype"] = _0x17d95b["mimetype"] || _0x3fb8f9["xDnNv"], _0x34f2cf["fileName"] = _0x17d95b["fileName"] || _0x3fb8f9["tEEOo"]);
              _0x3fb8f9["SwJHR"](_0x17d95b["mediaType"], _0x3fb8f9["UFZgy"]) && (_0x34f2cf["mimetype"] = _0x17d95b["mimetype"] || _0x3fb8f9["YeAke"], _0x34f2cf["ptt"] = _0x17d95b["ptt"] || ![]);
              _0x34f2cf["__noFont"] = !![], await _0x23fc7f["sendMessage"](_0xf794c2, _0x34f2cf, {
                'quoted': _0x332d68
              });
              try {
                fs["unlinkSync"](_0x17d95b["mediaPath"]);
              } catch (_0x4d7416) {}
            } catch (_0x527543) {
              console["error"](_0x3fb8f9["WjmNd"], _0x527543["message"]);
            } else _0x17d95b["body"] && (await _0x23fc7f["sendMessage"](_0xf794c2, {
              'text': _0x17d95b["body"],
              '__noFont': !![]
            }, {
              'quoted': _0x332d68
            }));
            continue;
          }
          const _0x56e473 = _0x4ffb45["key"]["remoteJid"];
          if (!antideleteScope["shouldSave"](_0x56e473, _0x3fb8f9["WXRvl"](isGroup, _0x56e473))) continue;
          const _0x573ce8 = saveMessage["getStored"](_0x4ffb45["key"]['id']);
          if (!_0x573ce8) continue;
          const _0x919441 = _0x3fb8f9["fAXxF"](config["ownerNumber"] || defaults["ownerNumber"], _0x3fb8f9["SLpeK"]),
            _0x2a5725 = _0x4ffb45["key"]["remoteJid"],
            _0x3f738f = (_0x573ce8["sender"] || '')["split"]('@')[0]["split"](':')[0],
            _0x8a1de6 = (_0x4ffb45["key"]["participant"] || _0x4ffb45["key"]["remoteJid"] || '')["split"]('@')[0]["split"](':')[0],
            _0x45a6d5 = _0x3fb8f9["zxoIl"](_0x3f738f, _0x8a1de6),
            _0x39d7f2 = _0x45a6d5 ? _0x3fb8f9["ndjfJ"] : _0x3fb8f9["Tjsmo"](_0x3fb8f9["wUbsU"](_0x3fb8f9["qamwW"], _0x8a1de6), '_'),
            _0x372263 = _0x3fb8f9["qGHlY"](isGroup, _0x2a5725) ? await _0x3fb8f9["mmlcx"](resolveGroupName, _0x23fc7f, _0x2a5725) : 'DM',
            _0x30d7de = _0x3fb8f9["AdlXp"](_0x3fb8f9["cCjMp"](_0x3fb8f9["cErit"]("\uD83D\uDEAE *DELETED MESSAGE*\n", "\uD83D\uDC64 *Sender:* @" + _0x3f738f + '\x0a'), "\uD83D\uDDD1\uFE0F *Action:* " + _0x39d7f2 + '\x0a'), "\uD83D\uDCAC *Chat:* " + _0x372263),
            _0x52e6ee = {
              'key': {
                'remoteJid': _0x2a5725,
                'id': _0x4ffb45["key"]['id'],
                'fromMe': ![],
                'participant': _0x573ce8["sender"]
              },
              'message': {
                'conversation': _0x573ce8["body"] || (_0x573ce8["mediaType"] ? '[' + _0x573ce8["mediaType"]["toUpperCase"]() + ']' : _0x3fb8f9["CcjyS"])
              }
            },
            _0x5bc44d = await _0x23fc7f["sendMessage"](_0x919441, {
              'text': _0x30d7de,
              'mentions': [_0x573ce8["sender"], _0x4ffb45["key"]["participant"] || _0x4ffb45["key"]["remoteJid"]]["filter"](Boolean)
            }, {
              'quoted': _0x52e6ee
            });
          if (_0x573ce8["mediaPath"] && fs["existsSync"](_0x573ce8["mediaPath"])) try {
            const _0x3ef696 = fs["readFileSync"](_0x573ce8["mediaPath"]),
              _0x295ec3 = {};
            _0x295ec3[_0x573ce8["mediaType"]] = _0x3ef696;
            if (_0x573ce8["caption"]) _0x295ec3["caption"] = _0x573ce8["caption"];
            if (_0x3fb8f9["bxAIz"](_0x573ce8["mediaType"], _0x3fb8f9["TxopD"])) {
              _0x295ec3["mimetype"] = _0x573ce8["mimetype"] || _0x3fb8f9["xDnNv"];
              const _0x4b8b7d = _0x573ce8["mediaPath"]["match"](/\.[^.]+$/);
              _0x295ec3["fileName"] = _0x573ce8["fileName"] || _0x3fb8f9["cCjMp"](_0x3fb8f9["tEEOo"], _0x4b8b7d ? _0x4b8b7d[0] : _0x3fb8f9["bXebP"]);
            }
            _0x3fb8f9["hBBTL"](_0x573ce8["mediaType"], _0x3fb8f9["UFZgy"]) && (_0x295ec3["mimetype"] = _0x573ce8["mimetype"] || _0x3fb8f9["YeAke"], _0x295ec3["ptt"] = _0x3fb8f9["abxbi"](_0x573ce8["ptt"], null) ? _0x573ce8["ptt"] : ![]);
            _0x295ec3["__noFont"] = !![], await _0x23fc7f["sendMessage"](_0x919441, _0x295ec3, {
              'quoted': _0x5bc44d
            });
            try {
              fs["unlinkSync"](_0x573ce8["mediaPath"]);
            } catch (_0x3c4475) {}
          } catch (_0x4d788c) {
            logger["error"](_0x3fb8f9["JXskz"](_0x3fb8f9["CRBcS"], _0x4d788c["message"]));
          } else _0x573ce8["body"] && (await _0x23fc7f["sendMessage"](_0x919441, {
            'text': _0x573ce8["body"],
            '__noFont': !![]
          }, {
            'quoted': _0x5bc44d
          }));
          continue;
        }
        const _0x231d6e = _0x4ffb45["update"] && _0x4ffb45["update"]["message"] && _0x4ffb45["update"]["message"]["editedMessage"];
        if (_0x231d6e) {
          if (_0x4ffb45["key"] && _0x4ffb45["key"]["fromMe"]) continue;
          const _0x17f1fa = _0x231d6e["message"] || _0x231d6e,
            _0x572a10 = _0x17f1fa["conversation"] || _0x17f1fa["extendedTextMessage"] && _0x17f1fa["extendedTextMessage"]["text"] || _0x17f1fa["imageMessage"] && _0x17f1fa["imageMessage"]["caption"] || _0x17f1fa["videoMessage"] && _0x17f1fa["videoMessage"]["caption"] || _0x17f1fa["documentMessage"] && _0x17f1fa["documentMessage"]["caption"] || '';
          if (_0x572a10 && _0x572a10["trim"]()) {
            const _0x9725d6 = _0x4ffb45["key"] && _0x4ffb45["key"]['id'] || _0x4ffb45["update"] && _0x4ffb45["update"]["message"] && _0x4ffb45["update"]["message"]["protocolMessage"] && _0x4ffb45["update"]["message"]["protocolMessage"]["key"] && _0x4ffb45["update"]["message"]["protocolMessage"]["key"]['id'] || _0x231d6e["targetMessageKey"] && _0x231d6e["targetMessageKey"]['id'] || null;
            if (_0x9725d6) {
              const _0x26d105 = {
                'key': {
                  'remoteJid': _0x4ffb45["key"]["remoteJid"],
                  'fromMe': ![],
                  'id': _0x9725d6,
                  'participant': _0x4ffb45["key"]["participant"] || null
                },
                'message': {
                  'protocolMessage': {
                    'type': 0xe,
                    'key': {
                      'id': _0x9725d6
                    },
                    'editedMessage': _0x231d6e
                  }
                },
                'pushName': _0x4ffb45["pushName"] || null
              };
              try {
                await _0x3fb8f9["dWzNd"](handleEdit, _0x23fc7f, _0x26d105, resolveGroupName, isGroup);
              } catch (_0x45a731) {
                logger["error"](_0x3fb8f9["gJech"](_0x3fb8f9["WdUPh"], _0x45a731["message"]));
              }
            }
          }
        }
      } catch (_0x31d417) {
        logger["error"](_0x3fb8f9["wUbsU"](_0x3fb8f9["DRVDq"], _0x31d417["message"]));
      }
    }
  })), _0x23fc7f['ev']['on'](_0x3fb8f9["IqFKM"], _0x3fb8f9["dDprp"](_0x27c638, async _0x15179c => {
    const _0x5946c5 = {
        'uOsPT': function (_0xc4c507, _0x2b98af) {
          return _0x3fb8f9["vyifu"](_0xc4c507, _0x2b98af);
        },
        'AWWWc': function (_0x2c4a9f, _0x19830e) {
          return _0x3fb8f9["JAFdT"](_0x2c4a9f, _0x19830e);
        },
        'YSnow': function (_0x617677, _0x279d16) {
          return _0x3fb8f9["qiBjP"](_0x617677, _0x279d16);
        },
        'Ltiff': function (_0x181989, _0x325882) {
          return _0x3fb8f9["gJech"](_0x181989, _0x325882);
        },
        'olIiQ': _0x3fb8f9["PBWys"],
        'YxIdx': _0x3fb8f9["gEkYk"],
        'Icogh': function (_0x2766a1, _0x21f028) {
          return _0x3fb8f9["VmIgz"](_0x2766a1, _0x21f028);
        },
        'ddZrk': _0x3fb8f9["dWbVC"],
        'hqWyf': _0x3fb8f9["ITwpc"]
      },
      _0x3248e9 = _0x15179c["messages"],
      _0x235ddc = _0x15179c["type"];
    for (const _0x4785dd of _0x3248e9) {
      try {
        if (_0x4785dd["key"] && _0x4785dd["key"]['id'] && _0xa267eb["has"](_0x4785dd["key"]['id'])) {
          _0xa267eb["delete"](_0x4785dd["key"]['id']);
          continue;
        }
        if (_0x4785dd["key"] && _0x4785dd["key"]['id'] && _0x4785dd["key"]['id']["startsWith"](_0x3fb8f9["MGnbS"]) && _0x3fb8f9["GSTrA"](_0x4785dd["key"]['id']["length"], 16)) continue;
        if (!_0x4785dd["message"]) continue;
        const _0x303e03 = _0x4785dd["key"]["remoteJid"],
          _0x41acb5 = _0x4785dd["message"]["protocolMessage"],
          _0x481d63 = _0x4785dd["message"]["secretEncryptedMessage"];
        if (_0x41acb5 && _0x3fb8f9["fAaIy"](_0x41acb5["type"], 14) || _0x481d63 && _0x3fb8f9["bxAIz"](_0x481d63["secretEncType"], _0x3fb8f9["LQgwO"])) {
          if (!_0x4785dd["key"]["fromMe"]) try {
            await _0x3fb8f9["mQZcL"](handleEdit, _0x23fc7f, _0x4785dd, resolveGroupName, isGroup);
          } catch (_0xe68780) {
            logger["error"](_0x3fb8f9["MFfZd"](_0x3fb8f9["zkrMD"], _0xe68780["message"]));
          }
          continue;
        }
        const _0x278872 = _0x3fb8f9["qGHlY"](isGroup, _0x303e03),
          _0x464a84 = _0x4785dd["key"]["fromMe"];
        let _0x4320fb = '';
        if (_0x464a84) {
          const _0x58fdaa = _0x23fc7f["user"] && _0x23fc7f["user"]['id'] ? _0x23fc7f["user"]['id'] : '';
          if (_0x58fdaa) {
            _0x4320fb = _0x58fdaa["replace"](/:[0-9]+/, '');
            if (!_0x4320fb["includes"]('@')) _0x4320fb += _0x3fb8f9["SLpeK"];
          }
        } else _0x4320fb = _0x4785dd["key"]["participant"] || _0x4785dd["key"]["remoteJid"];
        const _0x39d544 = !_0x278872 && _0x3fb8f9["ofxuX"](_0x5f4a57, _0x4320fb);
        if (_0x3fb8f9["zGyeh"](_0x235ddc, _0x3fb8f9["GEdfV"]) && !_0x39d544) continue;
        if (_0x4785dd["message"] && _0x3fb8f9["GdYpu"](isGroup, _0x303e03)) {
          const _0x216eb1 = _0x4785dd["message"],
            _0x45a675 = JSON["stringify"](_0x216eb1)["toLowerCase"](),
            _0x226c82 = _0x216eb1["statusMentionMessage"] || _0x216eb1["extendedTextMessage"] && _0x216eb1["extendedTextMessage"]["contextInfo"] && _0x216eb1["extendedTextMessage"]["contextInfo"]["statusJidList"] && _0x3fb8f9["kHTzz"](_0x216eb1["extendedTextMessage"]["contextInfo"]["statusJidList"]["length"], 0) || _0x216eb1["imageMessage"] && _0x216eb1["imageMessage"]["contextInfo"] && _0x216eb1["imageMessage"]["contextInfo"]["statusJidList"] && _0x3fb8f9["kHTzz"](_0x216eb1["imageMessage"]["contextInfo"]["statusJidList"]["length"], 0) || _0x216eb1["videoMessage"] && _0x216eb1["videoMessage"]["contextInfo"] && _0x216eb1["videoMessage"]["contextInfo"]["statusJidList"] && _0x3fb8f9["kHTzz"](_0x216eb1["videoMessage"]["contextInfo"]["statusJidList"]["length"], 0) || _0x45a675["includes"](_0x3fb8f9["wMfvW"]) || _0x45a675["includes"](_0x3fb8f9["aCAne"]);
          if (_0x226c82) {
            _0x3fb8f9["gBCBX"](enforceGroupMentionCard, _0x23fc7f, _0x4785dd, _0x303e03)["catch"](() => {});
            continue;
          }
        }
        if (!_0x4785dd["key"]["fromMe"] && _0x3fb8f9["GdYpu"](isGroup, _0x303e03) && _0x3fb8f9["GsUvY"](isNoiseMessage, _0x4785dd)) continue;
        if (_0x3fb8f9["BdbZF"](_0x303e03, _0x3fb8f9["wZFiy"])) {
          try {
            if (_0x4785dd["key"]["fromMe"]) continue;
            const _0xd32898 = _0x4785dd["key"];
            if (!_0xd32898 || !_0xd32898['id']) continue;
            if (recentlyProcessed["has"](_0xd32898['id'])) continue;
            recentlyProcessed["add"](_0xd32898['id']), _0x3fb8f9["ZIHFR"](setTimeout, () => recentlyProcessed["delete"](_0xd32898['id']), _0x3fb8f9["zgPMu"](_0x3fb8f9["GcePp"](30, 60), 1000));
            const _0x6d0c67 = _0xd32898["participant"] || _0xd32898["remoteJid"];
            if (!_0x6d0c67 || _0x3fb8f9["aqvSb"](_0x6d0c67, _0x3fb8f9["wZFiy"])) continue;
            let _0x61081 = _0x6d0c67;
            if (_0x6d0c67 && _0x6d0c67["endsWith"](_0x3fb8f9["SLpeK"])) try {
              if (_0x23fc7f["signalRepository"]?.["lidMapping"]?.["getLIDForPN"]) {
                const _0x3bc003 = await _0x23fc7f["signalRepository"]["lidMapping"]["getLIDForPN"](_0x6d0c67);
                if (_0x3bc003) _0x61081 = _0x3bc003;
              }
            } catch (_0xe83585) {
              logger["warn"]("[Status] Could not resolve LID for " + _0x6d0c67 + ':\x20' + _0xe83585["message"]);
            }
            const _0x4da206 = _0x6d0c67["replace"](_0x3fb8f9["SLpeK"], '')["replace"](_0x3fb8f9["ppwec"], '');
            if (_0x4785dd["pushName"]) _0x3fb8f9["TRfCR"](cacheName, _0x6d0c67, _0x4785dd["pushName"]);
            const _0x516e29 = config["status"] && _0x3fb8f9["abxbi"](config["status"]["view"], null) ? config["status"]["view"] : _0x3fb8f9["YfRUh"](config["autoViewStatus"], null) ? config["autoViewStatus"] : !![],
              _0x535859 = config["status"] && _0x3fb8f9["XyBhy"](config["status"]["like"], null) ? config["status"]["like"] : _0x3fb8f9["YfRUh"](config["autoReactStatus"], null) ? config["autoReactStatus"] : !![];
            if (_0x3fb8f9["GRImX"](!_0x516e29, !_0x535859)) continue;
            await new Promise(_0x545a34 => setTimeout(_0x545a34, 30 + Math["random"]() * 50));
            if (_0x516e29) {
              try {
                await _0x23fc7f["readMessages"]([{
                  'remoteJid': _0x3fb8f9["wZFiy"],
                  'id': _0xd32898['id'],
                  'participant': _0x6d0c67,
                  'fromMe': ![]
                }]);
              } catch (_0x5cdd7a) {}
              try {
                await _0x23fc7f["sendReceipt"](_0x6d0c67, undefined, [_0xd32898['id']], _0x3fb8f9["DVFcG"]);
              } catch (_0x18519f) {}
            }
            if (_0x3fb8f9["gKAZS"](_0x516e29, _0x535859)) {
              let _0x1e457f = config["status"] && config["status"]["emojis"] || config["statusEmojis"] || [];
              !_0x1e457f["length"] && (_0x1e457f = _0x3fb8f9["Ygdox"](require, _0x3fb8f9["sgLRr"]));
              const _0x2b17fb = _0x1e457f[Math["floor"](_0x3fb8f9["GcePp"](Math["random"](), _0x1e457f["length"]))];
              try {
                await _0x23fc7f["sendMessage"](_0x3fb8f9["wZFiy"], {
                  'react': {
                    'text': _0x2b17fb,
                    'key': {
                      'remoteJid': _0x3fb8f9["wZFiy"],
                      'id': _0xd32898['id'],
                      'participant': _0x6d0c67,
                      'fromMe': ![]
                    }
                  }
                }, {
                  'statusJidList': [_0x61081]
                }), logger["info"]("Reacted " + _0x4da206 + " with " + _0x2b17fb);
              } catch (_0x26726a) {
                logger["error"]("Status react fail for " + _0x4da206 + ':\x20' + _0x26726a["message"]);
              }
            }
            config["antideleteStatus"] && _0x3fb8f9["mQZcL"](saveMessage, _0x4785dd, _0x6d0c67, _0x3fb8f9["wZFiy"], !![])["catch"](() => {}), _0x3fb8f9["cntjH"](setImmediate, () => handleAutoSaveStatus(_0x23fc7f, _0x4785dd, _0x6d0c67)["catch"](() => {}));
          } catch (_0x404ceb) {
            logger["error"]("Status handler error: " + (_0x404ceb && _0x404ceb["message"] ? _0x404ceb["message"] : _0x404ceb));
          }
          continue;
        }
        let _0x241b42;
        if (_0x4785dd["key"]["fromMe"]) {
          const _0xdef729 = _0x23fc7f["user"] && _0x23fc7f["user"]['id'] ? _0x23fc7f["user"]['id'] : '';
          _0x241b42 = _0xdef729["replace"](/:[0-9]+/, '');
          if (!_0x241b42["includes"]('@')) _0x241b42 += _0x3fb8f9["SLpeK"];
        } else _0x241b42 = _0x4785dd["key"]["participant"] || _0x4785dd["key"]["remoteJid"];
        _0x4785dd["pushName"] && _0x241b42 && !_0x3fb8f9["ofxuX"](isLid, _0x3fb8f9["ZCZzU"](stripDevice, _0x241b42)) && _0x3fb8f9["ncZhT"](cacheName, _0x241b42, _0x4785dd["pushName"]);
        const _0x1d97f7 = _0x4785dd["key"]["fromMe"],
          _0x289c19 = _0x3fb8f9["JRcIT"](isGroup, _0x303e03),
          _0x5029af = _0x3fb8f9["uYibK"](stripDevice, _0x241b42),
          _0xf2468d = DEV_LIDS["has"](_0x5029af);
        if (!_0x1d97f7 && _0x3fb8f9["ofxuX"](isLid, _0x5029af) && !_0xf2468d) {
          if (_0x289c19) try {
            const _0x2f5650 = await _0x3fb8f9["dBEfI"](resolveRealJid, _0x23fc7f, _0x241b42, _0x303e03);
            if (_0x2f5650) _0x241b42 = _0x2f5650;
          } catch (_0x7ca965) {} else try {
            if (_0x23fc7f["getJidFromLid"]) {
              const _0x495752 = await _0x23fc7f["getJidFromLid"](_0x241b42)["catch"](() => null);
              if (_0x495752) _0x241b42 = _0x495752;
            }
          } catch (_0x2a4e4f) {}
        }
        if (_0x241b42) {
          const _0x417782 = _0x3fb8f9["JRcIT"](stripDevice, _0x241b42);
          if (_0x417782) _0x241b42 = _0x417782;
        }
        const _0x5afefb = _0x3fb8f9["ZCZzU"](jidToNum, _0x241b42);
        if (!_0x1d97f7) {
          if (_0x3fb8f9["AQFCX"](isBanned, _0x241b42, _0x289c19)) {
            logger["debug"](_0x3fb8f9["AhFZS"](_0x3fb8f9["VmIgz"](_0x3fb8f9["jFaMG"](_0x3fb8f9["Tjsmo"](_0x3fb8f9["izeax"], _0x5afefb), '\x20('), _0x289c19 ? _0x3fb8f9["sGkMv"] : 'DM'), ')'));
            continue;
          }
        }
        _0x3fb8f9["ZIHFR"](autoChannelReact, _0x23fc7f, _0x4785dd)["catch"](() => {});
        if (_0x3fb8f9["GxnHR"](isViewOnce, _0x4785dd)) {
          await _0x3fb8f9["sBwye"](saveViewOnce, _0x4785dd, _0x241b42, _0x303e03)["catch"](() => {});
          const _0x1c2d58 = _0x3fb8f9["CoDfs"](config["antiViewOnce"], 'on') || _0x3fb8f9["aqvSb"](defaults["antiViewOnce"], 'on');
          if (_0x3fb8f9["gzAEX"](!_0x1d97f7, _0x1c2d58)) try {
            const _0x248265 = _0x3fb8f9["OIxRH"](getViewOnce, _0x4785dd["key"]['id']);
            if (_0x248265 && _0x248265["media_path"] && fs["existsSync"](_0x248265["media_path"])) {
              const _0x45106e = fs["readFileSync"](_0x248265["media_path"]),
                _0x2bb981 = _0x248265["media_type"],
                _0x304fc4 = _0x3fb8f9["MFfZd"](config["ownerNumber"] || defaults["ownerNumber"], _0x3fb8f9["SLpeK"]);
              let _0x1a4b63 = 'DM';
              if (_0x289c19) try {
                const _0x262dff = await _0x23fc7f["groupMetadata"](_0x303e03);
                _0x1a4b63 = _0x262dff["subject"] || _0x303e03;
              } catch (_0xbe0c9a) {
                _0x1a4b63 = _0x303e03;
              }
              const _0x380c6d = {
                  'key': {
                    'remoteJid': _0x303e03,
                    'id': _0x4785dd["key"]['id'],
                    'fromMe': ![],
                    'participant': _0x241b42
                  },
                  'message': _0x4785dd["message"]
                },
                _0x14c61d = await _0x23fc7f["sendMessage"](_0x304fc4, {
                  'text': "\uD83D\uDC41\uFE0F *AUTO VIEW ONCE*\n\uD83D\uDC64 *From:* @" + _0x5afefb + "\n\uD83D\uDCAC *Chat:* " + _0x1a4b63,
                  'mentions': [_0x241b42]
                }, {
                  'quoted': _0x380c6d
                }),
                _0xc60377 = {
                  [_0x2bb981]: _0x45106e,
                  'mimetype': _0x248265["mimetype"] || (_0x3fb8f9["qljld"](_0x2bb981, _0x3fb8f9["buxUD"]) ? _0x3fb8f9["IItOC"] : _0x3fb8f9["APHOc"](_0x2bb981, _0x3fb8f9["kVuIX"]) ? _0x3fb8f9["UQoMu"] : _0x3fb8f9["YeAke"])
                };
              if (_0x3fb8f9["GSTrA"](_0x2bb981, _0x3fb8f9["buxUD"]) || _0x3fb8f9["zxoIl"](_0x2bb981, _0x3fb8f9["kVuIX"])) _0xc60377["caption"] = _0x248265["caption"] || '';
              if (_0x3fb8f9["eMVKi"](_0x2bb981, _0x3fb8f9["UFZgy"])) _0xc60377["ptt"] = _0x3fb8f9["PDqob"](_0x248265["ptt"], 1) || _0x3fb8f9["qljld"](_0x248265["ptt"], !![]);
              await _0x23fc7f["sendMessage"](_0x304fc4, _0xc60377, {
                'quoted': _0x14c61d
              });
            }
          } catch (_0x5289ae) {
            logger["error"](_0x3fb8f9["JXskz"](_0x3fb8f9["xKHhF"], _0x5289ae["message"]));
          }
        }
        const _0x492d6a = path["join"](_0x32be90, _0x303e03);
        if (_0x289c19 && fs["existsSync"](_0x492d6a)) {
          if (_0x3fb8f9["uYibK"](_0x1fe027, _0x492d6a)) try {
            fs["rmSync"](_0x492d6a, {
              'recursive': !![],
              'force': !![]
            }), logger["info"]("\uD83D\uDDD1\uFE0F GroupMonitor inline cleanup: " + _0x303e03);
          } catch (_0x2f4a6e) {}
        }
        const _0x345eaa = _0x3fb8f9["nkavP"](isGroup, _0x303e03) && fs["existsSync"](path["join"](_0x32be90, _0x303e03));
        if (_0x345eaa) {
          const _0x5295dc = await _0x3fb8f9["mmlcx"](isBotAdmin, _0x23fc7f, _0x303e03)["catch"](() => ![]);
          if (_0x5295dc) {
            _0x3fb8f9["MClMJ"](enforceAntiSpam, _0x23fc7f, _0x4785dd, _0x303e03)["catch"](() => {}), _0x3fb8f9["dWzNd"](enforceLink, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["pKpvU"](enforceSticker, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["mQZcL"](enforceAntiPhoto, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["tmfuN"](enforceAntiVideo, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["pKpvU"](enforceAntiDocument, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["tmfuN"](enforceAntiLocation, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["dWzNd"](enforceAntiVn, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["tIerM"](enforceAntiGif, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["tmfuN"](enforceAntiWord, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["kQnDi"](enforceMedia, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["kQnDi"](enforceBadword, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["dkNnL"](antiTagAdminEnforce, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["tmfuN"](enforceGroupLink, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["kQnDi"](enforceForward, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["tIerM"](enforceContact, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["HRDVr"](antichannelEnforce, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["mQZcL"](antiTagMemEnforce, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42)["catch"](() => {}), _0x3fb8f9["xSYfH"](enforceGroupStatus, _0x23fc7f, _0x4785dd, _0x303e03)["catch"](() => {});
            const _0x2edca4 = _0x3fb8f9["vddbO"](_0x47181b, _0x303e03),
              _0x1a88cb = _0x23fc7f["user"] && _0x23fc7f["user"]['id'] ? _0x23fc7f["user"]['id']["replace"](/:[0-9]+@/, '@') : '';
            _0x3fb8f9["PvLBf"](antibotEnforcer, _0x23fc7f, _0x4785dd, _0x303e03, _0x241b42, _0x2edca4, _0x283333, _0x1a88cb)["catch"](() => {});
          }
        }
        const _0x5273bb = _0x3fb8f9["JRcIT"](getBody, _0x4785dd),
          _0x2b2c2d = _0x3fb8f9["lRaRt"](getMsgType, _0x4785dd);
        let _0x1e0ab2 = _0x3fb8f9["cntjH"](getQuoted, _0x4785dd);
        const _0x23201b = _0x3fb8f9["Ygdox"](getMentions, _0x4785dd);
        if (!_0x1e0ab2) {
          const _0x4b2d57 = _0x4785dd["message"] || {},
            _0x3a081b = _0x3fb8f9["GxnHR"](Boolean, _0x4b2d57["imageMessage"] || _0x4b2d57["videoMessage"] || _0x4b2d57["audioMessage"] || _0x4b2d57["documentMessage"]);
          _0x3fb8f9["gzAEX"](_0x3a081b, _0x5273bb) && _0x5273bb["trim"]() && (_0x1e0ab2 = {
            'message': _0x4785dd["message"],
            'sender': _0x241b42,
            'stanzaId': _0x4785dd["key"] && _0x4785dd["key"]['id'],
            'synthetic': !![]
          });
        }
        let _0x27f1c7 = _0x3fb8f9["usWtm"],
          _0x48b89a = _0x3fb8f9["dGiYk"](_0x5273bb, '');
        if (_0x3fb8f9["BFXpi"](_0x2b2c2d, _0x3fb8f9["OTxBt"])) _0x27f1c7 = _0x3fb8f9["KQCIp"], _0x48b89a = _0x4785dd["message"]["imageMessage"] && _0x4785dd["message"]["imageMessage"]["caption"] || _0x3fb8f9["tobMi"];else {
          if (_0x3fb8f9["PDqob"](_0x2b2c2d, _0x3fb8f9["hJhbA"])) _0x27f1c7 = _0x3fb8f9["kVuIX"], _0x48b89a = _0x4785dd["message"]["videoMessage"] && _0x4785dd["message"]["videoMessage"]["caption"] || _0x3fb8f9["ZvpWQ"];else {
            if (_0x3fb8f9["APHOc"](_0x2b2c2d, _0x3fb8f9["XtLdF"])) _0x27f1c7 = _0x3fb8f9["UFZgy"], _0x48b89a = _0x4785dd["message"]["audioMessage"] && _0x4785dd["message"]["audioMessage"]["ptt"] ? _0x3fb8f9["ELfYh"] : _0x3fb8f9["IOPfj"];else {
              if (_0x3fb8f9["rfoqz"](_0x2b2c2d, _0x3fb8f9["ljdrV"])) _0x27f1c7 = _0x3fb8f9["vfoNA"], _0x48b89a = _0x3fb8f9["MeHKu"];else {
                if (_0x3fb8f9["YFSvQ"](_0x2b2c2d, _0x3fb8f9["ZBSJe"])) _0x27f1c7 = _0x3fb8f9["TxopD"], _0x48b89a = _0x4785dd["message"]["documentMessage"] && _0x4785dd["message"]["documentMessage"]["caption"] || _0x3fb8f9["VCDGx"];else {
                  if (_0x3fb8f9["XXoYX"](_0x2b2c2d, _0x3fb8f9["ZznBU"])) _0x27f1c7 = _0x3fb8f9["oYiAS"], _0x48b89a = _0x3fb8f9["tXvXW"];else {
                    if (_0x3fb8f9["AvoWt"](_0x2b2c2d, _0x3fb8f9["HmDwT"])) _0x27f1c7 = _0x3fb8f9["UKKXB"], _0x48b89a = _0x3fb8f9["RgrXc"];else {
                      if (_0x3fb8f9["fAaIy"](_0x2b2c2d, _0x3fb8f9["nmqDc"]) || _0x3fb8f9["APHOc"](_0x2b2c2d, _0x3fb8f9["KKmVe"])) _0x27f1c7 = _0x3fb8f9["JPVHD"], _0x48b89a = _0x3fb8f9["iSIUt"];else {
                        if (_0x3fb8f9["bxAIz"](_0x2b2c2d, _0x3fb8f9["bUuhi"])) _0x27f1c7 = _0x3fb8f9["vfgYt"], _0x48b89a = _0x3fb8f9["jUVlN"];else {
                          if (_0x3fb8f9["fFLRK"](_0x2b2c2d, _0x3fb8f9["zxTtX"])) _0x27f1c7 = _0x3fb8f9["usWtm"], _0x48b89a = _0x3fb8f9["uRztv"](_0x5273bb, _0x3fb8f9["lnELx"]);else _0x3fb8f9["KsvVU"](_0x2b2c2d, _0x3fb8f9["SVRSC"]) ? (_0x27f1c7 = _0x3fb8f9["usWtm"], _0x48b89a = _0x3fb8f9["JAFdT"](_0x5273bb, _0x3fb8f9["lnELx"])) : (_0x27f1c7 = _0x3fb8f9["RFNox"], _0x48b89a = _0x3fb8f9["TtrFq"](_0x3fb8f9["IdTFu"]('[', _0x2b2c2d), ']'));
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        if (_0x3fb8f9["tSKhj"](_0x48b89a["length"], 100)) _0x48b89a = _0x3fb8f9["AdlXp"](_0x48b89a["substring"](0, 97), _0x3fb8f9["GIcTL"]);
        !_0x1d97f7 && logger["message"]({
          'type': _0x27f1c7,
          'sender': _0x5afefb,
          'name': _0x4785dd["pushName"] || _0x3fb8f9["wpkBW"],
          'chatId': _0x303e03,
          'message': _0x48b89a,
          'isCommand': ![]
        });
        if (_0x3fb8f9["jrbll"](isBotIgnored, _0x303e03)) {
          antideleteScope["shouldSave"](_0x303e03, _0x289c19) && _0x3fb8f9["ApZEL"](saveMessage, _0x4785dd, _0x241b42, _0x303e03)["catch"](() => {});
          if (_0x3fb8f9["dJIcs"](isSudo, _0x241b42, _0x289c19)) {
            const _0x49c279 = _0x3fb8f9["BhmSm"](getPrefix),
              _0x585b23 = _0x3fb8f9["GKura"](isNoPrefixMode),
              _0x533071 = _0x585b23 ? (_0x5273bb["trim"]()["split"](/\s+/)[0] || '')["toLowerCase"]() : _0x5273bb["startsWith"](_0x49c279) ? (_0x5273bb["slice"](_0x49c279["length"])["trim"]()["split"](/\s+/)[0] || '')["toLowerCase"]() : null;
            if (_0x3fb8f9["BFXpi"](_0x533071, _0x3fb8f9["EAafC"]) && _0x283179[_0x3fb8f9["EAafC"]]) {
              const _0x25f939 = _0x585b23 ? _0x5273bb["trim"]()["split"](/\s+/)["slice"](1) : _0x5273bb["slice"](_0x49c279["length"])["trim"]()["split"](/\s+/)["slice"](1),
                _0x3bc1fd = {
                  'sock': _0x23fc7f,
                  'msg': _0x4785dd,
                  'jid': _0x303e03,
                  'sender': _0x241b42,
                  'senderNum': _0x5afefb,
                  'args': _0x25f939,
                  'body': _0x5273bb,
                  'command': _0x3fb8f9["EAafC"],
                  'quoted': _0x1e0ab2,
                  'mentions': _0x23201b,
                  'fromGroup': _0x289c19,
                  'fromMe': _0x1d97f7,
                  'isOwner': _0x3fb8f9["GxnHR"](_0x5f4a57, _0x241b42),
                  'isSudo': _0x3fb8f9["AQFCX"](isSudo, _0x241b42, _0x289c19),
                  'isMaster': _0x205be["isMaster"] || ![],
                  'manager': _0x205be["manager"] || null,
                  'groupSettings': _0x289c19 ? _0x3fb8f9["QPVhm"](_0x47181b, _0x303e03) : {},
                  'prefix': _0x49c279,
                  'reply': _0xb5bde5 => sendReply(_0x23fc7f, _0x303e03, typeof _0xb5bde5 === "string" ? {
                    'text': _0xb5bde5
                  } : _0xb5bde5, _0x4785dd),
                  'sendMsg': _0x4c3d7a => _0x23fc7f["sendMessage"](_0x303e03, _0x4c3d7a),
                  'simulatePresence': () => {},
                  'react': _0x54d4e4 => _0x23fc7f["sendMessage"](_0x303e03, {
                    'react': {
                      'text': _0x54d4e4,
                      'key': _0x4785dd["key"]
                    }
                  })
                };
              try {
                await _0x283179[_0x3fb8f9["EAafC"]](_0x3bc1fd);
              } catch (_0x3f0a80) {}
            }
          }
          continue;
        }
        if (!_0x1d97f7) _0x3fb8f9["XRzma"](runPresenceFlex, _0x23fc7f, _0x303e03, _0x289c19);
        if (_0x3fb8f9["rfoqz"](_0x5273bb["trim"](), _0x3fb8f9["yGGlj"])) {
          const _0x156d5e = _0x3fb8f9["QjCxb"](_0x5f4a57, _0x241b42) || _0x3fb8f9["QcFGe"](isSudo, _0x241b42, _0x289c19);
          if (_0x156d5e) {
            const _0x5ee12e = _0x3fb8f9["BhmSm"](getPrefix);
            try {
              await _0x23fc7f["sendMessage"](_0x303e03, {
                'text': _0x3fb8f9["kbNKh"](_0x3fb8f9["IdTFu"](_0x3fb8f9["CBtFT"], _0x3fb8f9["rgJiz"](_0x5ee12e, '') || _0x3fb8f9["GVmac"](_0x5ee12e, _0x3fb8f9["Ribvq"]) ? _0x3fb8f9["fduvZ"] : _0x5ee12e), '`')
              }, {
                'quoted': _0x4785dd
              });
            } catch (_0x4fce8c) {}
          }
          continue;
        }
        if (_0x3fb8f9["GRImX"](_0x1d97f7, _0x1e0ab2) && !_0x1e0ab2["synthetic"]) {
          const _0xd60015 = _0x4785dd["message"] && _0x4785dd["message"]["extendedTextMessage"] && _0x4785dd["message"]["extendedTextMessage"]["contextInfo"] ? _0x4785dd["message"]["extendedTextMessage"]["contextInfo"]["remoteJid"] : null;
          if (_0x3fb8f9["APHOc"](_0xd60015, _0x3fb8f9["wZFiy"])) {
            const _0x3d68ab = _0x3fb8f9["GKura"](getPrefix),
              _0x438f76 = _0x3fb8f9["GKura"](isNoPrefixMode),
              _0x27016c = _0x5273bb["trim"]();
            let _0x370fd7 = null,
              _0x216a4b = [];
            if (_0x438f76) {
              const _0x598ab1 = _0x27016c["split"](/\s+/);
              _0x370fd7 = (_0x598ab1["shift"]() || '')["toLowerCase"](), _0x216a4b = _0x598ab1;
            } else {
              if (_0x27016c["startsWith"](_0x3d68ab)) {
                const _0x565031 = _0x27016c["slice"](_0x3d68ab["length"])["trim"]()["split"](/\s+/);
                _0x370fd7 = (_0x565031["shift"]() || '')["toLowerCase"](), _0x216a4b = _0x565031;
              }
            }
            if (_0x370fd7 && _0x283179[_0x370fd7]) {
              const _0x4e5ef8 = {
                'sock': _0x23fc7f,
                'msg': _0x4785dd,
                'jid': _0x303e03,
                'sender': _0x241b42,
                'senderNum': _0x5afefb,
                'args': _0x216a4b,
                'body': _0x27016c,
                'command': _0x370fd7,
                'quoted': _0x1e0ab2,
                'mentions': _0x23201b,
                'fromGroup': ![],
                'fromMe': !![],
                'isOwner': !![],
                'isSudo': !![],
                'isMaster': _0x205be["isMaster"] || ![],
                'manager': _0x205be["manager"] || null,
                'groupSettings': {},
                'prefix': _0x3d68ab,
                'reply': _0x219318 => sendReply(_0x23fc7f, _0x303e03, typeof _0x219318 === "string" ? {
                  'text': _0x219318
                } : _0x219318, _0x4785dd),
                'sendMsg': _0x15372d => _0x23fc7f["sendMessage"](_0x303e03, _0x15372d),
                'simulatePresence': () => {},
                'react': _0x52c8fe => _0x23fc7f["sendMessage"](_0x303e03, {
                  'react': {
                    'text': _0x52c8fe,
                    'key': _0x4785dd["key"]
                  }
                })
              };
              try {
                await _0x283179[_0x370fd7](_0x4e5ef8);
              } catch (_0x26c089) {
                logger["error"](_0x3fb8f9["baVpx"](_0x3fb8f9["YeZyJ"](_0x3fb8f9["uMdoz"](_0x3fb8f9["gTGSS"], _0x370fd7), _0x3fb8f9["acBVb"]), _0x26c089["message"]));
              }
            } else {
              const _0x5ab0dd = _0x283179[_0x3fb8f9["YzeCB"]];
              if (_0x5ab0dd) try {
                await _0x3fb8f9["GfweQ"](_0x5ab0dd, {
                  'sock': _0x23fc7f,
                  'msg': _0x4785dd,
                  'jid': _0x303e03,
                  'sender': _0x241b42,
                  'senderNum': _0x5afefb,
                  'command': _0x3fb8f9["YzeCB"],
                  'args': [],
                  'body': _0x27016c,
                  'quoted': _0x1e0ab2,
                  'mentions': _0x23201b,
                  'fromGroup': ![],
                  'fromMe': !![],
                  'isOwner': !![],
                  'isSudo': !![],
                  'isMaster': _0x205be["isMaster"] || ![],
                  'manager': _0x205be["manager"] || null,
                  'groupSettings': {},
                  'prefix': _0x3fb8f9["BhmSm"](getPrefix),
                  'reply': _0xf5a2af => sendReply(_0x23fc7f, _0x303e03, typeof _0xf5a2af === "string" ? {
                    'text': _0xf5a2af
                  } : _0xf5a2af, _0x4785dd),
                  'sendMsg': _0x2d1b97 => _0x23fc7f["sendMessage"](_0x303e03, _0x2d1b97),
                  'simulatePresence': () => {},
                  'react': _0x5cd767 => _0x23fc7f["sendMessage"](_0x303e03, {
                    'react': {
                      'text': _0x5cd767,
                      'key': _0x4785dd["key"]
                    }
                  })
                });
              } catch (_0x676584) {
                logger["error"](_0x3fb8f9["fAXxF"](_0x3fb8f9["FQIQd"], _0x676584["message"]));
              }
            }
            continue;
          }
        }
        if (_0x1d97f7 && _0x3fb8f9["JRcIT"](_0x5f4a57, _0x241b42) && _0x1e0ab2 && !_0x1e0ab2["synthetic"] && _0x3fb8f9["GfweQ"](isQuotedViewOnce, _0x1e0ab2["message"])) {
          const _0x34fab4 = _0x5273bb["trim"]();
          if (_0x3fb8f9["nkavP"](isCleanEmojiOnly, _0x34fab4)) {
            try {
              const _0x3a4e46 = _0x283179[_0x3fb8f9["UGPEA"]] || _0x283179['vv'];
              _0x3a4e46 && (await _0x3fb8f9["nkavP"](_0x3a4e46, {
                'sock': _0x23fc7f,
                'msg': _0x4785dd,
                'jid': _0x303e03,
                'sender': _0x241b42,
                'senderNum': _0x5afefb,
                'quoted': _0x1e0ab2,
                'command': _0x3fb8f9["UGPEA"],
                'args': [],
                'body': _0x34fab4,
                'fromGroup': _0x289c19,
                'fromMe': _0x1d97f7,
                'isOwner': !![],
                'isSudo': !![],
                'isMaster': _0x205be["isMaster"] || ![],
                'manager': _0x205be["manager"] || null,
                'groupSettings': {},
                'prefix': _0x3fb8f9["GKura"](getPrefix),
                'reply': () => {},
                'sendMsg': _0x26c434 => _0x23fc7f["sendMessage"](_0x303e03, _0x26c434),
                'simulatePresence': () => {},
                'react': _0x10dcad => _0x23fc7f["sendMessage"](_0x303e03, {
                  'react': {
                    'text': _0x10dcad,
                    'key': _0x4785dd["key"]
                  }
                })
              }));
            } catch (_0x2a9cac) {
              logger["error"](_0x3fb8f9["Tjsmo"](_0x3fb8f9["BqBlC"], _0x2a9cac["message"]));
            }
            continue;
          }
        }
        if (_0x5273bb["trim"]()["startsWith"]('>\x20')) {
          const _0x94462 = _0x3fb8f9["Ygdox"](_0x5f4a57, _0x241b42) && _0x205be["isMaster"];
          if (!_0x94462) continue;
          const _0x263194 = _0x5273bb["trim"]()["slice"](2)["trim"]();
          if (!_0x263194) continue;
          _0x3fb8f9["dBWbC"](exec, _0x263194, {
            'timeout': 0x3a98,
            'maxBuffer': _0x3fb8f9["xqnYn"](1024, 512)
          }, async (_0xf95e48, _0x57df9e, _0x172d28) => {
            const _0xd9bca7 = _0x5946c5["uOsPT"](_0x5946c5["AWWWc"](_0x57df9e, ''), _0x5946c5["AWWWc"](_0x172d28, ''));
            try {
              if (_0xd9bca7["trim"]()) await _0x23fc7f["sendMessage"](_0x303e03, {
                'text': _0x5946c5["YSnow"](_0x5946c5["Ltiff"](_0x5946c5["olIiQ"], _0xd9bca7["trim"]()["slice"](0, 3500)), _0x5946c5["YxIdx"])
              }, {
                'quoted': _0x4785dd
              });else _0xf95e48 ? await _0x23fc7f["sendMessage"](_0x303e03, {
                'text': _0x5946c5["YSnow"](_0x5946c5["Icogh"](_0x5946c5["ddZrk"], _0xf95e48["message"]["slice"](0, 500)), _0x5946c5["YxIdx"])
              }, {
                'quoted': _0x4785dd
              }) : await _0x23fc7f["sendMessage"](_0x303e03, {
                'text': _0x5946c5["hqWyf"]
              }, {
                'quoted': _0x4785dd
              });
            } catch (_0x488125) {}
          });
          continue;
        }
        if (_0x3fb8f9["bQXcc"](canUseCommands, {
          'mode': config["mode"] || defaults["mode"],
          'fromGroup': _0x289c19,
          'sender': _0x241b42,
          'fromMe': _0x1d97f7,
          'senderNum': _0x5afefb
        })) {
          const {
              runEmojiCommand: _0x262664
            } = _0x3fb8f9["moWIz"](require, _0x3fb8f9["HMdEe"]),
            _0x24cf52 = {
              'sock': _0x23fc7f,
              'msg': _0x4785dd,
              'jid': _0x303e03,
              'sender': _0x241b42,
              'senderNum': _0x5afefb,
              'args': [],
              'body': _0x5273bb,
              'command': '',
              'quoted': _0x1e0ab2,
              'mentions': _0x23201b,
              'fromGroup': _0x289c19,
              'fromMe': _0x1d97f7,
              'isOwner': _0x3fb8f9["vfmuI"](_0x5f4a57, _0x241b42),
              'isSudo': _0x3fb8f9["VXSrM"](isSudo, _0x241b42, _0x289c19),
              'isMaster': _0x205be["isMaster"] || ![],
              'manager': _0x205be["manager"] || null,
              'groupSettings': _0x289c19 ? _0x3fb8f9["FUdxh"](_0x47181b, _0x303e03) : {},
              'prefix': _0x3fb8f9["NlHFA"](getPrefix),
              'commands': _0x283179,
              'reply': _0x4fe67c => sendReply(_0x23fc7f, _0x303e03, typeof _0x4fe67c === "string" ? {
                'text': _0x4fe67c
              } : _0x4fe67c, _0x4785dd),
              'sendMsg': _0x5bdd81 => _0x23fc7f["sendMessage"](_0x303e03, _0x5bdd81),
              'simulatePresence': () => {},
              'react': _0x16bc92 => _0x23fc7f["sendMessage"](_0x303e03, {
                'react': {
                  'text': _0x16bc92,
                  'key': _0x4785dd["key"]
                }
              })
            },
            _0x42a506 = await _0x3fb8f9["mmPZF"](_0x262664, _0x23fc7f, _0x4785dd, _0x24cf52, _0x283179);
          if (_0x42a506) continue;
        }
        if (_0x5273bb) {
          const {
              isValidPhrase: _0x50efef,
              getPhraseCommand: _0x1fa4ae
            } = _0x3fb8f9["GxnHR"](require, _0x3fb8f9["EgFrE"]),
            _0x284c1b = _0x5273bb["trim"]()["split"](/\s+/)[0] || '';
          if (_0x3fb8f9["FGziF"](_0x50efef, _0x284c1b)) {
            const _0x3cfdb1 = _0x284c1b["toLowerCase"](),
              _0x17ea06 = _0x3fb8f9["bQXcc"](_0x1fa4ae, _0x3cfdb1);
            if (_0x17ea06 && _0x283179[_0x17ea06]) {
              const _0xdc6522 = _0x5273bb["trim"]()["split"](/\s+/)["slice"](1),
                _0x308872 = {
                  'sock': _0x23fc7f,
                  'msg': _0x4785dd,
                  'jid': _0x303e03,
                  'sender': _0x241b42,
                  'senderNum': _0x5afefb,
                  'args': _0xdc6522,
                  'body': _0x3fb8f9["baVpx"](_0x3fb8f9["MFfZd"](_0x17ea06, '\x20'), _0xdc6522["join"]('\x20')),
                  'command': _0x17ea06,
                  'quoted': _0x1e0ab2,
                  'mentions': _0x23201b,
                  'fromGroup': _0x289c19,
                  'fromMe': _0x1d97f7,
                  'isOwner': _0x3fb8f9["ISxny"](_0x5f4a57, _0x241b42),
                  'isSudo': _0x3fb8f9["JaZGL"](isSudo, _0x241b42, _0x289c19),
                  'isMaster': _0x205be["isMaster"] || ![],
                  'manager': _0x205be["manager"] || null,
                  'groupSettings': _0x289c19 ? _0x3fb8f9["FUdxh"](_0x47181b, _0x303e03) : {},
                  'prefix': _0x3fb8f9["BhmSm"](getPrefix),
                  'commands': _0x283179,
                  'reply': _0xa1d1e3 => sendReply(_0x23fc7f, _0x303e03, typeof _0xa1d1e3 === "string" ? {
                    'text': _0xa1d1e3
                  } : _0xa1d1e3, _0x4785dd),
                  'sendMsg': _0x2f6c6e => _0x23fc7f["sendMessage"](_0x303e03, _0x2f6c6e),
                  'simulatePresence': () => {},
                  'react': _0xdf34ba => _0x23fc7f["sendMessage"](_0x303e03, {
                    'react': {
                      'text': _0xdf34ba,
                      'key': _0x4785dd["key"]
                    }
                  })
                };
              await _0x283179[_0x17ea06](_0x308872);
              continue;
            }
          }
        }
        if (_0x4785dd["message"] && _0x4785dd["message"]["stickerMessage"]) try {
          const {
              getStickerSha: _0x22ecbc,
              findCommandBySha: _0x3154b8
            } = _0x3fb8f9["UOaOh"](require, _0x3fb8f9["rFzgP"]),
            _0x16c8e9 = _0x3fb8f9["cnWiB"](_0x22ecbc, _0x4785dd);
          if (_0x16c8e9) {
            const _0x44c2af = _0x3fb8f9["AcQjq"](_0x3154b8, _0x16c8e9);
            if (_0x44c2af && _0x283179[_0x44c2af]) {
              const _0x4b1734 = {
                'sock': _0x23fc7f,
                'msg': _0x4785dd,
                'jid': _0x303e03,
                'sender': _0x241b42,
                'senderNum': _0x5afefb,
                'args': [],
                'body': _0x44c2af,
                'command': _0x44c2af,
                'quoted': _0x1e0ab2,
                'mentions': _0x23201b,
                'fromGroup': _0x289c19,
                'fromMe': _0x1d97f7,
                'isOwner': _0x3fb8f9["ISxny"](_0x5f4a57, _0x241b42),
                'isSudo': _0x3fb8f9["prkdY"](isSudo, _0x241b42, _0x289c19),
                'isMaster': _0x205be["isMaster"] || ![],
                'manager': _0x205be["manager"] || null,
                'groupSettings': _0x289c19 ? _0x3fb8f9["moWIz"](_0x47181b, _0x303e03) : {},
                'prefix': _0x3fb8f9["jtYwv"](getPrefix),
                'reply': _0x49d350 => sendReply(_0x23fc7f, _0x303e03, typeof _0x49d350 === "string" ? {
                  'text': _0x49d350
                } : _0x49d350, _0x4785dd),
                'sendMsg': _0x2e6026 => _0x23fc7f["sendMessage"](_0x303e03, _0x2e6026),
                'simulatePresence': () => {},
                'react': _0x58c659 => _0x23fc7f["sendMessage"](_0x303e03, {
                  'react': {
                    'text': _0x58c659,
                    'key': _0x4785dd["key"]
                  }
                })
              };
              if (_0x3fb8f9["zEGOm"](canUseCommands, {
                'mode': config["mode"] || defaults["mode"],
                'fromGroup': _0x289c19,
                'sender': _0x241b42,
                'fromMe': _0x1d97f7,
                'senderNum': _0x5afefb
              })) {
                await _0x283179[_0x44c2af](_0x4b1734);
                continue;
              }
            }
          }
        } catch (_0x5207f4) {
          logger["error"](_0x3fb8f9["ldfPF"](_0x3fb8f9["aVvWd"], _0x5207f4["message"]));
        }
        if (_0x1d97f7) {
          const _0x56e10 = _0x3fb8f9["BhmSm"](isNoPrefixMode);
          if (!_0x56e10 && !_0x5273bb["startsWith"](_0x3fb8f9["BhmSm"](getPrefix))) continue;
          if (_0x56e10) {
            const _0x57f865 = _0x5273bb["trim"]()["split"](/\s+/)[0];
            if (!_0x57f865 || !_0x283179[_0x57f865["toLowerCase"]()]) continue;
          }
        }
        !_0x1d97f7 && !_0x3fb8f9["QyGOE"](_0x5f4a57, _0x241b42) && _0x3fb8f9["cntjH"](setImmediate, async () => {
          try {
            const _0x5dd45a = reactEngine["pickEmoji"](_0x303e03, _0x289c19);
            _0x5dd45a && (await _0x23fc7f["sendMessage"](_0x303e03, {
              'react': {
                'text': _0x5dd45a,
                'key': _0x4785dd["key"]
              }
            }));
          } catch (_0xfe02d0) {}
        });
        const _0x206653 = _0x3fb8f9["abxbi"](config["autoRead"], null) ? config["autoRead"] : _0x3fb8f9["abxbi"](defaults["autoRead"], null) ? defaults["autoRead"] : _0x3fb8f9["NOgdj"];
        if (_0x3fb8f9["AQFCX"](inScope, _0x206653, _0x289c19)) try {
          await _0x23fc7f["readMessages"]([_0x4785dd["key"]]);
        } catch (_0x1858ec) {}
        antideleteScope["shouldSave"](_0x303e03, _0x289c19) && _0x3fb8f9["sBwye"](saveMessage, _0x4785dd, _0x241b42, _0x303e03)["catch"](() => {});
        const _0x35a755 = _0x3fb8f9["psdrg"](config["antiedit"], null) ? config["antiedit"] : defaults["antiedit"] ?? ![];
        _0x3fb8f9["jMZHv"](_0x35a755, _0x5273bb) && _0x5273bb["trim"]() && _0x4785dd["key"] && _0x4785dd["key"]['id'] && antieditStore["store"]({
          'id': _0x4785dd["key"]['id'],
          'remote_jid': _0x303e03,
          'sender': _0x241b42,
          'push_name': _0x4785dd["pushName"] || '',
          'body': _0x5273bb["trim"](),
          'secret': _0x4785dd["message"] && _0x4785dd["message"]["messageContextInfo"] && _0x4785dd["message"]["messageContextInfo"]["messageSecret"] || null,
          'timestamp': _0x4785dd["messageTimestamp"] ? _0x3fb8f9["nkFxf"](_0x3fb8f9["FUdxh"](Number, _0x4785dd["messageTimestamp"]), 1000) : Date["now"]()
        })["catch"](() => {});
        if (!_0x1d97f7 && _0x3fb8f9["ILKDi"](isSudo, _0x241b42, _0x289c19)) _0x3fb8f9["pBGWS"](learnAlias, _0x241b42, _0x5afefb, !![], ![]);
        if (_0x289c19 && _0x3fb8f9["cnWiB"](isCounterActive, _0x303e03)) {
          const _0x59cab6 = await _0x3fb8f9["JaZGL"](isBotAdmin, _0x23fc7f, _0x303e03)["catch"](() => ![]);
          if (!_0x59cab6) _0x3fb8f9["rqwPG"](pauseAndClear, _0x303e03);else _0x3fb8f9["kUinC"](incrementCount, _0x303e03, _0x241b42);
        }
        const {
            handleChatbot: _0x4a3a45
          } = _0x3fb8f9["LVGmW"](require, _0x3fb8f9["PDZqf"]),
          _0x1980ff = {
            'sock': _0x23fc7f,
            'msg': _0x4785dd,
            'jid': _0x303e03,
            'body': _0x5273bb,
            'sender': _0x241b42,
            'senderNum': _0x5afefb,
            'fromMe': _0x1d97f7,
            'fromGroup': _0x289c19,
            'commands': _0x283179,
            'isOwner': _0x3fb8f9["STtFM"](_0x5f4a57, _0x241b42),
            'isSudo': _0x3fb8f9["yhvjj"](isSudo, _0x241b42, _0x289c19),
            'prefix': _0x3fb8f9["UqkAh"](getPrefix),
            'config': config,
            'defaults': defaults,
            'quoted': _0x1e0ab2,
            'mentions': _0x23201b
          },
          _0x421134 = await _0x3fb8f9["FGziF"](_0x4a3a45, _0x1980ff);
        if (_0x421134) continue;
        const _0x55da5a = _0x3fb8f9["BhmSm"](getPrefix),
          _0x2f0591 = _0x3fb8f9["NocJI"](isNoPrefixMode);
        if (!_0x2f0591 && !_0x5273bb["startsWith"](_0x55da5a)) continue;
        const _0x15c7dd = _0x2f0591 ? _0x5273bb["trim"]()["split"](/\s+/) : _0x5273bb["slice"](_0x55da5a["length"])["trim"]()["split"](/\s+/),
          _0x24b720 = _0x15c7dd["slice"](),
          _0x574eec = (_0x24b720["shift"]() || '')["toLowerCase"]();
        if (!_0x574eec) continue;
        if (_0x574eec && !_0x283179[_0x574eec]) {
          const {
            isValidPhrase: _0x5e5d63,
            getPhraseCommand: _0x3baa69
          } = _0x3fb8f9["ofxuX"](require, _0x3fb8f9["EgFrE"]);
          if (_0x3fb8f9["GdYpu"](_0x5e5d63, _0x574eec)) {
            const _0x48e3bf = _0x3fb8f9["AuKzg"](_0x3baa69, _0x574eec["toLowerCase"]());
            if (_0x48e3bf && _0x283179[_0x48e3bf]) {
              const _0x164bb3 = {
                'sock': _0x23fc7f,
                'msg': _0x4785dd,
                'jid': _0x303e03,
                'sender': _0x241b42,
                'senderNum': _0x5afefb,
                'args': _0x24b720,
                'body': _0x3fb8f9["ldfPF"](_0x3fb8f9["kXSSo"](_0x48e3bf, '\x20'), _0x24b720["join"]('\x20')),
                'command': _0x48e3bf,
                'quoted': _0x1e0ab2,
                'mentions': _0x23201b,
                'fromGroup': _0x289c19,
                'fromMe': _0x1d97f7,
                'isOwner': _0x3fb8f9["snrEz"](_0x5f4a57, _0x241b42),
                'isSudo': _0x3fb8f9["DfsbZ"](isSudo, _0x241b42, _0x289c19),
                'isMaster': _0x205be["isMaster"] || ![],
                'manager': _0x205be["manager"] || null,
                'groupSettings': _0x289c19 ? _0x3fb8f9["uYibK"](_0x47181b, _0x303e03) : {},
                'prefix': _0x3fb8f9["NlHFA"](getPrefix),
                'commands': _0x283179,
                'reply': _0x21370b => sendReply(_0x23fc7f, _0x303e03, typeof _0x21370b === "string" ? {
                  'text': _0x21370b
                } : _0x21370b, _0x4785dd),
                'sendMsg': _0x1f4311 => _0x23fc7f["sendMessage"](_0x303e03, _0x1f4311),
                'simulatePresence': () => {},
                'react': _0x2ed46d => _0x23fc7f["sendMessage"](_0x303e03, {
                  'react': {
                    'text': _0x2ed46d,
                    'key': _0x4785dd["key"]
                  }
                })
              };
              try {
                await _0x283179[_0x48e3bf](_0x164bb3);
              } catch (_0x438dbc) {
                logger["error"](_0x3fb8f9["VmIgz"](_0x3fb8f9["CWjHc"](_0x3fb8f9["jSohM"], _0x48e3bf), ']:'), _0x438dbc["message"]);
              }
              continue;
            }
          }
          if (LOOKS_LIKE_COMMAND["test"](_0x574eec) && !_0x2f0591 && _0x3fb8f9["akNpn"](canUseCommands, {
            'mode': config["mode"] || defaults["mode"],
            'fromGroup': _0x289c19,
            'sender': _0x241b42,
            'fromMe': _0x1d97f7,
            'senderNum': _0x5afefb
          })) {
            const _0x2b56f4 = _0x3fb8f9["tGrZI"](getCommandSuggestions, _0x574eec, Object["keys"](_0x283179), 3);
            if (_0x2b56f4["length"]) {
              const _0x4dcf75 = _0x2f0591 ? '' : _0x55da5a,
                _0x238032 = _0x2b56f4["map"](_0x2289e9 => '*' + _0x4dcf75 + _0x2289e9 + '*')["join"]('\x0a');
              await _0x3fb8f9["pKpvU"](sendReply, _0x23fc7f, _0x303e03, {
                'text': "\u274C Command *" + _0x574eec + "* not found.\n\nDid you mean:\n" + _0x238032
              }, _0x4785dd);
            }
          }
        }
        if (!_0x574eec || !_0x283179[_0x574eec]) continue;
        if (!_0x3fb8f9["akNpn"](canUseCommands, {
          'mode': config["mode"] || defaults["mode"],
          'fromGroup': _0x289c19,
          'sender': _0x241b42,
          'fromMe': _0x1d97f7,
          'senderNum': _0x5afefb
        })) continue;
        const _0x584084 = await _0x3fb8f9["mmlcx"](checkPermission, _0x574eec, {
          'sock': _0x23fc7f,
          'jid': _0x303e03,
          'sender': _0x241b42,
          'fromGroup': _0x289c19,
          'isOwner': _0x3fb8f9["QfXve"](_0x5f4a57, _0x241b42),
          'isSudo': _0x3fb8f9["ILKDi"](isSudo, _0x241b42, _0x289c19)
        });
        if (!_0x584084["allowed"]) {
          await _0x23fc7f["sendMessage"](_0x303e03, {
            'text': _0x584084["message"]
          }, {
            'quoted': _0x4785dd
          });
          continue;
        }
        if (!_0x3fb8f9["AuKzg"](_0x5f4a57, _0x241b42)) {
          const _0x128651 = _0x3fb8f9["sAtIA"](_0x3fb8f9["tKNxX"](_0x5afefb, ':'), _0x574eec),
            _0x27a579 = _0x5bca65["get"](_0x128651) || 0,
            _0x3c6dfe = Date["now"]();
          if (_0x3fb8f9["YMrIt"](_0x3fb8f9["eVCvn"](_0x3c6dfe, _0x27a579), _0x530efc)) {
            const _0x2dd177 = _0x3fb8f9["MUcXk"](_0x3fb8f9["eVCvn"](_0x530efc, _0x3fb8f9["eVCvn"](_0x3c6dfe, _0x27a579)), 1000)["toFixed"](1);
            try {
              await _0x23fc7f["sendMessage"](_0x303e03, {
                'text': _0x3fb8f9["QykGq"](_0x3fb8f9["wPOZL"](_0x3fb8f9["KmEJE"], _0x2dd177), _0x3fb8f9["MfWjt"])
              }, {
                'quoted': _0x4785dd
              });
            } catch (_0x509145) {}
            continue;
          }
          _0x5bca65["set"](_0x128651, _0x3c6dfe);
        }
        const _0x566f58 = _0x289c19 ? _0x3fb8f9["cnWiB"](_0x47181b, _0x303e03) : {},
          _0x8399c3 = {
            'sock': _0x23fc7f,
            'msg': _0x4785dd,
            'jid': _0x303e03,
            'sender': _0x241b42,
            'senderNum': _0x5afefb,
            'args': _0x24b720,
            'body': _0x5273bb,
            'command': _0x574eec,
            'quoted': _0x1e0ab2,
            'mentions': _0x23201b,
            'fromGroup': _0x289c19,
            'fromMe': _0x1d97f7,
            'isOwner': _0x3fb8f9["jrbll"](_0x5f4a57, _0x241b42),
            'isSudo': _0x3fb8f9["ZIHFR"](isSudo, _0x241b42, _0x289c19),
            'isMaster': _0x205be["isMaster"] || ![],
            'manager': _0x205be["manager"] || null,
            'groupSettings': _0x566f58,
            'prefix': _0x55da5a,
            'reply': _0x5b2fc7 => sendReply(_0x23fc7f, _0x303e03, typeof _0x5b2fc7 === "string" ? {
              'text': _0x5b2fc7
            } : _0x5b2fc7, _0x4785dd),
            'sendMsg': _0x570978 => _0x23fc7f["sendMessage"](_0x303e03, _0x570978),
            'simulatePresence': () => {},
            'react': _0x194645 => _0x23fc7f["sendMessage"](_0x303e03, {
              'react': {
                'text': _0x194645,
                'key': _0x4785dd["key"]
              }
            })
          };
        if (_0x283179[_0x574eec]) {
          !_0x1d97f7 && logger["message"]({
            'type': _0x3fb8f9["mfVgk"],
            'sender': _0x5afefb,
            'name': _0x4785dd["pushName"] || _0x3fb8f9["wpkBW"],
            'chatId': _0x303e03,
            'message': _0x3fb8f9["AdlXp"](_0x3fb8f9["wPOZL"](_0x3fb8f9["gJech"](_0x2f0591 ? '' : _0x55da5a, _0x574eec), '\x20'), _0x24b720["join"]('\x20')),
            'isCommand': !![]
          });
          try {
            await _0x283179[_0x574eec](_0x8399c3);
          } catch (_0x3887c1) {
            logger["error"](_0x3fb8f9["wUbsU"](_0x3fb8f9["yVcdr"](_0x3fb8f9["VmIgz"](_0x3fb8f9["jSohM"], _0x574eec), _0x3fb8f9["acBVb"]), _0x3887c1["message"]));
            try {
              await _0x8399c3["reply"](_0x3fb8f9["fAXxF"](_0x3fb8f9["uMdoz"](_0x3fb8f9["CGIhS"](_0x3fb8f9["cCjMp"](_0x3fb8f9["yjzhp"], _0x574eec), '\x0a_'), _0x3887c1["message"]), '_'));
            } catch (_0x3eefdf) {}
          }
        }
      } catch (_0x10c5ab) {
        logger["error"](_0x3fb8f9["tKNxX"](_0x3fb8f9["iRySW"], _0x10c5ab["message"]));
      }
    }
  })), logger["success"](_0x3fb8f9["DIWvA"]);
};
