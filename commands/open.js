module["exports"] = async _0x2f982e => {
  const _0x473408 = {
      'HpiKv': function (_0x57a1a8, _0x5f428c) {
        return _0x57a1a8(_0x5f428c);
      },
      'jpKbO': "\u274C _Command supports Use in a group!_",
      'fkscz': function (_0xbc8ceb, _0x37fa9d) {
        return _0xbc8ceb && _0x37fa9d;
      },
      'DWdbr': "\u274C _Command For Admins only!_",
      'CWUPL': "not_announcement",
      'avTPJ': function (_0x35e5db, _0x3e697b) {
        return _0x35e5db(_0x3e697b);
      },
      'XwNzY': "\uD83D\uDD13 _Group opened! Members can now send messages._",
      'mRzaw': function (_0x4c20be, _0x258cdb) {
        return _0x4c20be(_0x258cdb);
      },
      'spdgY': function (_0x435d7a, _0x5c83c0) {
        return _0x435d7a + _0x5c83c0;
      },
      'xYkIx': "\u274C Failed: "
    },
    {
      sock: _0x23d3c7,
      jid: _0x5e7d36,
      reply: _0xa56e93,
      fromGroup: _0x321091,
      isSudo: _0x4d782b,
      senderNum: _0x1335c2
    } = _0x2f982e;
  if (!_0x321091) return _0x473408["HpiKv"](_0xa56e93, _0x473408["jpKbO"]);
  const _0xb42dcf = await _0x23d3c7["groupMetadata"](_0x5e7d36)["catch"](() => null),
    _0xee8707 = _0xb42dcf?.["participants"]?.["find"](_0x198768 => _0x198768['id']["includes"](_0x1335c2))?.["admin"];
  if (_0x473408["fkscz"](!_0x4d782b, !_0xee8707)) return _0x473408["HpiKv"](_0xa56e93, _0x473408["DWdbr"]);
  try {
    await _0x23d3c7["groupSettingUpdate"](_0x5e7d36, _0x473408["CWUPL"]), await _0x473408["avTPJ"](_0xa56e93, _0x473408["XwNzY"]);
  } catch (_0x3c5d6e) {
    await _0x473408["mRzaw"](_0xa56e93, _0x473408["spdgY"](_0x473408["xYkIx"], _0x3c5d6e["message"]));
  }
};
