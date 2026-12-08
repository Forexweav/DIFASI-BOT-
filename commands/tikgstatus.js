'use strict';

const axios = require("axios"),
  {
    generateWAMessageFromContent,
    prepareWAMessageMedia,
    jidNormalizedUser
  } = require("@whiskeysockets/baileys"),
  {
    spawn
  } = require("child_process"),
  fs = require('fs'),
  fspath = require("path"),
  {
    tmpdir
  } = require('os'),
  STATUS_BG = 4280193279,
  MAX_VIDEO_FPS = 60,
  MAX_VIDEO_SEC = 29.8,
  TIKTOK_REGEX = /https?:\/\/(?:(?:www|vm|vt|m)\.)?tiktok\.com\/[^\s]+/i,
  API_TIMEOUT = 20000,
  HEADERS = {
    'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    'Accept': "application/json, text/plain, */*"
  },
  PROVIDERS = [{
    'name': "EliteProTech",
    async 'getInfo'(_0x5f414a, _0x476dfe) {
      const _0x57b060 = {
          'rKWdJ': function (_0x387688, _0x146cc1) {
            return _0x387688(_0x146cc1);
          },
          'aMLlf': "TikTok Video",
          'AongM': "fail"
        },
        {
          data: _0x432f7a
        } = await axios["get"]("https://eliteprotech-apis.zone.id/download/tiktok?url=" + _0x57b060["rKWdJ"](encodeURIComponent, _0x5f414a), {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x476dfe
        });
      if (_0x432f7a && _0x432f7a["success"] && _0x432f7a["video"]) return {
        'videoUrl': _0x432f7a["video"],
        'title': _0x432f7a["title"] || _0x57b060["aMLlf"]
      };
      throw new Error(_0x57b060["AongM"]);
    }
  }, {
    'name': "NexRay",
    async 'getInfo'(_0x183e4e, _0xb56219) {
      const _0x56b8e6 = {
          'hSTkq': function (_0x1b3f0c, _0x469abc) {
            return _0x1b3f0c(_0x469abc);
          },
          'ZpdqT': function (_0x195387, _0x12cb28) {
            return _0x195387 === _0x12cb28;
          },
          'okzWv': "TikTok Video",
          'mmwGJ': "fail"
        },
        {
          data: _0x5f2398
        } = await axios["get"]("https://api.nexray.eu.cc/downloader/tiktok?url=" + _0x56b8e6["hSTkq"](encodeURIComponent, _0x183e4e), {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0xb56219
        });
      if (_0x5f2398 && _0x56b8e6["ZpdqT"](_0x5f2398["status"], !![]) && _0x5f2398["result"] && _0x5f2398["result"]["data"]) return {
        'videoUrl': _0x5f2398["result"]["data"],
        'title': _0x5f2398["result"]["title"] || _0x56b8e6["okzWv"]
      };
      throw new Error(_0x56b8e6["mmwGJ"]);
    }
  }];
function raceFirstSuccess(_0x5bee29) {
  const _0x491d9a = {
    'BCPqS': function (_0x42a6ce, _0xb65420) {
      return _0x42a6ce(_0xb65420);
    },
    'pvtef': function (_0x2f78a8, _0x46891d) {
      return _0x2f78a8 === _0x46891d;
    },
    'IzycI': "ALL_FAILED"
  };
  return new Promise((_0x557c77, _0x6f4de0) => {
    const _0x25439f = {
      'omepN': function (_0x3fa794, _0xf1cfd3) {
        return _0x491d9a["BCPqS"](_0x3fa794, _0xf1cfd3);
      },
      'uocyB': function (_0x1361be, _0x58633d) {
        return _0x491d9a["pvtef"](_0x1361be, _0x58633d);
      },
      'PyYIW': _0x491d9a["IzycI"]
    };
    let _0x42ad75 = ![],
      _0x48f9eb = 0;
    _0x5bee29["forEach"](_0x4733d3 => {
      const _0x1bed35 = {
        'GuBRs': function (_0x3af7e4, _0x5a7cf7) {
          return _0x25439f["omepN"](_0x3af7e4, _0x5a7cf7);
        },
        'maINH': function (_0x68f7e7, _0x25a60f) {
          return _0x25439f["uocyB"](_0x68f7e7, _0x25a60f);
        },
        'sFlLC': function (_0x5424ba, _0x118a63) {
          return _0x25439f["omepN"](_0x5424ba, _0x118a63);
        },
        'JQiNs': _0x25439f["PyYIW"]
      };
      Promise["resolve"](_0x4733d3)["then"](_0x3b263f => {
        !_0x42ad75 && (_0x42ad75 = !![], _0x1bed35["GuBRs"](_0x557c77, _0x3b263f));
      })["catch"](() => {
        _0x48f9eb++;
        if (!_0x42ad75 && _0x1bed35["maINH"](_0x48f9eb, _0x5bee29["length"])) _0x1bed35["sFlLC"](_0x6f4de0, new Error(_0x1bed35["JQiNs"]));
      });
    });
  });
}
async function raceProviders(_0x2d3420) {
  const _0x51210e = {
      'QIkWw': function (_0x20ff8c, _0xf23f84) {
        return _0x20ff8c !== _0xf23f84;
      },
      'XGdyS': function (_0x2cde16, _0x1844f0) {
        return _0x2cde16(_0x1844f0);
      },
      'sjSrl': "All TikTok APIs failed."
    },
    _0x173aee = PROVIDERS["map"](() => new AbortController()),
    _0x2ff682 = PROVIDERS["map"]((_0x3e0db2, _0x2103c9) => _0x3e0db2["getInfo"](_0x2d3420, _0x173aee[_0x2103c9]["signal"])["then"](_0x7188bd => ({
      'info': _0x7188bd,
      'index': _0x2103c9
    })));
  try {
    const _0x5233f0 = await _0x51210e["XGdyS"](raceFirstSuccess, _0x2ff682);
    return _0x173aee["forEach"]((_0x4d611c, _0x15c9a7) => {
      if (_0x51210e["QIkWw"](_0x15c9a7, _0x5233f0["index"])) _0x4d611c["abort"]();
    }), _0x5233f0["info"];
  } catch (_0x33b3b0) {
    throw new Error(_0x51210e["sjSrl"]);
  }
}
function probeVideo(_0x2ab961) {
  const _0x2f5e89 = {
    'cHIEn': function (_0x1d00d6, _0x628b8a) {
      return _0x1d00d6(_0x628b8a);
    },
    'rLXpn': "0/1",
    'FIzBZ': function (_0x28062b, _0x2c4ece) {
      return _0x28062b / _0x2c4ece;
    },
    'illbD': function (_0x40ca7b, _0xa8b51e) {
      return _0x40ca7b(_0xa8b51e);
    },
    'attpc': function (_0x43aa34, _0x2a209d) {
      return _0x43aa34(_0x2a209d);
    },
    'gOMnw': function (_0x569f92, _0x179776) {
      return _0x569f92(_0x179776);
    },
    'DJdSP': function (_0x4a7acb, _0x2b2539) {
      return _0x4a7acb(_0x2b2539);
    },
    'LfTYz': function (_0x2dcd8e, _0x2abbb5, _0x2483d3) {
      return _0x2dcd8e(_0x2abbb5, _0x2483d3);
    },
    'lnGay': "ffprobe",
    'UEcdc': "quiet",
    'uOjRH': "-print_format",
    'zqYps': "json",
    'eJeVt': "-show_streams",
    'hXWzJ': "-show_format",
    'wdtDY': "data",
    'yeAHm': "error",
    'QylJy': "close"
  };
  return new Promise(_0x3eff58 => {
    const _0x40b2e6 = _0x2f5e89["LfTYz"](spawn, _0x2f5e89["lnGay"], ['-v', _0x2f5e89["UEcdc"], _0x2f5e89["uOjRH"], _0x2f5e89["zqYps"], _0x2f5e89["eJeVt"], _0x2f5e89["hXWzJ"], _0x2ab961]),
      _0x51aca6 = [];
    _0x40b2e6["stdout"]['on'](_0x2f5e89["wdtDY"], _0x4cee29 => _0x51aca6["push"](_0x4cee29)), _0x40b2e6['on'](_0x2f5e89["yeAHm"], () => _0x3eff58(null)), _0x40b2e6['on'](_0x2f5e89["QylJy"], () => {
      try {
        const _0x4de385 = JSON["parse"](Buffer["concat"](_0x51aca6)["toString"]()),
          _0x3c6a7f = (_0x4de385["streams"] || [])["find"](_0x4e616d => _0x4e616d["codec_type"] === "video");
        if (!_0x3c6a7f) return _0x2f5e89["cHIEn"](_0x3eff58, null);
        const [_0x480679, _0x1a4fe2] = (_0x3c6a7f["avg_frame_rate"] || _0x3c6a7f["r_frame_rate"] || _0x2f5e89["rLXpn"])["split"]('/')["map"](Number),
          _0x44cc4d = _0x1a4fe2 ? _0x2f5e89["FIzBZ"](_0x480679, _0x1a4fe2) : 0;
        _0x2f5e89["cHIEn"](_0x3eff58, {
          'width': _0x2f5e89["illbD"](Number, _0x3c6a7f["width"]) || 0,
          'height': _0x2f5e89["illbD"](Number, _0x3c6a7f["height"]) || 0,
          'fps': Number["isFinite"](_0x44cc4d) ? _0x2f5e89["attpc"](Number, _0x44cc4d["toFixed"](2)) : 0,
          'duration': _0x2f5e89["cHIEn"](Number, _0x3c6a7f["duration"]) || _0x2f5e89["gOMnw"](Number, _0x4de385["format"]?.["duration"]) || 0
        });
      } catch {
        _0x2f5e89["DJdSP"](_0x3eff58, null);
      }
    });
  });
}
async function processVideoForStatus(_0x6b620a) {
  const _0x3dca92 = {
      'AHTwA': "data",
      'xhGRd': "error",
      'pEYRj': "close",
      'dcpWd': function (_0x474247) {
        return _0x474247();
      },
      'OdWPa': function (_0xf40b06, _0x1d44be) {
        return _0xf40b06(_0x1d44be);
      },
      'ahAmW': "-err_detect",
      'guPJy': "ignore_err",
      'gCNbX': "-fflags",
      'qiOUV': "+discardcorrupt",
      'tpbwf': "-ec",
      'sEtzT': "favor_inter",
      'VmEkJ': "-max_error_rate",
      'UyTir': "1.0",
      'TpMIQ': "-analyzeduration",
      'FudYj': "100M",
      'AilXd': "-probesize",
      'tlSJW': "-vf",
      'BVVVz': "-c:v",
      'wrOHP': "libx264",
      'CFmoI': "-profile:v",
      'yTfGK': "main",
      'aYGBq': "-level",
      'jwgYl': "4.2",
      'LUBkJ': "-pix_fmt",
      'JlAom': "yuv420p",
      'tcvSj': "-crf",
      'Vxlrm': "-maxrate",
      'pZDTK': "2500k",
      'uxsKc': "-bufsize",
      'Ukndq': "5000k",
      'UNkss': "-preset",
      'uWGJd': "veryfast",
      'IsTnZ': "-movflags",
      'nWyBZ': "+faststart",
      'iljRv': "-c:a",
      'GJhqn': "aac",
      'ZbzWw': "-b:a",
      'wgSuy': "128k",
      'CYcXq': "-ac",
      'ozNKq': function (_0x14f65d, _0x1e7c93, _0x66a8fe) {
        return _0x14f65d(_0x1e7c93, _0x66a8fe);
      },
      'ImpsV': "ffmpeg",
      'Vstuo': "ffmpeg produced no output file",
      'RlYgN': function (_0x2b421c, _0x3cc5ba) {
        return _0x2b421c < _0x3cc5ba;
      },
      'MrIEP': "ffmpeg output is empty",
      'avHNA': function (_0x5380b1, _0x5328b4) {
        return _0x5380b1 / _0x5328b4;
      },
      'bSRfy': function (_0x2a4e4f, _0x295a1d) {
        return _0x2a4e4f / _0x295a1d;
      }
    },
    _0x3f4143 = Date["now"](),
    _0x57cfe2 = fspath["join"](_0x3dca92["dcpWd"](tmpdir), "vg_tiktok_in_" + _0x3f4143 + ".bin"),
    _0xa46b2a = fspath["join"](_0x3dca92["dcpWd"](tmpdir), "vg_tiktok_out_" + _0x3f4143 + ".mp4");
  try {
    fs["writeFileSync"](_0x57cfe2, _0x6b620a);
    const _0x790cdb = await _0x3dca92["OdWPa"](probeVideo, _0x57cfe2);
    if (_0x790cdb) console["log"]("[TIKGSTATUS] Video in: " + _0x790cdb["width"] + 'x' + _0x790cdb["height"] + " @ " + _0x790cdb["fps"] + " fps, " + _0x790cdb["duration"]["toFixed"](2) + 's');
    const _0x5a377b = "scale=1080:1920:force_original_aspect_ratio=decrease:force_divisible_by=2,fps=60",
      _0x3b2b02 = ['-y', '-v', _0x3dca92["xhGRd"], _0x3dca92["ahAmW"], _0x3dca92["guPJy"], _0x3dca92["gCNbX"], _0x3dca92["qiOUV"], _0x3dca92["tpbwf"], _0x3dca92["sEtzT"], _0x3dca92["VmEkJ"], _0x3dca92["UyTir"], _0x3dca92["TpMIQ"], _0x3dca92["FudYj"], _0x3dca92["AilXd"], _0x3dca92["FudYj"], '-i', _0x57cfe2, _0x3dca92["tlSJW"], _0x5a377b, '-t', _0x3dca92["OdWPa"](String, MAX_VIDEO_SEC), _0x3dca92["BVVVz"], _0x3dca92["wrOHP"], _0x3dca92["CFmoI"], _0x3dca92["yTfGK"], _0x3dca92["aYGBq"], _0x3dca92["jwgYl"], _0x3dca92["LUBkJ"], _0x3dca92["JlAom"], _0x3dca92["tcvSj"], '26', _0x3dca92["Vxlrm"], _0x3dca92["pZDTK"], _0x3dca92["uxsKc"], _0x3dca92["Ukndq"], _0x3dca92["UNkss"], _0x3dca92["uWGJd"], _0x3dca92["IsTnZ"], _0x3dca92["nWyBZ"], _0x3dca92["iljRv"], _0x3dca92["GJhqn"], _0x3dca92["ZbzWw"], _0x3dca92["wgSuy"], _0x3dca92["CYcXq"], '2', _0xa46b2a],
      _0x32ca1f = _0x3dca92["ozNKq"](spawn, _0x3dca92["ImpsV"], _0x3b2b02),
      _0x29092d = [];
    await new Promise(_0x334ea6 => {
      _0x32ca1f["stderr"]['on'](_0x3dca92["AHTwA"], _0x45191f => _0x29092d["push"](_0x45191f)), _0x32ca1f['on'](_0x3dca92["xhGRd"], () => _0x334ea6()), _0x32ca1f['on'](_0x3dca92["pEYRj"], () => _0x334ea6());
    });
    if (!fs["existsSync"](_0xa46b2a)) throw new Error(_0x3dca92["Vstuo"]);
    const _0x5e3906 = fs["readFileSync"](_0xa46b2a);
    if (!_0x5e3906 || _0x3dca92["RlYgN"](_0x5e3906["length"], 1024)) throw new Error(_0x3dca92["MrIEP"]);
    return console["log"]("[TIKGSTATUS] Video out: " + _0x3dca92["avHNA"](_0x3dca92["bSRfy"](_0x5e3906["length"], 1024), 1024)["toFixed"](2) + " MB"), _0x5e3906;
  } finally {
    try {
      fs["unlinkSync"](_0x57cfe2);
    } catch (_0x1f580f) {}
    try {
      fs["unlinkSync"](_0xa46b2a);
    } catch (_0x3b9d48) {}
  }
}
async function sendGroupStatus(_0x48b3c0, _0x54c207, {
  text = '',
  mediaBuffer = null,
  mime = '',
  colorArgb = STATUS_BG
}) {
  const _0x50a78d = {
      'VCLze': function (_0x42c792, _0x1997c1) {
        return _0x42c792(_0x1997c1);
      },
      'Ofvjv': "Story Bot",
      'fDrPZ': "video",
      'jbQBl': "mp4",
      'SHLwA': "video/mp4",
      'AYssr': "videoMessage",
      'UayBM': function (_0x1bc19e, _0x446f83) {
        return _0x1bc19e || _0x446f83;
      },
      'HixZU': "image/jpeg",
      'cUQHx': "imageMessage",
      'KSbQN': function (_0x56e632, _0x45667d, _0x319050) {
        return _0x56e632(_0x45667d, _0x319050);
      },
      'XpBdX': function (_0x2a8200, _0x428b43, _0x1a463d, _0x23012c) {
        return _0x2a8200(_0x428b43, _0x1a463d, _0x23012c);
      }
    },
    _0x535c26 = _0x50a78d["VCLze"](jidNormalizedUser, _0x48b3c0["user"]?.['id']),
    _0x24e629 = {
      'forwardingScore': 0x0,
      'featureEligibilities': {
        'canBeReshared': !![],
        'canReceiveMultiReact': !![]
      },
      'pairedMediaType': 0x0,
      'statusSourceType': 0x4,
      'statusAttributions': [{
        'type': 0xa
      }],
      'isGroupStatus': !![],
      'statusAudienceMetadata': {
        'audienceType': 0x1,
        'listEmoji': '',
        'listName': _0x50a78d["Ofvjv"]
      }
    };
  let _0x548e67 = {},
    _0xe372bb = '';
  mime["startsWith"](_0x50a78d["fDrPZ"]) || mime["includes"](_0x50a78d["jbQBl"]) ? (_0x548e67 = {
    'video': mediaBuffer,
    'mimetype': _0x50a78d["SHLwA"],
    'caption': text
  }, _0xe372bb = _0x50a78d["AYssr"]) : (_0x548e67 = {
    'image': mediaBuffer,
    'mimetype': _0x50a78d["UayBM"](mime, _0x50a78d["HixZU"]),
    'caption': text
  }, _0xe372bb = _0x50a78d["cUQHx"]);
  const _0x55b479 = await _0x50a78d["KSbQN"](prepareWAMessageMedia, _0x548e67, {
    'upload': _0x48b3c0["waUploadToServer"]
  });
  _0x55b479[_0xe372bb]["contextInfo"] = _0x24e629;
  const _0x2b1afc = {
      'groupStatusMessageV2': {
        'message': _0x55b479
      }
    },
    _0x508c3c = _0x50a78d["XpBdX"](generateWAMessageFromContent, _0x54c207, _0x2b1afc, {
      'userJid': _0x535c26
    });
  await _0x48b3c0["relayMessage"](_0x54c207, _0x508c3c["message"], {
    'messageId': _0x508c3c["key"]['id']
  });
}
function displayPrefix(_0x34b2ba) {
  const _0x3906d4 = {
    'gNJyw': function (_0xdfec4, _0x452db2) {
      return _0xdfec4 === _0x452db2;
    },
    'uTrXC': "none",
    'SPnZL': function (_0x58452f, _0x3e240f) {
      return _0x58452f === _0x3e240f;
    },
    'HsKZj': function (_0x3441f6, _0x4d209c) {
      return _0x3441f6 == _0x4d209c;
    }
  };
  return _0x3906d4["gNJyw"](_0x34b2ba, _0x3906d4["uTrXC"]) || _0x3906d4["SPnZL"](_0x34b2ba, '') || _0x3906d4["HsKZj"](_0x34b2ba, null) ? '' : _0x34b2ba;
}
module["exports"] = async _0x30ae95 => {
  const _0x267142 = {
      'hVKzo': function (_0xb62869, _0xdb05e4) {
        return _0xb62869(_0xdb05e4);
      },
      'dceKs': function (_0x507740, _0x3e6fea) {
        return _0x507740 === _0x3e6fea;
      },
      'uPjLU': function (_0x4eaca5, _0x3ec525) {
        return _0x4eaca5 + _0x3ec525;
      },
      'stalX': function (_0x53fa56, _0x4e9df6) {
        return _0x53fa56 + _0x4e9df6;
      },
      'gLepd': "\uD83C\uDFAC *TikTok to Group Status*\n\n",
      'thILM': function (_0x3f17ab, _0x3e6d01) {
        return _0x3f17ab !== _0x3e6d01;
      },
      'LVFep': "@g.us",
      'ksICv': function (_0x435e0e, _0x3eaebd) {
        return _0x435e0e(_0x3eaebd);
      },
      'tseON': "arraybuffer",
      'iiOaL': function (_0x5dd0d9, _0x5093f0) {
        return _0x5dd0d9(_0x5093f0);
      },
      'cvJIJ': function (_0x3ed7d1, _0x1d7a2b) {
        return _0x3ed7d1 + _0x1d7a2b;
      },
      'SfAOV': "\u274C Failed to download TikTok video.\n_",
      'kXrOX': function (_0x3d790, _0x24f5e4) {
        return _0x3d790(_0x24f5e4);
      },
      'AEkdZ': function (_0x41b7a4, _0x5a50a6) {
        return _0x41b7a4(_0x5a50a6);
      },
      'sOhED': function (_0x3fb285, _0x1d43fc) {
        return _0x3fb285(_0x1d43fc);
      },
      'LNfeu': "\u274C Failed to process video for status.\n_",
      'gDulr': function (_0x925842, _0x11f6e1, _0x593c60, _0x203b7b) {
        return _0x925842(_0x11f6e1, _0x593c60, _0x203b7b);
      },
      'gzZBK': "video/mp4",
      'tsfCq': function (_0x452315, _0x2302cb, _0x4e238a) {
        return _0x452315(_0x2302cb, _0x4e238a);
      },
      'UuQmf': function (_0x3be1e0, _0x40c7e5) {
        return _0x3be1e0(_0x40c7e5);
      },
      'UHrFV': "\u2705 TikTok posted to Group Status successfully.",
      'lBBle': function (_0x4fd914, _0x7993c5) {
        return _0x4fd914(_0x7993c5);
      },
      'Fijrp': function (_0x356a0b, _0x34e529) {
        return _0x356a0b(_0x34e529);
      },
      'SEgzH': "\u274C Failed to post status: "
    },
    {
      sock: _0x4aca58,
      msg: _0x29fed7,
      jid: _0x1c5be5,
      fromGroup: _0x3fe381,
      reply: _0x30e650,
      react: _0x1e32ac,
      args: _0x168442,
      prefix: _0x10e0ad,
      command: _0x21ad54
    } = _0x30ae95,
    _0x3cbde1 = _0x267142["hVKzo"](displayPrefix, _0x10e0ad),
    _0x36ba18 = '' + _0x3cbde1 + _0x21ad54;
  let _0xcef6e2 = _0x1c5be5,
    _0x1dddfa = '',
    _0x272209 = '';
  const _0x53edbe = _0x168442["findIndex"](_0xc2f012 => TIKTOK_REGEX["test"](_0xc2f012));
  if (_0x267142["dceKs"](_0x53edbe, -1)) return _0x267142["hVKzo"](_0x30e650, _0x267142["uPjLU"](_0x267142["stalX"](_0x267142["gLepd"], "Usage: `" + _0x36ba18 + " <tiktok_url> [groupJid] [caption]`\n\n"), "Example:\n`" + _0x36ba18 + " https://vt.tiktok.com/ZSVdvDuGn/ Hello!`"));
  _0x272209 = _0x168442[_0x53edbe];
  const _0x166268 = _0x168442["findIndex"](_0x554f11 => /^\d{10,}@g\.us$/["test"](_0x554f11));
  if (_0x267142["thILM"](_0x166268, -1)) _0xcef6e2 = _0x168442[_0x166268];
  _0x1dddfa = _0x168442["filter"]((_0x175d3a, _0x5b979d) => _0x5b979d !== _0x53edbe && _0x5b979d !== _0x166268)["join"]('\x20')["trim"]();
  if (!_0xcef6e2["endsWith"](_0x267142["LVFep"])) return _0x267142["hVKzo"](_0x30e650, "\u274C A valid group JID is required.\n\n\u2022 `" + _0x36ba18 + " <url> [groupJid] [caption]`");
  await _0x267142["hVKzo"](_0x1e32ac, '⏳');
  let _0x3e3d12;
  try {
    console["log"]("[TIKGSTATUS] Fetching: ");
    const _0x594c65 = await _0x267142["ksICv"](raceProviders, _0x272209);
    if (!_0x1dddfa && _0x594c65["title"]) _0x1dddfa = _0x594c65["title"];
    console["log"]("[TIKGSTATUS] Downloading video buffer...");
    const _0x26eab2 = await axios["get"](_0x594c65["videoUrl"], {
      'responseType': _0x267142["tseON"],
      'timeout': 0x7530
    });
    _0x3e3d12 = Buffer["from"](_0x26eab2["data"]);
  } catch (_0x404a3d) {
    return await _0x267142["ksICv"](_0x1e32ac, '❌'), _0x267142["iiOaL"](_0x30e650, _0x267142["stalX"](_0x267142["cvJIJ"](_0x267142["SfAOV"], _0x404a3d["message"]), '_'));
  }
  try {
    _0x3e3d12 = await _0x267142["kXrOX"](processVideoForStatus, _0x3e3d12);
  } catch (_0x3162dd) {
    return await _0x267142["AEkdZ"](_0x1e32ac, '❌'), _0x267142["sOhED"](_0x30e650, _0x267142["uPjLU"](_0x267142["uPjLU"](_0x267142["LNfeu"], _0x3162dd["message"]), '_'));
  }
  try {
    return await _0x267142["gDulr"](sendGroupStatus, _0x4aca58, _0xcef6e2, {
      'text': _0x1dddfa,
      'mediaBuffer': _0x3e3d12,
      'mime': _0x267142["gzZBK"]
    }), await _0x267142["AEkdZ"](_0x1e32ac, '✅'), _0x267142["tsfCq"](setTimeout, () => _0x4aca58["sendMessage"](_0x1c5be5, {
      'react': {
        'text': '',
        'key': _0x29fed7["key"]
      }
    })["catch"](() => {}), 3000), _0x267142["UuQmf"](_0x30e650, _0x267142["UHrFV"]);
  } catch (_0x1058d1) {
    return await _0x267142["lBBle"](_0x1e32ac, '❌'), _0x267142["Fijrp"](_0x30e650, _0x267142["uPjLU"](_0x267142["SEgzH"], _0x1058d1["message"]));
  }
};
