const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  defaults = require("../defaults"),
  logger = require("./logger"),
  {
    jidToNum,
    isBotAdmin,
    getGroupMetaCached,
    patchGroupCacheParticipants
  } = require("./utils"),
  {
    bulkUpsertContacts
  } = require("./contactsDatabase"),
  {
    get
  } = require("./configContext"),
  safeJid = _0x19a236 => {
    const _0x20cc0f = {
      'qwbyC': function (_0x1eff75, _0x3c9f5e) {
        return _0x1eff75 === _0x3c9f5e;
      },
      'XlwFv': "string",
      'kmEDU': function (_0x147d9f, _0x766d05) {
        return _0x147d9f(_0x766d05);
      }
    };
    if (!_0x19a236) return '';
    if (_0x20cc0f["qwbyC"](typeof _0x19a236, _0x20cc0f["XlwFv"])) return _0x19a236;
    return _0x19a236['id'] || _0x19a236["jid"] || _0x20cc0f["kmEDU"](String, _0x19a236);
  };
function getBaseDir() {
  const _0x1c6cab = {
      'FKTyl': function (_0x431fb2) {
        return _0x431fb2();
      }
    },
    _0x55e311 = _0x1c6cab["FKTyl"](get);
  return _0x55e311["baseDir"] || global["__activeBaseDir"] || path["join"](__dirname, '..');
}
const getGroupSettings = _0x1755c4 => {
    const _0x1c426f = {
      'sgZbL': function (_0x592013) {
        return _0x592013();
      },
      'dYNDc': "groupstore",
      'viEMQ': "groupsettings.json",
      'PydUF': "utf8"
    };
    try {
      const _0x3c3608 = _0x1c426f["sgZbL"](getBaseDir),
        _0x5261a5 = path["join"](_0x3c3608, _0x1c426f["dYNDc"], _0x1755c4),
        _0x2064dc = path["join"](_0x5261a5, _0x1c426f["viEMQ"]);
      if (!fs["existsSync"](_0x2064dc)) return {};
      return JSON["parse"](fs["readFileSync"](_0x2064dc, _0x1c426f["PydUF"]));
    } catch {
      return {};
    }
  },
  processVars = (_0x22e472, _0x4c252b) => {
    const _0x54fc92 = {
      'brBvi': function (_0x68dcfd, _0x63a638) {
        return _0x68dcfd || _0x63a638;
      }
    };
    let _0x275e94 = _0x22e472;
    for (const [_0x1b1c46, _0x200c5b] of Object["entries"](_0x4c252b)) {
      _0x275e94 = _0x275e94["replace"](new RegExp('\x5c{' + _0x1b1c46 + '\x5c}', 'gi'), _0x54fc92["brBvi"](_0x200c5b, ''));
    }
    return _0x275e94;
  },
  formatParticipants = _0x28673d => {
    return _0x28673d["map"](_0x1dfc10 => '+' + jidToNum(safeJid(_0x1dfc10)))["join"](',\x20');
  },
  handleGroupEvents = async (_0x40f057, _0x4e7740) => {
    const _0x4d088b = {
        'uyJYp': function (_0x39cc5f, _0x3c6757) {
          return _0x39cc5f(_0x3c6757);
        },
        'hcfst': function (_0x59f039, _0x2c476d) {
          return _0x59f039 !== _0x2c476d;
        },
        'eAmkh': "admin",
        'ocCxa': function (_0x97b0ed, _0x539386) {
          return _0x97b0ed(_0x539386);
        },
        'rEutd': function (_0x7a280, _0x853cdc) {
          return _0x7a280 + _0x853cdc;
        },
        'gdNnZ': function (_0x430ea5, _0x3b7b32) {
          return _0x430ea5 + _0x3b7b32;
        },
        'DxULW': function (_0x512b60, _0x1fdcbb) {
          return _0x512b60 + _0x1fdcbb;
        },
        'XnSgw': function (_0x2bebb5, _0x2e3834) {
          return _0x2bebb5 + _0x2e3834;
        },
        'lLKpp': function (_0xb507dc, _0x273b3e) {
          return _0xb507dc + _0x273b3e;
        },
        'UdcNT': function (_0x2419f3, _0x170bf0) {
          return _0x2419f3 + _0x170bf0;
        },
        'ubVcV': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
        'fqbPx': "\u2503 \uD83D\uDC4B *WELCOME*\n",
        'VNmGf': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
        'Bxfdr': "\u2503 \uD83C\uDF89 {user} Welcome to\n",
        'gQDHE': "\u2503 *{group}*!\n",
        'fnTXz': "\u2503 \uD83D\uDC65 *Members:* {count}\n",
        'kAtua': "\u2503 \uD83D\uDCCC *About:* {desc}\n",
        'VtOJy': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
        'cwRNS': function (_0xf069ba, _0x51f1d4, _0x51caf8) {
          return _0xf069ba(_0x51f1d4, _0x51caf8);
        },
        'QfOES': function (_0x4457e7, _0x2a05cb) {
          return _0x4457e7(_0x2a05cb);
        },
        'IukZu': function (_0x105eac, _0x43235f) {
          return _0x105eac === _0x43235f;
        },
        'LZlVB': "@g.us",
        'aWPnK': function (_0x1dce26, _0x8e953e) {
          return _0x1dce26 === _0x8e953e;
        },
        'xGEOL': "add",
        'MuqDQ': function (_0x1bfd1a, _0x121e0d, _0xdf886) {
          return _0x1bfd1a(_0x121e0d, _0xdf886);
        },
        'ofCnb': function (_0x30bab9, _0x5582c7) {
          return _0x30bab9(_0x5582c7);
        },
        'PRGnM': "remove",
        'hLyuL': function (_0x563f51, _0x13212d, _0xcdb221) {
          return _0x563f51(_0x13212d, _0xcdb221);
        },
        'FWSgl': function (_0x4cedc1, _0x23a6c2) {
          return _0x4cedc1 === _0x23a6c2;
        },
        'ryWMr': "promote",
        'OUHqu': function (_0x30ec16, _0x2e2689, _0x1963ae) {
          return _0x30ec16(_0x2e2689, _0x1963ae);
        },
        'GdGev': function (_0x55861b, _0x5a6e36) {
          return _0x55861b === _0x5a6e36;
        },
        'hNQEJ': "demote",
        'YVAxX': function (_0x5c0dea, _0x342e79, _0x5f3b76) {
          return _0x5c0dea(_0x342e79, _0x5f3b76);
        },
        'EaVnx': function (_0x1188e0, _0x568f93, _0x3d59ee) {
          return _0x1188e0(_0x568f93, _0x3d59ee);
        },
        'qJuBm': function (_0x3c8189, _0x12a568) {
          return _0x3c8189(_0x12a568);
        },
        'ICtyK': function (_0x2a74d8, _0x3a8a2f) {
          return _0x2a74d8(_0x3a8a2f);
        },
        'SQexS': function (_0xd925fb, _0x68b3de) {
          return _0xd925fb(_0x68b3de);
        },
        'eOfIe': function (_0x369bd1, _0x165e9f) {
          return _0x369bd1(_0x165e9f);
        },
        'YHfNN': function (_0x495dfc, _0x32debf) {
          return _0x495dfc === _0x32debf;
        },
        'KDdhp': function (_0x2b6306, _0x736227) {
          return _0x2b6306 - _0x736227;
        },
        'AWjWw': function (_0x4998f8, _0x509794) {
          return _0x4998f8 + _0x509794;
        },
        'fTnzF': function (_0x17210e, _0x38ec82) {
          return _0x17210e + _0x38ec82;
        },
        'hCpqO': function (_0x18039b, _0x32762e) {
          return _0x18039b + _0x32762e;
        },
        'wqlKB': "\u2503 \uD83D\uDC4B *GOODBYE*\n",
        'KaMjy': "\u2503 \uD83D\uDE22 {user} has left\n",
        'rsxUY': "\u2503 *{group}*\n",
        'kUYQG': "\u2503 \uD83D\uDC65 *Remaining:* {count}\n",
        'GmFJq': function (_0x4de396, _0x408d58, _0x5bf7af) {
          return _0x4de396(_0x408d58, _0x5bf7af);
        },
        'gLBrF': function (_0x105fc0, _0xde352f) {
          return _0x105fc0 + _0xde352f;
        },
        'XaRhd': function (_0x208cf1, _0x57b096) {
          return _0x208cf1(_0x57b096);
        },
        'xMviB': "off",
        'DomIG': function (_0x4f6e29, _0xf9deb7) {
          return _0x4f6e29(_0xf9deb7);
        },
        'izfRq': function (_0x4a14ea, _0x14d512) {
          return _0x4a14ea(_0x14d512);
        },
        'eYRuQ': "\u2705 *Thank you for making me admin!*\n_I will now manage the group better._",
        'JyGfO': function (_0x5ed9dc, _0x260a37) {
          return _0x5ed9dc !== _0x260a37;
        },
        'RFGox': "\u2B50 {target} is now an admin!\n\uD83D\uDC64 *By:* {promoter}",
        'llKpG': function (_0x9245b2, _0x426d3c, _0x597aad) {
          return _0x9245b2(_0x426d3c, _0x597aad);
        },
        'oBDfV': function (_0x300132, _0x4ecaca) {
          return _0x300132 + _0x4ecaca;
        },
        'FrXPJ': function (_0x1016b1, _0x1fb022) {
          return _0x1016b1 + _0x1fb022;
        },
        'JxPHw': "System",
        'MCzmF': function (_0x4c16db, _0x2dd4a8) {
          return _0x4c16db(_0x2dd4a8);
        },
        'PSEhz': function (_0x42ebbf, _0x430b78) {
          return _0x42ebbf(_0x430b78);
        },
        'bhyCZ': function (_0x5bf5f1, _0x51fd41) {
          return _0x5bf5f1 === _0x51fd41;
        },
        'XmNcz': "./activeHelper",
        'TomDx': "\u26A0\uFE0F *I have been demoted from admin.*\n_Some features will not work._",
        'bJUdL': "\uD83D\uDD3D {target} has been demoted.\n\uD83D\uDC64 *By:* {demoter}",
        'HVVLj': function (_0x290e5d, _0x4723a8, _0x126387) {
          return _0x290e5d(_0x4723a8, _0x126387);
        },
        'qfQRk': function (_0x4447c6, _0x53d126) {
          return _0x4447c6 + _0x53d126;
        }
      },
      {
        id: _0x16a822,
        participants: _0x4c744b,
        action: _0x321dbf
      } = _0x4e7740;
    if (!_0x4c744b || _0x4d088b["IukZu"](_0x4c744b["length"], 0)) return;
    if (!_0x16a822 || !_0x16a822["endsWith"](_0x4d088b["LZlVB"])) return;
    try {
      if (_0x4d088b["aWPnK"](_0x321dbf, _0x4d088b["xGEOL"])) {
        _0x4d088b["MuqDQ"](patchGroupCacheParticipants, _0x16a822, _0x507937 => {
          for (const _0x3532d8 of _0x4c744b) {
            const _0x3ed96a = _0x4d088b["uyJYp"](safeJid, _0x3532d8);
            if (!_0x507937["find"](_0xc7bab8 => _0xc7bab8['id'] === _0x3ed96a)) _0x507937["push"]({
              'id': _0x3ed96a,
              'admin': null
            });
          }
        });
        const _0x4bc2bd = _0x4c744b["map"](_0x1a0745 => ({
          'id': safeJid(_0x1a0745),
          'name': null,
          'notify': null,
          'verifiedName': null,
          'status': null,
          'isBusiness': ![]
        }));
        try {
          _0x4d088b["ofCnb"](bulkUpsertContacts, _0x4bc2bd);
        } catch (_0x2c4993) {}
      } else {
        if (_0x4d088b["aWPnK"](_0x321dbf, _0x4d088b["PRGnM"])) _0x4d088b["hLyuL"](patchGroupCacheParticipants, _0x16a822, _0x35a413 => {
          for (const _0xdf8ad1 of _0x4c744b) {
            const _0x3f835d = _0x35a413["findIndex"](_0x3785b8 => _0x3785b8['id'] === safeJid(_0xdf8ad1));
            if (_0x4d088b["hcfst"](_0x3f835d, -1)) _0x35a413["splice"](_0x3f835d, 1);
          }
        });else {
          if (_0x4d088b["FWSgl"](_0x321dbf, _0x4d088b["ryWMr"])) _0x4d088b["OUHqu"](patchGroupCacheParticipants, _0x16a822, _0x14ed5d => {
            for (const _0x5a5772 of _0x4c744b) {
              const _0x56ff6e = _0x14ed5d["find"](_0x576c90 => _0x576c90['id'] === safeJid(_0x5a5772));
              if (_0x56ff6e) _0x56ff6e["admin"] = _0x4d088b["eAmkh"];
            }
          });else _0x4d088b["GdGev"](_0x321dbf, _0x4d088b["hNQEJ"]) && _0x4d088b["YVAxX"](patchGroupCacheParticipants, _0x16a822, _0x1ded03 => {
            for (const _0x4fe5ab of _0x4c744b) {
              const _0x342f5a = _0x1ded03["find"](_0x43f0e9 => _0x43f0e9['id'] === safeJid(_0x4fe5ab));
              if (_0x342f5a) _0x342f5a["admin"] = null;
            }
          });
        }
      }
      let _0x4d5b00 = await _0x4d088b["EaVnx"](getGroupMetaCached, _0x40f057, _0x16a822);
      const _0x3f254a = _0x4d5b00?.["subject"] || _0x16a822,
        _0x421508 = _0x4d5b00?.["desc"] || '',
        _0x5c6666 = _0x4d088b["qJuBm"](getGroupSettings, _0x16a822),
        _0x5dc8d3 = _0x4d088b["ofCnb"](jidToNum, _0x40f057["user"]['id']);
      logger["group"]("\uD83D\uDC65 [" + _0x3f254a + ']\x20' + _0x321dbf + " \u2014 " + _0x4d088b["ICtyK"](formatParticipants, _0x4c744b));
      const _0x409997 = await _0x4d088b["MuqDQ"](isBotAdmin, _0x40f057, _0x16a822);
      switch (_0x321dbf) {
        case _0x4d088b["xGEOL"]:
          {
            if (!_0x5c6666["welcome"]) break;
            const _0x4871f2 = _0x4c744b["map"](async _0x18122c => {
              const _0x383f4c = _0x4d088b["uyJYp"](safeJid, _0x18122c),
                _0x46f667 = _0x4d088b["ocCxa"](jidToNum, _0x383f4c),
                _0x3b545d = _0x4d5b00?.["participants"]?.["length"] || 0,
                _0x3c19b1 = _0x5c6666["welcomeMsg"] || _0x4d088b["rEutd"](_0x4d088b["gdNnZ"](_0x4d088b["DxULW"](_0x4d088b["XnSgw"](_0x4d088b["XnSgw"](_0x4d088b["XnSgw"](_0x4d088b["lLKpp"](_0x4d088b["UdcNT"](_0x4d088b["rEutd"](_0x4d088b["ubVcV"], _0x4d088b["fqbPx"]), _0x4d088b["VNmGf"]), _0x4d088b["ubVcV"]), _0x4d088b["Bxfdr"]), _0x4d088b["gQDHE"]), '┃\x0a'), _0x4d088b["fnTXz"]), _0x421508 ? _0x4d088b["kAtua"] : ''), _0x4d088b["VtOJy"]),
                _0x1c5ad1 = _0x4d088b["cwRNS"](processVars, _0x3c19b1, {
                  'user': _0x4d088b["gdNnZ"]('@', _0x46f667),
                  'group': _0x3f254a,
                  'desc': _0x421508,
                  'count': _0x4d088b["QfOES"](String, _0x3b545d)
                });
              try {
                await _0x40f057["sendMessage"](_0x16a822, {
                  'text': _0x1c5ad1,
                  'mentions': [_0x383f4c]
                });
              } catch (_0x5be5bd) {}
              logger["group"]("\u2705 Welcomed " + _0x46f667 + " to " + _0x3f254a);
            });
            await Promise["all"](_0x4871f2);
            break;
          }
        case _0x4d088b["PRGnM"]:
          {
            if (!_0x5c6666["goodbye"]) break;
            for (const _0x1e27ab of _0x4c744b) {
              const _0x4cda18 = _0x4d088b["SQexS"](safeJid, _0x1e27ab),
                _0x4c41e2 = _0x4d088b["eOfIe"](jidToNum, _0x4cda18);
              if (_0x4d088b["YHfNN"](_0x4c41e2, _0x5dc8d3)) {
                logger["warn"]("\u26A0\uFE0F  Bot was removed from group: " + _0x3f254a);
                break;
              }
              const _0xb07276 = _0x4d5b00?.["participants"]?.["length"] || 0,
                _0xbd2c3e = _0x4d5b00?.["participants"]?.["some"](_0x857fa6 => _0x857fa6['id'] === _0x4cda18),
                _0x35dc3b = _0xbd2c3e ? Math["max"](0, _0x4d088b["KDdhp"](_0xb07276, 1)) : _0xb07276,
                _0x44f8c3 = _0x5c6666["goodbyeMsg"] || _0x4d088b["AWjWw"](_0x4d088b["UdcNT"](_0x4d088b["AWjWw"](_0x4d088b["XnSgw"](_0x4d088b["fTnzF"](_0x4d088b["hCpqO"](_0x4d088b["fTnzF"](_0x4d088b["ubVcV"], _0x4d088b["wqlKB"]), _0x4d088b["VNmGf"]), _0x4d088b["ubVcV"]), _0x4d088b["KaMjy"]), _0x4d088b["rsxUY"]), _0x4d088b["kUYQG"]), _0x4d088b["VtOJy"]),
                _0x3eeef5 = _0x4d088b["GmFJq"](processVars, _0x44f8c3, {
                  'user': _0x4d088b["gLBrF"]('@', _0x4c41e2),
                  'group': _0x3f254a,
                  'desc': _0x421508,
                  'count': _0x4d088b["XaRhd"](String, _0x35dc3b)
                });
              try {
                await _0x40f057["sendMessage"](_0x16a822, {
                  'text': _0x3eeef5,
                  'mentions': [_0x4cda18]
                });
              } catch (_0x1cffce) {}
              logger["group"]("\uD83D\uDC4B " + _0x4c41e2 + " left " + _0x3f254a);
            }
            break;
          }
        case _0x4d088b["ryWMr"]:
          {
            const _0x32d9cb = config["groupevents"] || defaults["groupevents"] || 'on';
            if (_0x4d088b["aWPnK"](_0x32d9cb, _0x4d088b["xMviB"])) break;
            if (_0x4d088b["IukZu"](_0x32d9cb, 'on') && !_0x409997) {
              logger["group"]("\uD83D\uDD07 [" + _0x3f254a + "] promote \u2014 bot not admin, skipped");
              break;
            }
            const _0x23d1cd = _0x4d088b["DomIG"](safeJid, _0x4e7740["author"] || ''),
              _0x3abd0f = _0x23d1cd ? _0x4d088b["izfRq"](jidToNum, _0x23d1cd) : '',
              _0x343b41 = config["groupeventsmsg"] || defaults["groupeventsmsg"];
            for (const _0x459b5d of _0x4c744b) {
              const _0x20f05e = _0x4d088b["ofCnb"](safeJid, _0x459b5d),
                _0x42b711 = _0x4d088b["izfRq"](jidToNum, _0x20f05e);
              if (_0x4d088b["GdGev"](_0x42b711, _0x5dc8d3)) {
                logger["success"]("\uD83C\uDF1F Bot promoted to admin in " + _0x3f254a);
                try {
                  await _0x40f057["sendMessage"](_0x16a822, {
                    'text': _0x4d088b["eYRuQ"]
                  });
                } catch (_0xf21338) {}
                break;
              }
              const _0x112ce5 = _0x23d1cd && _0x4d088b["JyGfO"](_0x23d1cd, _0x20f05e) ? [_0x20f05e, _0x23d1cd] : [_0x20f05e],
                _0x5a204b = _0x343b41["promote"] || _0x4d088b["RFGox"],
                _0x3b2e64 = _0x4d088b["llKpG"](processVars, _0x5a204b, {
                  'target': _0x4d088b["oBDfV"]('@', _0x42b711),
                  'promoter': _0x3abd0f ? _0x4d088b["FrXPJ"]('@', _0x3abd0f) : _0x4d088b["JxPHw"],
                  'group': _0x3f254a
                });
              try {
                await _0x40f057["sendMessage"](_0x16a822, {
                  'text': _0x3b2e64,
                  'mentions': _0x112ce5
                });
              } catch (_0x3d7f75) {}
              logger["group"](_0x4d088b["oBDfV"]('⭐\x20' + _0x42b711 + " promoted in " + _0x3f254a, _0x3abd0f ? " by " + _0x3abd0f : ''));
            }
            break;
          }
        case _0x4d088b["hNQEJ"]:
          {
            const _0x5064cb = config["groupevents"] || defaults["groupevents"] || 'on';
            if (_0x4d088b["GdGev"](_0x5064cb, _0x4d088b["xMviB"])) break;
            if (_0x4d088b["FWSgl"](_0x5064cb, 'on') && !_0x409997) {
              logger["group"]("\uD83D\uDD07 [" + _0x3f254a + "] demote \u2014 bot not admin, skipped");
              break;
            }
            const _0x55f9b1 = _0x4d088b["qJuBm"](safeJid, _0x4e7740["author"] || ''),
              _0x41088c = _0x55f9b1 ? _0x4d088b["MCzmF"](jidToNum, _0x55f9b1) : '',
              _0x2e39ba = config["groupeventsmsg"] || defaults["groupeventsmsg"];
            for (const _0x754cd5 of _0x4c744b) {
              const _0x2893d2 = _0x4d088b["PSEhz"](safeJid, _0x754cd5),
                _0x209bac = _0x4d088b["XaRhd"](jidToNum, _0x2893d2);
              if (_0x4d088b["bhyCZ"](_0x209bac, _0x5dc8d3)) {
                logger["warn"]("\u26A0\uFE0F  Bot demoted in group: " + _0x3f254a);
                const {
                  pauseAndClear: _0x37e33a
                } = _0x4d088b["ICtyK"](require, _0x4d088b["XmNcz"]);
                _0x4d088b["qJuBm"](_0x37e33a, _0x16a822);
                try {
                  await _0x40f057["sendMessage"](_0x16a822, {
                    'text': _0x4d088b["TomDx"]
                  });
                } catch (_0x49fa31) {}
                break;
              }
              const _0x283190 = _0x55f9b1 && _0x4d088b["hcfst"](_0x55f9b1, _0x2893d2) ? [_0x2893d2, _0x55f9b1] : [_0x2893d2],
                _0x43ca9c = _0x2e39ba["demote"] || _0x4d088b["bJUdL"],
                _0x1e9d63 = _0x4d088b["HVVLj"](processVars, _0x43ca9c, {
                  'target': _0x4d088b["gLBrF"]('@', _0x209bac),
                  'demoter': _0x41088c ? _0x4d088b["qfQRk"]('@', _0x41088c) : _0x4d088b["JxPHw"],
                  'group': _0x3f254a
                });
              try {
                await _0x40f057["sendMessage"](_0x16a822, {
                  'text': _0x1e9d63,
                  'mentions': _0x283190
                });
              } catch (_0x2fe647) {}
              logger["group"](_0x4d088b["fTnzF"]("\uD83D\uDD3D " + _0x209bac + " demoted in " + _0x3f254a, _0x41088c ? " by " + _0x41088c : ''));
            }
            break;
          }
        default:
          logger["debug"]("\u2753 Unknown group action: " + _0x321dbf);
          break;
      }
    } catch (_0x456551) {
      logger["error"]("\uD83D\uDC65 Group event error: " + _0x456551["message"]);
    }
  };
module["exports"] = {
  'handleGroupEvents': handleGroupEvents
};
