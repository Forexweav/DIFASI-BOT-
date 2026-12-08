'use strict';

module["exports"] = async _0x105c53 => {
  const _0x421f03 = {
      'HAsbj': function (_0x4abefd, _0x4ffe1c) {
        return _0x4abefd === _0x4ffe1c;
      },
      'iLvNv': "none",
      'DHCQR': function (_0x32f9a4, _0x1c3729) {
        return _0x32f9a4 === _0x1c3729;
      },
      'oSTav': function (_0x5822fc, _0x3f617c) {
        return _0x5822fc == _0x3f617c;
      },
      'TXMvl': function (_0x59db7c, _0x1d876e) {
        return _0x59db7c(_0x1d876e);
      },
      'iYThI': function (_0x409109, _0x2eada6) {
        return _0x409109 > _0x2eada6;
      },
      'eFTve': function (_0xf5a1e5, _0x7caa16) {
        return _0xf5a1e5(_0x7caa16);
      },
      'kxUeE': "composing",
      'sxOjh': function (_0x512f45, _0x141e03) {
        return _0x512f45 < _0x141e03;
      },
      'BBayu': "paused",
      'yEaey': "[SLOWTYPING_CMD]"
    },
    {
      sock: _0x2562e5,
      jid: _0x569de3,
      msg: _0x6b933c,
      args: _0x5cffa6,
      reply: _0x18cef4,
      react: _0x5887a7,
      prefix: _0x29bded,
      command: _0x499985
    } = _0x105c53,
    _0x8440a = _0x421f03["HAsbj"](_0x29bded, _0x421f03["iLvNv"]) || _0x421f03["DHCQR"](_0x29bded, '') || _0x421f03["oSTav"](_0x29bded, null) ? '' : _0x29bded,
    _0xf87f97 = '' + _0x8440a + _0x499985,
    _0x42e777 = _0x5cffa6["join"]('\x20')["trim"]();
  if (!_0x42e777) return _0x421f03["TXMvl"](_0x18cef4, "\u2328\uFE0F *Slow Typing Simulation*\n\nUsage: `" + _0xf87f97 + " <text>`\nExample: `" + _0xf87f97 + " Hello World`");
  if (_0x421f03["iYThI"](_0x42e777["length"], 40)) return _0x421f03["eFTve"](_0x18cef4, "\u274C Text is too long! Maximum is 40 characters to prevent spam.");
  await _0x421f03["TXMvl"](_0x5887a7, '🐢');
  try {
    const _0x4f190e = await _0x2562e5["sendMessage"](_0x569de3, {
      'text': '​'
    }, {
      'quoted': _0x6b933c
    });
    await _0x2562e5["sendPresenceUpdate"](_0x421f03["kxUeE"], _0x569de3);
    let _0x372f1a = '';
    for (let _0x43a700 = 0; _0x421f03["sxOjh"](_0x43a700, _0x42e777["length"]); _0x43a700++) {
      _0x372f1a += _0x42e777[_0x43a700], await _0x2562e5["sendMessage"](_0x569de3, {
        'text': _0x372f1a,
        'edit': _0x4f190e["key"]
      })["catch"](() => {}), await new Promise(_0x504cb0 => setTimeout(_0x504cb0, 800));
    }
    await _0x2562e5["sendPresenceUpdate"](_0x421f03["BBayu"], _0x569de3), await _0x421f03["TXMvl"](_0x5887a7, '✅');
  } catch (_0x6a9302) {
    console["error"](_0x421f03["yEaey"], _0x6a9302["message"]), await _0x2562e5["sendPresenceUpdate"](_0x421f03["BBayu"], _0x569de3), await _0x421f03["TXMvl"](_0x5887a7, '❌');
  }
};
