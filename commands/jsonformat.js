'use strict';

module["exports"] = async _0x364ff2 => {
  const _0x38ca7f = {
      'QguTf': function (_0x118e59, _0x1c55cb) {
        return _0x118e59(_0x1c55cb);
      },
      'dfKWR': function (_0x1704a4, _0x22f629) {
        return _0x1704a4(_0x22f629);
      },
      'XeRQj': function (_0x1d775b, _0x4166fa) {
        return _0x1d775b + _0x4166fa;
      },
      'UGvhT': "```json\n",
      'HXnOP': "\n```",
      'SedUe': "\u274C Invalid JSON format."
    },
    {
      args: _0x2cbe28,
      reply: _0x1bf51a,
      quoted: _0x526702,
      prefix: _0x312cec,
      command: _0x5d3218
    } = _0x364ff2;
  let _0xc23371 = _0x2cbe28["join"]('\x20') || _0x526702?.["message"]?.["conversation"] || _0x526702?.["message"]?.["extendedTextMessage"]?.["text"];
  if (!_0xc23371) return _0x38ca7f["QguTf"](_0x1bf51a, "Usage: " + _0x312cec + _0x5d3218 + " {\"json\":\"here\"}");
  try {
    const _0x13c6c4 = JSON["parse"](_0xc23371);
    return _0x38ca7f["dfKWR"](_0x1bf51a, _0x38ca7f["XeRQj"](_0x38ca7f["XeRQj"](_0x38ca7f["UGvhT"], JSON["stringify"](_0x13c6c4, null, 2)), _0x38ca7f["HXnOP"]));
  } catch (_0x45de56) {
    return _0x38ca7f["dfKWR"](_0x1bf51a, _0x38ca7f["SedUe"]);
  }
};
