'use strict';

module["exports"] = async _0x31e7cc => {
  const _0xd5a78 = {
      'dPPOL': function (_0x11a42a, _0xf269de) {
        return _0x11a42a === _0xf269de;
      },
      'eLoRf': "none",
      'iMfiq': function (_0x344feb, _0x4002de) {
        return _0x344feb === _0x4002de;
      },
      'bwvBo': function (_0x2ba0d6, _0x19faa8) {
        return _0x2ba0d6 == _0x19faa8;
      },
      'zTgCT': function (_0x2bf511, _0x11ddb8) {
        return _0x2bf511(_0x11ddb8);
      }
    },
    {
      reply: _0x481136,
      quoted: _0x1e890a,
      msg: _0x2754d2,
      prefix: _0xa460ba,
      command: _0x53fe6b
    } = _0x31e7cc,
    _0x4d3b86 = _0xd5a78["dPPOL"](_0xa460ba, _0xd5a78["eLoRf"]) || _0xd5a78["iMfiq"](_0xa460ba, '') || _0xd5a78["bwvBo"](_0xa460ba, null) ? '' : _0xa460ba,
    _0x5c179b = '' + _0x4d3b86 + _0x53fe6b;
  let _0x190c29 = '';
  if (_0x1e890a?.["message"]) {
    const _0x54c416 = _0x1e890a["message"];
    _0x190c29 = _0x54c416["conversation"] || _0x54c416["extendedTextMessage"]?.["text"] || _0x54c416["imageMessage"]?.["caption"] || _0x54c416["videoMessage"]?.["caption"] || _0x54c416["documentMessage"]?.["caption"] || '';
  } else {
    if (_0x2754d2?.["message"]) {
      const _0x19d2ef = _0x2754d2["message"],
        _0x3cc0ac = _0x19d2ef["conversation"] || _0x19d2ef["extendedTextMessage"]?.["text"] || _0x19d2ef["imageMessage"]?.["caption"] || _0x19d2ef["videoMessage"]?.["caption"] || _0x19d2ef["documentMessage"]?.["caption"] || '';
      _0x190c29 = _0x3cc0ac["replace"](/^\S+\s?/, '');
    }
  }
  if (!_0x190c29["trim"]()) return _0xd5a78["zTgCT"](_0x481136, "\uD83D\uDD24 *Word Count*\n\nUsage: `" + _0x5c179b + " <text>`\nOr reply to any message/media with a caption.");
  const _0x32ac56 = _0x190c29["trim"]()["split"](/\s+/)["filter"](_0x310934 => _0x310934["length"] > 0);
  return _0xd5a78["zTgCT"](_0x481136, "\uD83D\uDD24 *Word Count*\n\n\uD83D\uDCCA *Total Words:* " + _0x32ac56["length"]);
};
