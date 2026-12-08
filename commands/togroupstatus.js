'use strict';

const {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  {
    spawn,
    exec
  } = require("child_process"),
  fs = require('fs'),
  fspath = require("path"),
  {
    tmpdir
  } = require('os'),
  sharp = require("sharp"),
  STATUS_BG = "#1E90FF",
  MAX_AUDIO_BYTES = 16777216;
function probeIsOpus(_0x302bb6) {
  const _0x5dfb68 = {
    'PeLzF': function (_0xb29b10, _0x5d46d1) {
      return _0xb29b10(_0x5d46d1);
    },
    'dJnXq': function (_0x2b21e2, _0x57ab96, _0x54850a) {
      return _0x2b21e2(_0x57ab96, _0x54850a);
    },
    'uefBZ': "ffprobe",
    'jlYwi': "quiet",
    'vgFSx': "-print_format",
    'WpKvm': "json",
    'vywLc': "-show_streams",
    'vefqD': "pipe:0",
    'cJLof': "data",
    'JoleV': "error",
    'vyeQU': "close"
  };
  return new Promise(_0x5363d2 => {
    const _0x318957 = _0x5dfb68["dJnXq"](spawn, _0x5dfb68["uefBZ"], ['-v', _0x5dfb68["jlYwi"], _0x5dfb68["vgFSx"], _0x5dfb68["WpKvm"], _0x5dfb68["vywLc"], _0x5dfb68["vefqD"]]),
      _0x41b36e = [];
    _0x318957["stdout"]['on'](_0x5dfb68["cJLof"], _0x5111b6 => _0x41b36e["push"](_0x5111b6)), _0x318957['on'](_0x5dfb68["JoleV"], () => _0x5363d2(![])), _0x318957['on'](_0x5dfb68["vyeQU"], () => {
      try {
        const _0x1e5a32 = JSON["parse"](Buffer["concat"](_0x41b36e)["toString"]());
        _0x5dfb68["PeLzF"](_0x5363d2, (_0x1e5a32["streams"] || [])["some"](_0xe87fc3 => _0xe87fc3["codec_name"] === "opus" && _0xe87fc3["codec_type"] === "audio"));
      } catch {
        _0x5dfb68["PeLzF"](_0x5363d2, ![]);
      }
    }), _0x318957["stdin"]["write"](_0x302bb6), _0x318957["stdin"]["end"]();
  });
}
function toOpus(_0x2ca931) {
  const _0x276abb = {
    'jUZaN': function (_0x46d660, _0x4d335f) {
      return _0x46d660 === _0x4d335f;
    },
    'NwSWJ': function (_0x4a8337, _0x14f93a) {
      return _0x4a8337 > _0x14f93a;
    },
    'gQgBA': function (_0xf500c1, _0x566219) {
      return _0xf500c1(_0x566219);
    },
    'MHwtP': function (_0x45e94d, _0x3b106d, _0x5cb1b9) {
      return _0x45e94d(_0x3b106d, _0x5cb1b9);
    },
    'bUSZq': "ffmpeg",
    'zsIGE': "error",
    'fDhJN': "pipe:0",
    'vVjco': "-map",
    'Xyiep': "0:a:0",
    'UCYHR': "-map_metadata",
    'DJxRW': "-c:a",
    'safyl': "libopus",
    'GnXMo': "-ar",
    'VxKJP': "48000",
    'MBCBb': "-ac",
    'tQyQM': "-b:a",
    'gXkxx': "64k",
    'HJwDS': "-vbr",
    'Kclmg': "-compression_level",
    'Joqjv': "-af",
    'TdBHH': "aresample=resampler=swr",
    'EkHdK': "ogg",
    'oByky': "pipe:1",
    'kHJKf': "data",
    'XxbAl': "close"
  };
  return new Promise((_0x56c8e0, _0xef52ca) => {
    const _0x133a14 = _0x276abb["MHwtP"](spawn, _0x276abb["bUSZq"], ['-v', _0x276abb["zsIGE"], '-i', _0x276abb["fDhJN"], _0x276abb["vVjco"], _0x276abb["Xyiep"], _0x276abb["UCYHR"], '-1', _0x276abb["DJxRW"], _0x276abb["safyl"], _0x276abb["GnXMo"], _0x276abb["VxKJP"], _0x276abb["MBCBb"], '1', _0x276abb["tQyQM"], _0x276abb["gXkxx"], _0x276abb["HJwDS"], 'on', _0x276abb["Kclmg"], '10', _0x276abb["Joqjv"], _0x276abb["TdBHH"], '-f', _0x276abb["EkHdK"], _0x276abb["oByky"]]),
      _0xd55dd0 = [],
      _0xcad8f = [];
    _0x133a14["stdout"]['on'](_0x276abb["kHJKf"], _0xb4784e => _0xd55dd0["push"](_0xb4784e)), _0x133a14["stderr"]['on'](_0x276abb["kHJKf"], _0x1bfb41 => _0xcad8f["push"](_0x1bfb41)), _0x133a14["stdin"]['on'](_0x276abb["zsIGE"], () => {}), _0x133a14['on'](_0x276abb["zsIGE"], _0x59645b => _0xef52ca(new Error("ffmpeg spawn: " + _0x59645b["message"]))), _0x133a14['on'](_0x276abb["XxbAl"], _0x13737b => {
      const _0x5a86fc = Buffer["concat"](_0xd55dd0);
      if (_0x276abb["jUZaN"](_0x13737b, 0) && _0x276abb["NwSWJ"](_0x5a86fc["length"], 0)) return _0x276abb["gQgBA"](_0x56c8e0, _0x5a86fc);
      _0x276abb["gQgBA"](_0xef52ca, new Error("ffmpeg exit " + _0x13737b + ':\x20' + Buffer["concat"](_0xcad8f)["toString"]()["slice"](0, 400)));
    }), _0x133a14["stdin"]["write"](_0x2ca931), _0x133a14["stdin"]["end"]();
  });
}
async function safeToOpus(_0x3148ab) {
  const _0x338b8a = {
    'nXBNf': function (_0x3eb7e9, _0x3ad662) {
      return _0x3eb7e9 === _0x3ad662;
    },
    'ZZDOW': function (_0x31a756, _0x1a65b1) {
      return _0x31a756 > _0x1a65b1;
    },
    'hlQLx': function (_0xc6f13c, _0x484198) {
      return _0xc6f13c(_0x484198);
    },
    'RECkf': "Safe-mode PCM decode failed",
    'FrUJK': function (_0x1e34cf, _0x2b48a6, _0xb41ede) {
      return _0x1e34cf(_0x2b48a6, _0xb41ede);
    },
    'IuVto': "ffmpeg",
    'DIQbd': "error",
    'zuepL': "pipe:0",
    'raJYM': "-map",
    'FWBRs': "0:a:0",
    'GtZwy': "-map_metadata",
    'ZPkXD': "-acodec",
    'hysEG': "pcm_s16le",
    'gGkfa': "-ar",
    'xyBlJ': "48000",
    'AUAfo': "-ac",
    'RwSVb': "wav",
    'dtDmX': "pipe:1",
    'QDQuF': "data",
    'KdKlQ': "close",
    'OpsoU': "-c:a",
    'IuKwD': "libopus",
    'EjncS': "-b:a",
    'bbfUb': "64k",
    'sWNJx': "-vbr",
    'zChOA': "-compression_level",
    'trHQy': "ogg",
    'Cowev': function (_0x1665ed, _0x559d5e) {
      return _0x1665ed(_0x559d5e);
    },
    'MfSnx': "[GSTATUS] Audio already OGG/Opus \u2014 skipping re-encode",
    'ekjZH': function (_0x5a5014, _0x9d0327) {
      return _0x5a5014(_0x9d0327);
    },
    'cwHbD': "[GSTATUS] Primary encode failed, trying safe-mode:"
  };
  if (await _0x338b8a["Cowev"](probeIsOpus, _0x3148ab)) return console["log"](_0x338b8a["MfSnx"]), _0x3148ab;
  try {
    return await _0x338b8a["ekjZH"](toOpus, _0x3148ab);
  } catch (_0x3f7ca6) {
    console["warn"](_0x338b8a["cwHbD"], _0x3f7ca6["message"]);
    const _0x40ed85 = await new Promise((_0x3361d5, _0x1068ac) => {
      const _0x3d7329 = {
          'imQwC': function (_0x46e8ba, _0xb33eaa) {
            return _0x338b8a["nXBNf"](_0x46e8ba, _0xb33eaa);
          },
          'Wueja': function (_0x4a9938, _0x589b89) {
            return _0x338b8a["ZZDOW"](_0x4a9938, _0x589b89);
          },
          'sqWbA': function (_0x32f791, _0x20c7b3) {
            return _0x338b8a["hlQLx"](_0x32f791, _0x20c7b3);
          },
          'aFPpb': function (_0x317a35, _0x4c7a6c) {
            return _0x338b8a["hlQLx"](_0x317a35, _0x4c7a6c);
          },
          'GZIec': _0x338b8a["RECkf"]
        },
        _0x333e6d = _0x338b8a["FrUJK"](spawn, _0x338b8a["IuVto"], ['-v', _0x338b8a["DIQbd"], '-i', _0x338b8a["zuepL"], _0x338b8a["raJYM"], _0x338b8a["FWBRs"], _0x338b8a["GtZwy"], '-1', _0x338b8a["ZPkXD"], _0x338b8a["hysEG"], _0x338b8a["gGkfa"], _0x338b8a["xyBlJ"], _0x338b8a["AUAfo"], '1', '-f', _0x338b8a["RwSVb"], _0x338b8a["dtDmX"]]),
        _0xbcfdbe = [];
      _0x333e6d["stdout"]['on'](_0x338b8a["QDQuF"], _0x3942b1 => _0xbcfdbe["push"](_0x3942b1)), _0x333e6d["stderr"]['on'](_0x338b8a["QDQuF"], () => {}), _0x333e6d["stdin"]['on'](_0x338b8a["DIQbd"], () => {}), _0x333e6d['on'](_0x338b8a["DIQbd"], _0x1068ac), _0x333e6d['on'](_0x338b8a["KdKlQ"], _0x83ad21 => {
        const _0x45783d = Buffer["concat"](_0xbcfdbe);
        if (_0x3d7329["imQwC"](_0x83ad21, 0) && _0x3d7329["Wueja"](_0x45783d["length"], 0)) return _0x3d7329["sqWbA"](_0x3361d5, _0x45783d);
        _0x3d7329["aFPpb"](_0x1068ac, new Error(_0x3d7329["GZIec"]));
      }), _0x333e6d["stdin"]["write"](_0x3148ab), _0x333e6d["stdin"]["end"]();
    });
    return console["log"]("[TOGSTATUS] Safe-mode PCM: " + _0x40ed85["length"] + " bytes \u2014 re-encoding to Opus"), await new Promise((_0x5472c7, _0x13fc7d) => {
      const _0x3fe8b6 = {
          'TbbWe': function (_0x18f6bd, _0x1af4aa) {
            return _0x338b8a["nXBNf"](_0x18f6bd, _0x1af4aa);
          },
          'YXmhi': function (_0x194359, _0xdb3f44) {
            return _0x338b8a["ZZDOW"](_0x194359, _0xdb3f44);
          },
          'NaHRJ': function (_0x5a5669, _0x55f7c8) {
            return _0x338b8a["hlQLx"](_0x5a5669, _0x55f7c8);
          },
          'teiel': function (_0x3355b5, _0x429b51) {
            return _0x338b8a["hlQLx"](_0x3355b5, _0x429b51);
          }
        },
        _0x59ddb3 = _0x338b8a["FrUJK"](spawn, _0x338b8a["IuVto"], ['-v', _0x338b8a["DIQbd"], '-f', _0x338b8a["RwSVb"], '-i', _0x338b8a["zuepL"], _0x338b8a["GtZwy"], '-1', _0x338b8a["OpsoU"], _0x338b8a["IuKwD"], _0x338b8a["gGkfa"], _0x338b8a["xyBlJ"], _0x338b8a["AUAfo"], '1', _0x338b8a["EjncS"], _0x338b8a["bbfUb"], _0x338b8a["sWNJx"], 'on', _0x338b8a["zChOA"], '10', '-f', _0x338b8a["trHQy"], _0x338b8a["dtDmX"]]),
        _0x188286 = [],
        _0x2b6809 = [];
      _0x59ddb3["stdout"]['on'](_0x338b8a["QDQuF"], _0x319eb7 => _0x188286["push"](_0x319eb7)), _0x59ddb3["stderr"]['on'](_0x338b8a["QDQuF"], _0xad29c5 => _0x2b6809["push"](_0xad29c5)), _0x59ddb3["stdin"]['on'](_0x338b8a["DIQbd"], () => {}), _0x59ddb3['on'](_0x338b8a["DIQbd"], _0x13fc7d), _0x59ddb3['on'](_0x338b8a["KdKlQ"], _0x3b8805 => {
        const _0x3af23e = Buffer["concat"](_0x188286);
        if (_0x3fe8b6["TbbWe"](_0x3b8805, 0) && _0x3fe8b6["YXmhi"](_0x3af23e["length"], 0)) return _0x3fe8b6["NaHRJ"](_0x5472c7, _0x3af23e);
        _0x3fe8b6["teiel"](_0x13fc7d, new Error("Safe-mode Opus encode failed (" + _0x3b8805 + "): " + Buffer["concat"](_0x2b6809)["toString"]()["slice"](0, 300)));
      }), _0x59ddb3["stdin"]["write"](_0x40ed85), _0x59ddb3["stdin"]["end"]();
    });
  }
}
async function stickerToImage(_0x106411) {
  const _0x157605 = {
      'GMpSL': function (_0x4d1a2e, _0x58a7e4) {
        return _0x4d1a2e(_0x58a7e4);
      },
      'eeVCq': "contain",
      'IEydU': function (_0xde1346, _0x4a7b4b) {
        return _0xde1346 === _0x4a7b4b;
      },
      'VHace': "sharp produced empty JPEG buffer"
    },
    _0x21cb10 = await _0x157605["GMpSL"](sharp, _0x106411)["resize"](512, 512, {
      'fit': _0x157605["eeVCq"],
      'background': {
        'r': 0x0,
        'g': 0x0,
        'b': 0x0,
        'alpha': 0x0
      }
    })["jpeg"]({
      'quality': 0x5a
    })["toBuffer"]();
  if (!_0x21cb10 || _0x157605["IEydU"](_0x21cb10["length"], 0)) throw new Error(_0x157605["VHace"]);
  return _0x21cb10;
}
async function stickerToVideo(_0x502715) {
  const _0x42732d = {
      'INTCv': function (_0xce8993, _0x59eb3f, _0x221b4c) {
        return _0xce8993(_0x59eb3f, _0x221b4c);
      },
      'FfStn': function (_0x4a47dc, _0x509b5b) {
        return _0x4a47dc + _0x509b5b;
      },
      'EdmnB': function (_0x22852, _0xf8a600) {
        return _0x22852 + _0xf8a600;
      },
      'sairk': function (_0x4ed481) {
        return _0x4ed481();
      },
      'QwtWg': function (_0x2e0ae9) {
        return _0x2e0ae9();
      },
      'QDJgR': function (_0x536769, _0x769e2d, _0x263104) {
        return _0x536769(_0x769e2d, _0x263104);
      },
      'cBjpV': function (_0x546d0a, _0xf49035) {
        return _0x546d0a / _0xf49035;
      },
      'hPdfC': function (_0x4541db, _0x5c0102) {
        return _0x4541db < _0x5c0102;
      },
      'fpxKz': "contain",
      'SVXdh': function (_0x2380c5, _0x42129a) {
        return _0x2380c5(_0x42129a);
      },
      'PCRxS': function (_0x594297, _0x46a4cd) {
        return _0x594297 === _0x46a4cd;
      },
      'uhDEE': "MP4 output is empty"
    },
    _0x1b032a = Date["now"](),
    _0x109fb5 = fspath["join"](_0x42732d["sairk"](tmpdir), "vg_sticker_" + _0x1b032a + ".webp"),
    _0x44e4be = fspath["join"](_0x42732d["QwtWg"](tmpdir), "vg_frames_" + _0x1b032a),
    _0x20dd09 = fspath["join"](_0x42732d["sairk"](tmpdir), "vg_video_" + _0x1b032a + ".mp4");
  try {
    fs["writeFileSync"](_0x109fb5, _0x502715), fs["mkdirSync"](_0x44e4be, {
      'recursive': !![]
    });
    const _0xad8976 = await _0x42732d["QDJgR"](sharp, _0x109fb5, {
        'animated': !![]
      })["metadata"](),
      _0xad9e34 = _0xad8976["pages"] || 1,
      _0x1087eb = Math["max"](1, Math["round"](_0x42732d["cBjpV"](1000, _0xad8976["delay"]?.[0] || 100)));
    console["log"]("[TOGSTATUS] Animated sticker: " + _0xad9e34 + " frames @ " + _0x1087eb + " fps");
    for (let _0x3eb282 = 0; _0x42732d["hPdfC"](_0x3eb282, _0xad9e34); _0x3eb282++) {
      await _0x42732d["QDJgR"](sharp, _0x109fb5, {
        'animated': ![],
        'page': _0x3eb282
      })["resize"](512, 512, {
        'fit': _0x42732d["fpxKz"],
        'background': {
          'r': 0x0,
          'g': 0x0,
          'b': 0x0,
          'alpha': 0x0
        }
      })["jpeg"]({
        'quality': 0x5a
      })["toFile"](fspath["join"](_0x44e4be, "frame_" + _0x42732d["SVXdh"](String, _0x3eb282)["padStart"](4, '0') + ".jpg"));
    }
    await new Promise((_0x180d6b, _0x581582) => {
      _0x42732d["INTCv"](exec, _0x42732d["FfStn"](_0x42732d["EdmnB"]("ffmpeg -y -framerate " + _0x1087eb + " -i \"" + _0x44e4be + "/frame_%04d.jpg\" ", "-c:v libx264 -pix_fmt yuv420p -profile:v baseline -level 3.0 "), "-preset fast -crf 23 -movflags +faststart \"" + _0x20dd09 + '\x22'), _0x5e54d6 => _0x5e54d6 ? _0x581582(new Error("ffmpeg MP4 assembly failed: " + _0x5e54d6["message"])) : _0x180d6b());
    });
    const _0x1a60c3 = fs["readFileSync"](_0x20dd09);
    if (!_0x1a60c3 || _0x42732d["PCRxS"](_0x1a60c3["length"], 0)) throw new Error(_0x42732d["uhDEE"]);
    return console["log"]("[GSTATUS] MP4 ready: " + _0x1a60c3["length"] + " bytes"), _0x1a60c3;
  } finally {
    try {
      fs["unlinkSync"](_0x109fb5);
    } catch (_0x54bb95) {}
    try {
      fs["unlinkSync"](_0x20dd09);
    } catch (_0x37eca2) {}
    try {
      fs["existsSync"](_0x44e4be) && (fs["readdirSync"](_0x44e4be)["forEach"](_0x5516b9 => {
        try {
          fs["unlinkSync"](fspath["join"](_0x44e4be, _0x5516b9));
        } catch (_0x84581e) {}
      }), fs["rmdirSync"](_0x44e4be));
    } catch (_0x418f42) {}
  }
}
module["exports"] = async _0x24c78a => {
  const _0x176f4d = {
      'SHJja': function (_0x5d1f22, _0x41aa11) {
        return _0x5d1f22 > _0x41aa11;
      },
      'Blwsr': "@g.us",
      'tVMSy': function (_0x1fdaa1, _0x24f585) {
        return _0x1fdaa1(_0x24f585);
      },
      'odMOf': function (_0x1b52f8, _0x26220e) {
        return _0x1b52f8 + _0x26220e;
      },
      'ZUZLM': function (_0x158b08, _0x2ff8cb) {
        return _0x158b08 + _0x2ff8cb;
      },
      'dSILG': "\uD83D\uDCE2 *Togstatus*\n\n",
      'zfOyC': "Target a group with `.togstatus [groupJid] [caption]`\n",
      'hAmMb': "Example: `.togstatus 120363\u2026@g.us Hello`\n\n",
      'jrnSX': "_Cross\u2011group targeting is supported._",
      'XSMfq': function (_0x4e5b59, _0x3af622) {
        return _0x4e5b59(_0x3af622);
      },
      'gkXDg': function (_0x4d43c0, _0x4d49cd) {
        return _0x4d43c0 + _0x4d49cd;
      },
      'hJNWw': "\u274C A valid group JID is required to post a group status.\n\n",
      'ZxaeH': "\u2022 `.togstatus [groupJid] [caption]` \u2014 post text status\n",
      'HpvQV': "\u2022 Reply to media + `.togstatus [groupJid] [caption]`\n\n",
      'nvKxI': "\uD83D\uDCA1 Get your group JIDs with `.alljid`",
      'FcCum': function (_0x36a4ed, _0x372f9d) {
        return _0x36a4ed && _0x372f9d;
      },
      'ZNIvA': function (_0x10eac1, _0x11e11f) {
        return _0x10eac1 + _0x11e11f;
      },
      'QsGWk': function (_0x4aa524, _0x1ec79b) {
        return _0x4aa524 + _0x1ec79b;
      },
      'hZMZV': "Reply to media or provide text to post as group status.\n\n",
      'laIem': "\u2022 `.togstatus [caption]` \u2014 post text status\n",
      'bWGEe': "\u2022 Reply to image/video/audio/sticker + `.togstatus [caption]`\n",
      'XSADV': "\u2022 `.togstatus [groupJid] [caption]` \u2014 target another group\n\n",
      'GSLRl': "_Stickers auto\u2011convert: static \u2192 image, animated \u2192 video_",
      'hBDbN': "Provide a valid JID + reply to media or provide text to post as group status.\n\n",
      'fnBps': "_Get group JIDs with `.alljid`_",
      'Tuliv': function (_0x1ada3f, _0xefec26) {
        return _0x1ada3f && _0xefec26;
      },
      'JDBUA': function (_0x1a5611, _0x1f0033, _0x86c90) {
        return _0x1a5611(_0x1f0033, _0x86c90);
      },
      'RPOwn': "\u2705 Status posted successfully.",
      'EJTjy': function (_0x26ed49, _0x1963b5) {
        return _0x26ed49(_0x1963b5);
      },
      'RnmAv': "\u274C Failed to post status: ",
      'NzPGF': function (_0x42073d, _0x4115c9) {
        return _0x42073d === _0x4115c9;
      },
      'gyCuf': "conversation",
      'lGcmM': function (_0x4bfd7d, _0x1e1e99) {
        return _0x4bfd7d === _0x1e1e99;
      },
      'QgyOf': "extendedTextMessage",
      'MWdXZ': function (_0x5dcd58, _0xa493a4) {
        return _0x5dcd58 || _0xa493a4;
      },
      'uvtJv': "\u274C The quoted text message is empty and no caption was provided.",
      'GTqyt': function (_0x6be46d, _0x147b13) {
        return _0x6be46d + _0x147b13;
      },
      'XWlKA': function (_0x39c277, _0x1cbc05, _0x406697, _0x237fa5, _0x227f0c) {
        return _0x39c277(_0x1cbc05, _0x406697, _0x237fa5, _0x227f0c);
      },
      'LWgKB': "buffer",
      'ntUNN': "[GSTATUS] Download failed:",
      'wdSiO': function (_0x3bbfdf, _0x1223ba) {
        return _0x3bbfdf(_0x1223ba);
      },
      'NxOOl': "\u274C Failed to download quoted media: ",
      'eWZZx': function (_0x3f89e8, _0x45b51e) {
        return _0x3f89e8 === _0x45b51e;
      },
      'LmdKE': "\u274C Downloaded media buffer is empty.",
      'QeqhJ': function (_0xf5f4aa, _0x368c2b) {
        return _0xf5f4aa(_0x368c2b);
      },
      'DRgNZ': "image/jpeg",
      'ncOrQ': "video/mp4",
      'IjljA': function (_0x150e01, _0x3c8cca) {
        return _0x150e01(_0x3c8cca);
      },
      'oefUU': function (_0x171753, _0x111655) {
        return _0x171753 / _0x111655;
      },
      'Lrjwe': function (_0x13f129, _0x1f861e) {
        return _0x13f129 / _0x1f861e;
      },
      'LRVwC': function (_0x533189, _0x535b3d) {
        return _0x533189(_0x535b3d);
      },
      'rDiIl': function (_0x276d67, _0x4cd562) {
        return _0x276d67 + _0x4cd562;
      },
      'IdaRm': "\u274C Audio conversion failed.\n",
      'fbgqU': "_Ensure ffmpeg is installed with libopus support._\n",
      'nXKeE': function (_0x218a56, _0x40c84d) {
        return _0x218a56 === _0x40c84d;
      },
      'omwJX': function (_0x1427f5, _0x5a8217) {
        return _0x1427f5(_0x5a8217);
      },
      'UaNys': "\u274C Encoded audio buffer is empty \u2014 source may be silent or corrupt.",
      'xDAWx': "audio/ogg; codecs=opus",
      'whsiI': function (_0x4d47b6, _0x268319) {
        return _0x4d47b6(_0x268319);
      },
      'VngOf': function (_0x213e6c, _0x5ebdc5) {
        return _0x213e6c(_0x5ebdc5);
      },
      'awZbS': function (_0x25cafc, _0x57adf2) {
        return _0x25cafc(_0x57adf2);
      },
      'rHflQ': function (_0x24dde6, _0x53df73) {
        return _0x24dde6 + _0x53df73;
      },
      'Ueddq': "\u274C Failed to convert animated sticker to video.\n",
      'bcjZG': "_Ensure ffmpeg (libx264) and sharp are installed._\n",
      'uCqNA': function (_0xeac327, _0x619171) {
        return _0xeac327(_0x619171);
      },
      'saPAn': function (_0x4219cc, _0x29dc8a) {
        return _0x4219cc(_0x29dc8a);
      },
      'yPXen': function (_0x3521a4, _0x58cd55) {
        return _0x3521a4(_0x58cd55);
      },
      'tSRAt': function (_0x1229df, _0x25ae95) {
        return _0x1229df(_0x25ae95);
      },
      'BKURz': function (_0x168f2f, _0x1e80fd) {
        return _0x168f2f + _0x1e80fd;
      },
      'HOaMt': "\u274C Failed to convert sticker to image.\n",
      'ngvzM': "_Ensure sharp is installed (`npm i sharp`)._\n",
      'DCKvL': function (_0xa78afb, _0x576e8f) {
        return _0xa78afb(_0x576e8f);
      },
      'CCJEK': "application/octet-stream",
      'rUixu': "file",
      'zxvzk': function (_0x2c8fac, _0x2beadd) {
        return _0x2c8fac(_0x2beadd);
      },
      'GQWjU': function (_0x424cef, _0x3bcd49) {
        return _0x424cef(_0x3bcd49);
      },
      'qcunw': function (_0x2ceb87, _0x560bf3) {
        return _0x2ceb87(_0x560bf3);
      },
      'Ounsq': function (_0x4f16e8, _0x1a24ae) {
        return _0x4f16e8 + _0x1a24ae;
      },
      'BtSdy': "\u274C Status push failed: ",
      'IlRbr': function (_0x316a60, _0x114362) {
        return _0x316a60(_0x114362);
      },
      'ohIIN': function (_0xa048a7, _0x179b81) {
        return _0xa048a7(_0x179b81);
      }
    },
    {
      sock: _0x4062c4,
      msg: _0xccf77d,
      jid: _0x1ef5af,
      fromGroup: _0x21da99,
      reply: _0x5ad9bc,
      args: _0x452482,
      react: _0x4be94a
    } = _0x24c78a;
  let _0x5cfe19 = _0x1ef5af,
    _0x23fe0c = [..._0x452482];
  _0x176f4d["SHJja"](_0x452482["length"], 0) && /^\d{10,}@g\.us$/["test"](_0x452482[0]) && (_0x5cfe19 = _0x452482[0], _0x23fe0c = _0x452482["slice"](1));
  if (!_0x5cfe19["endsWith"](_0x176f4d["Blwsr"])) return _0x21da99 ? _0x176f4d["tVMSy"](_0x5ad9bc, _0x176f4d["odMOf"](_0x176f4d["odMOf"](_0x176f4d["ZUZLM"](_0x176f4d["dSILG"], _0x176f4d["zfOyC"]), _0x176f4d["hAmMb"]), _0x176f4d["jrnSX"])) : _0x176f4d["XSMfq"](_0x5ad9bc, _0x176f4d["gkXDg"](_0x176f4d["gkXDg"](_0x176f4d["ZUZLM"](_0x176f4d["hJNWw"], _0x176f4d["ZxaeH"]), _0x176f4d["HpvQV"]), _0x176f4d["nvKxI"]));
  const _0x42ba49 = _0x23fe0c["join"]('\x20')["trim"]();
  console["log"]("[TOGSTATUS] Target: " + _0x5cfe19);
  const _0x3b0835 = _0xccf77d["message"]?.["extendedTextMessage"]?.["contextInfo"] || _0xccf77d["message"]?.["imageMessage"]?.["contextInfo"] || _0xccf77d["message"]?.["videoMessage"]?.["contextInfo"] || _0xccf77d["message"]?.["audioMessage"]?.["contextInfo"] || _0xccf77d["message"]?.["stickerMessage"]?.["contextInfo"] || _0xccf77d["message"]?.["documentMessage"]?.["contextInfo"],
    _0x2262f5 = _0x3b0835?.["quotedMessage"],
    _0x39a5f6 = !!_0x2262f5;
  if (_0x176f4d["FcCum"](!_0x39a5f6, !_0x42ba49)) return _0x21da99 ? _0x176f4d["XSMfq"](_0x5ad9bc, _0x176f4d["gkXDg"](_0x176f4d["ZNIvA"](_0x176f4d["ZUZLM"](_0x176f4d["QsGWk"](_0x176f4d["odMOf"](_0x176f4d["dSILG"], _0x176f4d["hZMZV"]), _0x176f4d["laIem"]), _0x176f4d["bWGEe"]), _0x176f4d["XSADV"]), _0x176f4d["GSLRl"])) : _0x176f4d["XSMfq"](_0x5ad9bc, _0x176f4d["odMOf"](_0x176f4d["ZNIvA"](_0x176f4d["gkXDg"](_0x176f4d["QsGWk"](_0x176f4d["dSILG"], _0x176f4d["hBDbN"]), _0x176f4d["ZxaeH"]), _0x176f4d["HpvQV"]), _0x176f4d["fnBps"]));
  await _0x176f4d["XSMfq"](_0x4be94a, '⏳');
  if (_0x176f4d["Tuliv"](!_0x39a5f6, _0x42ba49)) try {
    return await _0x4062c4["sendMessage"](_0x5cfe19, {
      'text': _0x42ba49,
      'backgroundColor': STATUS_BG,
      'font': 0x2,
      'groupStatus': !![]
    }), await _0x176f4d["tVMSy"](_0x4be94a, '✅'), _0x176f4d["JDBUA"](setTimeout, () => _0x4062c4["sendMessage"](_0x1ef5af, {
      'react': {
        'text': '',
        'key': _0xccf77d["key"]
      }
    })["catch"](() => {}), 3000), _0x176f4d["XSMfq"](_0x5ad9bc, _0x176f4d["RPOwn"]);
  } catch (_0x2ec25f) {
    return await _0x176f4d["XSMfq"](_0x4be94a, '❌'), _0x176f4d["EJTjy"](_0x5ad9bc, _0x176f4d["gkXDg"](_0x176f4d["RnmAv"], _0x2ec25f["message"]));
  }
  const _0x40b9aa = Object["keys"](_0x2262f5)[0] || '';
  if (_0x176f4d["NzPGF"](_0x40b9aa, _0x176f4d["gyCuf"]) || _0x176f4d["lGcmM"](_0x40b9aa, _0x176f4d["QgyOf"])) {
    const _0x3eef8d = _0x2262f5["conversation"] || _0x2262f5["extendedTextMessage"]?.["text"] || '',
      _0x4bc610 = _0x176f4d["MWdXZ"](_0x42ba49, _0x3eef8d);
    if (!_0x4bc610) return await _0x176f4d["XSMfq"](_0x4be94a, '❌'), _0x176f4d["XSMfq"](_0x5ad9bc, _0x176f4d["uvtJv"]);
    try {
      return await _0x4062c4["sendMessage"](_0x5cfe19, {
        'text': _0x4bc610,
        'backgroundColor': STATUS_BG,
        'font': 0x2,
        'groupStatus': !![]
      }), await _0x176f4d["XSMfq"](_0x4be94a, '✅'), _0x176f4d["JDBUA"](setTimeout, () => _0x4062c4["sendMessage"](_0x1ef5af, {
        'react': {
          'text': '',
          'key': _0xccf77d["key"]
        }
      })["catch"](() => {}), 3000), _0x176f4d["tVMSy"](_0x5ad9bc, _0x176f4d["RPOwn"]);
    } catch (_0xac3c6f) {
      return await _0x176f4d["tVMSy"](_0x4be94a, '❌'), _0x176f4d["tVMSy"](_0x5ad9bc, _0x176f4d["GTqyt"](_0x176f4d["RnmAv"], _0xac3c6f["message"]));
    }
  }
  const _0x4fe2e6 = _0x40b9aa;
  console["log"]("[TOGSTATUS] Quoted type: " + _0x4fe2e6);
  let _0x144c6f;
  try {
    _0x144c6f = await _0x176f4d["XWlKA"](downloadMediaMessage, {
      'key': {
        'remoteJid': _0x3b0835["participant"] || _0x1ef5af,
        'id': _0x3b0835["stanzaId"],
        'fromMe': ![]
      },
      'message': _0x2262f5
    }, _0x176f4d["LWgKB"], {}, {
      'logger': _0x4062c4["logger"] || console,
      'reuploadRequest': _0x4062c4["updateMediaMessage"]
    });
  } catch (_0x269765) {
    return console["error"](_0x176f4d["ntUNN"], _0x269765["message"]), await _0x176f4d["wdSiO"](_0x4be94a, '❌'), _0x176f4d["EJTjy"](_0x5ad9bc, _0x176f4d["ZNIvA"](_0x176f4d["NxOOl"], _0x269765["message"]));
  }
  if (!_0x144c6f || _0x176f4d["eWZZx"](_0x144c6f["length"], 0)) return await _0x176f4d["wdSiO"](_0x4be94a, '❌'), _0x176f4d["EJTjy"](_0x5ad9bc, _0x176f4d["LmdKE"]);
  console["log"]("[GSTATUS] Buffer: " + _0x144c6f["length"] + " bytes, type: " + _0x4fe2e6);
  try {
    const _0xa00daf = _0x42ba49 || _0x2262f5?.[_0x4fe2e6]?.["caption"] || '',
      _0x40286a = _0x5cf55c => {
        if (_0xa00daf) _0x5cf55c["caption"] = _0xa00daf;
        return _0x5cf55c["groupStatus"] = !![], _0x4062c4["sendMessage"](_0x5cfe19, _0x5cf55c);
      };
    if (/image/i["test"](_0x4fe2e6)) await _0x176f4d["QeqhJ"](_0x40286a, {
      'image': _0x144c6f,
      'mimetype': _0x176f4d["DRgNZ"]
    });else {
      if (/video/i["test"](_0x4fe2e6)) await _0x176f4d["QeqhJ"](_0x40286a, {
        'video': _0x144c6f,
        'mimetype': _0x176f4d["ncOrQ"]
      });else {
        if (/audio/i["test"](_0x4fe2e6)) {
          if (_0x176f4d["SHJja"](_0x144c6f["length"], MAX_AUDIO_BYTES)) return await _0x176f4d["IjljA"](_0x4be94a, '❌'), _0x176f4d["QeqhJ"](_0x5ad9bc, _0x176f4d["gkXDg"]("\u274C Audio too large (" + _0x176f4d["oefUU"](_0x176f4d["oefUU"](_0x144c6f["length"], 1024), 1024)["toFixed"](1) + " MB). ", "Max allowed is " + _0x176f4d["oefUU"](_0x176f4d["Lrjwe"](MAX_AUDIO_BYTES, 1024), 1024) + " MB."));
          let _0x53f34d;
          try {
            _0x53f34d = await _0x176f4d["LRVwC"](safeToOpus, _0x144c6f);
          } catch (_0xb7ede6) {
            return await _0x176f4d["XSMfq"](_0x4be94a, '❌'), _0x176f4d["tVMSy"](_0x5ad9bc, _0x176f4d["rDiIl"](_0x176f4d["QsGWk"](_0x176f4d["IdaRm"], _0x176f4d["fbgqU"]), "Error: " + _0xb7ede6["message"]));
          }
          if (_0x176f4d["nXKeE"](_0x53f34d["length"], 0)) return await _0x176f4d["tVMSy"](_0x4be94a, '❌'), _0x176f4d["omwJX"](_0x5ad9bc, _0x176f4d["UaNys"]);
          await _0x4062c4["sendMessage"](_0x5cfe19, {
            'audio': _0x53f34d,
            'mimetype': _0x176f4d["xDAWx"],
            'ptt': !![],
            'contextInfo': {
              'isGroupStatus': !![]
            }
          });
        } else {
          if (/sticker/i["test"](_0x4fe2e6)) {
            const _0x131a4c = !!_0x2262f5["stickerMessage"]?.["isAnimated"];
            console["log"]("[GSTATUS] Sticker: animated=" + _0x131a4c);
            if (_0x131a4c) {
              let _0x2717a7;
              try {
                _0x2717a7 = await _0x176f4d["whsiI"](stickerToVideo, _0x144c6f);
              } catch (_0x1f3cb1) {
                return await _0x176f4d["VngOf"](_0x4be94a, '❌'), _0x176f4d["awZbS"](_0x5ad9bc, _0x176f4d["rHflQ"](_0x176f4d["rHflQ"](_0x176f4d["Ueddq"], _0x176f4d["bcjZG"]), "Error: " + _0x1f3cb1["message"]));
              }
              await _0x176f4d["uCqNA"](_0x40286a, {
                'video': _0x2717a7,
                'mimetype': _0x176f4d["ncOrQ"]
              });
            } else {
              let _0xec8919;
              try {
                _0xec8919 = await _0x176f4d["saPAn"](stickerToImage, _0x144c6f);
              } catch (_0x1eedcb) {
                return await _0x176f4d["yPXen"](_0x4be94a, '❌'), _0x176f4d["tSRAt"](_0x5ad9bc, _0x176f4d["BKURz"](_0x176f4d["BKURz"](_0x176f4d["HOaMt"], _0x176f4d["ngvzM"]), "Error: " + _0x1eedcb["message"]));
              }
              await _0x176f4d["tSRAt"](_0x40286a, {
                'image': _0xec8919,
                'mimetype': _0x176f4d["DRgNZ"]
              });
            }
          } else {
            if (/document/i["test"](_0x4fe2e6)) await _0x176f4d["DCKvL"](_0x40286a, {
              'document': _0x144c6f,
              'mimetype': _0x2262f5["documentMessage"]?.["mimetype"] || _0x176f4d["CCJEK"],
              'fileName': _0x2262f5["documentMessage"]?.["fileName"] || _0x176f4d["rUixu"]
            });else return await _0x176f4d["LRVwC"](_0x4be94a, '❌'), _0x176f4d["zxvzk"](_0x5ad9bc, "\u274C Unsupported media type: `" + _0x4fe2e6 + '`');
          }
        }
      }
    }
  } catch (_0x5010aa) {
    return console["error"]("[GSTATUS] Send failed for " + _0x5cfe19 + ':', _0x5010aa["message"]), await _0x176f4d["GQWjU"](_0x4be94a, '❌'), _0x176f4d["qcunw"](_0x5ad9bc, _0x176f4d["Ounsq"](_0x176f4d["BtSdy"], _0x5010aa["message"]));
  }
  return await _0x176f4d["IlRbr"](_0x4be94a, '✅'), _0x176f4d["JDBUA"](setTimeout, () => _0x4062c4["sendMessage"](_0x1ef5af, {
    'react': {
      'text': '',
      'key': _0xccf77d["key"]
    }
  })["catch"](() => {}), 3000), _0x176f4d["ohIIN"](_0x5ad9bc, _0x176f4d["RPOwn"]);
};
