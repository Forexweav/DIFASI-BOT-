const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x91b71 => {
  const _0x6e58b8 = {
      'EGsLO': "@g.us",
      'saEbO': "\uD83D\uDE80 *VANGUARD MAX* \uD83D\uDE80\n\nSelect an option below:",
      'RESWk': "Powered by Manual NativeFlow",
      'UXnyn': "quick_reply",
      'wCTgn': "\u2728 Option A",
      'nobjU': "opt_a",
      'LVrin': "cta_url",
      'mjsZT': "\uD83C\uDF10 Visit Website",
      'oaQbr': "https://www.vanguardmd.com",
      'QlZWi': "single_select",
      'RNLdk': "\uD83D\uDCCB Open Menu",
      'iMjES': "Categories",
      'HjCEK': "Downloads",
      'yvRit': "Get files",
      'hmhvs': "Settings",
      'jspai': "Change config",
      'WBFmt': "cfg",
      'VMkEX': function (_0x322cae, _0x2f679d, _0x56efb6, _0x547a2d) {
        return _0x322cae(_0x2f679d, _0x56efb6, _0x547a2d);
      },
      'KUDCT': "bot",
      'kWFJf': "biz",
      'HjMNi': "\u2705 Interactive sent!",
      'PtjQA': "\u274C REAL ERROR:"
    },
    {
      sock: _0x5917e5,
      jid: _0x3a9d3f,
      msg: _0x8d038f
    } = _0x91b71,
    _0xfc10e9 = !_0x3a9d3f["endsWith"](_0x6e58b8["EGsLO"]);
  try {
    const _0x5d2c08 = proto["Message"]["InteractiveMessage"]["create"]({
        'body': proto["Message"]["InteractiveMessage"]["Body"]["create"]({
          'text': _0x6e58b8["saEbO"]
        }),
        'footer': proto["Message"]["InteractiveMessage"]["Footer"]["create"]({
          'text': _0x6e58b8["RESWk"]
        }),
        'nativeFlowMessage': proto["Message"]["InteractiveMessage"]["NativeFlowMessage"]["create"]({
          'buttons': [{
            'name': _0x6e58b8["UXnyn"],
            'buttonParamsJson': JSON["stringify"]({
              'display_text': _0x6e58b8["wCTgn"],
              'id': _0x6e58b8["nobjU"]
            })
          }, {
            'name': _0x6e58b8["LVrin"],
            'buttonParamsJson': JSON["stringify"]({
              'display_text': _0x6e58b8["mjsZT"],
              'url': _0x6e58b8["oaQbr"],
              'merchant_url': _0x6e58b8["oaQbr"]
            })
          }, {
            'name': _0x6e58b8["QlZWi"],
            'buttonParamsJson': JSON["stringify"]({
              'title': _0x6e58b8["RNLdk"],
              'sections': [{
                'title': _0x6e58b8["iMjES"],
                'rows': [{
                  'title': _0x6e58b8["HjCEK"],
                  'description': _0x6e58b8["yvRit"],
                  'id': 'dl'
                }, {
                  'title': _0x6e58b8["hmhvs"],
                  'description': _0x6e58b8["jspai"],
                  'id': _0x6e58b8["WBFmt"]
                }]
              }]
            })
          }],
          'messageParamsJson': '{}',
          'messageVersion': 0x1
        })
      }),
      _0xaac2ba = _0x6e58b8["VMkEX"](generateWAMessageFromContent, _0x3a9d3f, {
        'interactiveMessage': _0x5d2c08
      }, {
        'quoted': _0x8d038f,
        'userJid': _0x5917e5["user"]['id']
      }),
      _0x59fa92 = [];
    _0xfc10e9 ? (_0x59fa92["push"]({
      'tag': _0x6e58b8["KUDCT"],
      'attrs': {
        'biz_bot': '1'
      }
    }), _0x59fa92["push"]({
      'tag': _0x6e58b8["kWFJf"],
      'attrs': {}
    })) : _0x59fa92["push"]({
      'tag': _0x6e58b8["kWFJf"],
      'attrs': {}
    }), await _0x5917e5["relayMessage"](_0x3a9d3f, _0xaac2ba["message"], {
      'messageId': _0xaac2ba["key"]['id'],
      'additionalNodes': _0x59fa92
    }), await _0x5917e5["sendMessage"](_0x3a9d3f, {
      'text': _0x6e58b8["HjMNi"]
    }, {
      'quoted': _0x8d038f
    });
  } catch (_0x4b7891) {
    console["error"](_0x6e58b8["PtjQA"], _0x4b7891), await _0x5917e5["sendMessage"](_0x3a9d3f, {
      'text': "\u274C Error: " + _0x4b7891["message"]
    }, {
      'quoted': _0x8d038f
    });
  }
};
