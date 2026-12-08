const {
    isBotAdmin,
    isSenderAdmin,
    jidToNum
  } = require("../lib/utils"),
  cleanId = _0x5237e8 => String(_0x5237e8 || '')["replace"](/@.*$/, '')["replace"](/:\d+$/, '');
module["exports"] = async _0x15e01f => {
  const _0x18d1f8 = {
      'fBshK': function (_0x1f1ab4, _0x2dbef5) {
        return _0x1f1ab4 === _0x2dbef5;
      },
      'JjVPt': "none",
      'BPLYG': function (_0x23dd62, _0x56b0d7) {
        return _0x23dd62 == _0x56b0d7;
      },
      'NXTwx': function (_0x551ae7, _0x134b32) {
        return _0x551ae7(_0x134b32);
      },
      'ICTLz': "\u274C This command can only be used in groups!",
      'nuAOn': function (_0x1316db, _0x108cb4, _0x2d29dd, _0x20a5d2) {
        return _0x1316db(_0x108cb4, _0x2d29dd, _0x20a5d2);
      },
      'veoKk': function (_0x488aad, _0x4e3e75) {
        return _0x488aad(_0x4e3e75);
      },
      'YJazc': "\u274C Only admins can use this command!",
      'ybFxt': function (_0x14f68b, _0x218300, _0xe16600) {
        return _0x14f68b(_0x218300, _0xe16600);
      },
      'uCWBO': function (_0x6cb313, _0x4f2588) {
        return _0x6cb313(_0x4f2588);
      },
      'vMzbY': "\u274C I need to be an admin first!",
      'TQaLv': function (_0x3972ac, _0x2bb6c1) {
        return _0x3972ac(_0x2bb6c1);
      },
      'wWgwH': function (_0x264055, _0x2715f3) {
        return _0x264055(_0x2715f3);
      },
      'eZLMl': function (_0x1b3e71, _0x5b8056) {
        return _0x1b3e71(_0x5b8056);
      },
      'JrRSf': function (_0x25221c, _0x104db7) {
        return _0x25221c(_0x104db7);
      },
      'BjJlp': function (_0x2452ad, _0x400e21) {
        return _0x2452ad(_0x400e21);
      },
      'ntAzq': function (_0x55e8ee, _0x402ed7) {
        return _0x55e8ee === _0x402ed7;
      },
      'garxi': function (_0x2c2fc5, _0xa6e280) {
        return _0x2c2fc5 === _0xa6e280;
      },
      'WuPju': function (_0x567a9a, _0xc40f5) {
        return _0x567a9a === _0xc40f5;
      },
      'yIXxv': function (_0x595def, _0x581fbf) {
        return _0x595def === _0x581fbf;
      },
      'AxRCc': function (_0x2f2fc4, _0x14b8f3) {
        return _0x2f2fc4 === _0x14b8f3;
      },
      'BsBCm': function (_0x323675, _0x2d01ce) {
        return _0x323675 === _0x2d01ce;
      },
      'CxSMJ': function (_0x394519, _0x6e57fc) {
        return _0x394519 && _0x6e57fc;
      },
      'SSwkt': function (_0x1a7116, _0x51113e) {
        return _0x1a7116(_0x51113e);
      },
      'XqReV': function (_0x220c08, _0x74621a) {
        return _0x220c08 + _0x74621a;
      },
      'txUVj': "\u274C Failed to fetch group info: ",
      'qACcf': function (_0x1f4683, _0x482196) {
        return _0x1f4683 === _0x482196;
      },
      'bQZpj': function (_0x433050, _0x36023e) {
        return _0x433050(_0x36023e);
      },
      'rsCwr': "\u274C No valid targets to kick (cannot kick creator, bot, or yourself).",
      'mVfJQ': "remove",
      'UMLwg': function (_0x4d469c, _0x233c50) {
        return _0x4d469c(_0x233c50);
      },
      'fLOAW': function (_0x531cda, _0x532e4e) {
        return _0x531cda + _0x532e4e;
      },
      'ZDCor': "\u274C Failed to kick: "
    },
    {
      reply: _0x49f111,
      sock: _0x450c81,
      jid: _0x18c5f2,
      fromGroup: _0x44bc27,
      sender: _0x1b3925,
      mentions: _0xc92128,
      quoted: _0x5b6fb3,
      isSudo: _0x402490,
      prefix: _0x400017,
      command: _0x20c105
    } = _0x15e01f,
    _0x55d4de = _0x18d1f8["fBshK"](_0x400017, _0x18d1f8["JjVPt"]) || _0x18d1f8["fBshK"](_0x400017, '') || _0x18d1f8["BPLYG"](_0x400017, null) ? '' : _0x400017,
    _0x3e8f36 = '' + _0x55d4de + _0x20c105;
  if (!_0x44bc27) return _0x18d1f8["NXTwx"](_0x49f111, _0x18d1f8["ICTLz"]);
  if (!_0x402490) {
    const _0xd0a889 = await _0x18d1f8["nuAOn"](isSenderAdmin, _0x450c81, _0x18c5f2, _0x1b3925);
    if (!_0xd0a889) return _0x18d1f8["veoKk"](_0x49f111, _0x18d1f8["YJazc"]);
  }
  const _0x50914b = await _0x18d1f8["ybFxt"](isBotAdmin, _0x450c81, _0x18c5f2);
  if (!_0x50914b) return _0x18d1f8["uCWBO"](_0x49f111, _0x18d1f8["vMzbY"]);
  let _0x43b362 = _0xc92128 ? _0xc92128["slice"](0, 10) : [];
  _0x5b6fb3?.["sender"] && !_0x43b362["includes"](_0x5b6fb3["sender"]) && _0x43b362["push"](_0x5b6fb3["sender"]);
  if (_0x18d1f8["fBshK"](_0x43b362["length"], 0)) return _0x18d1f8["TQaLv"](_0x49f111, "\u274C Mention or reply to someone!\n_Example: " + _0x3e8f36 + " @user_");
  const _0x3b3b80 = _0x18d1f8["veoKk"](cleanId, _0x450c81["user"]?.['id']),
    _0x4280a4 = _0x18d1f8["wWgwH"](cleanId, _0x450c81["user"]?.["lid"]),
    _0x44d5f2 = _0x18d1f8["wWgwH"](cleanId, _0x1b3925);
  let _0x558816 = [];
  try {
    const _0x31c4e2 = await _0x450c81["groupMetadata"](_0x18c5f2),
      _0x2e0167 = _0x31c4e2["participants"]["find"](_0x53923f => _0x53923f["admin"] === "superadmin"),
      _0x42df01 = _0x2e0167 ? _0x18d1f8["NXTwx"](cleanId, _0x2e0167['id']) : null;
    for (const _0x4a87f7 of _0x43b362) {
      const _0x3deef0 = _0x18d1f8["eZLMl"](cleanId, _0x4a87f7),
        _0x4df157 = _0x31c4e2["participants"]["find"](_0x37dd5e => cleanId(_0x37dd5e['id']) === _0x3deef0 || cleanId(_0x37dd5e["lid"]) === _0x3deef0),
        _0x551e58 = _0x4df157 ? _0x18d1f8["JrRSf"](cleanId, _0x4df157['id']) : _0x3deef0,
        _0x34fea0 = _0x4df157 ? _0x18d1f8["BjJlp"](cleanId, _0x4df157["lid"]) : '',
        _0x3a5106 = _0x3b3b80 && (_0x18d1f8["ntAzq"](_0x551e58, _0x3b3b80) || _0x18d1f8["fBshK"](_0x34fea0, _0x3b3b80)) || _0x4280a4 && (_0x18d1f8["fBshK"](_0x551e58, _0x4280a4) || _0x18d1f8["garxi"](_0x34fea0, _0x4280a4)),
        _0x3fa4dc = _0x44d5f2 && (_0x18d1f8["WuPju"](_0x551e58, _0x44d5f2) || _0x18d1f8["yIXxv"](_0x34fea0, _0x44d5f2)),
        _0x30b0f7 = _0x42df01 && (_0x18d1f8["AxRCc"](_0x551e58, _0x42df01) || _0x18d1f8["BsBCm"](_0x34fea0, _0x42df01));
      _0x18d1f8["CxSMJ"](!_0x3a5106, !_0x3fa4dc) && !_0x30b0f7 && !_0x558816["some"](_0x3b82c3 => cleanId(_0x3b82c3) === _0x551e58) && _0x558816["push"](_0x4df157?.['id'] || _0x4a87f7);
    }
  } catch (_0x1a3034) {
    return _0x18d1f8["SSwkt"](_0x49f111, _0x18d1f8["XqReV"](_0x18d1f8["txUVj"], _0x1a3034["message"]));
  }
  if (_0x18d1f8["qACcf"](_0x558816["length"], 0)) return _0x18d1f8["bQZpj"](_0x49f111, _0x18d1f8["rsCwr"]);
  try {
    await _0x450c81["groupParticipantsUpdate"](_0x18c5f2, _0x558816, _0x18d1f8["mVfJQ"]);
    const _0x4a5d5d = _0x558816["map"](_0x57f136 => '@' + jidToNum(_0x57f136))["join"](',\x20');
    return _0x18d1f8["bQZpj"](_0x49f111, {
      'text': "\u2705 Kicked: " + _0x4a5d5d,
      'mentions': _0x558816
    });
  } catch (_0x148371) {
    return _0x18d1f8["UMLwg"](_0x49f111, _0x18d1f8["fLOAW"](_0x18d1f8["ZDCor"], _0x148371["message"]));
  }
};
