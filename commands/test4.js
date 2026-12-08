const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x4f44af => {
  const _0xce98ce = {
      'JdmFh': "@g.us",
      'vHzXB': "\uD83D\uDE80 *VANGUARD MAX* \uD83D\uDE80\n\nSelect an option below to proceed:",
      'xaCXd': "Powered by NativeFlow",
      'hFyzU': "cta_url",
      'eaTRt': "\uD83C\uDF10 Visit Website",
      'JYdOk': "https://www.vanguardmd.com",
      'mYHkf': "cta_copy",
      'iUelr': "\uD83D\uDCCB Copy Code",
      'Pimla': "VANGUARD2026",
      'AdHmz': function (_0x348f5a, _0x1b00d4, _0x4612d4, _0x3d6320) {
        return _0x348f5a(_0x1b00d4, _0x4612d4, _0x3d6320);
      },
      'PJtDS': "bot",
      'JMSVh': "biz",
      'RbIYx': "\u2705 Interactive sent!",
      'QEbvU': "\u274C REAL ERROR:"
    },
    {
      sock: _0x139ecb,
      jid: _0x6dfaec,
      msg: _0x5bc40a
    } = _0x4f44af,
    _0x35960f = !_0x6dfaec["endsWith"](_0xce98ce["JdmFh"]);
  try {
    const _0x19d9e2 = proto["Message"]["InteractiveMessage"]["create"]({
        'body': proto["Message"]["InteractiveMessage"]["Body"]["create"]({
          'text': _0xce98ce["vHzXB"]
        }),
        'footer': proto["Message"]["InteractiveMessage"]["Footer"]["create"]({
          'text': _0xce98ce["xaCXd"]
        }),
        'nativeFlowMessage': proto["Message"]["InteractiveMessage"]["NativeFlowMessage"]["create"]({
          'buttons': [{
            'name': _0xce98ce["hFyzU"],
            'buttonParamsJson': JSON["stringify"]({
              'display_text': _0xce98ce["eaTRt"],
              'url': _0xce98ce["JYdOk"],
              'merchant_url': _0xce98ce["JYdOk"]
            })
          }, {
            'name': _0xce98ce["mYHkf"],
            'buttonParamsJson': JSON["stringify"]({
              'display_text': _0xce98ce["iUelr"],
              'copy_code': _0xce98ce["Pimla"]
            })
          }],
          'messageParamsJson': '{}'
        })
      }),
      _0x5361b0 = _0xce98ce["AdHmz"](generateWAMessageFromContent, _0x6dfaec, {
        'interactiveMessage': _0x19d9e2
      }, {
        'quoted': _0x5bc40a,
        'userJid': _0x139ecb["user"]['id']
      }),
      _0x16ec03 = [];
    _0x35960f ? (_0x16ec03["push"]({
      'tag': _0xce98ce["PJtDS"],
      'attrs': {
        'biz_bot': '1'
      }
    }), _0x16ec03["push"]({
      'tag': _0xce98ce["JMSVh"],
      'attrs': {}
    })) : _0x16ec03["push"]({
      'tag': _0xce98ce["JMSVh"],
      'attrs': {}
    }), await _0x139ecb["relayMessage"](_0x6dfaec, _0x5361b0["message"], {
      'messageId': _0x5361b0["key"]['id'],
      'additionalNodes': _0x16ec03
    }), await _0x139ecb["sendMessage"](_0x6dfaec, {
      'text': _0xce98ce["RbIYx"]
    }, {
      'quoted': _0x5bc40a
    });
  } catch (_0x403b92) {
    console["error"](_0xce98ce["QEbvU"], _0x403b92), await _0x139ecb["sendMessage"](_0x6dfaec, {
      'text': "\u274C Error: " + _0x403b92["message"]
    }, {
      'quoted': _0x5bc40a
    });
  }
};
