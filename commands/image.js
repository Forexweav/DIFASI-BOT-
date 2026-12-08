const axios = require("axios");
async function downloadImage(_0x36f802) {
  const _0x1d85ff = {
      'pELaB': "arraybuffer",
      'CjXVC': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      'oPBws': "https://wall.alphacoders.com/",
      'Flfcf': "image/avif,image/webp,image/apng,image/*,*/*;q=0.8"
    },
    {
      data: _0x3e2ef0
    } = await axios["get"](_0x36f802, {
      'responseType': _0x1d85ff["pELaB"],
      'timeout': 0x3a98,
      'headers': {
        'User-Agent': _0x1d85ff["CjXVC"],
        'Referer': _0x1d85ff["oPBws"],
        'Accept': _0x1d85ff["Flfcf"]
      }
    });
  return Buffer["from"](_0x3e2ef0);
}
function getHD(_0x2ca51d) {
  const _0x430104 = {
    'zOkrJ': "thumb-440-",
    'cmIqT': "thumb-1920-",
    'HdYqE': "thumb-350-",
    'zJuSa': ".webp",
    'elelv': ".jpg"
  };
  if (!_0x2ca51d) return null;
  return _0x2ca51d["replace"](_0x430104["zOkrJ"], _0x430104["cmIqT"])["replace"](_0x430104["HdYqE"], _0x430104["cmIqT"])["replace"](_0x430104["zJuSa"], _0x430104["elelv"]);
}
module["exports"] = async _0xec1452 => {
  const _0x2bdf89 = {
      'Wdnby': function (_0x430694, _0x45b597) {
        return _0x430694(_0x45b597);
      },
      'vhIOv': "https://eliteprotech-apis.zone.id/image/image",
      'FiOBI': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      'VemCu': function (_0x4322ef, _0x277f53) {
        return _0x4322ef(_0x277f53);
      },
      'NPXWj': function (_0x5bf843, _0x2e77f5) {
        return _0x5bf843(_0x2e77f5);
      },
      'JZCdq': function (_0xdd0640, _0x23c1db) {
        return _0xdd0640(_0x23c1db);
      },
      'oXmUm': function (_0x3cbc23, _0x2e6c77) {
        return _0x3cbc23 === _0x2e6c77;
      },
      'muxGc': function (_0x1633b8, _0x5d06e1) {
        return _0x1633b8 === _0x5d06e1;
      },
      'fgHXY': function (_0x56440a, _0x401968) {
        return _0x56440a(_0x401968);
      },
      'gTUcc': function (_0xfe3c38, _0x207c5f) {
        return _0xfe3c38(_0x207c5f);
      }
    },
    {
      args: _0x3a6ea7,
      reply: _0x54d9f7,
      react: _0x1109cb,
      sock: _0x37d90a,
      msg: _0x32b9f5,
      jid: _0x1c18ff,
      prefix: _0x571f3a
    } = _0xec1452,
    _0x216531 = _0x3a6ea7["join"]('\x20')["trim"]();
  if (!_0x216531) return _0x2bdf89["Wdnby"](_0x54d9f7, "\u274C Usage: " + _0x571f3a + "image <search query>\nExample: " + _0x571f3a + "image Ronaldo");
  await _0x2bdf89["Wdnby"](_0x1109cb, '🔍');
  try {
    const _0x66cb3b = await axios["get"](_0x2bdf89["vhIOv"], {
        'params': {
          'q': _0x216531
        },
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x2bdf89["FiOBI"]
        }
      }),
      _0x272cb7 = _0x66cb3b["data"]?.["result"];
    if (!_0x66cb3b["data"]?.["success"] || !_0x272cb7?.["length"]) return await _0x2bdf89["VemCu"](_0x1109cb, '❌'), _0x2bdf89["VemCu"](_0x54d9f7, "\u274C No images found for: " + _0x216531);
    await _0x2bdf89["NPXWj"](_0x1109cb, '✅');
    let _0x552bdb = 0;
    for (const _0x4e8ab4 of _0x272cb7["slice"](0, 5)) {
      const _0x510600 = _0x2bdf89["JZCdq"](getHD, _0x4e8ab4["thumbnail"]) || _0x4e8ab4["thumbnail"];
      if (!_0x510600) continue;
      try {
        const _0x1e908f = await _0x2bdf89["VemCu"](downloadImage, _0x510600);
        await _0x37d90a["sendMessage"](_0x1c18ff, {
          'image': _0x1e908f,
          'caption': _0x2bdf89["oXmUm"](_0x552bdb, 0) ? "\uD83D\uDD0D *" + _0x216531 + "*\n\n" + (_0x4e8ab4["title"] || '') : undefined
        }, {
          'quoted': _0x32b9f5
        }), _0x552bdb++, await new Promise(_0x34fa4b => setTimeout(_0x34fa4b, 800));
      } catch (_0x59be03) {
        console["log"]("[IMAGE] Skip: " + _0x510600 + " - " + _0x59be03["message"]);
        continue;
      }
    }
    if (_0x2bdf89["muxGc"](_0x552bdb, 0)) return _0x2bdf89["fgHXY"](_0x54d9f7, "\u274C Found images but all failed to download");
  } catch (_0x5a674c) {
    await _0x2bdf89["gTUcc"](_0x1109cb, '❌'), await _0x2bdf89["Wdnby"](_0x54d9f7, "\u274C Failed to fetch images: " + _0x5a674c["message"]);
  }
};
