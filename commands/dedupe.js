module["exports"] = async _0x429aa1 => {
  const _0x5cc298 = {
      'DcGtx': function (_0x160ef3, _0x2e0b52) {
        return _0x160ef3(_0x2e0b52);
      },
      'bBmLn': "\u274C Only owner/sudo can use this command!",
      'CAEPp': function (_0x3401aa, _0x308c0a) {
        return _0x3401aa(_0x308c0a);
      },
      'HkeXX': function (_0x1db1a4, _0x390fdd) {
        return _0x1db1a4 + _0x390fdd;
      },
      'tUTuf': "utf8",
      'AZLUk': function (_0x217bba, _0x45a7a9) {
        return _0x217bba > _0x45a7a9;
      },
      'lAkdU': "content.json",
      'mEbKj': "application/json",
      'jitnj': "\uD83D\uDCC4 *Message JSON* ",
      'Litsd': function (_0x19baee, _0x84c7d) {
        return _0x19baee(_0x84c7d);
      },
      'VSXEe': "```json\n",
      'lUMKZ': "\n```",
      'QBzok': "dedupe error:",
      'gXEtk': function (_0x4bfc16, _0xb83cdc) {
        return _0x4bfc16(_0xb83cdc);
      },
      'LCpRy': "\u274C Failed to stringify the message object. Maybe it contains non\u2011JSON data."
    },
    {
      sock: _0x45c693,
      msg: _0x328819,
      jid: _0x58b3bd,
      quoted: _0x48db06,
      isSudo: _0x2d8efd,
      reply: _0x3a61cb,
      prefix: _0x4b8d5a
    } = _0x429aa1;
  if (!_0x2d8efd) return _0x5cc298["DcGtx"](_0x3a61cb, _0x5cc298["bBmLn"]);
  if (!_0x48db06?.["message"]) return _0x5cc298["CAEPp"](_0x3a61cb, _0x5cc298["HkeXX"]("\uD83D\uDCCC *Usage:* Reply to a message with `" + _0x4b8d5a + "dedupe`\n", "_To Dump the full JSON structure of that message._"));
  try {
    const _0x28ac40 = _0x48db06["message"],
      _0x23363a = JSON["stringify"](_0x28ac40, null, 2),
      _0x8c8e6c = Buffer["byteLength"](_0x23363a, _0x5cc298["tUTuf"]);
    if (_0x5cc298["AZLUk"](_0x8c8e6c, 3000)) {
      const _0x2a3649 = Buffer["from"](_0x23363a, _0x5cc298["tUTuf"]);
      await _0x45c693["sendMessage"](_0x58b3bd, {
        'document': _0x2a3649,
        'fileName': _0x5cc298["lAkdU"],
        'mimetype': _0x5cc298["mEbKj"],
        'caption': _0x5cc298["jitnj"]
      }, {
        'quoted': _0x328819
      });
    } else await _0x5cc298["Litsd"](_0x3a61cb, _0x5cc298["HkeXX"](_0x5cc298["HkeXX"](_0x5cc298["VSXEe"], _0x23363a), _0x5cc298["lUMKZ"]));
  } catch (_0x18a5d4) {
    console["error"](_0x5cc298["QBzok"], _0x18a5d4), await _0x5cc298["gXEtk"](_0x3a61cb, _0x5cc298["LCpRy"]);
  }
};
