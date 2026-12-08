let yts = null;
try {
  yts = require("yt-search");
} catch {
  yts = null;
}
const {
  generateWAMessageFromContent,
  proto,
  prepareWAMessageMedia
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x5ec1da => {
  const _0x3f47ce = {
      'nKqFE': function (_0x2e4c7f, _0x580ae9) {
        return _0x2e4c7f(_0x580ae9);
      },
      'qAcZJ': function (_0x45d9a2, _0x13bd39) {
        return _0x45d9a2 + _0x13bd39;
      },
      'LuTwQ': function (_0x4c2476, _0x5d83bc) {
        return _0x4c2476 + _0x5d83bc;
      },
      'ZbfVU': function (_0x3bc0b4, _0x17bb26) {
        return _0x3bc0b4 + _0x17bb26;
      },
      'ZRXXP': function (_0x3cd93d, _0x5642ce) {
        return _0x3cd93d(_0x5642ce);
      },
      'owrmL': function (_0x3ae871, _0x5dfea6, _0x47cb4b) {
        return _0x3ae871(_0x5dfea6, _0x47cb4b);
      },
      'xaaxG': "VANGUARD-MD/1.0",
      'gMIGv': "[YTS API ERROR]",
      'CUaif': function (_0x190367, _0x298e85) {
        return _0x190367(_0x298e85);
      },
      'lOSsr': "[YTS FALLBACK ERROR]",
      'asKiM': function (_0xab7f09, _0x2959b5) {
        return _0xab7f09(_0x2959b5);
      },
      'KVkEQ': "\u274C No results found on YouTube. API might be down, try again later.",
      'mOQfF': function (_0x249984, _0x4a26bb, _0x58da55) {
        return _0x249984(_0x4a26bb, _0x58da55);
      },
      'woPGP': "[YTS] Thumbnail prep failed, using text-only card:",
      'hZSVe': function (_0x25a15b, _0x110f13) {
        return _0x25a15b === _0x110f13;
      },
      'KUxkQ': "number",
      'Fupkx': "cta_url",
      'udwul': "\u25B6\uFE0F Watch",
      'ZmEfU': "cta_copy",
      'KXzwt': "\uD83D\uDCCB Copy Link",
      'gQmMS': "Swipe to browse \u2192",
      'Clexw': function (_0x478200, _0x3b0446, _0x3ac3a6, _0x512431) {
        return _0x478200(_0x3b0446, _0x3ac3a6, _0x512431);
      },
      'ZUWOm': "biz",
      'eOecO': "interactive",
      'pdZYu': "native_flow",
      'nhnrI': "mixed",
      'pelup': "[YTS ERROR]",
      'RpnlR': function (_0x1fb4fa, _0x156e58) {
        return _0x1fb4fa(_0x156e58);
      },
      'oThYs': "\u274C Failed to build YouTube carousel. Try again later."
    },
    {
      sock: _0x557c10,
      jid: _0x15ec60,
      msg: _0x501228,
      reply: _0x2ce10a,
      args: _0x4d7341
    } = _0x5ec1da,
    _0x12faab = _0x4d7341["join"]('\x20')["trim"]();
  if (!_0x12faab) return _0x3f47ce["nKqFE"](_0x2ce10a, _0x3f47ce["qAcZJ"](_0x3f47ce["qAcZJ"](_0x3f47ce["LuTwQ"](_0x3f47ce["ZbfVU"]("\uD83C\uDFA5 *YouTube Search*\n\n", "Usage: *.yts* <search term>\n\n"), "Example:\n"), "*.yts* shape of you\n"), "*.yts* latest afrobeats 2026"));
  await _0x3f47ce["ZRXXP"](_0x2ce10a, "\uD83D\uDD0D Searching YouTube for: *" + _0x12faab + "*...");
  try {
    let _0x5e91f1 = [];
    try {
      const _0x351a22 = await _0x3f47ce["owrmL"](fetch, "https://api.nexray.eu.cc/search/youtube?q=" + _0x3f47ce["nKqFE"](encodeURIComponent, _0x12faab), {
          'headers': {
            'User-Agent': _0x3f47ce["xaaxG"]
          }
        }),
        _0xfb06f8 = await _0x351a22["json"]();
      _0xfb06f8?.["status"] && Array["isArray"](_0xfb06f8["result"]) && _0xfb06f8["result"]["length"] && (_0x5e91f1 = _0xfb06f8["result"]["slice"](0, 6)["map"](_0x41d550 => ({
        'title': _0x41d550["title"],
        'author': {
          'name': _0x41d550["channel"] || "Unknown"
        },
        'timestamp': _0x41d550["duration"] || '—',
        'views': _0x41d550["views"] || '—',
        'url': _0x41d550["url"] || "https://www.youtube.com/watch?v=" + _0x41d550['id'],
        'thumbnail': _0x41d550["image_url"] || "https://i.ytimg.com/vi/" + _0x41d550['id'] + "/hq720.jpg",
        'image': _0x41d550["image_url"] || "https://i.ytimg.com/vi/" + _0x41d550['id'] + "/hq720.jpg"
      })));
    } catch (_0x55aa09) {
      console["error"](_0x3f47ce["gMIGv"], _0x55aa09["message"]);
    }
    if (!_0x5e91f1["length"] && yts) try {
      const _0x36496d = await _0x3f47ce["CUaif"](yts, _0x12faab);
      _0x36496d["videos"]?.["length"] && (_0x5e91f1 = _0x36496d["videos"]["slice"](0, 6)["map"](_0x4aa019 => ({
        'title': _0x4aa019["title"],
        'author': {
          'name': _0x4aa019["author"]?.["name"] || "Unknown"
        },
        'timestamp': _0x4aa019["timestamp"] || '—',
        'views': typeof _0x4aa019["views"] === "number" ? _0x4aa019["views"]["toLocaleString"]() : _0x4aa019["views"] || '—',
        'url': _0x4aa019["url"],
        'thumbnail': _0x4aa019["thumbnail"] || _0x4aa019["image"],
        'image': _0x4aa019["thumbnail"] || _0x4aa019["image"]
      })));
    } catch (_0x4bdd70) {
      console["error"](_0x3f47ce["lOSsr"], _0x4bdd70["message"]);
    }
    if (!_0x5e91f1["length"]) return _0x3f47ce["asKiM"](_0x2ce10a, _0x3f47ce["KVkEQ"]);
    const _0x879165 = [];
    for (const _0x4909db of _0x5e91f1) {
      let _0x221ecb = proto["Message"]["InteractiveMessage"]["Header"]["create"]({
        'title': _0x4909db["title"]["slice"](0, 60),
        'subtitle': _0x4909db["author"]["name"],
        'hasMediaAttachment': ![]
      });
      try {
        const _0x5e22dd = await _0x3f47ce["mOQfF"](prepareWAMessageMedia, {
          'image': {
            'url': _0x4909db["thumbnail"] || _0x4909db["image"]
          }
        }, {
          'upload': _0x557c10["waUploadToServer"]
        });
        _0x5e22dd?.["imageMessage"] && (_0x221ecb = proto["Message"]["InteractiveMessage"]["Header"]["create"]({
          'title': _0x4909db["title"]["slice"](0, 60),
          'subtitle': _0x4909db["author"]["name"],
          'hasMediaAttachment': !![],
          'imageMessage': _0x5e22dd["imageMessage"]
        }));
      } catch (_0x53eb00) {
        console["warn"](_0x3f47ce["woPGP"], _0x53eb00["message"]);
      }
      const _0x99e6ae = _0x3f47ce["hZSVe"](typeof _0x4909db["views"], _0x3f47ce["KUxkQ"]) ? _0x4909db["views"]["toLocaleString"]() : _0x4909db["views"],
        _0x557c7c = proto["Message"]["InteractiveMessage"]["create"]({
          'header': _0x221ecb,
          'body': proto["Message"]["InteractiveMessage"]["Body"]["create"]({
            'text': "\u23F1\uFE0F " + _0x4909db["timestamp"] + "  \u2022  \uD83D\uDC40 " + _0x99e6ae + " views"
          }),
          'footer': proto["Message"]["InteractiveMessage"]["Footer"]["create"]({
            'text': _0x4909db["author"]["name"]
          }),
          'nativeFlowMessage': proto["Message"]["InteractiveMessage"]["NativeFlowMessage"]["create"]({
            'buttons': [{
              'name': _0x3f47ce["Fupkx"],
              'buttonParamsJson': JSON["stringify"]({
                'display_text': _0x3f47ce["udwul"],
                'url': _0x4909db["url"]
              })
            }, {
              'name': _0x3f47ce["ZmEfU"],
              'buttonParamsJson': JSON["stringify"]({
                'display_text': _0x3f47ce["KXzwt"],
                'copy_code': _0x4909db["url"]
              })
            }],
            'messageParamsJson': '{}'
          })
        });
      _0x879165["push"](_0x557c7c);
    }
    const _0x595657 = proto["Message"]["InteractiveMessage"]["create"]({
        'body': proto["Message"]["InteractiveMessage"]["Body"]["create"]({
          'text': "\uD83C\uDFA5 *YouTube Search Results*\n\uD83D\uDD0E Query: *" + _0x12faab + '*'
        }),
        'footer': proto["Message"]["InteractiveMessage"]["Footer"]["create"]({
          'text': _0x3f47ce["gQmMS"]
        }),
        'carouselMessage': proto["Message"]["InteractiveMessage"]["CarouselMessage"]["create"]({
          'cards': _0x879165,
          'carouselCardType': 0x1,
          'messageVersion': 0x1
        })
      }),
      _0x15642b = _0x3f47ce["Clexw"](generateWAMessageFromContent, _0x15ec60, {
        'interactiveMessage': _0x595657
      }, {
        'quoted': _0x501228,
        'userJid': _0x557c10["user"]['id']
      }),
      _0x4858a0 = {
        'tag': _0x3f47ce["ZUWOm"],
        'attrs': {},
        'content': [{
          'tag': _0x3f47ce["eOecO"],
          'attrs': {
            'type': _0x3f47ce["pdZYu"],
            'v': '1'
          },
          'content': [{
            'tag': _0x3f47ce["pdZYu"],
            'attrs': {
              'v': '9',
              'name': _0x3f47ce["nhnrI"]
            }
          }]
        }]
      };
    await _0x557c10["relayMessage"](_0x15ec60, _0x15642b["message"], {
      'messageId': _0x15642b["key"]['id'],
      'additionalNodes': [_0x4858a0]
    });
  } catch (_0x5d364d) {
    console["error"](_0x3f47ce["pelup"], _0x5d364d), await _0x3f47ce["RpnlR"](_0x2ce10a, _0x3f47ce["oThYs"]);
  }
};
