const {
    jidToNum
  } = require("./utils"),
  stripDevice = _0x4223f1 => _0x4223f1 ? _0x4223f1["replace"](/:[0-9]+@/, '@') : null,
  getLidNumber = _0x227548 => {
    const _0x1ad58a = {
        'gNHCX': function (_0x306e19, _0x13568e) {
          return _0x306e19(_0x13568e);
        }
      },
      _0x3e1a5d = _0x1ad58a["gNHCX"](stripDevice, _0x227548);
    return _0x3e1a5d ? _0x3e1a5d["split"]('@')[0] : null;
  },
  resolveRealJid = async (_0x23709f, _0x17e476, _0xdf185a) => {
    const _0x4bde60 = {
        'eaVRC': function (_0x3b2798, _0x3b78dd) {
          return _0x3b2798(_0x3b78dd);
        },
        'kZeYo': "@s.whatsapp.net",
        'SDdLB': "@lid",
        'XBUMw': function (_0x1d8df9, _0x372a9e) {
          return _0x1d8df9 !== _0x372a9e;
        },
        'cTYTN': function (_0x3667b5, _0x62caf7) {
          return _0x3667b5(_0x62caf7);
        },
        'hOeQV': "@g.us"
      },
      _0x375351 = _0x4bde60["eaVRC"](stripDevice, _0x17e476);
    if (!_0x375351) return null;
    if (_0x375351["endsWith"](_0x4bde60["kZeYo"])) return _0x375351;
    if (_0x375351["endsWith"](_0x4bde60["SDdLB"])) {
      try {
        if (_0x23709f["getJidFromLid"]) {
          const _0x4e0efa = await _0x23709f["getJidFromLid"](_0x375351);
          if (_0x4e0efa && _0x4bde60["XBUMw"](_0x4e0efa, _0x375351)) return _0x4bde60["cTYTN"](stripDevice, _0x4e0efa);
        }
      } catch (_0x37a8f8) {}
      if (_0xdf185a?.["endsWith"](_0x4bde60["hOeQV"])) try {
        const _0x394ab8 = await _0x23709f["groupMetadata"](_0xdf185a),
          _0x3fdc34 = _0x4bde60["cTYTN"](getLidNumber, _0x375351),
          _0x4eb94d = (_0x394ab8["participants"] || [])["find"](_0x1f56a5 => _0x1f56a5["lid"] && getLidNumber(_0x1f56a5["lid"]) === _0x3fdc34);
        if (_0x4eb94d?.['id']) return _0x4bde60["cTYTN"](stripDevice, _0x4eb94d['id']);
      } catch (_0x4f622d) {}
    }
    return null;
  },
  resolveTarget = async (_0x256816, _0x2e1305, _0x14d9c0, _0x3cdcd9, _0x4e3534) => {
    const _0x1b2700 = {
        'hEcdi': function (_0x4f22d7, _0x326eeb) {
          return _0x4f22d7(_0x326eeb);
        },
        'pwibn': function (_0x5a8638, _0x3f3d15) {
          return _0x5a8638 !== _0x3f3d15;
        },
        'RzZCO': function (_0x5edd6b, _0x15bcde) {
          return _0x5edd6b >= _0x15bcde;
        },
        'XiCzW': function (_0x2d4065, _0x3095bc, _0x3a3e91, _0x37cfd9) {
          return _0x2d4065(_0x3095bc, _0x3a3e91, _0x37cfd9);
        },
        'MxFDE': function (_0x4f2c78, _0x5e6b49) {
          return _0x4f2c78 || _0x5e6b49;
        },
        'cXHUA': function (_0x1252f5, _0x2eef5e) {
          return _0x1252f5(_0x2eef5e);
        }
      },
      _0x2b1357 = _0x1b2700["hEcdi"](jidToNum, _0x3cdcd9["user"]?.['id'] || '');
    let _0x55ef55 = null;
    const _0x291cbc = _0x14d9c0["message"] || {};
    for (const _0x1ce0f2 of Object["keys"](_0x291cbc)) {
      const _0x2295ed = _0x291cbc[_0x1ce0f2]?.["contextInfo"]?.["mentionedJid"] || [];
      for (const _0x561c90 of _0x2295ed) {
        const _0x1776d5 = _0x1b2700["hEcdi"](jidToNum, _0x561c90);
        if (_0x1776d5 && _0x1b2700["pwibn"](_0x1776d5, _0x2b1357)) {
          _0x55ef55 = _0x561c90;
          break;
        }
      }
      if (_0x55ef55) break;
    }
    !_0x55ef55 && _0x2e1305?.["sender"] && (_0x55ef55 = _0x2e1305["sender"]);
    if (!_0x55ef55 && _0x256816?.[0]) {
      const _0x5775b3 = _0x256816[0]["replace"](/[^0-9]/g, '')["trim"]();
      if (_0x1b2700["RzZCO"](_0x5775b3["length"], 7)) try {
        if (_0x3cdcd9["getLIDForPhoneNumber"]) {
          const _0x430dad = await _0x3cdcd9["getLIDForPhoneNumber"](_0x5775b3);
          if (_0x430dad) _0x55ef55 = _0x430dad;
        } else {
          if (_0x3cdcd9["signalRepository"]?.["lidMapping"]?.["getLIDForPN"]) {
            const _0x58a5c4 = await _0x3cdcd9["signalRepository"]["lidMapping"]["getLIDForPN"](_0x5775b3 + "@s.whatsapp.net");
            if (_0x58a5c4) _0x55ef55 = _0x58a5c4;
          }
        }
      } catch (_0x7c8937) {}
    }
    if (!_0x55ef55) return {
      'num': null
    };
    const _0x2e752f = _0x1b2700["hEcdi"](stripDevice, _0x55ef55),
      _0x2a25d8 = await _0x1b2700["XiCzW"](resolveRealJid, _0x3cdcd9, _0x2e752f, _0x4e3534),
      _0x193426 = _0x1b2700["MxFDE"](_0x2a25d8, _0x2e752f);
    return {
      'num': _0x1b2700["cXHUA"](jidToNum, _0x2e752f),
      'jid': _0x2e752f,
      'realJid': _0x2a25d8,
      'displayJid': _0x193426
    };
  };
module["exports"] = {
  'resolveTarget': resolveTarget,
  'resolveLid': resolveRealJid
};
