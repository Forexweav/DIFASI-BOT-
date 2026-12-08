'use strict';

const {
    parsePhoneNumber
  } = require("awesome-phonenumber"),
  {
    resolveTarget
  } = require("../lib/resolveTarget"),
  getFlag = _0x55f734 => {
    const _0x5b9b90 = {
      'EYAMr': function (_0x48b573, _0x57b07e) {
        return _0x48b573 === _0x57b07e;
      },
      'MsAiP': "Unknown",
      'jJFGj': function (_0x81e8a1, _0xf07acd) {
        return _0x81e8a1 !== _0xf07acd;
      }
    };
    if (!_0x55f734 || _0x5b9b90["EYAMr"](_0x55f734, _0x5b9b90["MsAiP"]) || _0x5b9b90["jJFGj"](_0x55f734["length"], 2)) return '🌐';
    return _0x55f734["toUpperCase"]()["replace"](/./g, _0xc0132c => String["fromCodePoint"](127397 + _0xc0132c["charCodeAt"]()));
  },
  getCountryName = _0x463e6d => {
    const _0x3f4078 = {
      'TlStx': function (_0x1068c7, _0x5e05e4) {
        return _0x1068c7 === _0x5e05e4;
      },
      'KKIqC': "Unknown",
      'LqNGA': "region"
    };
    if (!_0x463e6d || _0x3f4078["TlStx"](_0x463e6d, _0x3f4078["KKIqC"])) return _0x3f4078["KKIqC"];
    try {
      return new Intl["DisplayNames"](['en'], {
        'type': _0x3f4078["LqNGA"]
      })['of'](_0x463e6d) || _0x463e6d;
    } catch (_0xf2e188) {
      return _0x463e6d;
    }
  },
  isValidNumber = _0x166277 => typeof _0x166277 === "string" && /^\d{10,15}$/["test"](_0x166277),
  extractNumberFromParticipant = _0x4cabdf => {
    const _0x101b5b = {
      'cWoAN': "@s.whatsapp.net",
      'qtxgl': function (_0x4ef954, _0x54e644) {
        return _0x4ef954(_0x54e644);
      },
      'gnHDx': function (_0x2bf6a4, _0x4ddc89) {
        return _0x2bf6a4(_0x4ddc89);
      },
      'ezPly': "@lid"
    };
    if (_0x4cabdf['id'] && _0x4cabdf['id']["endsWith"](_0x101b5b["cWoAN"])) {
      const _0x380f3c = _0x4cabdf['id']["split"]('@')[0]["split"](':')[0];
      if (_0x101b5b["qtxgl"](isValidNumber, _0x380f3c)) return _0x380f3c;
    }
    if (_0x4cabdf["participantAlt"] && _0x4cabdf["participantAlt"]["endsWith"](_0x101b5b["cWoAN"])) {
      const _0x53ed4d = _0x4cabdf["participantAlt"]["split"]('@')[0]["split"](':')[0];
      if (_0x101b5b["qtxgl"](isValidNumber, _0x53ed4d)) return _0x53ed4d;
    }
    if (_0x4cabdf["phoneNumber"]) {
      const _0x50092f = _0x101b5b["qtxgl"](String, _0x4cabdf["phoneNumber"])["replace"](/[^0-9]/g, '');
      if (_0x101b5b["gnHDx"](isValidNumber, _0x50092f)) return _0x50092f;
    }
    if (_0x4cabdf['id'] && !_0x4cabdf['id']["includes"](_0x101b5b["ezPly"])) {
      const _0x525732 = _0x4cabdf['id']["split"]('@')[0]["split"](':')[0];
      if (_0x101b5b["gnHDx"](isValidNumber, _0x525732)) return _0x525732;
    }
    return null;
  };
module["exports"] = async _0x22495c => {
  const _0x56a903 = {
      'Gpqhk': function (_0x41f223, _0x454b14) {
        return _0x41f223 === _0x454b14;
      },
      'roVLA': "none",
      'ieOla': function (_0x7ec2d0, _0x512108) {
        return _0x7ec2d0 == _0x512108;
      },
      'xgUZE': function (_0x5b60e6, _0x129be1, _0x43d807, _0x251d44, _0x1dffae, _0x227b64) {
        return _0x5b60e6(_0x129be1, _0x43d807, _0x251d44, _0x1dffae, _0x227b64);
      },
      'CKUNg': "@g.us",
      'gZbwh': function (_0x24ead0, _0x3b842a) {
        return _0x24ead0(_0x3b842a);
      },
      'TcIgS': function (_0x146b49, _0xa0d2ad) {
        return _0x146b49 + _0xa0d2ad;
      },
      'XEcHH': function (_0x191d13, _0x5e3fb4) {
        return _0x191d13 + _0x5e3fb4;
      },
      'USLpL': function (_0x58dd62, _0x109245) {
        return _0x58dd62(_0x109245);
      },
      'evdDZ': function (_0x24d1f2, _0x40944e) {
        return _0x24d1f2(_0x40944e);
      },
      'YgmJu': function (_0x470d3d, _0x4be478) {
        return _0x470d3d(_0x4be478);
      },
      'BMNQG': "\u274C Invalid phone number format.",
      'nFciH': "Unknown",
      'pltzD': "Mobile (\uD83D\uDCF1)",
      'wvGNp': "Fixed Line (\u260E\uFE0F)",
      'weWTt': function (_0x477664, _0x40522e) {
        return _0x477664 + _0x40522e;
      },
      'qFRck': function (_0x151d9a, _0x1ba074) {
        return _0x151d9a && _0x1ba074;
      },
      'nBNYh': function (_0x1debeb, _0x430bb7) {
        return _0x1debeb + _0x430bb7;
      },
      'vJbqQ': function (_0x573d61, _0x10f3bc) {
        return _0x573d61 + _0x10f3bc;
      },
      'zUTzj': function (_0x4cbc69, _0x2f34e0) {
        return _0x4cbc69 + _0x2f34e0;
      },
      'njhba': function (_0x4779c5, _0x2aeb9a) {
        return _0x4779c5 + _0x2aeb9a;
      }
    },
    {
      sock: _0x337bce,
      msg: _0x35c762,
      jid: _0xff3fcc,
      args: _0x537dd6,
      reply: _0x4f5026,
      react: _0x3222d7,
      quoted: _0x53b07a,
      prefix: _0x2d60f3,
      command: _0x48cfaf
    } = _0x22495c,
    _0x53bba5 = _0x56a903["Gpqhk"](_0x2d60f3, _0x56a903["roVLA"]) || _0x56a903["Gpqhk"](_0x2d60f3, '') || _0x56a903["ieOla"](_0x2d60f3, null) ? '' : _0x2d60f3,
    _0x229a81 = '' + _0x53bba5 + _0x48cfaf;
  let _0x1a39e6 = null,
    _0x343319 = null,
    _0x3822e6 = null,
    _0xf399d7 = null;
  const _0x427295 = await _0x56a903["xgUZE"](resolveTarget, _0x537dd6, _0x53b07a, _0x35c762, _0x337bce, _0xff3fcc);
  if (_0x427295 && _0x427295["jid"]) {
    _0x343319 = _0x427295["jid"], _0x3822e6 = _0x427295["displayJid"] || _0x427295["jid"], _0xf399d7 = _0x427295["num"];
    if (_0xff3fcc["endsWith"](_0x56a903["CKUNg"])) try {
      const _0x3aece3 = await _0x337bce["groupMetadata"](_0xff3fcc),
        _0x36c541 = _0x343319["split"]('@')[0],
        _0x537075 = (_0x3aece3["participants"] || [])["find"](_0x2762b0 => _0x2762b0['id'] === _0x343319 || _0x2762b0["lid"] && _0x2762b0["lid"]["split"]('@')[0] === _0x36c541);
      if (_0x537075) {
        const _0x2c03f9 = _0x56a903["gZbwh"](extractNumberFromParticipant, _0x537075);
        if (_0x2c03f9) _0x1a39e6 = _0x56a903["TcIgS"]('+', _0x2c03f9);
      }
    } catch (_0x4257d1) {}
    !_0x1a39e6 && _0x427295["num"] && (_0x1a39e6 = _0x56a903["XEcHH"]('+', _0x427295["num"]));
  } else _0x537dd6[0] && /^\+?[0-9]+$/["test"](_0x537dd6[0]) && (_0x1a39e6 = _0x537dd6["join"]('')["replace"](/\s+/g, ''), _0xf399d7 = _0x1a39e6["replace"](/[^0-9]/g, ''));
  if (!_0x1a39e6) return _0x56a903["USLpL"](_0x4f5026, "\uD83D\uDCDE *Phone Number Info*\n\nUsage:\n`" + _0x229a81 + " <number>`\n`" + _0x229a81 + "` (Reply to a message)\n`" + _0x229a81 + " @user (Tag someone)");
  await _0x56a903["gZbwh"](_0x3222d7, '🔍');
  const _0x21c93b = _0x56a903["evdDZ"](parsePhoneNumber, _0x1a39e6);
  if (!_0x21c93b["valid"]) return await _0x56a903["USLpL"](_0x3222d7, '❌'), _0x56a903["YgmJu"](_0x4f5026, _0x56a903["BMNQG"]);
  const _0x5f5b1e = _0x21c93b["regionCode"] || _0x56a903["nFciH"],
    _0x4b7d18 = _0x56a903["evdDZ"](getCountryName, _0x5f5b1e),
    _0x1dcf32 = _0x56a903["USLpL"](getFlag, _0x5f5b1e),
    _0x2dccc6 = _0x21c93b["number"]?.["international"] || _0x1a39e6,
    _0x4cf034 = _0x21c93b["number"]?.["national"] || _0x1a39e6;
  let _0x3ce030 = _0x56a903["nFciH"];
  if (_0x21c93b["typeIsMobile"]) _0x3ce030 = _0x56a903["pltzD"];else {
    if (_0x21c93b["typeIsFixedLine"]) _0x3ce030 = _0x56a903["wvGNp"];else {
      if (_0x21c93b["type"]) _0x3ce030 = _0x56a903["weWTt"](_0x21c93b["type"]["charAt"](0)["toUpperCase"](), _0x21c93b["type"]["slice"](1));
    }
  }
  let _0x258c00 = "\uD83D\uDCDE *NUMBER LOOKUP*\n\n";
  _0x56a903["qFRck"](_0xf399d7, _0x3822e6) && (_0x258c00 += "\uD83D\uDC64 *WhatsApp:* @" + _0xf399d7 + '\x0a');
  _0x258c00 += _0x56a903["nBNYh"](_0x56a903["vJbqQ"](_0x56a903["zUTzj"](_0x56a903["njhba"](_0x56a903["TcIgS"]("\uD83D\uDD22 *Input:* `" + _0x1a39e6 + '`\x0a', "\uD83C\uDF0D *Region:* " + _0x1dcf32 + '\x20' + _0x4b7d18 + '\x20(' + _0x5f5b1e + ')\x0a'), "\uD83D\uDCF1 *Type:* " + _0x3ce030 + '\x0a\x0a'), "*Formats:*\n"), "\u251C International: `" + _0x2dccc6 + '`\x0a'), "\u2514 National: `" + _0x4cf034 + '`'), await _0x56a903["USLpL"](_0x3222d7, '✅');
  const _0x223a8 = {
    'text': _0x258c00
  };
  if (_0x3822e6) _0x223a8["mentions"] = [_0x3822e6];
  return _0x337bce["sendMessage"](_0xff3fcc, _0x223a8, {
    'quoted': _0x35c762
  });
};
