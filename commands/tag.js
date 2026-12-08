module["exports"] = async _0x213b07 => {
  const _0x44dc7e = {
      'Evytc': "\u274C This command can only be used in groups!",
      'xNSvT': "\u274C Only sudo/owner can use this command!",
      'apJOP': "No message provided",
      'RBJSh': function (_0x50b221, _0x136995) {
        return _0x50b221 + _0x136995;
      },
      'kYcwz': "\u274C Failed to send tag: "
    },
    {
      sock: _0x358c38,
      msg: _0x3a5a77,
      jid: _0x3a9a64,
      fromGroup: _0x2d6e02,
      args: _0x5afc65,
      isSudo: _0x369085,
      quoted: _0x227630
    } = _0x213b07;
  if (!_0x2d6e02) return async function () {
    await _0x358c38["sendMessage"](_0x3a9a64, {
      'text': _0x44dc7e["Evytc"]
    }, {
      'quoted': _0x3a5a77
    });
  }();
  if (!_0x369085) return async function () {
    await _0x358c38["sendMessage"](_0x3a9a64, {
      'text': _0x44dc7e["xNSvT"]
    }, {
      'quoted': _0x3a5a77
    });
  }();
  try {
    const _0x26c21b = await _0x358c38["groupMetadata"](_0x3a9a64),
      _0x13b93b = _0x26c21b["participants"]["map"](_0x1dec3a => _0x1dec3a['id']),
      _0x1d091f = _0x5afc65["join"]('\x20')["trim"]();
    if (_0x1d091f) {
      await _0x358c38["sendMessage"](_0x3a9a64, {
        'text': _0x1d091f,
        'mentions': _0x13b93b
      }, {
        'quoted': _0x3a5a77
      });
      return;
    }
    if (_0x227630?.["message"]) {
      const _0x594fe8 = _0x227630["message"]["conversation"] || _0x227630["message"]["extendedTextMessage"]?.["text"] || null;
      if (_0x594fe8) {
        await _0x358c38["sendMessage"](_0x3a9a64, {
          'text': _0x594fe8,
          'mentions': _0x13b93b
        }, {
          'quoted': _0x3a5a77
        });
        return;
      }
    }
    await _0x358c38["sendMessage"](_0x3a9a64, {
      'text': _0x44dc7e["apJOP"],
      'mentions': _0x13b93b
    }, {
      'quoted': _0x3a5a77
    });
  } catch (_0x3808d8) {
    await _0x358c38["sendMessage"](_0x3a9a64, {
      'text': _0x44dc7e["RBJSh"](_0x44dc7e["kYcwz"], _0x3808d8["message"])
    }, {
      'quoted': _0x3a5a77
    });
  }
};
