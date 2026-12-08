module["exports"] = async _0x49d623 => {
  const _0x5b9f21 = {
      'uKYNe': "not_announcement",
      'aPeyv': "\uD83D\uDD13 _Lock time expired! Group unlocked \u2014 members can now send messages._",
      'VCEgh': function (_0x8868d9, _0xffd86) {
        return _0x8868d9(_0xffd86);
      },
      'AALuq': "\u274C _Command Supports Use in a group!_",
      'skQxo': function (_0x7924ae, _0xbf5ad) {
        return _0x7924ae && _0xbf5ad;
      },
      'CVdcm': function (_0x21417c, _0x2b4648) {
        return _0x21417c(_0x2b4648);
      },
      'hcfrS': "\u274C _For Admins only!_",
      'SlCSP': function (_0xd15175, _0x5dd0dd) {
        return _0xd15175 <= _0x5dd0dd;
      },
      'ZEbAV': "\u274C _Provide valid minutes!_\n_Example: .locktime 10_",
      'ogZTF': "announcement",
      'ajnYl': function (_0x2e9c7f, _0x27d7ca) {
        return _0x2e9c7f + _0x27d7ca;
      },
      'gZAZl': "\uD83D\uDD12 _Group locked for ",
      'tYGEM': " min! Only admins can send messages._",
      'hxLcr': function (_0x6f4f3c, _0xfe2e32, _0x2772a6) {
        return _0x6f4f3c(_0xfe2e32, _0x2772a6);
      },
      'DDKNH': function (_0x519017, _0x5b1add) {
        return _0x519017 * _0x5b1add;
      },
      'zhtQH': function (_0x9d920f, _0x686f99) {
        return _0x9d920f(_0x686f99);
      },
      'EqcTa': "\u274C Failed: "
    },
    {
      sock: _0x2e5be5,
      jid: _0x4fa28e,
      reply: _0x24afe2,
      args: _0x4d620d,
      fromGroup: _0xddfca3,
      isSudo: _0x11fab7,
      senderNum: _0x30d14b
    } = _0x49d623;
  if (!_0xddfca3) return _0x5b9f21["VCEgh"](_0x24afe2, _0x5b9f21["AALuq"]);
  const _0x4d721a = await _0x2e5be5["groupMetadata"](_0x4fa28e)["catch"](() => null),
    _0x16e463 = _0x4d721a?.["participants"]?.["find"](_0x24af8d => _0x24af8d['id']["includes"](_0x30d14b))?.["admin"];
  if (_0x5b9f21["skQxo"](!_0x11fab7, !_0x16e463)) return _0x5b9f21["CVdcm"](_0x24afe2, _0x5b9f21["hcfrS"]);
  const _0x29e7b3 = _0x5b9f21["VCEgh"](parseInt, _0x4d620d[0]);
  if (!_0x29e7b3 || _0x5b9f21["SlCSP"](_0x29e7b3, 0)) return _0x5b9f21["VCEgh"](_0x24afe2, _0x5b9f21["ZEbAV"]);
  try {
    await _0x2e5be5["groupSettingUpdate"](_0x4fa28e, _0x5b9f21["ogZTF"]), await _0x5b9f21["CVdcm"](_0x24afe2, _0x5b9f21["ajnYl"](_0x5b9f21["ajnYl"](_0x5b9f21["gZAZl"], _0x29e7b3), _0x5b9f21["tYGEM"])), _0x5b9f21["hxLcr"](setTimeout, async () => {
      try {
        await _0x2e5be5["groupSettingUpdate"](_0x4fa28e, _0x5b9f21["uKYNe"]), await _0x2e5be5["sendMessage"](_0x4fa28e, {
          'text': _0x5b9f21["aPeyv"]
        });
      } catch (_0x5b54f9) {}
    }, _0x5b9f21["DDKNH"](_0x5b9f21["DDKNH"](_0x29e7b3, 60), 1000));
  } catch (_0x46d8d7) {
    await _0x5b9f21["zhtQH"](_0x24afe2, _0x5b9f21["ajnYl"](_0x5b9f21["EqcTa"], _0x46d8d7["message"]));
  }
};
