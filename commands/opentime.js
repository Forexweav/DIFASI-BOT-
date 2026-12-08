module["exports"] = async _0x485069 => {
  const _0x1576d2 = {
      'aGssz': "announcement",
      'tmjDP': "\uD83D\uDD12 _Open time expired! Group closed \u2014 only admins can send messages._",
      'WweRW': function (_0x3ca724, _0x55a87e) {
        return _0x3ca724(_0x55a87e);
      },
      'atbdg': "\u274C _Command supports Use in a group!_",
      'DvNZz': function (_0x5146b2, _0x416668) {
        return _0x5146b2 && _0x416668;
      },
      'RZvGg': "\u274C _Command For Admins only!_",
      'fCofb': function (_0x31e4c1, _0x2b6fc2) {
        return _0x31e4c1(_0x2b6fc2);
      },
      'LTsrU': function (_0x498e3f, _0x31f407) {
        return _0x498e3f <= _0x31f407;
      },
      'WhlHg': function (_0x5f25a5, _0x314d9c) {
        return _0x5f25a5(_0x314d9c);
      },
      'HOzLU': "\u274C _Provide valid minutes!_\n_Example: .opentime 10_",
      'xsDvp': "not_announcement",
      'LXaDu': function (_0x5424fe, _0x32bbd9) {
        return _0x5424fe(_0x32bbd9);
      },
      'VBHzg': function (_0x553885, _0x391bf0) {
        return _0x553885 + _0x391bf0;
      },
      'nNanz': "\uD83D\uDD13 _Group opened for ",
      'FLujD': " min! Members can now send messages._",
      'VZBbt': function (_0x16b76e, _0x1a1962, _0x4a7cc3) {
        return _0x16b76e(_0x1a1962, _0x4a7cc3);
      },
      'CpmGM': function (_0x294e24, _0x2eb088) {
        return _0x294e24 * _0x2eb088;
      },
      'dmNvz': function (_0x464254, _0x1f5579) {
        return _0x464254(_0x1f5579);
      },
      'AHtlH': "\u274C Failed: "
    },
    {
      sock: _0x1a8f0e,
      jid: _0xf34e51,
      reply: _0x5a13d6,
      args: _0x1e91a3,
      fromGroup: _0x422ca3,
      isSudo: _0x352aac,
      senderNum: _0x492f95
    } = _0x485069;
  if (!_0x422ca3) return _0x1576d2["WweRW"](_0x5a13d6, _0x1576d2["atbdg"]);
  const _0x2ab239 = await _0x1a8f0e["groupMetadata"](_0xf34e51)["catch"](() => null),
    _0x14e02d = _0x2ab239?.["participants"]?.["find"](_0x66e53 => _0x66e53['id']["includes"](_0x492f95))?.["admin"];
  if (_0x1576d2["DvNZz"](!_0x352aac, !_0x14e02d)) return _0x1576d2["WweRW"](_0x5a13d6, _0x1576d2["RZvGg"]);
  const _0x11f553 = _0x1576d2["fCofb"](parseInt, _0x1e91a3[0]);
  if (!_0x11f553 || _0x1576d2["LTsrU"](_0x11f553, 0)) return _0x1576d2["WhlHg"](_0x5a13d6, _0x1576d2["HOzLU"]);
  try {
    await _0x1a8f0e["groupSettingUpdate"](_0xf34e51, _0x1576d2["xsDvp"]), await _0x1576d2["LXaDu"](_0x5a13d6, _0x1576d2["VBHzg"](_0x1576d2["VBHzg"](_0x1576d2["nNanz"], _0x11f553), _0x1576d2["FLujD"])), _0x1576d2["VZBbt"](setTimeout, async () => {
      try {
        await _0x1a8f0e["groupSettingUpdate"](_0xf34e51, _0x1576d2["aGssz"]), await _0x1a8f0e["sendMessage"](_0xf34e51, {
          'text': _0x1576d2["tmjDP"]
        });
      } catch (_0x28cfbf) {}
    }, _0x1576d2["CpmGM"](_0x1576d2["CpmGM"](_0x11f553, 60), 1000));
  } catch (_0x7b8f2e) {
    await _0x1576d2["dmNvz"](_0x5a13d6, _0x1576d2["VBHzg"](_0x1576d2["AHtlH"], _0x7b8f2e["message"]));
  }
};
