module["exports"] = function (_0x3a9d0b) {
  const _0x211ed2 = {
      'Zgfiy': "\uD83D\uDCC2 Select Category"
    },
    {
      botName: _0x2bd1b5,
      p: _0x1e8efe,
      time: _0x57b774,
      uptime: _0x19edce,
      categories: _0x22ae07,
      mentions: _0xec7cd,
      developer: _0x4f4b04
    } = _0x3a9d0b,
    _0x1dddf3 = _0x22ae07["slice"](0, 10)["map"](_0x2b42cf => ({
      'title': _0x2b42cf["name"],
      'rows': _0x2b42cf["commands"]["slice"](0, 50)["map"](_0x162430 => ({
        'header': '',
        'title': '' + _0x1e8efe + _0x162430,
        'description': '',
        'id': "menu_" + _0x162430
      }))
    }));
  return {
    'text': "\uD83E\uDD16 *" + _0x2bd1b5 + "* \u2014 Command List\n\uD83E\uDD64 Dev: " + _0x4f4b04,
    'footer': "\uD83D\uDD50 " + _0x57b774 + "  \u23F1\uFE0F " + _0x19edce,
    'buttonText': _0x211ed2["Zgfiy"],
    'sections': _0x1dddf3,
    'mentions': _0xec7cd
  };
};
