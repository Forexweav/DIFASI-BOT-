'use strict';

module["exports"] = async _0x5b4902 => {
  const _0x480ad3 = {
      'AQIgW': function (_0x206777, _0x54ce76) {
        return _0x206777 === _0x54ce76;
      },
      'zAaeX': "none",
      'LQKqR': function (_0xaa47e6, _0x231a2b) {
        return _0xaa47e6 === _0x231a2b;
      },
      'chqWU': function (_0x35d6ad, _0x5a56b1) {
        return _0x35d6ad == _0x5a56b1;
      },
      'xeTFR': function (_0x31dac2, _0x53e447) {
        return _0x31dac2(_0x53e447);
      },
      'rgQpc': "utf8",
      'bYEVk': function (_0x5471b4, _0x4f6a38) {
        return _0x5471b4 + _0x4f6a38;
      },
      'StoGI': function (_0x42b8e1, _0x47e53e) {
        return _0x42b8e1 + _0x47e53e;
      },
      'Pswxb': function (_0x598e03, _0x32856b) {
        return _0x598e03 + _0x32856b;
      }
    },
    {
      reply: _0x235440,
      quoted: _0x4ce12f,
      msg: _0x14a689,
      prefix: _0x4c8a8d,
      command: _0x4a0349
    } = _0x5b4902,
    _0x351fc6 = _0x480ad3["AQIgW"](_0x4c8a8d, _0x480ad3["zAaeX"]) || _0x480ad3["LQKqR"](_0x4c8a8d, '') || _0x480ad3["chqWU"](_0x4c8a8d, null) ? '' : _0x4c8a8d,
    _0x4a009e = '' + _0x351fc6 + _0x4a0349;
  let _0x2b233d = '';
  if (_0x4ce12f?.["message"]) {
    const _0x26c9a8 = _0x4ce12f["message"];
    _0x2b233d = _0x26c9a8["conversation"] || _0x26c9a8["extendedTextMessage"]?.["text"] || _0x26c9a8["imageMessage"]?.["caption"] || _0x26c9a8["videoMessage"]?.["caption"] || _0x26c9a8["documentMessage"]?.["caption"] || '';
  } else {
    if (_0x14a689?.["message"]) {
      const _0x1b02ee = _0x14a689["message"],
        _0x2a2104 = _0x1b02ee["conversation"] || _0x1b02ee["extendedTextMessage"]?.["text"] || _0x1b02ee["imageMessage"]?.["caption"] || _0x1b02ee["videoMessage"]?.["caption"] || _0x1b02ee["documentMessage"]?.["caption"] || '';
      _0x2b233d = _0x2a2104["replace"](/^\S+\s?/, '');
    }
  }
  if (!_0x2b233d["trim"]()) return _0x480ad3["xeTFR"](_0x235440, "\uD83D\uDCCF *Raw Count*\n\nUsage: `" + _0x4a009e + " <text>`\nOr reply to any message/media with a caption.");
  const _0xe1a12e = _0x2b233d["length"],
    _0x1abed8 = Buffer["byteLength"](_0x2b233d, _0x480ad3["rgQpc"]),
    _0x1bf595 = (_0x2b233d["match"](/ /g) || [])["length"],
    _0xcf972c = (_0x2b233d["match"](/\t/g) || [])["length"],
    _0x173a0a = (_0x2b233d["match"](/\n/g) || [])["length"];
  return _0x480ad3["xeTFR"](_0x235440, _0x480ad3["bYEVk"](_0x480ad3["bYEVk"](_0x480ad3["StoGI"](_0x480ad3["Pswxb"](_0x480ad3["bYEVk"]("\uD83D\uDCCF *Raw Character Count*\n\n", "\uD83D\uDD24 *Characters:* " + _0xe1a12e + '\x0a'), "\uD83D\uDCBE *Bytes (UTF-8):* " + _0x1abed8 + '\x0a'), "\u2423 *Spaces:* " + _0x1bf595 + '\x0a'), "\u21E5 *Tabs:* " + _0xcf972c + '\x0a'), "\u21A9\uFE0F *Newlines:* " + _0x173a0a));
};
