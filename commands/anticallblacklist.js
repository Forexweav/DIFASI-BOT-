const {
    getBlacklist,
    addToBlacklist,
    removeFromBlacklist,
    clearBlacklist
  } = require("../lib/anticallhelper"),
  {
    resolveTarget
  } = require("../lib/resolveTarget");
module["exports"] = async _0x2ec6f1 => {
  const _0x4d5de3 = {
      'eKfvA': function (_0xef237e, _0x585921) {
        return _0xef237e(_0x585921);
      },
      'RISyR': "\u274C *ACCESS DENIED*",
      'FpbNJ': function (_0x81bf9a, _0x48da76) {
        return _0x81bf9a === _0x48da76;
      },
      'FpdKt': "list",
      'tWWmz': "show",
      'vQLtl': function (_0x55df5d) {
        return _0x55df5d();
      },
      'OnLvF': function (_0x381819, _0x3dfe1c) {
        return _0x381819(_0x3dfe1c);
      },
      'nAZJX': "\u26AB *BLACKLIST*\n_Empty._",
      'eiWEB': function (_0x57f083, _0x2fe8ee) {
        return _0x57f083 === _0x2fe8ee;
      },
      'EThtC': "clear",
      'rrPoW': "reset",
      'YNYTf': function (_0x4a7921, _0x3ffb37) {
        return _0x4a7921(_0x3ffb37);
      },
      'quQLx': "\u2705 Blacklist cleared.",
      'KGVNJ': "\u274C Failed.",
      'mevWG': "add",
      'jOfLA': function (_0x285252, _0xb61df4) {
        return _0x285252 === _0xb61df4;
      },
      'GvhMU': function (_0x45588e, _0x777985, _0x2d0de1, _0x3fdaa9, _0x3af464, _0x5894dc) {
        return _0x45588e(_0x777985, _0x2d0de1, _0x3fdaa9, _0x3af464, _0x5894dc);
      },
      'eVqmT': function (_0x2d454a, _0x5be2f5) {
        return _0x2d454a(_0x5be2f5);
      },
      'CGRhU': "\u274C Could not resolve target.\nReply to a message or type a number.",
      'ZMsiF': "@lid",
      'qRtuJ': function (_0x32346b, _0x2597f4) {
        return _0x32346b(_0x2597f4);
      },
      'YfJNM': function (_0x31e9df, _0x4928f0) {
        return _0x31e9df(_0x4928f0);
      },
      'UyDcB': function (_0x210595, _0x2cbb26) {
        return _0x210595 + _0x2cbb26;
      },
      'jhAWz': "remove",
      'ahYOQ': function (_0x1ca1db, _0x275665) {
        return _0x1ca1db === _0x275665;
      },
      'yXAqK': "del",
      'eqHgH': function (_0x267296, _0x197854, _0x52fb9d, _0x32a11c, _0x50f705, _0x4766a3) {
        return _0x267296(_0x197854, _0x52fb9d, _0x32a11c, _0x50f705, _0x4766a3);
      },
      'QiCKh': "\u274C Could not resolve target.",
      'WcXOK': function (_0x255e98, _0x217895) {
        return _0x255e98(_0x217895);
      },
      'GaveD': function (_0x4d7df6, _0x250784) {
        return _0x4d7df6(_0x250784);
      },
      'gxvlw': function (_0x206c79, _0x35a425) {
        return _0x206c79(_0x35a425);
      },
      'ycdry': function (_0xcab82e, _0x105b07) {
        return _0xcab82e + _0x105b07;
      },
      'oAGdT': function (_0x3b8a31, _0x2b13cd) {
        return _0x3b8a31 + _0x2b13cd;
      },
      'QquPi': function (_0x447ab7, _0x413184) {
        return _0x447ab7 + _0x413184;
      },
      'kCSlv': "\u274C *BLACKLIST*\n",
      'rVlVp': "\u2022 *.anticall blacklist add 256...*\n",
      'DqfvM': "\u2022 *.anticall blacklist remove 256...*\n",
      'AicIT': "\u2022 *.anticall blacklist list*\n",
      'uqoiB': "\u2022 *.anticall blacklist clear*"
    },
    {
      reply: _0x4c1146,
      args: _0x496090,
      isSudo: _0xa1aae5,
      sock: _0x37d187,
      msg: _0xad94c8,
      jid: _0x16c15d,
      quoted: _0x4ad7c4
    } = _0x2ec6f1;
  if (!_0xa1aae5) return _0x4d5de3["eKfvA"](_0x4c1146, _0x4d5de3["RISyR"]);
  const _0x4356f2 = (_0x496090[0] || '')["toLowerCase"]();
  if (_0x4d5de3["FpbNJ"](_0x4356f2, _0x4d5de3["FpdKt"]) || _0x4d5de3["FpbNJ"](_0x4356f2, _0x4d5de3["tWWmz"])) {
    const _0x19beee = _0x4d5de3["vQLtl"](getBlacklist);
    if (!_0x19beee["length"]) return _0x4d5de3["OnLvF"](_0x4c1146, _0x4d5de3["nAZJX"]);
    const _0x140eb6 = _0x19beee["map"]((_0x556002, _0x37623c) => _0x37623c + 1 + '.\x20' + _0x556002["display"] + (_0x556002["lid"] ? "  (lid " + _0x556002["lid"] + ')' : ''))["join"]('\x0a');
    return _0x4d5de3["eKfvA"](_0x4c1146, "\u26AB *BLACKLIST* (" + _0x19beee["length"] + ")\n\n" + _0x140eb6);
  }
  if (_0x4d5de3["eiWEB"](_0x4356f2, _0x4d5de3["EThtC"]) || _0x4d5de3["eiWEB"](_0x4356f2, _0x4d5de3["rrPoW"])) return _0x4d5de3["YNYTf"](_0x4c1146, _0x4d5de3["vQLtl"](clearBlacklist) ? _0x4d5de3["quQLx"] : _0x4d5de3["KGVNJ"]);
  if (_0x4d5de3["eiWEB"](_0x4356f2, _0x4d5de3["mevWG"]) || _0x4d5de3["jOfLA"](_0x4356f2, 'a')) {
    const _0x437621 = await _0x4d5de3["GvhMU"](resolveTarget, _0x496090["slice"](1), _0x4ad7c4, _0xad94c8, _0x37d187, _0x16c15d);
    if (!_0x437621["num"] && !_0x437621["jid"]) return _0x4d5de3["eVqmT"](_0x4c1146, _0x4d5de3["CGRhU"]);
    const _0x4fb61f = (_0x437621["jid"] || '')["endsWith"](_0x4d5de3["ZMsiF"]),
      _0x588bb2 = {
        'num': _0x437621["num"] || null,
        'lid': _0x4fb61f ? _0x437621["jid"]["split"]('@')[0]["replace"](/[^0-9]/g, '') : null,
        'display': _0x437621["num"] || (_0x437621["jid"] ? _0x437621["jid"]["split"]('@')[0] : null)
      },
      _0x185381 = _0x4d5de3["qRtuJ"](addToBlacklist, _0x588bb2);
    if (!_0x185381['ok']) return _0x4d5de3["YfJNM"](_0x4c1146, '❌\x20' + _0x185381["error"]);
    return _0x4d5de3["YfJNM"](_0x4c1146, _0x4d5de3["UyDcB"]("\u2705 Added *" + _0x588bb2["display"] + "* to blacklist.\n", "_Action for these:_ use *.anticall blacklistmode* (current: msg)."));
  }
  if (_0x4d5de3["eiWEB"](_0x4356f2, _0x4d5de3["jhAWz"]) || _0x4d5de3["FpbNJ"](_0x4356f2, 'rm') || _0x4d5de3["ahYOQ"](_0x4356f2, _0x4d5de3["yXAqK"])) {
    const _0xf2d3e9 = await _0x4d5de3["eqHgH"](resolveTarget, _0x496090["slice"](1), _0x4ad7c4, _0xad94c8, _0x37d187, _0x16c15d);
    if (!_0xf2d3e9["num"] && !_0xf2d3e9["jid"]) return _0x4d5de3["OnLvF"](_0x4c1146, _0x4d5de3["QiCKh"]);
    const _0x4acc8b = (_0xf2d3e9["jid"] || '')["endsWith"](_0x4d5de3["ZMsiF"]),
      _0x8729ae = {
        'num': _0xf2d3e9["num"] || null,
        'lid': _0x4acc8b ? _0xf2d3e9["jid"]["split"]('@')[0]["replace"](/[^0-9]/g, '') : null
      },
      _0x143f03 = _0x4d5de3["WcXOK"](removeFromBlacklist, _0x8729ae);
    if (!_0x143f03['ok']) return _0x4d5de3["GaveD"](_0x4c1146, '❌\x20' + _0x143f03["error"]);
    return _0x4d5de3["GaveD"](_0x4c1146, "\u2705 Removed from blacklist.");
  }
  return _0x4d5de3["gxvlw"](_0x4c1146, _0x4d5de3["ycdry"](_0x4d5de3["oAGdT"](_0x4d5de3["UyDcB"](_0x4d5de3["QquPi"](_0x4d5de3["kCSlv"], _0x4d5de3["rVlVp"]), _0x4d5de3["DqfvM"]), _0x4d5de3["AicIT"]), _0x4d5de3["uqoiB"]));
};
