module["exports"] = async _0x5e4faa => {
  const _0x1ad4dc = {
      'IXnwM': "not_announcement",
      'MKmYk': "\uD83D\uDD13 _Close time expired! Group reopened \u2014 members can now send messages._",
      'OPsAQ': function (_0xec77ff, _0xbe62fb) {
        return _0xec77ff(_0xbe62fb);
      },
      'mvjjv': "\u274C _Command Supports Use in a group!_",
      'OCXst': function (_0xdf8b52, _0x243a63) {
        return _0xdf8b52 && _0x243a63;
      },
      'fxuTq': function (_0xa3ca5b, _0x26f3a1) {
        return _0xa3ca5b(_0x26f3a1);
      },
      'YKPKd': "\u274C _For Admins only!_",
      'eQrax': function (_0x159f48, _0x452a6c) {
        return _0x159f48 <= _0x452a6c;
      },
      'uyiny': function (_0x55d787, _0x406eaf) {
        return _0x55d787(_0x406eaf);
      },
      'sWjmi': "\u274C _Provide valid minutes!_\n_Example: .closetime 10_",
      'YcpGT': "announcement",
      'sOjPw': function (_0x4a4c1e, _0x71b9a1) {
        return _0x4a4c1e + _0x71b9a1;
      },
      'iNyqe': "\uD83D\uDD12 _Group closed for ",
      'wxAIu': " min! Only admins can send messages._",
      'ggfvP': function (_0x17b893, _0x56abaa, _0x3da9a8) {
        return _0x17b893(_0x56abaa, _0x3da9a8);
      },
      'KiciS': function (_0x5393c5, _0x2420d2) {
        return _0x5393c5 * _0x2420d2;
      },
      'Bvapk': function (_0x32a56e, _0x4e1144) {
        return _0x32a56e * _0x4e1144;
      },
      'AYdmL': "\u274C Failed: "
    },
    {
      sock: _0x151d6d,
      jid: _0xd66181,
      reply: _0x2cc4a9,
      args: _0x22dafc,
      fromGroup: _0x5cd911,
      isSudo: _0x268160,
      senderNum: _0x25961e
    } = _0x5e4faa;
  if (!_0x5cd911) return _0x1ad4dc["OPsAQ"](_0x2cc4a9, _0x1ad4dc["mvjjv"]);
  const _0x552cbd = await _0x151d6d["groupMetadata"](_0xd66181)["catch"](() => null),
    _0x5474df = _0x552cbd?.["participants"]?.["find"](_0x37599d => _0x37599d['id']["includes"](_0x25961e))?.["admin"];
  if (_0x1ad4dc["OCXst"](!_0x268160, !_0x5474df)) return _0x1ad4dc["fxuTq"](_0x2cc4a9, _0x1ad4dc["YKPKd"]);
  const _0xa9844d = _0x1ad4dc["OPsAQ"](parseInt, _0x22dafc[0]);
  if (!_0xa9844d || _0x1ad4dc["eQrax"](_0xa9844d, 0)) return _0x1ad4dc["uyiny"](_0x2cc4a9, _0x1ad4dc["sWjmi"]);
  try {
    await _0x151d6d["groupSettingUpdate"](_0xd66181, _0x1ad4dc["YcpGT"]), await _0x1ad4dc["OPsAQ"](_0x2cc4a9, _0x1ad4dc["sOjPw"](_0x1ad4dc["sOjPw"](_0x1ad4dc["iNyqe"], _0xa9844d), _0x1ad4dc["wxAIu"])), _0x1ad4dc["ggfvP"](setTimeout, async () => {
      try {
        await _0x151d6d["groupSettingUpdate"](_0xd66181, _0x1ad4dc["IXnwM"]), await _0x151d6d["sendMessage"](_0xd66181, {
          'text': _0x1ad4dc["MKmYk"]
        });
      } catch (_0x5622f1) {}
    }, _0x1ad4dc["KiciS"](_0x1ad4dc["Bvapk"](_0xa9844d, 60), 1000));
  } catch (_0xc18f15) {
    await _0x1ad4dc["fxuTq"](_0x2cc4a9, _0x1ad4dc["sOjPw"](_0x1ad4dc["AYdmL"], _0xc18f15["message"]));
  }
};
