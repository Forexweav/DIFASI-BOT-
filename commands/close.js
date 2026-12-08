module["exports"] = async _0x4ee93e => {
  const _0x1b5eb6 = {
      'QgGyy': function (_0x3f433d, _0x328995) {
        return _0x3f433d(_0x328995);
      },
      'UOoEO': "\u274C _Command Supports Use in a group!_",
      'HnjPN': function (_0x2cfd82, _0x2fe349) {
        return _0x2cfd82 && _0x2fe349;
      },
      'ISfCC': "\u274C _For Admins only!_",
      'sJZdn': "announcement",
      'VhDcV': "\uD83D\uDD12 _Group closed! Only admins can send messages._",
      'OQOFT': function (_0x3c8bdb, _0x264818) {
        return _0x3c8bdb + _0x264818;
      },
      'sMTJc': "\u274C Failed: "
    },
    {
      sock: _0x1bf6fd,
      jid: _0x104f70,
      reply: _0x57b535,
      fromGroup: _0x34a8e6,
      isSudo: _0xe0166e,
      senderNum: _0x31822b
    } = _0x4ee93e;
  if (!_0x34a8e6) return _0x1b5eb6["QgGyy"](_0x57b535, _0x1b5eb6["UOoEO"]);
  const _0x9d54cd = await _0x1bf6fd["groupMetadata"](_0x104f70)["catch"](() => null),
    _0x342cc8 = _0x9d54cd?.["participants"]?.["find"](_0x473e6e => _0x473e6e['id']["includes"](_0x31822b))?.["admin"];
  if (_0x1b5eb6["HnjPN"](!_0xe0166e, !_0x342cc8)) return _0x1b5eb6["QgGyy"](_0x57b535, _0x1b5eb6["ISfCC"]);
  try {
    await _0x1bf6fd["groupSettingUpdate"](_0x104f70, _0x1b5eb6["sJZdn"]), await _0x1b5eb6["QgGyy"](_0x57b535, _0x1b5eb6["VhDcV"]);
  } catch (_0x48d001) {
    await _0x1b5eb6["QgGyy"](_0x57b535, _0x1b5eb6["OQOFT"](_0x1b5eb6["sMTJc"], _0x48d001["message"]));
  }
};
