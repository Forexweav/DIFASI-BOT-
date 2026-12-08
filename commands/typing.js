'use strict';

module["exports"] = async _0x2500eb => {
  const _0xd7c519 = {
      'BAnCa': function (_0x2d5736, _0x1cfb59) {
        return _0x2d5736 === _0x1cfb59;
      },
      'UHuIY': "none",
      'WOrWG': function (_0x35f3b9, _0x1db706) {
        return _0x35f3b9 === _0x1db706;
      },
      'RQslC': function (_0x3f961f, _0x160ce9) {
        return _0x3f961f == _0x160ce9;
      },
      'hlMHl': function (_0x22981a, _0x356e83) {
        return _0x22981a(_0x356e83);
      },
      'POqTj': function (_0x180402, _0x1bf37b) {
        return _0x180402 > _0x1bf37b;
      },
      'DmAWY': "composing",
      'KKyKl': function (_0x52d51a, _0x16e157) {
        return _0x52d51a < _0x16e157;
      },
      'EokuR': "paused",
      'Qhiul': function (_0x5496db, _0xfb6a42) {
        return _0x5496db(_0xfb6a42);
      },
      'ssPzV': "[TYPING_CMD]",
      'liNfv': function (_0x162129, _0x263771) {
        return _0x162129(_0x263771);
      }
    },
    {
      sock: _0x154527,
      jid: _0x1ed186,
      msg: _0x2a5d61,
      args: _0x55d9b5,
      reply: _0x26a4d4,
      react: _0x26b300,
      prefix: _0x3eaec9,
      command: _0x32ec41
    } = _0x2500eb,
    _0x3543f4 = _0xd7c519["BAnCa"](_0x3eaec9, _0xd7c519["UHuIY"]) || _0xd7c519["WOrWG"](_0x3eaec9, '') || _0xd7c519["RQslC"](_0x3eaec9, null) ? '' : _0x3eaec9,
    _0x110d92 = '' + _0x3543f4 + _0x32ec41,
    _0x3bc1f3 = _0x55d9b5["join"]('\x20')["trim"]();
  if (!_0x3bc1f3) return _0xd7c519["hlMHl"](_0x26a4d4, "\u2328\uFE0F *Typing Simulation*\n\nUsage: `" + _0x110d92 + " <text>`\nExample: `" + _0x110d92 + " Hello World`");
  if (_0xd7c519["POqTj"](_0x3bc1f3["length"], 40)) return _0xd7c519["hlMHl"](_0x26a4d4, "\u274C Text is too long! Maximum is 40 characters to prevent spam.");
  await _0xd7c519["hlMHl"](_0x26b300, '⌨️');
  try {
    const _0x2e9fa0 = await _0x154527["sendMessage"](_0x1ed186, {
      'text': '​'
    }, {
      'quoted': _0x2a5d61
    });
    await _0x154527["sendPresenceUpdate"](_0xd7c519["DmAWY"], _0x1ed186);
    let _0x1766bc = '';
    for (let _0x1b3f02 = 0; _0xd7c519["KKyKl"](_0x1b3f02, _0x3bc1f3["length"]); _0x1b3f02++) {
      _0x1766bc += _0x3bc1f3[_0x1b3f02], await _0x154527["sendMessage"](_0x1ed186, {
        'text': _0x1766bc,
        'edit': _0x2e9fa0["key"]
      })["catch"](() => {}), await new Promise(_0x319d63 => setTimeout(_0x319d63, 120));
    }
    await _0x154527["sendPresenceUpdate"](_0xd7c519["EokuR"], _0x1ed186), await _0xd7c519["Qhiul"](_0x26b300, '✅');
  } catch (_0x557135) {
    console["error"](_0xd7c519["ssPzV"], _0x557135["message"]), await _0x154527["sendPresenceUpdate"](_0xd7c519["EokuR"], _0x1ed186), await _0xd7c519["liNfv"](_0x26b300, '❌');
  }
};
