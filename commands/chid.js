module["exports"] = async _0x1db591 => {
  const _0x199128 = {
      'hYDkK': function (_0x5d3b36, _0x196d96) {
        return _0x5d3b36(_0x196d96);
      },
      'AnyoG': "\u274C Owner/sudo only!",
      'rmEvZ': function (_0x2a5981, _0x413797) {
        return _0x2a5981(_0x413797);
      },
      'PtHeu': "\uD83D\uDCE2 Usage: .chjid <channel_url_or_code>",
      'enZWD': "whatsapp.com/channel/",
      'yBQDp': "invite",
      'oKQyH': "N/A",
      'rbUoI': "Unknown",
      'tMNZU': "No description available",
      'MeEOP': function (_0x17b7fe, _0x3bb230) {
        return _0x17b7fe === _0x3bb230;
      },
      'EnOQo': "VERIFIED",
      'dBcmT': "\u2705 Verified",
      'saOOl': "\u274C Not Verified",
      'NJVYO': function (_0x4e24b5, _0xedc930) {
        return _0x4e24b5 + _0xedc930;
      },
      'zejgB': function (_0x466d14, _0x2b4158) {
        return _0x466d14 + _0x2b4158;
      },
      'ELYli': function (_0x552bc4, _0x839b08) {
        return _0x552bc4 + _0x839b08;
      },
      'QzQJT': function (_0xa1dd99, _0x1b101a) {
        return _0xa1dd99 + _0x1b101a;
      },
      'uSPpi': function (_0x42271f, _0x352873) {
        return _0x42271f + _0x352873;
      },
      'mogzp': "\uD83D\uDCE2 *CHANNEL INFO*\n\n"
    },
    {
      reply: _0xe6a3a7,
      args: _0x49f278,
      isSudo: _0x589ba8,
      sock: _0x9377f6
    } = _0x1db591;
  if (!_0x589ba8) return _0x199128["hYDkK"](_0xe6a3a7, _0x199128["AnyoG"]);
  const _0x4ed553 = _0x49f278[0]?.["trim"]();
  if (!_0x4ed553) return _0x199128["rmEvZ"](_0xe6a3a7, _0x199128["PtHeu"]);
  await _0x1db591["react"]('⏳');
  try {
    let _0x184884 = _0x4ed553;
    _0x4ed553["includes"](_0x199128["enZWD"]) && (_0x184884 = _0x4ed553["split"](_0x199128["enZWD"])[1]["split"](/[/?]/)[0]);
    const _0x2d0ee8 = await _0x9377f6["newsletterMetadata"](_0x199128["yBQDp"], _0x184884),
      _0x1b3971 = _0x2d0ee8?.["newsletter"] || _0x2d0ee8 || {},
      _0x58341a = _0x1b3971['id'] || _0x199128["oKQyH"],
      _0x4de738 = _0x1b3971["name"]?.["text"] || _0x1b3971["subject"]?.["text"] || _0x1b3971["name"] || _0x199128["rbUoI"],
      _0x31e84a = _0x1b3971["description"]?.["text"] || _0x1b3971["description"] || _0x199128["tMNZU"],
      _0x1fe355 = _0x1b3971["subscribers_count"] || _0x1b3971["subscriberCount"] || _0x199128["oKQyH"],
      _0x5ddf89 = _0x199128["MeEOP"](_0x1b3971["verification"], _0x199128["EnOQo"]) ? _0x199128["dBcmT"] : _0x199128["saOOl"],
      _0x36a429 = _0x1b3971["state"]?.["type"] || _0x1b3971["state"] || _0x199128["rbUoI"];
    await _0x1db591["react"]('✅'), await _0x199128["hYDkK"](_0xe6a3a7, _0x199128["NJVYO"](_0x199128["zejgB"](_0x199128["ELYli"](_0x199128["QzQJT"](_0x199128["NJVYO"](_0x199128["uSPpi"](_0x199128["mogzp"], "\uD83D\uDCDB *Name:* " + _0x4de738 + '\x0a'), "\uD83C\uDD94 *JID:* " + _0x58341a + '\x0a'), "\uD83D\uDC65 *Subscribers:* " + _0x1fe355 + '\x0a'), "\uD83D\uDD30 *Status:* " + _0x5ddf89 + '\x0a'), "\uD83D\uDCCC *State:* " + _0x36a429 + '\x0a\x0a'), "\uD83D\uDCDD *Description:*\n" + _0x31e84a));
  } catch (_0x1c6a82) {
    console["error"](_0x1c6a82), await _0x1db591["react"]('❌'), await _0x199128["rmEvZ"](_0xe6a3a7, "\u274C Failed: " + (_0x1c6a82["message"] || _0x1c6a82));
  }
};
