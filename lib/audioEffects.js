const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  fs = require('fs'),
  path = require("path"),
  {
    exec
  } = require("child_process"),
  {
    get
  } = require("./configContext"),
  FILTERS = {
    'bass': "equalizer=f=94:width_type=o:width=2:g=30",
    'blown': "acrusher=.1:1:64:0:log",
    'deep': "atempo=1,asetrate=44500*2/3",
    'earrape': "volume=12",
    'fast': "atempo=1.63",
    'fat': "atempo=1.6",
    'nightcore': "atempo=1.06",
    'reverse': "areverse",
    'robot': "afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)'",
    'slow': "atempo=0.7",
    'chipmunk': "atempo=0.5"
  },
  EFFECTS_MENU = "\uD83C\uDFA7 *Audio Effects*\n\n\u2022 *bass* \u2014 Heavy bass boost\n\u2022 *blown* \u2014 Distorted blown out\n\u2022 *deep* \u2014 Deep slowed voice\n\u2022 *earrape* \u2014 Loud ear destruction \uD83D\uDD0A\n\u2022 *fast* \u2014 Sped up\n\u2022 *fat* \u2014 Fat pitched down\n\u2022 *nightcore* \u2014 Nightcore effect\n\u2022 *reverse* \u2014 Reversed audio\n\u2022 *robot* \u2014 Robot voice\n\u2022 *slow* \u2014 Slowed down\n\u2022 *chipmunk* \u2014 Chipmunk voice\n\n\uD83D\uDCCC *Usage:* Reply to a voice note / audio with the command\n_Example: .bass_";
function getTmpDir() {
  const _0x366c68 = {
      'AccVC': function (_0x281a8c) {
        return _0x281a8c();
      },
      'JzVcv': "tmp"
    },
    _0x3dd500 = _0x366c68["AccVC"](get)["baseDir"] || path["join"](__dirname, '..');
  return path["join"](_0x3dd500, _0x366c68["JzVcv"]);
}
const getAudio = async _0x29e266 => {
    const _0x5eefbc = {
        'gWssg': function (_0x10032f, _0x4f7235, _0x3ebb72) {
          return _0x10032f(_0x4f7235, _0x3ebb72);
        },
        'fXVPk': "audio"
      },
      _0x5e54f0 = _0x29e266["message"] || {},
      _0x48c527 = _0x5e54f0["extendedTextMessage"]?.["contextInfo"]?.["quotedMessage"] || {},
      _0x235928 = _0x5e54f0["audioMessage"] || _0x5e54f0["voiceMessage"] || _0x48c527["audioMessage"] || _0x48c527["voiceMessage"] || null;
    if (!_0x235928) return null;
    try {
      const _0x2013b3 = await _0x5eefbc["gWssg"](downloadContentFromMessage, _0x235928, _0x5eefbc["fXVPk"]),
        _0x316a0d = [];
      for await (const _0x13d2ae of _0x2013b3) _0x316a0d["push"](_0x13d2ae);
      return Buffer["concat"](_0x316a0d);
    } catch (_0x2e8e1b) {
      return null;
    }
  },
  applyEffect = async (_0x3354d6, _0x211983) => {
    const _0x3e86d5 = {
        'XYUgq': function (_0x1bbe57, _0x222c65) {
          return _0x1bbe57(_0x222c65);
        },
        'ZAWFH': function (_0x508b56, _0x462ca0) {
          return _0x508b56 + _0x462ca0;
        },
        'egMJY': "\u274C ffmpeg error: ",
        'ZyapA': "audio/ogg; codecs=opus",
        'FFQqB': "\u274C Failed to send processed audio.",
        'mVLWt': function (_0x4b49cb, _0x59d517) {
          return _0x4b49cb(_0x59d517);
        },
        'Mtepy': "\u274C Unknown effect: ",
        'yQYZF': function (_0x469d2d, _0x38d4d6) {
          return _0x469d2d(_0x38d4d6);
        },
        'nqQfG': function (_0x32f536, _0x4d6579) {
          return _0x32f536(_0x4d6579);
        },
        'PWMAe': function (_0x1cd86d, _0x521511) {
          return _0x1cd86d + _0x521511;
        },
        'aBDQn': "\u23F3 Applying *",
        'jUBcz': "* effect...",
        'tqQRR': function (_0x504b5d) {
          return _0x504b5d();
        },
        'mGFAU': function (_0x5e12ce, _0x497e02) {
          return _0x5e12ce + _0x497e02;
        },
        'AbWmS': "vmd_in_",
        'lxwQc': ".ogg",
        'TTbqT': function (_0x58f424, _0x4916fb) {
          return _0x58f424 + _0x4916fb;
        },
        'LKiCw': "vmd_out_",
        'sUuCh': function (_0x14d95d, _0x216744, _0x515262) {
          return _0x14d95d(_0x216744, _0x515262);
        },
        'jEOKr': "\u274C Audio processing failed. Try Again Later."
      },
      {
        reply: _0x1517eb,
        sock: _0x29f70a,
        msg: _0x3c9851,
        jid: _0x28d723
      } = _0x3354d6,
      _0x32b0ce = FILTERS[_0x211983];
    if (!_0x32b0ce) return _0x3e86d5["mVLWt"](_0x1517eb, _0x3e86d5["ZAWFH"](_0x3e86d5["Mtepy"], _0x211983));
    const _0x489761 = await _0x3e86d5["XYUgq"](getAudio, _0x3c9851);
    if (!_0x489761) return _0x3e86d5["yQYZF"](_0x1517eb, EFFECTS_MENU);
    await _0x3e86d5["nqQfG"](_0x1517eb, _0x3e86d5["ZAWFH"](_0x3e86d5["PWMAe"](_0x3e86d5["aBDQn"], _0x211983), _0x3e86d5["jUBcz"]));
    try {
      const _0x15d7c0 = _0x3e86d5["tqQRR"](getTmpDir);
      if (!fs["existsSync"](_0x15d7c0)) fs["mkdirSync"](_0x15d7c0, {
        'recursive': !![]
      });
      const _0x53dc93 = path["join"](_0x15d7c0, _0x3e86d5["PWMAe"](_0x3e86d5["mGFAU"](_0x3e86d5["AbWmS"], Date["now"]()), _0x3e86d5["lxwQc"])),
        _0xaebc7a = path["join"](_0x15d7c0, _0x3e86d5["ZAWFH"](_0x3e86d5["TTbqT"](_0x3e86d5["LKiCw"], Date["now"]()), _0x3e86d5["lxwQc"]));
      fs["writeFileSync"](_0x53dc93, _0x489761), _0x3e86d5["sUuCh"](exec, "ffmpeg -y -i \"" + _0x53dc93 + "\" -af \"" + _0x32b0ce + ",aresample=48000,asetpts=N/SR\" -c:a libopus -b:a 64k -ac 1 \"" + _0xaebc7a + '\x22', async _0x4992b7 => {
        if (_0x4992b7) {
          try {
            fs["unlinkSync"](_0x53dc93);
          } catch (_0x4043a6) {}
          try {
            await _0x3e86d5["XYUgq"](_0x1517eb, _0x3e86d5["ZAWFH"](_0x3e86d5["egMJY"], _0x4992b7["message"]["slice"](0, 200)));
          } catch (_0x5d7db0) {}
          return;
        }
        try {
          const _0x1f4c9b = fs["readFileSync"](_0xaebc7a);
          await _0x29f70a["sendMessage"](_0x28d723, {
            'audio': _0x1f4c9b,
            'mimetype': _0x3e86d5["ZyapA"],
            'ptt': !![]
          }, {
            'quoted': _0x3c9851
          });
        } catch (_0x180bcb) {
          try {
            await _0x3e86d5["XYUgq"](_0x1517eb, _0x3e86d5["FFQqB"]);
          } catch (_0x3b7320) {}
        } finally {
          try {
            fs["unlinkSync"](_0x53dc93);
          } catch (_0x1fdd5a) {}
          try {
            fs["unlinkSync"](_0xaebc7a);
          } catch (_0x120212) {}
        }
      });
    } catch (_0x411300) {
      await _0x3e86d5["XYUgq"](_0x1517eb, _0x3e86d5["jEOKr"]);
    }
  };
module["exports"] = {
  'applyEffect': applyEffect,
  'EFFECTS_MENU': EFFECTS_MENU,
  'FILTERS': FILTERS
};
