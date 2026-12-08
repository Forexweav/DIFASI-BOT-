'use strict';

module["exports"] = async _0x1a9ae8 => {
  const _0x194cc1 = {
      'mmwGI': function (_0x2ab527, _0x486e80) {
        return _0x2ab527 === _0x486e80;
      },
      'FemxC': "none",
      'nEsuD': function (_0x2394fd, _0xc44db1) {
        return _0x2394fd === _0xc44db1;
      },
      'vRTUk': function (_0x1ec83d, _0x46e70e) {
        return _0x1ec83d == _0x46e70e;
      },
      'JlfGF': function (_0x21abc2, _0x3b0317) {
        return _0x21abc2(_0x3b0317);
      },
      'SexHG': function (_0x4d2768, _0x534510) {
        return _0x4d2768(_0x534510);
      }
    },
    {
      reply: _0x43413f,
      quoted: _0xcfc0bb,
      msg: _0x493f63,
      prefix: _0x9d3b7b,
      command: _0x5a5e25
    } = _0x1a9ae8,
    _0x10f19c = _0x194cc1["mmwGI"](_0x9d3b7b, _0x194cc1["FemxC"]) || _0x194cc1["nEsuD"](_0x9d3b7b, '') || _0x194cc1["vRTUk"](_0x9d3b7b, null) ? '' : _0x9d3b7b,
    _0x28f9d3 = '' + _0x10f19c + _0x5a5e25;
  let _0x593947 = '';
  if (_0xcfc0bb?.["message"]) {
    const _0x1f04ee = _0xcfc0bb["message"];
    _0x593947 = _0x1f04ee["conversation"] || _0x1f04ee["extendedTextMessage"]?.["text"] || _0x1f04ee["imageMessage"]?.["caption"] || _0x1f04ee["videoMessage"]?.["caption"] || _0x1f04ee["documentMessage"]?.["caption"] || '';
  } else {
    if (_0x493f63?.["message"]) {
      const _0x501ea4 = _0x493f63["message"],
        _0x265573 = _0x501ea4["conversation"] || _0x501ea4["extendedTextMessage"]?.["text"] || _0x501ea4["imageMessage"]?.["caption"] || _0x501ea4["videoMessage"]?.["caption"] || _0x501ea4["documentMessage"]?.["caption"] || '';
      _0x593947 = _0x265573["replace"](/^\S+\s?/, '');
    }
  }
  if (!_0x593947["trim"]()) return _0x194cc1["JlfGF"](_0x43413f, "\uD83D\uDCD1 *Newline Count*\n\nUsage: `" + _0x28f9d3 + " <text>`\nOr reply to any message/media with a caption.");
  const _0x1d3cc1 = (_0x593947["match"](/\n/g) || [])["length"],
    _0x13e8c1 = _0x593947["split"]('\x0a')["length"];
  return _0x194cc1["SexHG"](_0x43413f, "\uD83D\uDCD1 *Newline Count*\n\n\u21A9\uFE0F *Newlines:* " + _0x1d3cc1 + "\n\uD83D\uDCC4 *Total Lines:* " + _0x13e8c1);
};
