const {
    jidToNum
  } = require("../utils"),
  stripDevice = _0x1fd684 => _0x1fd684 ? _0x1fd684["replace"](/:[0-9]+@/, '@') : null,
  getLidNumber = _0x198db5 => {
    const _0x58507e = {
        'neRYq': function (_0x1a1c89, _0x45e9f7) {
          return _0x1a1c89(_0x45e9f7);
        }
      },
      _0x1db1bf = _0x58507e["neRYq"](stripDevice, _0x198db5);
    return _0x1db1bf ? _0x1db1bf["split"]('@')[0] : null;
  },
  resolveRealJid = async (_0x477b00, _0x26172f, _0x2162a7) => {
    const _0x3e5856 = {
        'vdwjZ': function (_0x5c3f20, _0x65f5dc) {
          return _0x5c3f20(_0x65f5dc);
        },
        'ZcVgl': "@s.whatsapp.net",
        'ZLCyU': "@lid",
        'jDcsk': function (_0x2addf3, _0x5b6ea1) {
          return _0x2addf3 !== _0x5b6ea1;
        },
        'Cqhsx': "@g.us",
        'QmcJQ': function (_0x548efe, _0x331b0f) {
          return _0x548efe(_0x331b0f);
        }
      },
      _0x1760ff = _0x3e5856["vdwjZ"](stripDevice, _0x26172f);
    if (!_0x1760ff) return null;
    if (_0x1760ff["endsWith"](_0x3e5856["ZcVgl"])) return _0x1760ff;
    if (_0x1760ff["endsWith"](_0x3e5856["ZLCyU"])) {
      try {
        if (_0x477b00["getJidFromLid"]) {
          const _0x37aae2 = await _0x477b00["getJidFromLid"](_0x1760ff);
          if (_0x37aae2 && _0x3e5856["jDcsk"](_0x37aae2, _0x1760ff)) return _0x3e5856["vdwjZ"](stripDevice, _0x37aae2);
        }
      } catch (_0x5f1367) {}
      if (_0x2162a7?.["endsWith"](_0x3e5856["Cqhsx"])) try {
        const _0x3d38e2 = await _0x477b00["groupMetadata"](_0x2162a7),
          _0x2112f4 = _0x3e5856["QmcJQ"](getLidNumber, _0x1760ff),
          _0xbbe82f = (_0x3d38e2["participants"] || [])["find"](_0x33f5db => _0x33f5db["lid"] && getLidNumber(_0x33f5db["lid"]) === _0x2112f4);
        if (_0xbbe82f?.['id']) return _0x3e5856["vdwjZ"](stripDevice, _0xbbe82f['id']);
      } catch (_0x355539) {}
    }
    return null;
  },
  resolveTarget = async (_0x4c8069, _0x395b83, _0x1cd035, _0x2ba50f, _0x4a19c6) => {
    const _0x34a0be = {
        'YTCAT': function (_0x438c28, _0x3c3a34) {
          return _0x438c28(_0x3c3a34);
        },
        'gEgTL': function (_0x1b4eb1, _0x29ee5) {
          return _0x1b4eb1(_0x29ee5);
        },
        'VZEnP': function (_0x468166, _0xf45720) {
          return _0x468166 !== _0xf45720;
        },
        'bTVgc': function (_0x4f9f5b, _0x807c88) {
          return _0x4f9f5b >= _0x807c88;
        },
        'fUCgo': function (_0x4ad4bd, _0x4845c7) {
          return _0x4ad4bd(_0x4845c7);
        },
        'eYoQO': function (_0x5e4f02, _0x336592, _0x12fa80, _0x226ef2) {
          return _0x5e4f02(_0x336592, _0x12fa80, _0x226ef2);
        },
        'TLTFz': function (_0x2822f5, _0x5b7f97) {
          return _0x2822f5 || _0x5b7f97;
        }
      },
      _0xa02232 = _0x34a0be["YTCAT"](jidToNum, _0x2ba50f["user"]?.['id'] || '');
    let _0x1764b8 = null;
    const _0x56d199 = _0x1cd035["message"] || {};
    for (const _0x50349a of Object["keys"](_0x56d199)) {
      const _0x222d36 = _0x56d199[_0x50349a]?.["contextInfo"]?.["mentionedJid"] || [];
      for (const _0x579241 of _0x222d36) {
        const _0x46b778 = _0x34a0be["gEgTL"](jidToNum, _0x579241);
        if (_0x46b778 && _0x34a0be["VZEnP"](_0x46b778, _0xa02232)) {
          _0x1764b8 = _0x579241;
          break;
        }
      }
      if (_0x1764b8) break;
    }
    !_0x1764b8 && _0x395b83?.["sender"] && (_0x1764b8 = _0x395b83["sender"]);
    if (!_0x1764b8 && _0x4c8069?.[0]) {
      const _0x4a3653 = _0x4c8069[0]["replace"](/[^0-9]/g, '')["trim"]();
      if (_0x34a0be["bTVgc"](_0x4a3653["length"], 7)) try {
        if (_0x2ba50f["getLIDForPhoneNumber"]) {
          const _0xab5dfe = await _0x2ba50f["getLIDForPhoneNumber"](_0x4a3653);
          if (_0xab5dfe) _0x1764b8 = _0xab5dfe;
        } else {
          if (_0x2ba50f["signalRepository"]?.["lidMapping"]?.["getLIDForPN"]) {
            const _0x4fcdc9 = await _0x2ba50f["signalRepository"]["lidMapping"]["getLIDForPN"](_0x4a3653 + "@s.whatsapp.net");
            if (_0x4fcdc9) _0x1764b8 = _0x4fcdc9;
          }
        }
      } catch (_0x2554ea) {}
    }
    if (!_0x1764b8) return {
      'num': null
    };
    const _0x5ce861 = _0x34a0be["fUCgo"](stripDevice, _0x1764b8),
      _0x2eb70c = await _0x34a0be["eYoQO"](resolveRealJid, _0x2ba50f, _0x5ce861, _0x4a19c6),
      _0x4464d7 = _0x34a0be["TLTFz"](_0x2eb70c, _0x5ce861);
    return {
      'num': _0x34a0be["gEgTL"](jidToNum, _0x5ce861),
      'jid': _0x5ce861,
      'realJid': _0x2eb70c,
      'displayJid': _0x4464d7
    };
  };
module["exports"] = {
  'resolveTarget': resolveTarget,
  'resolveLid': resolveRealJid
};
