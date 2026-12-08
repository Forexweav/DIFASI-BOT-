module["exports"] = async _0x3cdb12 => {
  const _0x1e295c = {
      'GUros': function (_0x314f99, _0xf065ba) {
        return _0x314f99 === _0xf065ba;
      },
      'JGVNT': "LIVE",
      'zbYOj': function (_0x158376, _0x3dafc9) {
        return _0x158376 + _0x3dafc9;
      },
      'zTriK': function (_0x64d45c, _0x48e862) {
        return _0x64d45c(_0x48e862);
      },
      'OrDHz': "\u274C Command Restricted To Master bot only.",
      'fLlRc': "\u274C Command Restricted To Master owner only.",
      'wYWnJ': "../functions/tokenStore",
      'poqfv': function (_0x523d51, _0x5712c8) {
        return _0x523d51(_0x5712c8);
      },
      'huUqb': function (_0x56a6e3, _0x2ea811) {
        return _0x56a6e3 + _0x2ea811;
      },
      'Nlalw': "\uD83D\uDD11 *Tokens on this panel*\n\n",
      'KnlHv': "_No tokens registered yet._\n\n",
      'LOivc': "Create bots with `.connect <phone>` and tokens will appear here.",
      'LNuxZ': function (_0x52f6c0, _0x4989f9) {
        return _0x52f6c0(_0x4989f9);
      },
      'Elfkn': function (_0x2607b1, _0x18ab2b) {
        return _0x2607b1 + _0x18ab2b;
      }
    },
    {
      reply: _0x54fda8,
      isMaster: _0x9d93ae,
      isOwner: _0x3289cb
    } = _0x3cdb12;
  if (!_0x9d93ae) return _0x1e295c["zTriK"](_0x54fda8, _0x1e295c["OrDHz"]);
  if (!_0x3289cb) return _0x1e295c["zTriK"](_0x54fda8, _0x1e295c["fLlRc"]);
  const _0x549dd9 = _0x1e295c["zTriK"](require, _0x1e295c["wYWnJ"]),
    _0x1c8a71 = _0x549dd9["listTokens"]();
  if (!_0x1c8a71["length"]) return _0x1e295c["poqfv"](_0x54fda8, _0x1e295c["huUqb"](_0x1e295c["zbYOj"](_0x1e295c["Nlalw"], _0x1e295c["KnlHv"]), _0x1e295c["LOivc"]));
  const _0x3e50a9 = _0x1c8a71["map"]((_0xeb4a10, _0x4df9a0) => {
    const _0x487fcd = _0x1e295c["GUros"](_0xeb4a10["status"], _0x1e295c["JGVNT"]) ? '🟢' : '🔴',
      _0x29b97d = _0xeb4a10["phone"] ? '+' + _0xeb4a10["phone"] : '—';
    return _0x1e295c["zbYOj"](_0x4df9a0, 1) + '.\x20' + _0x487fcd + '\x20`' + _0xeb4a10["masked"] + "`\n    \uD83E\uDD16 " + _0xeb4a10["botId"] + "  \u2022  " + _0x29b97d;
  });
  return _0x1e295c["LNuxZ"](_0x54fda8, _0x1e295c["zbYOj"](_0x1e295c["Elfkn"]("\uD83D\uDD11 *Tokens on this panel* (" + _0x1c8a71["length"] + ")\n\n", _0x3e50a9["join"]('\x0a')), "\n\n_Use_ `.deltoken <masked>` _to remove one._"));
};
