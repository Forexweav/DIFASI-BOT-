const {
    isBotAdmin,
    isSenderAdmin
  } = require("../lib/utils"),
  {
    getStoredMessages
  } = require("../lib/messageStore"),
  {
    generateWAMessageFromContent,
    proto
  } = require("@whiskeysockets/baileys"),
  config = require("../config"),
  defaults = require("../defaults"),
  MAX_BULK = 100;
async function revokeGroupStatus(_0x280266, _0x533d63, _0x397992) {
  const _0x355764 = {
      'FSmDc': function (_0x16c750, _0x4f57bb, _0x5eb309, _0x1117dc) {
        return _0x16c750(_0x4f57bb, _0x5eb309, _0x1117dc);
      },
      'lBdOT': "meta",
      'CQzBZ': "true",
      'KgsqA': "group_status"
    },
    _0x49294f = {
      'protocolMessage': {
        'key': _0x397992,
        'type': proto["Message"]["ProtocolMessage"]["Type"]["REVOKE"]
      }
    },
    _0x277028 = _0x355764["FSmDc"](generateWAMessageFromContent, _0x533d63, _0x49294f, {
      'userJid': _0x280266["user"]?.['id']
    });
  await _0x280266["relayMessage"](_0x533d63, _0x277028["message"], {
    'messageId': _0x277028["key"]['id'],
    'additionalAttributes': {
      'edit': _0x397992["fromMe"] ? '7' : '8'
    },
    'additionalNodes': [{
      'tag': _0x355764["lBdOT"],
      'attrs': {
        'is_group_status': _0x355764["CQzBZ"],
        'origin': _0x355764["KgsqA"]
      }
    }]
  });
}
module["exports"] = async _0x2c0d1d => {
  const _0xdba53e = {
      'zgrnq': function (_0x244e3d, _0x205af1, _0x35183f) {
        return _0x244e3d(_0x205af1, _0x35183f);
      },
      'ZUrrB': function (_0x377fcf, _0x17aaaf) {
        return _0x377fcf(_0x17aaaf);
      },
      'IezoD': "\u274C I need to be an admin to delete messages!",
      'rFLQH': function (_0x30f0c8, _0x55647b) {
        return _0x30f0c8 === _0x55647b;
      },
      'FYWWy': "public",
      'vjvav': function (_0xadf71, _0x457b55) {
        return _0xadf71 && _0x457b55;
      },
      'FAolZ': function (_0x43dfcb, _0x4c1f2d) {
        return _0x43dfcb === _0x4c1f2d;
      },
      'DtCSl': function (_0x26ff10, _0x3f62ad, _0x5aa229, _0x1d9cf4) {
        return _0x26ff10(_0x3f62ad, _0x5aa229, _0x1d9cf4);
      },
      'NVriZ': "\u274C Only sudo/owner can use this command!",
      'CPFSp': function (_0x48b90b, _0x2a32c1) {
        return _0x48b90b && _0x2a32c1;
      },
      'itNqT': function (_0x5b75cb, _0x1707ea) {
        return _0x5b75cb === _0x1707ea;
      },
      'WiMBx': function (_0x27d024, _0x2ced20) {
        return _0x27d024 === _0x2ced20;
      },
      'OSLVQ': "groupStatusMessageV2",
      'RwUpg': function (_0x369077, _0x484b22) {
        return _0x369077 === _0x484b22;
      },
      'UOKUl': function (_0x1e491f) {
        return _0x1e491f();
      },
      'KMqBP': function (_0x274156, _0x422508, _0x31d3da, _0x52b809) {
        return _0x274156(_0x422508, _0x31d3da, _0x52b809);
      },
      'ztPui': function (_0x3649e0) {
        return _0x3649e0();
      },
      'QwwZo': "[DELETE GROUP STATUS ERROR]",
      'TPsxb': "\u274C Failed to delete group status \u2014 bot may lack admin rights or the status is too old.",
      'gDOsq': function (_0x4f739a, _0x363906) {
        return _0x4f739a(_0x363906);
      },
      'rspzu': "\u274C Failed to delete \u2014 message may be too old or bot lacks admin permissions.",
      'eCbAp': function (_0x27acff, _0x920066) {
        return _0x27acff > _0x920066;
      },
      'bTArH': function (_0x364ddf, _0x5c2a52) {
        return _0x364ddf + _0x5c2a52;
      },
      'mPQJH': function (_0x424572, _0x16720) {
        return _0x424572 + _0x16720;
      },
      'kHQCW': "\u274C Maximum bulk delete is *",
      'neBpQ': "* messages.",
      'JbBAU': function (_0x494746, _0x940074) {
        return _0x494746 < _0x940074;
      },
      'FushU': "\u274C Please provide a valid number.",
      'lBkhA': function (_0x5b63f7) {
        return _0x5b63f7();
      },
      'erEca': function (_0x4439d0, _0x307586) {
        return _0x4439d0(_0x307586);
      },
      'AtnqH': function (_0x55eafc, _0xd6f299) {
        return _0x55eafc(_0xd6f299);
      },
      'XnsOw': function (_0x477202, _0x569b9c) {
        return _0x477202 + _0x569b9c;
      },
      'DbMzX': "\u26A0\uFE0F *NO MESSAGES IN MEMORY*\n",
      'CgxMz': "_Messages sent before deployment cannot be recovered._",
      'virCb': "\u26A0\uFE0F *No messages found for that user in memory.*",
      'Lonat': function (_0x23d52b, _0x355498) {
        return _0x23d52b + _0x355498;
      },
      'yXeep': function (_0x534b79, _0x3025ed) {
        return _0x534b79 + _0x3025ed;
      },
      'ljbOZ': function (_0x5c8a8e, _0x13c82b) {
        return _0x5c8a8e + _0x13c82b;
      },
      'YvTxP': "\uD83D\uDDD1\uFE0F *BULK DELETE COMPLETE*\n",
      'IXGxi': "\u2705 *Deleted:* ",
      'kkapF': function (_0x11a2c9, _0x4773a8) {
        return _0x11a2c9 + _0x4773a8;
      },
      'fwdak': "\uD83D\uDC64 *Target:* @",
      'fpCFv': function (_0x401e9c, _0x19c303) {
        return _0x401e9c + _0x19c303;
      },
      'KeehN': "\u26A0\uFE0F *Failed:* ",
      'vZAuC': " (too old for WhatsApp)\n",
      'EcLEL': function (_0x599d91, _0x18a882) {
        return _0x599d91(_0x18a882);
      },
      'aXQXd': function (_0x10821a, _0x9a43b5) {
        return _0x10821a + _0x9a43b5;
      },
      'aMfCV': function (_0x3e90d8, _0x26e6f9) {
        return _0x3e90d8 + _0x26e6f9;
      },
      'hgJyO': function (_0x439b4b, _0x3996c7) {
        return _0x439b4b + _0x3996c7;
      },
      'RgkSl': function (_0x101690, _0x2539b4) {
        return _0x101690 + _0x2539b4;
      },
      'uPaih': function (_0x11ddf0, _0x1f1727) {
        return _0x11ddf0 + _0x1f1727;
      },
      'YiTGu': function (_0x236b8d, _0x4404e3) {
        return _0x236b8d + _0x4404e3;
      },
      'vSAFe': function (_0x141d40, _0x210baa) {
        return _0x141d40 + _0x210baa;
      },
      'CzsmI': "\uD83D\uDDD1\uFE0F *DELETE*\n",
      'kiBFt': "\uD83D\uDCCC Reply to a message \u2192 *",
      'ygiAH': "delete*\n",
      'EXJRY': "\uD83D\uDDD1\uFE0F Bulk delete last N \u2192 *",
      'zOxvd': "delete 20*\n",
      'YcJWQ': "\uD83D\uDC64 Bulk by user \u2192 *",
      'tiMgX': "delete 20 @user*\n",
      'abSTt': "_Max bulk: ",
      'CRtoW': " messages_"
    },
    {
      sock: _0x1a6a95,
      msg: _0xa31d11,
      jid: _0x4ea6f6,
      reply: _0x1bfa00,
      quoted: _0xc204e2,
      args: _0x5d42cb,
      fromGroup: _0x223bdc,
      fromMe: _0x1c1b08,
      isSudo: _0x137b83,
      senderNum: _0x9fdd3a,
      sender: _0x196330,
      mentions: _0xf85793,
      prefix: _0x251466
    } = _0x2c0d1d,
    _0x34b1bf = (config["mode"] || defaults["mode"] || _0xdba53e["FYWWy"])["toLowerCase"]();
  let _0x2b1dab = _0x137b83;
  _0xdba53e["vjvav"](!_0x2b1dab, _0x223bdc) && _0xdba53e["FAolZ"](_0x34b1bf, _0xdba53e["FYWWy"]) && (_0x2b1dab = await _0xdba53e["DtCSl"](isSenderAdmin, _0x1a6a95, _0x4ea6f6, _0x196330));
  if (!_0x2b1dab) return _0xdba53e["ZUrrB"](_0x1bfa00, _0xdba53e["NVriZ"]);
  const _0x35530f = async () => {
      const _0x7ffc99 = await _0xdba53e["zgrnq"](isBotAdmin, _0x1a6a95, _0x4ea6f6);
      if (!_0x7ffc99) return await _0xdba53e["ZUrrB"](_0x1bfa00, _0xdba53e["IezoD"]), ![];
      return !![];
    },
    _0x1aae66 = _0x5d42cb[0],
    _0x39c4c2 = _0x1aae66 && /^\d+$/["test"](_0x1aae66) ? _0xdba53e["ZUrrB"](parseInt, _0x1aae66) : null,
    _0x55f1e4 = async _0x198d8b => {
      try {
        return await _0x1a6a95["sendMessage"](_0x4ea6f6, {
          'delete': _0x198d8b
        }), !![];
      } catch (_0x6efe2c) {
        return ![];
      }
    },
    _0x5a4f6e = async () => {
      try {
        await _0x1a6a95["sendMessage"](_0x4ea6f6, {
          'delete': _0xa31d11["key"]
        });
      } catch (_0x18bb3d) {}
    };
  if (_0xdba53e["CPFSp"](_0xc204e2, !_0x39c4c2)) {
    const _0x294c82 = _0x1a6a95["user"]?.['id'] || '',
      _0x47d86b = _0x294c82["split"](':')[0]["split"]('@')[0],
      _0x5a9b26 = _0xc204e2["sender"] || '',
      _0x472d49 = _0x5a9b26["split"](':')[0]["split"]('@')[0],
      _0x45625d = _0xdba53e["itNqT"](_0x472d49, _0x47d86b),
      _0x17b087 = !!(_0xc204e2?.["message"]?.["groupStatusMessageV2"]?.["message"] || _0xdba53e["WiMBx"](_0xc204e2?.["type"], _0xdba53e["OSLVQ"]) || _0xdba53e["RwUpg"](_0xc204e2?.["isGroupStatus"], !![]));
    if (_0x17b087) {
      if (_0x223bdc && !(await _0xdba53e["UOKUl"](_0x35530f))) return;
      try {
        const _0x31fff5 = {
          'remoteJid': _0x4ea6f6,
          'id': _0xc204e2["stanzaId"],
          'fromMe': _0x45625d,
          'participant': _0xc204e2["sender"]
        };
        await _0xdba53e["KMqBP"](revokeGroupStatus, _0x1a6a95, _0x4ea6f6, _0x31fff5), await _0xdba53e["ztPui"](_0x5a4f6e);
      } catch (_0x4c88eb) {
        console["error"](_0xdba53e["QwwZo"], _0x4c88eb), await _0xdba53e["ZUrrB"](_0x1bfa00, _0xdba53e["TPsxb"]);
      }
      return;
    }
    const _0x5bc27d = {
      'remoteJid': _0x4ea6f6,
      'id': _0xc204e2["stanzaId"],
      'fromMe': _0x45625d
    };
    if (_0xdba53e["vjvav"](_0x223bdc, !_0x45625d)) {
      _0x5bc27d["participant"] = _0xc204e2["sender"];
      if (!(await _0xdba53e["UOKUl"](_0x35530f))) return;
    }
    const _0x39482c = await _0xdba53e["gDOsq"](_0x55f1e4, _0x5bc27d);
    _0x39482c ? await _0xdba53e["UOKUl"](_0x5a4f6e) : await _0xdba53e["gDOsq"](_0x1bfa00, _0xdba53e["rspzu"]);
    return;
  }
  if (_0x39c4c2) {
    if (_0xdba53e["eCbAp"](_0x39c4c2, MAX_BULK)) return _0xdba53e["ZUrrB"](_0x1bfa00, _0xdba53e["bTArH"](_0xdba53e["mPQJH"](_0xdba53e["kHQCW"], MAX_BULK), _0xdba53e["neBpQ"]));
    if (_0xdba53e["JbBAU"](_0x39c4c2, 1)) return _0xdba53e["ZUrrB"](_0x1bfa00, _0xdba53e["FushU"]);
    if (_0x223bdc) {
      if (!(await _0xdba53e["lBkhA"](_0x35530f))) return;
    }
    let _0x1ac9eb = null;
    if (_0xf85793?.["length"]) _0x1ac9eb = _0xf85793[0];else _0xc204e2?.["sender"] && (_0x1ac9eb = _0xc204e2["sender"]);
    const _0x759f67 = _0x1ac9eb ? _0x1ac9eb["split"]('@')[0]["split"](':')[0] : null,
      _0x3f9737 = _0xdba53e["erEca"](getStoredMessages, _0x4ea6f6) || [];
    if (!_0x3f9737["length"]) return _0xdba53e["AtnqH"](_0x1bfa00, _0xdba53e["XnsOw"](_0xdba53e["DbMzX"], _0xdba53e["CgxMz"]));
    const _0x52e25b = _0x1ac9eb ? _0x3f9737["filter"](_0xe91b71 => {
      const _0x71015e = _0xe91b71["sender"] || '';
      return _0xdba53e["rFLQH"](_0x71015e["split"]('@')[0]["split"](':')[0], _0x759f67);
    }) : _0x3f9737;
    if (!_0x52e25b["length"]) return _0xdba53e["ZUrrB"](_0x1bfa00, _0xdba53e["virCb"]);
    const _0x3b012e = _0x52e25b["slice"](-_0x39c4c2),
      _0x4216ee = _0x3b012e["length"];
    let _0x59dcf2 = 0,
      _0x556159 = 0;
    for (const _0x506c4f of _0x3b012e) {
      try {
        await _0x1a6a95["sendMessage"](_0x4ea6f6, {
          'delete': {
            'remoteJid': _0x4ea6f6,
            'id': _0x506c4f['id'],
            'fromMe': _0x506c4f["fromMe"] ?? ![],
            'participant': _0x506c4f["sender"]
          }
        }), _0x59dcf2++;
      } catch (_0x23226f) {
        _0x556159++;
      }
      await new Promise(_0x327c36 => setTimeout(_0x327c36, 150));
    }
    await _0xdba53e["ztPui"](_0x5a4f6e);
    const _0x31676a = _0x1ac9eb ? [_0x1ac9eb] : [];
    await _0x1a6a95["sendMessage"](_0x4ea6f6, {
      'text': _0xdba53e["Lonat"](_0xdba53e["mPQJH"](_0xdba53e["bTArH"](_0xdba53e["bTArH"](_0xdba53e["mPQJH"](_0xdba53e["yXeep"](_0xdba53e["ljbOZ"](_0xdba53e["YvTxP"], _0xdba53e["IXGxi"]), _0x59dcf2), '/'), _0x4216ee), '\x0a'), _0x759f67 ? _0xdba53e["mPQJH"](_0xdba53e["kkapF"](_0xdba53e["fwdak"], _0x759f67), '\x0a') : ''), _0xdba53e["eCbAp"](_0x556159, 0) ? _0xdba53e["fpCFv"](_0xdba53e["bTArH"](_0xdba53e["KeehN"], _0x556159), _0xdba53e["vZAuC"]) : ''),
      'mentions': _0x31676a
    });
    return;
  }
  await _0xdba53e["EcLEL"](_0x1bfa00, _0xdba53e["aXQXd"](_0xdba53e["aMfCV"](_0xdba53e["hgJyO"](_0xdba53e["Lonat"](_0xdba53e["RgkSl"](_0xdba53e["uPaih"](_0xdba53e["yXeep"](_0xdba53e["mPQJH"](_0xdba53e["hgJyO"](_0xdba53e["aXQXd"](_0xdba53e["YiTGu"](_0xdba53e["vSAFe"](_0xdba53e["CzsmI"], _0xdba53e["kiBFt"]), _0x251466), _0xdba53e["ygiAH"]), _0xdba53e["EXJRY"]), _0x251466), _0xdba53e["zOxvd"]), _0xdba53e["YcJWQ"]), _0x251466), _0xdba53e["tiMgX"]), _0xdba53e["abSTt"]), MAX_BULK), _0xdba53e["CRtoW"]));
};
