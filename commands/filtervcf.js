'use strict';

const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  BATCH_SIZE = 30;
function normalizeNumber(_0x1bdc0e) {
  const _0x16a05d = {
    'rlQQj': function (_0x925835, _0x1191d6) {
      return _0x925835(_0x1191d6);
    },
    'EXDIZ': function (_0x5d4c74, _0x1835d7) {
      return _0x5d4c74 || _0x1835d7;
    }
  };
  let _0x2f51a5 = _0x16a05d["rlQQj"](String, _0x16a05d["EXDIZ"](_0x1bdc0e, ''))["replace"](/^tel:/i, '')["replace"](/^[^:]*:/, '')["replace"](/[^\d+]/g, '')["replace"](/\D/g, '');
  return _0x2f51a5["startsWith"]('00') && (_0x2f51a5 = _0x2f51a5["slice"](2)), _0x2f51a5;
}
function unfoldVcf(_0x3a14d9) {
  return _0x3a14d9["replace"](/^\uFEFF/, '')["replace"](/\r?\n[ \t]/g, '');
}
function extractContacts(_0x4e3e62) {
  const _0x12b5d9 = {
      'LhXCW': function (_0x5a11f9, _0x421d3a) {
        return _0x5a11f9(_0x421d3a);
      }
    },
    _0x532ece = _0x12b5d9["LhXCW"](unfoldVcf, _0x4e3e62);
  return _0x532ece["match"](/BEGIN:VCARD[\s\S]*?END:VCARD/gi) || [];
}
function getContactNumbers(_0x464a1c) {
  const _0x2e5c64 = _0x464a1c["split"](/\r?\n/);
  return _0x2e5c64["filter"](_0x3b5c22 => /^TEL(?:;[^:]*)?:/i["test"](_0x3b5c22))["map"](_0x4255ad => normalizeNumber(_0x4255ad["substring"](_0x4255ad["indexOf"](':') + 1)))["filter"](_0x975d04 => _0x975d04["length"] >= 7);
}
async function downloadVcf(_0x311445) {
  const _0x424e8e = {
      'kDsry': function (_0xd82e6a, _0x3fe7b1, _0x296b26) {
        return _0xd82e6a(_0x3fe7b1, _0x296b26);
      },
      'omOdy': "document"
    },
    _0x10c4ef = await _0x424e8e["kDsry"](downloadContentFromMessage, _0x311445, _0x424e8e["omOdy"]),
    _0x5d6d55 = [];
  for await (const _0x8875f4 of _0x10c4ef) _0x5d6d55["push"](_0x8875f4);
  return Buffer["concat"](_0x5d6d55);
}
async function checkWhatsApp(_0x24644f, _0x512786) {
  const _0x2d2029 = {
      'ezPzu': function (_0x17ff1f, _0x18cabe) {
        return _0x17ff1f < _0x18cabe;
      },
      'VPJdI': function (_0x322f9a, _0x16de8b) {
        return _0x322f9a + _0x16de8b;
      },
      'WfuPy': "Invalid WhatsApp lookup response.",
      'HSOWV': function (_0xfe8849, _0x5abdbc) {
        return _0xfe8849(_0x5abdbc);
      },
      'nyfVY': function (_0x52ea0e, _0x28f82f) {
        return _0x52ea0e < _0x28f82f;
      },
      'ZyFFk': function (_0xec891c, _0x57c838) {
        return _0xec891c + _0x57c838;
      }
    },
    _0x417937 = new Set();
  for (let _0x918962 = 0; _0x2d2029["ezPzu"](_0x918962, _0x512786["length"]); _0x918962 += BATCH_SIZE) {
    const _0x3f28f9 = _0x512786["slice"](_0x918962, _0x2d2029["VPJdI"](_0x918962, BATCH_SIZE)),
      _0xe63f68 = await _0x24644f["onWhatsApp"](..._0x3f28f9);
    if (!Array["isArray"](_0xe63f68)) throw new Error(_0x2d2029["WfuPy"]);
    for (const _0x303bd6 of _0xe63f68) {
      if (_0x303bd6?.["exists"] && _0x303bd6["jid"]) {
        const _0x33ec47 = _0x303bd6["jid"]["split"]('@')[0]["split"](':')[0];
        _0x417937["add"](_0x2d2029["HSOWV"](normalizeNumber, _0x33ec47));
      }
    }
    _0x2d2029["nyfVY"](_0x2d2029["ZyFFk"](_0x918962, BATCH_SIZE), _0x512786["length"]) && (await new Promise(_0x18e08c => setTimeout(_0x18e08c, 1500)));
  }
  return _0x417937;
}
module["exports"] = async _0x378c36 => {
  const _0x3846bd = {
      'XMKMx': function (_0x4449a7, _0x10adfc) {
        return _0x4449a7(_0x10adfc);
      },
      'TVqLl': function (_0x4b96f9, _0x2799c9) {
        return _0x4b96f9 === _0x2799c9;
      },
      'ASxel': "none",
      'DsSUf': function (_0x543e7a, _0x44a4c6) {
        return _0x543e7a === _0x44a4c6;
      },
      'pMoap': function (_0x739691, _0x283d33) {
        return _0x739691 == _0x283d33;
      },
      'XhtES': ".vcf",
      'yJMlQ': function (_0x42798f, _0x2acbd6) {
        return _0x42798f(_0x2acbd6);
      },
      'jaQsV': "\u274C The replied file must be a .vcf file.",
      'Bsewb': function (_0x597e02, _0x1989bd) {
        return _0x597e02(_0x1989bd);
      },
      'CNTef': function (_0x1100ed, _0xba9f88) {
        return _0x1100ed(_0xba9f88);
      },
      'REhqM': "\uD83D\uDD0D Reading VCF and checking WhatsApp registration...",
      'OCQfd': "utf8",
      'zmNcl': "No valid vCard contacts found.",
      'WJjEZ': "No valid phone numbers found.",
      'WLPKa': function (_0x26c6ef, _0x9e7c3c, _0x4764e2) {
        return _0x26c6ef(_0x9e7c3c, _0x4764e2);
      },
      'DHnMs': function (_0x30b248, _0x5e8d4b) {
        return _0x30b248 - _0x5e8d4b;
      },
      'ywuBf': function (_0x1c5f04, _0xbdc197) {
        return _0x1c5f04(_0xbdc197);
      },
      'gKpKI': function (_0x20ccab, _0x1f8820) {
        return _0x20ccab(_0x1f8820);
      },
      'Dsuzk': "\u274C No registered WhatsApp contacts found in this file.",
      'PiBrV': function (_0x2f919d, _0x31e3ff) {
        return _0x2f919d + _0x31e3ff;
      },
      'nCcBl': "text/vcard",
      'vCbhy': "FILTERED_CONTACTS.vcf",
      'yUgux': function (_0x11d056, _0x5f5492) {
        return _0x11d056 + _0x5f5492;
      },
      'cMSKV': "\u2705 *VCF FILTER COMPLETED*\n\n",
      'QcoVA': "_Only contacts with registered WhatsApp numbers are included._",
      'WoBOJ': "[FILTERVCF ERROR]",
      'tcRPV': function (_0x1d339a, _0x2605a9) {
        return _0x1d339a(_0x2605a9);
      },
      'akFTP': "Unknown error"
    },
    {
      sock: _0x213075,
      msg: _0x38d913,
      jid: _0x391de0,
      quoted: _0x331f3b,
      reply: _0x350f50,
      react: _0x218669,
      prefix: _0x2413f7,
      command: _0x549c9e
    } = _0x378c36,
    _0x509aab = _0x3846bd["TVqLl"](_0x2413f7, _0x3846bd["ASxel"]) || _0x3846bd["DsSUf"](_0x2413f7, '') || _0x3846bd["pMoap"](_0x2413f7, null) ? '' : _0x2413f7,
    _0x3ec057 = '' + _0x509aab + _0x549c9e,
    _0x75a0bc = _0x331f3b?.["message"]?.["documentMessage"];
  if (!_0x75a0bc) return _0x3846bd["XMKMx"](_0x350f50, "\u274C Reply to a .vcf document with `" + _0x3ec057 + '`');
  const _0x4689fe = _0x75a0bc["fileName"] || '';
  if (!_0x4689fe["toLowerCase"]()["endsWith"](_0x3846bd["XhtES"])) return _0x3846bd["yJMlQ"](_0x350f50, _0x3846bd["jaQsV"]);
  await _0x3846bd["Bsewb"](_0x218669, '⏳'), await _0x3846bd["CNTef"](_0x350f50, _0x3846bd["REhqM"]);
  try {
    const _0x262877 = await _0x3846bd["CNTef"](downloadVcf, _0x75a0bc),
      _0x15153b = _0x262877["toString"](_0x3846bd["OCQfd"]),
      _0x24d4cc = _0x3846bd["yJMlQ"](extractContacts, _0x15153b);
    if (!_0x24d4cc["length"]) throw new Error(_0x3846bd["zmNcl"]);
    const _0x406510 = [...new Set(_0x24d4cc["flatMap"](getContactNumbers))];
    if (!_0x406510["length"]) throw new Error(_0x3846bd["WJjEZ"]);
    const _0x46d3a3 = await _0x3846bd["WLPKa"](checkWhatsApp, _0x213075, _0x406510),
      _0xaaaf0a = _0x24d4cc["filter"](_0x4e8a3c => {
        const _0x20d2e2 = _0x3846bd["XMKMx"](getContactNumbers, _0x4e8a3c);
        return _0x20d2e2["some"](_0x4d932b => _0x46d3a3["has"](_0x4d932b));
      }),
      _0x2fa261 = _0x3846bd["DHnMs"](_0x24d4cc["length"], _0xaaaf0a["length"]);
    if (!_0xaaaf0a["length"]) return await _0x3846bd["ywuBf"](_0x218669, '❌'), _0x3846bd["gKpKI"](_0x350f50, _0x3846bd["Dsuzk"]);
    const _0x2caae4 = _0xaaaf0a["join"]('\x0d\x0a'),
      _0x54767c = Buffer["from"](_0x3846bd["PiBrV"](_0x2caae4, '\x0d\x0a'), _0x3846bd["OCQfd"]);
    await _0x213075["sendMessage"](_0x391de0, {
      'document': _0x54767c,
      'mimetype': _0x3846bd["nCcBl"],
      'fileName': _0x3846bd["vCbhy"],
      'caption': _0x3846bd["PiBrV"](_0x3846bd["PiBrV"](_0x3846bd["PiBrV"](_0x3846bd["PiBrV"](_0x3846bd["yUgux"](_0x3846bd["cMSKV"], "\uD83D\uDCC7 Total Contacts : " + _0x24d4cc["length"] + '\x0a'), "\uD83D\uDD22 Unique Numbers : " + _0x406510["length"] + '\x0a'), "\u2705 Registered     : " + _0xaaaf0a["length"] + '\x0a'), "\uD83D\uDDD1\uFE0F Removed        : " + _0x2fa261 + '\x0a\x0a'), _0x3846bd["QcoVA"])
    }, {
      'quoted': _0x38d913
    }), await _0x3846bd["XMKMx"](_0x218669, '✅');
  } catch (_0x2444c1) {
    return console["error"](_0x3846bd["WoBOJ"], _0x2444c1), await _0x3846bd["CNTef"](_0x218669, '❌'), _0x3846bd["tcRPV"](_0x350f50, "\u274C VCF filtering failed.\n\n_Reason: " + (_0x2444c1["message"] || _0x3846bd["akFTP"]) + '_');
  }
};
