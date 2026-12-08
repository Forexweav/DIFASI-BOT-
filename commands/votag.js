'use strict';

const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  downloadVO = async (_0x52664d, _0x19a8de) => {
    const _0x52c22c = {
        'kbMSy': function (_0x51d413, _0x4b3fb5, _0x2e96ab) {
          return _0x51d413(_0x4b3fb5, _0x2e96ab);
        }
      },
      _0x152088 = await _0x52c22c["kbMSy"](downloadContentFromMessage, _0x52664d, _0x19a8de);
    let _0x13aa8e = Buffer["from"]([]);
    for await (const _0x18ded1 of _0x152088) _0x13aa8e = Buffer["concat"]([_0x13aa8e, _0x18ded1]);
    return _0x13aa8e;
  };
module["exports"] = async _0x3beb21 => {
  const _0x1cfef9 = {
      'kqnYC': function (_0x31a233, _0x16e5c6) {
        return _0x31a233 === _0x16e5c6;
      },
      'vFGvL': "none",
      'czXOO': function (_0x53e40f, _0x1b1dce) {
        return _0x53e40f === _0x1b1dce;
      },
      'BZTeW': function (_0x35f4ce, _0x4f4ebc) {
        return _0x35f4ce == _0x4f4ebc;
      },
      'Qmjzg': function (_0xed4ce6, _0x466f29) {
        return _0xed4ce6 && _0x466f29;
      },
      'qJyiu': function (_0x2108c7, _0x3faafd) {
        return _0x2108c7(_0x3faafd);
      },
      'xKDdl': "\u274C Only Owner or Sudo can use this command!",
      'cCima': function (_0x15eec6, _0x13a479) {
        return _0x15eec6(_0x13a479);
      },
      'QxLJP': function (_0x5d461a, _0x16c4ad) {
        return _0x5d461a + _0x16c4ad;
      },
      'aBSgy': function (_0x5a25c7, _0x1f5936) {
        return _0x5a25c7 + _0x1f5936;
      },
      'pcIKn': "@g.us",
      'yCCVE': "\u274C Must be used in a group or provide a valid group JID.",
      'VIyQT': "\u274C Please reply to an image, video, or audio/voice note.",
      'VSHnL': function (_0x3b909f, _0xcbde21) {
        return _0x3b909f(_0xcbde21);
      },
      'jyWhu': "votagadmin",
      'WxSSS': function (_0x545ecc, _0x4657e3) {
        return _0x545ecc === _0x4657e3;
      },
      'Rdqfl': "votagnotadmin",
      'XVONE': function (_0x4c7615, _0x43e5cd) {
        return _0x4c7615(_0x43e5cd);
      },
      'EnNDn': "\u274C No matching participants found.",
      'cVMvp': function (_0xfa96b9, _0x43db32, _0x29bc67) {
        return _0xfa96b9(_0x43db32, _0x29bc67);
      },
      'vyYTP': "image",
      'ZzVpe': function (_0x22b6ff, _0x903e34, _0xa2ffb4) {
        return _0x22b6ff(_0x903e34, _0xa2ffb4);
      },
      'DUwaf': "video",
      'lSHzo': "audio",
      'sAEyp': "audio/ogg; codecs=opus",
      'XxhTA': function (_0x44af19, _0x201e5a) {
        return _0x44af19(_0x201e5a);
      },
      'cQomB': "\u274C Could not extract media.",
      'GqNUo': function (_0x1ad590, _0x2bb90e, _0x2b515c) {
        return _0x1ad590(_0x2bb90e, _0x2b515c);
      },
      'CzVzl': "all members",
      'QNVzc': function (_0x3f5f94, _0x1a9ea9) {
        return _0x3f5f94 === _0x1a9ea9;
      },
      'XYTnc': "admins",
      'ZbuxU': function (_0x159147, _0x46a584) {
        return _0x159147 === _0x46a584;
      },
      'OPiGp': "non-admins",
      'DpCnk': function (_0x34b6b5, _0x191789) {
        return _0x34b6b5(_0x191789);
      },
      'KeReQ': function (_0x16222c, _0x1fce03) {
        return _0x16222c(_0x1fce03);
      }
    },
    {
      sock: _0x135903,
      msg: _0x344a50,
      jid: _0x4800d3,
      args: _0x553472,
      quoted: _0x3324f8,
      reply: _0x36345f,
      react: _0x278329,
      command: _0xaa4aee,
      isSudo: _0x26a029,
      isOwner: _0x39ac08,
      prefix: _0xab2181,
      fromGroup: _0x117c9e
    } = _0x3beb21,
    _0x373830 = _0x1cfef9["kqnYC"](_0xab2181, _0x1cfef9["vFGvL"]) || _0x1cfef9["czXOO"](_0xab2181, '') || _0x1cfef9["BZTeW"](_0xab2181, null) ? '' : _0xab2181,
    _0x315941 = '' + _0x373830 + _0xaa4aee;
  if (_0x1cfef9["Qmjzg"](!_0x26a029, !_0x39ac08)) return _0x1cfef9["qJyiu"](_0x36345f, _0x1cfef9["xKDdl"]);
  if (!_0x3324f8 || !_0x3324f8["message"]) return _0x1cfef9["cCima"](_0x36345f, _0x1cfef9["QxLJP"](_0x1cfef9["QxLJP"](_0x1cfef9["aBSgy"](_0x1cfef9["QxLJP"]("\uD83C\uDFAC *" + _0xaa4aee["toUpperCase"]() + "*\n\n", "Reply to an image, video, or audio with `" + _0x315941 + "` to send it as view-once with hidden tags.\n\n"), "*Usage:*\n"), '`' + _0x315941 + "` \u2014 current group\n"), '`' + _0x315941 + " 120363xxx@g.us [caption]` \u2014 another group"));
  let _0x25bdce = _0x4800d3,
    _0x277ff8 = [..._0x553472];
  _0x553472[0] && /@g\.us$/["test"](_0x553472[0]) && (_0x25bdce = _0x553472[0], _0x277ff8 = _0x553472["slice"](1));
  if (!_0x25bdce["endsWith"](_0x1cfef9["pcIKn"])) return _0x1cfef9["qJyiu"](_0x36345f, _0x1cfef9["yCCVE"]);
  const _0x372884 = _0x277ff8["join"]('\x20')["trim"](),
    _0x520b90 = _0x3324f8["message"],
    _0x2f7f92 = _0x520b90?.["viewOnceMessage"]?.["message"] || _0x520b90?.["viewOnceMessageV2"]?.["message"] || _0x520b90?.["viewOnceMessageV2Extension"]?.["message"] || _0x520b90?.["ephemeralMessage"]?.["message"] || _0x520b90,
    _0x3ca0cb = _0x2f7f92?.["imageMessage"],
    _0x3ad72c = _0x2f7f92?.["videoMessage"],
    _0x4c794e = _0x2f7f92?.["audioMessage"];
  if (_0x1cfef9["Qmjzg"](!_0x3ca0cb, !_0x3ad72c) && !_0x4c794e) return await _0x1cfef9["qJyiu"](_0x278329, '❌'), _0x1cfef9["cCima"](_0x36345f, _0x1cfef9["VIyQT"]);
  await _0x1cfef9["VSHnL"](_0x278329, '⏳');
  try {
    const _0x378491 = await _0x135903["groupMetadata"](_0x25bdce);
    let _0x317a6d = _0x378491["participants"] || [];
    if (_0x1cfef9["czXOO"](_0xaa4aee, _0x1cfef9["jyWhu"])) _0x317a6d = _0x317a6d["filter"](_0xf3aa30 => _0xf3aa30["admin"] === "admin" || _0xf3aa30["admin"] === "superadmin");else {
      if (_0x1cfef9["WxSSS"](_0xaa4aee, _0x1cfef9["Rdqfl"])) _0x317a6d = _0x317a6d["filter"](_0x3af226 => !_0x3af226["admin"]);
    }
    const _0x386d6f = _0x135903["user"]?.["lid"] || '',
      _0x5d6b34 = _0x135903["user"]?.['id'] || '',
      _0x33b6f9 = [_0x386d6f["split"]('@')[0], _0x5d6b34["split"]('@')[0]]["filter"](Boolean);
    _0x317a6d = _0x317a6d["filter"](_0x351873 => {
      const _0x53c8ec = _0x351873['id']["split"]('@')[0]["split"](':')[0];
      return !_0x33b6f9["includes"](_0x53c8ec);
    });
    if (!_0x317a6d["length"]) return await _0x1cfef9["qJyiu"](_0x278329, '❌'), _0x1cfef9["XVONE"](_0x36345f, _0x1cfef9["EnNDn"]);
    const _0x116603 = _0x317a6d["map"](_0x3d8409 => _0x3d8409['id']);
    let _0x662a7e = ![];
    if (_0x3ca0cb) {
      const _0x32a7e5 = await _0x1cfef9["cVMvp"](downloadVO, _0x3ca0cb, _0x1cfef9["vyYTP"]);
      await _0x135903["sendMessage"](_0x25bdce, {
        'image': _0x32a7e5,
        'caption': _0x372884 || _0x3ca0cb["caption"] || '',
        'viewOnce': !![],
        'mentions': _0x116603
      }, {
        'quoted': _0x1cfef9["czXOO"](_0x25bdce, _0x4800d3) ? _0x344a50 : undefined
      }), _0x662a7e = !![];
    } else {
      if (_0x3ad72c) {
        const _0x36f1bf = await _0x1cfef9["ZzVpe"](downloadVO, _0x3ad72c, _0x1cfef9["DUwaf"]);
        await _0x135903["sendMessage"](_0x25bdce, {
          'video': _0x36f1bf,
          'caption': _0x372884 || _0x3ad72c["caption"] || '',
          'viewOnce': !![],
          'mentions': _0x116603
        }, {
          'quoted': _0x1cfef9["WxSSS"](_0x25bdce, _0x4800d3) ? _0x344a50 : undefined
        }), _0x662a7e = !![];
      } else {
        if (_0x4c794e) {
          const _0x44185c = await _0x1cfef9["ZzVpe"](downloadVO, _0x4c794e, _0x1cfef9["lSHzo"]);
          await _0x135903["sendMessage"](_0x25bdce, {
            'audio': _0x44185c,
            'mimetype': _0x4c794e["mimetype"] || _0x1cfef9["sAEyp"],
            'ptt': _0x4c794e["ptt"] || ![],
            'viewOnce': !![],
            'mentions': _0x116603
          }, {
            'quoted': _0x1cfef9["czXOO"](_0x25bdce, _0x4800d3) ? _0x344a50 : undefined
          }), _0x662a7e = !![];
        }
      }
    }
    if (!_0x662a7e) return await _0x1cfef9["VSHnL"](_0x278329, '❌'), _0x1cfef9["XxhTA"](_0x36345f, _0x1cfef9["cQomB"]);
    await _0x1cfef9["XVONE"](_0x278329, '✅'), _0x1cfef9["GqNUo"](setTimeout, () => {
      _0x135903["sendMessage"](_0x4800d3, {
        'react': {
          'text': '',
          'key': _0x344a50["key"]
        }
      })["catch"](() => {});
    }, 3000);
    let _0x3771a7 = _0x1cfef9["CzVzl"];
    if (_0x1cfef9["QNVzc"](_0xaa4aee, _0x1cfef9["jyWhu"])) _0x3771a7 = _0x1cfef9["XYTnc"];else {
      if (_0x1cfef9["ZbuxU"](_0xaa4aee, _0x1cfef9["Rdqfl"])) _0x3771a7 = _0x1cfef9["OPiGp"];
    }
    return _0x1cfef9["DpCnk"](_0x36345f, "\u2705 View-once sent to *" + _0x317a6d["length"] + '*\x20' + _0x3771a7 + " (silent mention).");
  } catch (_0x2285ef) {
    return console["error"]('[' + _0xaa4aee["toUpperCase"]() + ']', _0x2285ef["message"]), await _0x1cfef9["VSHnL"](_0x278329, '❌'), _0x1cfef9["KeReQ"](_0x36345f, "\u274C Failed: " + _0x2285ef["message"]);
  }
};
