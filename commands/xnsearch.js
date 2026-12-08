const {
    fetchJSON
  } = require("../lib/videoHelper"),
  {
    isSenderAdmin
  } = require("../lib/utils");
module["exports"] = async _0x5333f1 => {
  const _0x3590f9 = {
      'WgJDm': function (_0x41d2d8, _0x413419) {
        return _0x41d2d8 + _0x413419;
      },
      'eLUjR': function (_0x289a71, _0x2930d9) {
        return _0x289a71 && _0x2930d9;
      },
      'wzJxx': function (_0x2736cf, _0x1fe86f, _0x1e2f70, _0x399d2c) {
        return _0x2736cf(_0x1fe86f, _0x1e2f70, _0x399d2c);
      },
      'nNvgJ': function (_0x272809, _0x383e90) {
        return _0x272809(_0x383e90);
      },
      'cQHkK': "\u274C Only admins/sudo can use video commands in groups.",
      'HZMvC': function (_0x5690b5, _0x39673f, _0x20fd3a) {
        return _0x5690b5(_0x39673f, _0x20fd3a);
      },
      'ppRNF': "/search/xnxx",
      'zSNcc': function (_0x558fc5, _0x46c872) {
        return _0x558fc5 === _0x46c872;
      },
      'uGWMQ': function (_0x3f3333, _0x1f139a) {
        return _0x3f3333(_0x1f139a);
      },
      'zqPlS': "\uD83C\uDFAC No Xnxx videos found.",
      'bXdHR': function (_0x4b7f00, _0x3b305a) {
        return _0x4b7f00 > _0x3b305a;
      },
      'vLCMM': function (_0x3587da, _0x431619) {
        return _0x3587da + _0x431619;
      },
      'CHcLu': "...",
      'wuKdl': function (_0x2a756c, _0x9f380f) {
        return _0x2a756c(_0x9f380f);
      },
      'FOmgB': function (_0x33d93b, _0x5831a9) {
        return _0x33d93b(_0x5831a9);
      },
      'YBfNt': function (_0x4e496f, _0x303e52) {
        return _0x4e496f(_0x303e52);
      }
    },
    {
      args: _0x2a415c,
      reply: _0x18c8cf,
      react: _0x1ccf77,
      prefix: _0x2c6069,
      fromGroup: _0x549577,
      isOwner: _0x451d70,
      isSudo: _0x5ec23a,
      sock: _0x419fa2,
      jid: _0x2ed71f,
      sender: _0x5a5328
    } = _0x5333f1;
  if (_0x3590f9["eLUjR"](_0x549577, !_0x451d70) && !_0x5ec23a) {
    const _0x14ceca = await _0x3590f9["wzJxx"](isSenderAdmin, _0x419fa2, _0x2ed71f, _0x5a5328)["catch"](() => ![]);
    if (!_0x14ceca) return _0x3590f9["nNvgJ"](_0x18c8cf, _0x3590f9["cQHkK"]);
  }
  const _0x332996 = _0x2a415c["join"]('\x20')["trim"]();
  if (!_0x332996) return _0x3590f9["nNvgJ"](_0x18c8cf, "\uD83C\uDFAC Usage: " + _0x2c6069 + "xnsearch <query>\nExample: " + _0x2c6069 + "xnsearch porn");
  await _0x3590f9["nNvgJ"](_0x1ccf77, '🔍');
  try {
    const _0x20e350 = await _0x3590f9["HZMvC"](fetchJSON, _0x3590f9["ppRNF"], _0x332996);
    if (!Array["isArray"](_0x20e350) || _0x3590f9["zSNcc"](_0x20e350["length"], 0)) return _0x3590f9["uGWMQ"](_0x18c8cf, _0x3590f9["zqPlS"]);
    let _0x731abc = "\uD83D\uDD1E *Xnxx Search Results*\n\n";
    _0x20e350["slice"](0, 5)["forEach"]((_0xbac8, _0x1d68a1) => {
      _0x731abc += _0x3590f9["WgJDm"](_0x1d68a1, 1) + ". *" + _0xbac8["title"] + "*\n\uD83D\uDD17 " + _0xbac8["link"] + '\x0a\x0a';
    }), _0x731abc += "\uD83D\uDCE5 Use " + _0x2c6069 + "xxdl <url> to download.\n> _Powered by \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_";
    if (_0x3590f9["bXdHR"](_0x731abc["length"], 3500)) _0x731abc = _0x3590f9["vLCMM"](_0x731abc["substring"](0, 3400), _0x3590f9["CHcLu"]);
    await _0x3590f9["wuKdl"](_0x18c8cf, _0x731abc), await _0x3590f9["FOmgB"](_0x1ccf77, '✅');
  } catch (_0x36820d) {
    await _0x3590f9["wuKdl"](_0x1ccf77, '❌'), await _0x3590f9["YBfNt"](_0x18c8cf, '❌\x20' + _0x36820d["message"]);
  }
};
