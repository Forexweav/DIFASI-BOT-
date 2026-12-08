module["exports"] = async _0x1e0a08 => {
  const _0x27381f = {
      'qmviI': function (_0x28101f, _0x22bfa6) {
        return _0x28101f(_0x22bfa6);
      },
      'bEvEC': "\u274CCommand Restricted To Master bot only.",
      'mZoiZ': function (_0x34391d, _0xc23c5a) {
        return _0x34391d(_0xc23c5a);
      },
      'Kbzyb': "\u274C Command Restricted To Master owner only.",
      'aOltJ': "No sub-bots."
    },
    {
      reply: _0x520ca2,
      isMaster: _0x4250b0,
      isOwner: _0x4b4858,
      manager: _0x552515
    } = _0x1e0a08;
  if (!_0x4250b0) return _0x27381f["qmviI"](_0x520ca2, _0x27381f["bEvEC"]);
  if (!_0x4b4858) return _0x27381f["mZoiZ"](_0x520ca2, _0x27381f["Kbzyb"]);
  const _0x53c855 = _0x552515["listBots"](),
    _0x5af7a6 = [];
  for (const _0x22e8f9 of _0x53c855) {
    const _0x17f830 = await _0x552515["getBotStorageUsage"](_0x22e8f9);
    _0x5af7a6["push"]('•\x20' + _0x22e8f9 + ':\x20' + _0x17f830['mb'] + " MB (" + _0x17f830["files"] + " files)");
  }
  return _0x27381f["mZoiZ"](_0x520ca2, _0x5af7a6["join"]('\x0a') || _0x27381f["aOltJ"]);
};
