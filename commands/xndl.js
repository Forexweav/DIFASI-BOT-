const {
    downloadJSON,
    downloadVideo,
    sendVideo
  } = require("../lib/videoHelper"),
  {
    isSenderAdmin
  } = require("../lib/utils");
module["exports"] = async _0x4d3fad => {
  const _0xf3b2ce = {
      'iDvIW': function (_0x82b73f, _0x11ebd1) {
        return _0x82b73f && _0x11ebd1;
      },
      'IpQTX': function (_0x5bf33c, _0x464d6c, _0x1377ab, _0x21ef49) {
        return _0x5bf33c(_0x464d6c, _0x1377ab, _0x21ef49);
      },
      'vyESb': function (_0x20dfe7, _0x3043bc) {
        return _0x20dfe7(_0x3043bc);
      },
      'Gpdmt': "\u274C Only admins/sudo can use video commands in groups.",
      'oLCms': function (_0x14d415, _0xc89b4, _0x5b752f) {
        return _0x14d415(_0xc89b4, _0x5b752f);
      },
      'JFWNp': "/download/xnxx",
      'NELrG': "No download link",
      'FNkXl': "Video",
      'TJaAy': "N/A",
      'sdJng': function (_0x40b1af, _0x257cc8) {
        return _0x40b1af(_0x257cc8);
      },
      'HhYCh': function (_0x358f3b, _0x411856, _0x59c96b, _0x15c2bc) {
        return _0x358f3b(_0x411856, _0x59c96b, _0x15c2bc);
      },
      'rnnSO': function (_0x3b9f4f, _0x326b30) {
        return _0x3b9f4f(_0x326b30);
      },
      'ETnfh': function (_0x23e5fe, _0x470c84, _0x52f9a3) {
        return _0x23e5fe(_0x470c84, _0x52f9a3);
      },
      'KphEZ': function (_0x591835, _0x54503b) {
        return _0x591835(_0x54503b);
      }
    },
    {
      args: _0x407979,
      reply: _0x3010dd,
      react: _0x18f7e4,
      prefix: _0x53e722,
      fromGroup: _0x545d63,
      isOwner: _0x5a7aeb,
      isSudo: _0x18d423,
      sock: _0x28366,
      jid: _0x3cb259,
      sender: _0x3e4766
    } = _0x4d3fad;
  if (_0xf3b2ce["iDvIW"](_0x545d63, !_0x5a7aeb) && !_0x18d423) {
    const _0x3798 = await _0xf3b2ce["IpQTX"](isSenderAdmin, _0x28366, _0x3cb259, _0x3e4766)["catch"](() => ![]);
    if (!_0x3798) return _0xf3b2ce["vyESb"](_0x3010dd, _0xf3b2ce["Gpdmt"]);
  }
  const _0x29890a = _0x407979[0]?.["trim"]();
  if (!_0x29890a) return _0xf3b2ce["vyESb"](_0x3010dd, "\uD83D\uDCE5 Usage: " + _0x53e722 + "xndl <video_url>\nGet the URL from " + _0x53e722 + "xnsearch");
  await _0xf3b2ce["vyESb"](_0x18f7e4, '⏳');
  try {
    const _0x3c69a5 = await _0xf3b2ce["oLCms"](downloadJSON, _0xf3b2ce["JFWNp"], _0x29890a),
      _0x4849ad = _0x3c69a5?.["files"]?.["high"] || _0x3c69a5?.["files"]?.["low"];
    if (!_0x4849ad) throw new Error(_0xf3b2ce["NELrG"]);
    await _0xf3b2ce["vyESb"](_0x3010dd, "\uD83C\uDFAC *" + (_0x3c69a5["title"] || _0xf3b2ce["FNkXl"]) + "*\n\u23F1 Duration: " + (_0x3c69a5["duration"] || _0xf3b2ce["TJaAy"]) + "s\n\uD83D\uDCE5 Downloading...");
    const _0x56b6cf = await _0xf3b2ce["sdJng"](downloadVideo, _0x4849ad);
    await _0xf3b2ce["HhYCh"](sendVideo, _0x4d3fad, _0x56b6cf, "\uD83C\uDFAC " + (_0x3c69a5["title"] || '')), await _0xf3b2ce["rnnSO"](_0x18f7e4, '✅'), _0xf3b2ce["ETnfh"](setTimeout, () => _0x28366["sendMessage"](_0x3cb259, {
      'react': {
        'text': '',
        'key': _0x4d3fad["msg"]["key"]
      }
    })["catch"](() => {}), 3000);
  } catch (_0x21375f) {
    await _0xf3b2ce["KphEZ"](_0x18f7e4, '❌'), await _0xf3b2ce["rnnSO"](_0x3010dd, '❌\x20' + _0x21375f["message"]);
  }
};
