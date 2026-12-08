const {
    downloadJSON,
    downloadVideo,
    sendVideo
  } = require("../lib/videoHelper"),
  {
    isSenderAdmin
  } = require("../lib/utils");
module["exports"] = async _0xe8448 => {
  const _0x411cdc = {
      'ZcRju': function (_0x29c964, _0x120114) {
        return _0x29c964 && _0x120114;
      },
      'aZXjn': function (_0x50ca1b, _0x577259, _0x10b644, _0x35b220) {
        return _0x50ca1b(_0x577259, _0x10b644, _0x35b220);
      },
      'brRKo': function (_0x47856e, _0x59ec10) {
        return _0x47856e(_0x59ec10);
      },
      'IbIgU': "\u274C Only admins/sudo can use video commands in groups.",
      'aafJk': function (_0x503913, _0x319e1e) {
        return _0x503913(_0x319e1e);
      },
      'MfhEU': function (_0x570ffa, _0x458fd4, _0x2f7b28) {
        return _0x570ffa(_0x458fd4, _0x2f7b28);
      },
      'jRhdD': "/download/xvideos",
      'RAyje': "Download link missing",
      'gekZg': function (_0x5322bb, _0x35fcc9) {
        return _0x5322bb(_0x35fcc9);
      },
      'Hrbiu': "Video",
      'EBIRd': "N/A",
      'UJZZz': function (_0x183d46, _0x16e218) {
        return _0x183d46(_0x16e218);
      },
      'pikHj': function (_0x8ebe81, _0xaa5e16, _0x2b7e44, _0x500cad) {
        return _0x8ebe81(_0xaa5e16, _0x2b7e44, _0x500cad);
      },
      'jJlLj': function (_0x358dc0, _0x3b7b0b) {
        return _0x358dc0(_0x3b7b0b);
      },
      'GvltX': function (_0xdbcf4e, _0x9c7d93, _0x598673) {
        return _0xdbcf4e(_0x9c7d93, _0x598673);
      },
      'hBWAo': function (_0x2a6472, _0x34289c) {
        return _0x2a6472(_0x34289c);
      }
    },
    {
      args: _0x4646bc,
      reply: _0x29ce68,
      react: _0x10b846,
      prefix: _0xe963b2,
      fromGroup: _0x38f481,
      isOwner: _0x3fdc8b,
      isSudo: _0x384b23,
      sock: _0x2a68c1,
      jid: _0x56875d,
      sender: _0x2098a9
    } = _0xe8448;
  if (_0x411cdc["ZcRju"](_0x38f481, !_0x3fdc8b) && !_0x384b23) {
    const _0x4e974b = await _0x411cdc["aZXjn"](isSenderAdmin, _0x2a68c1, _0x56875d, _0x2098a9)["catch"](() => ![]);
    if (!_0x4e974b) return _0x411cdc["brRKo"](_0x29ce68, _0x411cdc["IbIgU"]);
  }
  const _0x49335f = _0x4646bc[0]?.["trim"]();
  if (!_0x49335f) return _0x411cdc["aafJk"](_0x29ce68, "\uD83D\uDCE5 Usage: " + _0xe963b2 + "xxdl <video_url>\nGet the URL from " + _0xe963b2 + "xxsearch");
  await _0x411cdc["aafJk"](_0x10b846, '⏳');
  try {
    const _0x110a2b = await _0x411cdc["MfhEU"](downloadJSON, _0x411cdc["jRhdD"], _0x49335f);
    if (!_0x110a2b?.["download_url"]) throw new Error(_0x411cdc["RAyje"]);
    await _0x411cdc["gekZg"](_0x29ce68, "\uD83C\uDFAC *" + (_0x110a2b["title"] || _0x411cdc["Hrbiu"]) + "*\n\u23F1 Size: " + (_0x110a2b["size"] || _0x411cdc["EBIRd"]) + "\n\uD83D\uDCE5 Downloading...");
    const _0x305671 = await _0x411cdc["UJZZz"](downloadVideo, _0x110a2b["download_url"]);
    await _0x411cdc["pikHj"](sendVideo, _0xe8448, _0x305671, "\uD83C\uDFAC " + (_0x110a2b["title"] || '')), await _0x411cdc["jJlLj"](_0x10b846, '✅'), _0x411cdc["GvltX"](setTimeout, () => _0x2a68c1["sendMessage"](_0x56875d, {
      'react': {
        'text': '',
        'key': _0xe8448["msg"]["key"]
      }
    })["catch"](() => {}), 3000);
  } catch (_0x3604ec) {
    await _0x411cdc["jJlLj"](_0x10b846, '❌'), await _0x411cdc["hBWAo"](_0x29ce68, '❌\x20' + _0x3604ec["message"]);
  }
};
