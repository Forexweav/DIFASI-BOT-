'use strict';

module["exports"] = async _0x1fe01c => {
  const _0x39a7f3 = {
      'NSWOg': "@g.us",
      'XOuAr': function (_0x587752, _0x23b29b) {
        return _0x587752(_0x23b29b);
      },
      'sthpj': "\u274C This command only works in a group.",
      'YABpg': "\u23F3 *Scanning group members...*",
      'PaqDF': function (_0x4f9985, _0x344143) {
        return _0x4f9985(_0x344143);
      },
      'LAuxm': "\u274C No participants found in this group.",
      'SqAsw': "Unknown Group",
      'CRYws': "@s.whatsapp.net",
      'sHFWC': function (_0x24e5d1, _0x14cefd) {
        return _0x24e5d1(_0x14cefd);
      },
      'UaNnk': "@lid",
      'nQDyg': function (_0x3ec0c5, _0x568f6b) {
        return _0x3ec0c5 > _0x568f6b;
      },
      'dEzIF': function (_0x3af549, _0x207e70) {
        return _0x3af549 + _0x207e70;
      },
      'Rysge': "Contact ",
      'yPjSv': "member",
      'lfVxy': function (_0x1337eb, _0x34becd) {
        return _0x1337eb(_0x34becd);
      },
      'jxJNv': "\u274C Could not resolve any phone numbers from this group.",
      'nmRMX': "2|0|3|1|4|6|5",
      'JRerd': "VERSION:3.0\r\n",
      'sEAXG': ";;;;\r\n",
      'LZKin': "BEGIN:VCARD\r\n",
      'hZIMb': function (_0x3548d8, _0x3e5548) {
        return _0x3548d8 + _0x3e5548;
      },
      'TUDTX': "FN:",
      'vmVLa': "TEL;type=CELL;type=VOICE;waid=",
      'nOeTF': "END:VCARD\r\n",
      'WCeQm': function (_0x452ac2, _0x49d2c1) {
        return _0x452ac2 !== _0x49d2c1;
      },
      'jwuKF': "NOTE:Group Admin\r\n",
      'FqFrq': function (_0x21ba8f, _0x8834b1) {
        return _0x21ba8f + _0x8834b1;
      },
      'nmyMS': function (_0x2a9a4b, _0x10995d) {
        return _0x2a9a4b + _0x10995d;
      },
      'xImot': function (_0x3df47c, _0x39a4d2) {
        return _0x3df47c + _0x39a4d2;
      },
      'PxUYE': function (_0x3ae4de, _0x55b965) {
        return _0x3ae4de + _0x55b965;
      },
      'QuPCO': "contacts_",
      'FENQM': ".vcf",
      'BNVsg': "utf8",
      'AiPvC': "text/vcard",
      'GGLui': function (_0x2c1ab3, _0x2675f7) {
        return _0x2c1ab3 + _0x2675f7;
      },
      'KhjvG': function (_0x395e55, _0x17d5fd) {
        return _0x395e55 + _0x17d5fd;
      },
      'vUwJv': function (_0x221c94, _0x289051) {
        return _0x221c94 + _0x289051;
      },
      'VCeBF': "\uD83D\uDCC7 *Group Contacts Exported*\n\n",
      'dBFCx': "\uD83D\uDC65 *Group:* ",
      'yLEGF': "\uD83D\uDCCA *Contacts:* ",
      'NHEsq': "\uD83D\uDCC1 *File:* ",
      'lQqRo': "[VCF] Error:",
      'TWEvQ': function (_0x4ea2b5, _0x23de05) {
        return _0x4ea2b5 + _0x23de05;
      },
      'NgCSg': "\u274C Failed to generate VCF: "
    },
    {
      sock: _0x2e9f95,
      msg: _0x455375,
      jid: _0x33f23e,
      reply: _0x14cdbd
    } = _0x1fe01c;
  if (!_0x33f23e["endsWith"](_0x39a7f3["NSWOg"])) return _0x39a7f3["XOuAr"](_0x14cdbd, _0x39a7f3["sthpj"]);
  const _0x50d70c = await _0x2e9f95["sendMessage"](_0x33f23e, {
    'text': _0x39a7f3["YABpg"]
  }, {
    'quoted': _0x455375
  });
  try {
    const _0x521306 = await _0x2e9f95["groupMetadata"](_0x33f23e),
      _0x526214 = _0x521306["participants"] || [];
    if (!_0x526214["length"]) return _0x39a7f3["PaqDF"](_0x14cdbd, _0x39a7f3["LAuxm"]);
    const _0x2a20f1 = _0x521306["subject"] || _0x39a7f3["SqAsw"],
      _0x1663db = [];
    for (const _0x4c7688 of _0x526214) {
      let _0x1b0899 = null,
        _0x1ada7e = _0x4c7688["name"] || _0x4c7688["notify"] || '';
      _0x4c7688['id'] && _0x4c7688['id']["endsWith"](_0x39a7f3["CRYws"]) && (_0x1b0899 = _0x4c7688['id']["split"]('@')[0]["split"](':')[0]);
      !_0x1b0899 && _0x4c7688["participantAlt"] && _0x4c7688["participantAlt"]["endsWith"](_0x39a7f3["CRYws"]) && (_0x1b0899 = _0x4c7688["participantAlt"]["split"]('@')[0]["split"](':')[0]);
      !_0x1b0899 && _0x4c7688["phoneNumber"] && (_0x1b0899 = _0x39a7f3["sHFWC"](String, _0x4c7688["phoneNumber"])["replace"](/[^0-9]/g, ''));
      if (!_0x1b0899 && _0x4c7688['id'] && !_0x4c7688['id']["includes"](_0x39a7f3["UaNnk"])) {
        const _0x47b6eb = _0x4c7688['id']["split"]('@')[0]["split"](':')[0];
        if (/^\d{7,}$/["test"](_0x47b6eb)) _0x1b0899 = _0x47b6eb;
      }
      if (!_0x1b0899) continue;
      const _0xa7897a = _0x1ada7e && _0x39a7f3["nQDyg"](_0x1ada7e["trim"]()["length"], 0) ? _0x1ada7e["trim"]() : _0x39a7f3["dEzIF"](_0x39a7f3["Rysge"], _0x1b0899["slice"](-4));
      _0x1663db["push"]({
        'name': _0xa7897a,
        'phone': _0x1b0899,
        'admin': _0x4c7688["admin"] || _0x39a7f3["yPjSv"]
      });
    }
    if (!_0x1663db["length"]) return _0x39a7f3["lfVxy"](_0x14cdbd, _0x39a7f3["jxJNv"]);
    let _0x35b587 = '';
    for (const _0x416212 of _0x1663db) {
      const _0x4e0e60 = _0x39a7f3["nmRMX"]["split"]('|');
      let _0x284d42 = 0;
      while (!![]) {
        switch (_0x4e0e60[_0x284d42++]) {
          case '0':
            _0x35b587 += _0x39a7f3["JRerd"];
            continue;
          case '1':
            _0x35b587 += _0x39a7f3["dEzIF"](_0x39a7f3["dEzIF"]('N:', _0x416212["name"]), _0x39a7f3["sEAXG"]);
            continue;
          case '2':
            _0x35b587 += _0x39a7f3["LZKin"];
            continue;
          case '3':
            _0x35b587 += _0x39a7f3["dEzIF"](_0x39a7f3["hZIMb"](_0x39a7f3["TUDTX"], _0x416212["name"]), '\x0d\x0a');
            continue;
          case '4':
            _0x35b587 += _0x39a7f3["hZIMb"](_0x39a7f3["dEzIF"](_0x39a7f3["hZIMb"](_0x39a7f3["dEzIF"](_0x39a7f3["vmVLa"], _0x416212["phone"]), ':+'), _0x416212["phone"]), '\x0d\x0a');
            continue;
          case '5':
            _0x35b587 += _0x39a7f3["nOeTF"];
            continue;
          case '6':
            _0x39a7f3["WCeQm"](_0x416212["admin"], _0x39a7f3["yPjSv"]) && (_0x35b587 += _0x39a7f3["jwuKF"]);
            continue;
        }
        break;
      }
    }
    const _0x12a925 = _0x39a7f3["FqFrq"](_0x39a7f3["nmyMS"](_0x39a7f3["xImot"](_0x39a7f3["PxUYE"](_0x39a7f3["QuPCO"], _0x2a20f1["replace"](/[^a-zA-Z0-9]/g, '_')["slice"](0, 30)), '_'), Date["now"]()), _0x39a7f3["FENQM"]);
    await _0x2e9f95["sendMessage"](_0x33f23e, {
      'document': Buffer["from"](_0x35b587, _0x39a7f3["BNVsg"]),
      'mimetype': _0x39a7f3["AiPvC"],
      'fileName': _0x12a925,
      'caption': _0x39a7f3["dEzIF"](_0x39a7f3["nmyMS"](_0x39a7f3["FqFrq"](_0x39a7f3["GGLui"](_0x39a7f3["hZIMb"](_0x39a7f3["KhjvG"](_0x39a7f3["vUwJv"](_0x39a7f3["GGLui"](_0x39a7f3["PxUYE"](_0x39a7f3["xImot"](_0x39a7f3["VCeBF"], _0x39a7f3["dBFCx"]), _0x2a20f1), '\x0a'), _0x39a7f3["yLEGF"]), _0x1663db["length"]), '/'), _0x526214["length"]), '\x0a'), _0x39a7f3["NHEsq"]), _0x12a925)
    }, {
      'quoted': _0x455375
    });
    try {
      await _0x2e9f95["sendMessage"](_0x33f23e, {
        'delete': _0x50d70c["key"]
      });
    } catch (_0x3b901e) {}
  } catch (_0x39db96) {
    console["error"](_0x39a7f3["lQqRo"], _0x39db96["message"]), await _0x2e9f95["sendMessage"](_0x33f23e, {
      'text': _0x39a7f3["TWEvQ"](_0x39a7f3["NgCSg"], _0x39db96["message"]),
      'edit': _0x50d70c["key"]
    })["catch"](() => {});
  }
};
