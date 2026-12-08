const {
    fetchJSON,
    downloadVideo,
    sendVideo
  } = require("../lib/videoHelper"),
  {
    isSenderAdmin
  } = require("../lib/utils");
module["exports"] = async _0xc941c7 => {
  const _0x397920 = {
      'SmrwC': function (_0x134e05, _0x4af9e1) {
        return _0x134e05 + _0x4af9e1;
      },
      'wnXbj': function (_0x56e213, _0x228c3a) {
        return _0x56e213 && _0x228c3a;
      },
      'tMoBb': function (_0x487f46, _0x525153, _0x5174b1, _0x33a88a) {
        return _0x487f46(_0x525153, _0x5174b1, _0x33a88a);
      },
      'XLYNg': function (_0x50ea18, _0x24e2e4) {
        return _0x50ea18(_0x24e2e4);
      },
      'etcBA': "\u274C Only admins/sudo can use video commands in groups.",
      'NwEnN': "/dl/hentaivid",
      'QHSbr': function (_0x29d107, _0x48e105) {
        return _0x29d107 === _0x48e105;
      },
      'FRgTE': function (_0x12efbb, _0x4d69f4) {
        return _0x12efbb(_0x4d69f4);
      },
      'mkKIl': "\uD83D\uDD1E No Chitinkai videos found.",
      'MvQlN': function (_0x4e656a, _0x1ce4e1) {
        return _0x4e656a > _0x1ce4e1;
      },
      'bjepe': "...",
      'NODQz': function (_0x46ebe1, _0x498656) {
        return _0x46ebe1(_0x498656);
      },
      'ozvjd': function (_0x3690e2, _0x1616b4) {
        return _0x3690e2(_0x1616b4);
      },
      'ikLbf': function (_0xbb7530, _0x400250) {
        return _0xbb7530(_0x400250);
      }
    },
    {
      args: _0x2636be,
      reply: _0x5b93b6,
      react: _0x4104e3,
      prefix: _0x3776d3,
      fromGroup: _0x1a79d3,
      isOwner: _0x3797ef,
      isSudo: _0x20bec1,
      sock: _0x10cbc8,
      jid: _0x301aca,
      sender: _0x2773e0
    } = _0xc941c7;
  if (_0x397920["wnXbj"](_0x1a79d3, !_0x3797ef) && !_0x20bec1) {
    const _0x4bcf1c = await _0x397920["tMoBb"](isSenderAdmin, _0x10cbc8, _0x301aca, _0x2773e0)["catch"](() => ![]);
    if (!_0x4bcf1c) return _0x397920["XLYNg"](_0x5b93b6, _0x397920["etcBA"]);
  }
  await _0x397920["XLYNg"](_0x4104e3, '🔍');
  try {
    const _0x4a51a9 = await _0x397920["XLYNg"](fetchJSON, _0x397920["NwEnN"]);
    if (!Array["isArray"](_0x4a51a9) || _0x397920["QHSbr"](_0x4a51a9["length"], 0)) return _0x397920["FRgTE"](_0x5b93b6, _0x397920["mkKIl"]);
    let _0x3bf94f = "\uD83D\uDD1E *Hentai Videos*\n\n";
    _0x4a51a9["slice"](0, 5)["forEach"]((_0x1c6387, _0x206664) => {
      _0x3bf94f += _0x397920["SmrwC"](_0x206664, 1) + ". *" + _0x1c6387["title"] + "*\n\uD83D\uDCC1 " + _0x1c6387["category"] + " | \uD83D\uDC41 " + _0x1c6387["views_count"] + " views\n\uD83D\uDD17 " + _0x1c6387["link"] + '\x0a\x0a';
    }), _0x3bf94f += "\uD83D\uDCE5 Use " + _0x3776d3 + "hentaidl <index> to download.\n> _Powered by \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_";
    if (_0x397920["MvQlN"](_0x3bf94f["length"], 3500)) _0x3bf94f = _0x397920["SmrwC"](_0x3bf94f["substring"](0, 3400), _0x397920["bjepe"]);
    await _0x397920["XLYNg"](_0x5b93b6, _0x3bf94f), await _0x397920["NODQz"](_0x4104e3, '✅');
  } catch (_0x255406) {
    await _0x397920["ozvjd"](_0x4104e3, '❌'), await _0x397920["ikLbf"](_0x5b93b6, '❌\x20' + _0x255406["message"]);
  }
};
