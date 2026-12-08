module["exports"] = async _0x3a95af => {
  const _0x2de566 = {
      'AQKOV': function (_0x19991b, _0x3f2ddf) {
        return _0x19991b > _0x3f2ddf;
      },
      'LMxwx': function (_0x336399, _0x438b88, _0x610561) {
        return _0x336399(_0x438b88, _0x610561);
      },
      'uegru': function (_0x59094a, _0x329e5f) {
        return _0x59094a + _0x329e5f;
      },
      'uSXZu': function (_0xd125d, _0x4a9896) {
        return _0xd125d(_0x4a9896);
      },
      'MJsZJ': "\u274C Only owner/sudo can use this command!",
      'TnEeX': function (_0x398469, _0x28dd7c) {
        return _0x398469(_0x28dd7c);
      },
      'yxPZa': function (_0xd10c06, _0x3626e4) {
        return _0xd10c06 + _0x3626e4;
      },
      'XxbEr': function (_0x29b0e8, _0x5899e3) {
        return _0x29b0e8(_0x5899e3);
      },
      'xakNG': "utf8",
      'vwAoy': function (_0x47642c, _0x3e7ebe) {
        return _0x47642c > _0x3e7ebe;
      },
      'LKDYM': "message_dump.json",
      'rfZYA': "application/json",
      'DMEAi': "\uD83D\uDCC4 *Deep Message Dump*",
      'GbkQt': function (_0x3a6733, _0x133bf2) {
        return _0x3a6733(_0x133bf2);
      },
      'IcPok': function (_0x51803d, _0x284932) {
        return _0x51803d + _0x284932;
      },
      'YqNue': "```json\n",
      'QBCcB': "\n```",
      'IbjFF': "[dump] error:",
      'stUxr': function (_0x266785, _0x18b8c7) {
        return _0x266785(_0x18b8c7);
      },
      'eqvDd': "\u274C Failed to stringify the message. It may contain non\u2011JSON data."
    },
    {
      sock: _0xc85852,
      msg: _0x451bc3,
      jid: _0x404b81,
      isSudo: _0x23a3fd,
      reply: _0x4cc0a9,
      config: _0x223136,
      defaults: _0xe74c14,
      prefix: _0x1df9b7
    } = _0x3a95af;
  if (!_0x23a3fd) return _0x2de566["uSXZu"](_0x4cc0a9, _0x2de566["MJsZJ"]);
  const _0x55a98b = _0x5446b0 => {
      const _0xb377fe = _0x5446b0["message"];
      if (!_0xb377fe) return null;
      const _0x2f95c0 = _0xb377fe["extendedTextMessage"];
      if (_0x2f95c0?.["contextInfo"]?.["quotedMessage"]) return {
        'message': _0x2f95c0["contextInfo"]["quotedMessage"],
        'sender': _0x2f95c0["contextInfo"]["participant"] || _0x2f95c0["contextInfo"]["remoteJid"],
        'stanzaId': _0x2f95c0["contextInfo"]["stanzaId"]
      };
      for (const _0x2fa54f of Object["keys"](_0xb377fe)) {
        const _0x52cb06 = _0xb377fe[_0x2fa54f];
        if (_0x52cb06?.["contextInfo"]?.["quotedMessage"]) return {
          'message': _0x52cb06["contextInfo"]["quotedMessage"],
          'sender': _0x52cb06["contextInfo"]["participant"] || _0x52cb06["contextInfo"]["remoteJid"],
          'stanzaId': _0x52cb06["contextInfo"]["stanzaId"]
        };
      }
      return null;
    },
    _0x532416 = _0x2de566["uSXZu"](_0x55a98b, _0x451bc3);
  if (!_0x532416?.["message"]) return _0x2de566["TnEeX"](_0x4cc0a9, _0x2de566["yxPZa"]("\uD83D\uDCCC *Usage:* Reply to a message with `" + _0x1df9b7 + "dump`\n", "_The full JSON of that message (and its quoted chain) will be shown._"));
  const _0x12c268 = (_0x4ac7f9, _0x1e4f59 = 0) => {
    if (!_0x4ac7f9 || _0x2de566["AQKOV"](_0x1e4f59, 5)) return null;
    const _0x3c4c2c = {
        ..._0x4ac7f9
      },
      _0x559b39 = _0x3c4c2c["extendedTextMessage"]?.["contextInfo"] || _0x3c4c2c["imageMessage"]?.["contextInfo"] || _0x3c4c2c["videoMessage"]?.["contextInfo"] || _0x3c4c2c["audioMessage"]?.["contextInfo"] || _0x3c4c2c["documentMessage"]?.["contextInfo"] || _0x3c4c2c["stickerMessage"]?.["contextInfo"];
    return _0x559b39?.["quotedMessage"] && (_0x3c4c2c["__quotedMessage"] = _0x2de566["LMxwx"](_0x12c268, _0x559b39["quotedMessage"], _0x2de566["uegru"](_0x1e4f59, 1))), _0x3c4c2c;
  };
  try {
    const _0x46070c = {
        '_meta': {
          'quotedSender': _0x532416["sender"] || null,
          'quotedStanzaId': _0x532416["stanzaId"] || null,
          'chatJid': _0x404b81,
          'originalMessageKey': _0x451bc3["key"]
        },
        'message': _0x2de566["XxbEr"](_0x12c268, _0x532416["message"])
      },
      _0x21b5c8 = JSON["stringify"](_0x46070c, null, 2),
      _0x509a09 = Buffer["byteLength"](_0x21b5c8, _0x2de566["xakNG"]);
    if (_0x2de566["vwAoy"](_0x509a09, 3000)) {
      const _0xc16318 = Buffer["from"](_0x21b5c8, _0x2de566["xakNG"]);
      await _0xc85852["sendMessage"](_0x404b81, {
        'document': _0xc16318,
        'fileName': _0x2de566["LKDYM"],
        'mimetype': _0x2de566["rfZYA"],
        'caption': _0x2de566["DMEAi"]
      }, {
        'quoted': _0x451bc3
      });
    } else await _0x2de566["GbkQt"](_0x4cc0a9, _0x2de566["IcPok"](_0x2de566["uegru"](_0x2de566["YqNue"], _0x21b5c8), _0x2de566["QBCcB"]));
  } catch (_0x460d60) {
    console["error"](_0x2de566["IbjFF"], _0x460d60), await _0x2de566["stUxr"](_0x4cc0a9, _0x2de566["eqvDd"]);
  }
};
