module["exports"] = async _0x4c65a7 => {
  const _0x283a4f = {
      'TMmnO': "\u274C This command can only be used in groups!",
      'CdwCJ': "\u274C Only sudo/owner can use this command!",
      'rgDnP': "No provided Text",
      'WXNXZ': function (_0x45ba0e, _0x44bdef) {
        return _0x45ba0e + _0x44bdef;
      },
      'GMzcH': "\u274C Failed to send hidetag: "
    },
    {
      sock: _0x17385e,
      msg: _0x4be942,
      jid: _0x191898,
      fromGroup: _0x392fbe,
      args: _0x37a795,
      isSudo: _0x58aae1,
      quoted: _0x128714
    } = _0x4c65a7;
  if (!_0x392fbe) return async function () {
    await _0x17385e["sendMessage"](_0x191898, {
      'text': _0x283a4f["TMmnO"]
    }, {
      'quoted': _0x4be942
    });
  }();
  if (!_0x58aae1) return async function () {
    await _0x17385e["sendMessage"](_0x191898, {
      'text': _0x283a4f["CdwCJ"]
    }, {
      'quoted': _0x4be942
    });
  }();
  try {
    const _0x45d13c = await _0x17385e["groupMetadata"](_0x191898),
      _0x1dc321 = _0x45d13c["participants"]["map"](_0x2d1968 => _0x2d1968['id']),
      _0x2fc61b = _0x37a795["join"]('\x20')["trim"]();
    if (_0x2fc61b) {
      await _0x17385e["sendMessage"](_0x191898, {
        'text': _0x2fc61b,
        'mentions': _0x1dc321
      }, {
        'quoted': _0x4be942
      });
      return;
    }
    if (_0x128714?.["message"]) {
      const _0xe7551e = _0x128714["message"]["conversation"] || _0x128714["message"]["extendedTextMessage"]?.["text"] || null;
      if (_0xe7551e) {
        await _0x17385e["sendMessage"](_0x191898, {
          'text': _0xe7551e,
          'mentions': _0x1dc321
        }, {
          'quoted': _0x4be942
        });
        return;
      }
    }
    await _0x17385e["sendMessage"](_0x191898, {
      'text': _0x283a4f["rgDnP"],
      'mentions': _0x1dc321
    }, {
      'quoted': _0x4be942
    });
  } catch (_0x2b34d2) {
    await _0x17385e["sendMessage"](_0x191898, {
      'text': _0x283a4f["WXNXZ"](_0x283a4f["GMzcH"], _0x2b34d2["message"])
    }, {
      'quoted': _0x4be942
    });
  }
};
