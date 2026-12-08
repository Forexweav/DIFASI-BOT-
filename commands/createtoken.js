module["exports"] = async _0xd69fc0 => {
  const _0x54c24e = {
      'zPYxo': function (_0x4c78d7, _0x52def4) {
        return _0x4c78d7(_0x52def4);
      },
      'qdmHF': "\u274C Command Restricted To Master bot only.",
      'iPWnd': "\u274C Command Restricted To Master owner only.",
      'QoJtf': "\u274C For Privacy This command can only be used in Dms",
      'bAhPz': function (_0xf99d22, _0x2e468a) {
        return _0xf99d22(_0x2e468a);
      },
      'qSyuR': "../functions/tokenStore",
      'BtoHU': "\u274C Bot ID must be 3\u201315 characters, letters and numbers only.",
      'YxIYD': function (_0x4afa40, _0x63cb4d) {
        return _0x4afa40 === _0x63cb4d;
      },
      'LnRpu': "BOTID_EXISTS",
      'XNEbA': function (_0x3983cd, _0x25e38e) {
        return _0x3983cd(_0x25e38e);
      },
      'vFROa': "INVALID_BOTID",
      'sNZJm': function (_0x28a0d9, _0x2b1e34) {
        return _0x28a0d9(_0x2b1e34);
      },
      'paqIO': "\u274C Invalid bot ID. Use 3\u201315 letters/numbers.",
      'NhJFo': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'QfHcN': function (_0x5acc24, _0x3f1363) {
        return _0x5acc24 + _0x3f1363;
      },
      'wgsWQ': function (_0x4f179c, _0x51b6ad) {
        return _0x4f179c + _0x51b6ad;
      },
      'fgkgj': "\uD83D\uDCCB Copy Token",
      'EsNHt': "\uD83C\uDF10 Open Dashboard"
    },
    {
      sock: _0x727138,
      msg: _0x1346cc,
      jid: _0x7a16da,
      args: _0x34b553,
      reply: _0x5a2763,
      isMaster: _0x397951,
      isOwner: _0x12687f,
      fromGroup: _0x22b479,
      config: _0x3e2046,
      botName: _0x3c980f
    } = _0xd69fc0;
  if (!_0x397951) return _0x54c24e["zPYxo"](_0x5a2763, _0x54c24e["qdmHF"]);
  if (!_0x12687f) return _0x54c24e["zPYxo"](_0x5a2763, _0x54c24e["iPWnd"]);
  if (_0x22b479) return _0x54c24e["zPYxo"](_0x5a2763, _0x54c24e["QoJtf"]);
  const _0x5151a8 = _0x54c24e["bAhPz"](require, _0x54c24e["qSyuR"]),
    _0x12a681 = _0x34b553[0]?.["trim"]() || null;
  if (_0x12a681 && !/^[A-Za-z0-9]{3,15}$/["test"](_0x12a681)) return _0x54c24e["zPYxo"](_0x5a2763, _0x54c24e["BtoHU"]);
  const _0x28bc1c = _0x5151a8["createTicketToken"](_0x12a681);
  if (_0x54c24e["YxIYD"](_0x28bc1c["error"], _0x54c24e["LnRpu"])) return _0x54c24e["XNEbA"](_0x5a2763, "\u274C Bot ID `" + _0x12a681 + "` already exists. Choose another or omit.");
  if (_0x54c24e["YxIYD"](_0x28bc1c["error"], _0x54c24e["vFROa"])) return _0x54c24e["sNZJm"](_0x5a2763, _0x54c24e["paqIO"]);
  const {
      token: _0x4904c2,
      botId: _0x287a1c
    } = _0x28bc1c,
    _0x5d77fd = _0x5151a8["getPublicUrl"](),
    _0x38ca1c = _0x3c980f || _0x3e2046 && _0x3e2046["botName"] || _0x54c24e["NhJFo"],
    _0x1eafde = _0x54c24e["QfHcN"](_0x54c24e["QfHcN"](_0x54c24e["wgsWQ"](_0x54c24e["wgsWQ"](_0x54c24e["QfHcN"]("\uD83C\uDFAB *Pairing Ticket*\n\n", "\uD83D\uDD11 *Token:*\n" + _0x4904c2 + '\x0a\x0a'), "\uD83E\uDD16 *Bot ID:* " + _0x287a1c + '\x0a'), "\uD83D\uDCE1 *Status:* LOGGEDOUT \u2014 Ready to pair\n"), "\uD83C\uDF10 *Dashboard:*\n" + _0x5d77fd + '\x0a\x0a'), "_Give this token privately. Recipient can pair any time._"),
    _0x4cca48 = [{
      'text': _0x54c24e["fgkgj"],
      'copy': _0x4904c2
    }, {
      'text': _0x54c24e["EsNHt"],
      'url': _0x5d77fd,
      'useWebview': ![]
    }];
  await _0x727138["sendMessage"](_0x7a16da, {
    'text': _0x1eafde,
    'footer': "Dashboard: " + _0x5d77fd,
    'nativeFlow': _0x4cca48
  }, {
    'quoted': _0x1346cc
  });
};
