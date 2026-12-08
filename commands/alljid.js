module["exports"] = async _0x1d1f99 => {
  const _0x777263 = {
      'vWsVB': "Unknown Group",
      'jCGcT': function (_0xafad36, _0x4f2fad) {
        return _0xafad36 + _0x4f2fad;
      },
      'IQwWo': function (_0x54fcae, _0x5537f2) {
        return _0x54fcae(_0x5537f2);
      },
      'CCZhB': "\u274C Only owner/sudo can use this command!",
      'RwzoV': function (_0x28608d, _0x314bca) {
        return _0x28608d || _0x314bca;
      },
      'mAlGU': "\u274C Bot is not in any groups.",
      'wGtMp': "\u2705Jabber IDs Scan Complete \u2747\uFE0F\n\n",
      'lxXyU': "\n\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 is On Fire\uD83D\uDD25_",
      'EBprw': function (_0x1c3e88, _0x224cf3) {
        return _0x1c3e88 + _0x224cf3;
      },
      'cXIcf': function (_0x39340a, _0x55a502) {
        return _0x39340a + _0x55a502;
      },
      'ScomO': function (_0x491a34, _0x5b759e) {
        return _0x491a34 > _0x5b759e;
      },
      'eMzss': function (_0x4c5a04, _0x55b74c) {
        return _0x4c5a04 + _0x55b74c;
      },
      'YVYcZ': function (_0x30101d, _0x55ae5d) {
        return _0x30101d + _0x55ae5d;
      },
      'AxJEX': function (_0x1ae8f5, _0x461f89) {
        return _0x1ae8f5 < _0x461f89;
      },
      'KfcUh': "[ALLJID ERROR]",
      'Neeka': function (_0x1adc89, _0x7f8047) {
        return _0x1adc89(_0x7f8047);
      },
      'DjrMr': "\u274C Failed to fetch group list: "
    },
    {
      sock: _0xc3fdc1,
      jid: _0x38dea5,
      msg: _0xeed962,
      reply: _0x43d464,
      isSudo: _0x344585
    } = _0x1d1f99;
  if (!_0x344585) return _0x777263["IQwWo"](_0x43d464, _0x777263["CCZhB"]);
  try {
    const _0x528d66 = await _0xc3fdc1["groupFetchAllParticipating"](),
      _0x374433 = Object["entries"](_0x777263["RwzoV"](_0x528d66, {}));
    if (!_0x374433["length"]) return _0x777263["IQwWo"](_0x43d464, _0x777263["mAlGU"]);
    const _0x3487fb = _0x374433["map"](([_0x407bd5, _0x255eaf], _0x298e4c) => {
        const _0x23b4a1 = _0x255eaf?.["subject"] || _0x777263["vWsVB"];
        return [_0x777263["jCGcT"](_0x298e4c, 1) + ". \uD83C\uDF52" + _0x23b4a1, '🫐' + _0x407bd5]["join"]('\x0a');
      }),
      _0x266a22 = _0x777263["wGtMp"],
      _0x5d998b = _0x777263["lxXyU"],
      _0x53a369 = 3500,
      _0xa5760c = [];
    let _0x5bd29b = _0x266a22;
    for (const _0x46009e of _0x3487fb) {
      const _0x3d0434 = _0x777263["EBprw"](_0x777263["cXIcf"](_0x5bd29b, _0x46009e), '\x0a\x0a');
      _0x777263["ScomO"](_0x777263["jCGcT"](_0x3d0434["length"], _0x5d998b["length"]), _0x53a369) ? (_0xa5760c["push"](_0x5bd29b["trimEnd"]()), _0x5bd29b = _0x777263["EBprw"](_0x777263["eMzss"](_0x266a22, _0x46009e), '\x0a\x0a')) : _0x5bd29b = _0x3d0434;
    }
    _0xa5760c["push"](_0x777263["YVYcZ"](_0x5bd29b["trimEnd"](), _0x5d998b));
    for (let _0x57dad2 = 0; _0x777263["AxJEX"](_0x57dad2, _0xa5760c["length"]); _0x57dad2++) {
      await _0xc3fdc1["sendMessage"](_0x38dea5, {
        'text': _0xa5760c[_0x57dad2]
      }, {
        'quoted': _0xeed962
      });
    }
  } catch (_0x19ad9c) {
    return console["error"](_0x777263["KfcUh"], _0x19ad9c), _0x777263["Neeka"](_0x43d464, _0x777263["jCGcT"](_0x777263["DjrMr"], _0x19ad9c["message"]));
  }
};
