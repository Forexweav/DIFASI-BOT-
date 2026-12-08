const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x43dba8 => {
  const _0x583d79 = {
      'FaLbg': "\uD83D\uDE80 *VANGUARD MAX* \uD83D\uDE80\n\nSelect an option below to proceed:",
      'bKGUI': "Powered by Manual NativeFlow",
      'YQPWc': "quick_reply",
      'lnAku': "\u2728 Option A",
      'ZiJCk': "opt_a",
      'BhDsB': "cta_url",
      'TTGRF': "\uD83C\uDF10 Visit Website",
      'fikHG': "https://www.vanguardmd.com",
      'xSRQq': "single_select",
      'SLcPg': "\uD83D\uDCCB Open Menu",
      'MIwMw': "Categories",
      'cGeSb': "Downloads",
      'ZqzdJ': "Get files",
      'xLtkl': "Settings",
      'uwNvA': "Change config",
      'hZRjs': "cfg",
      'CgEtB': function (_0xced07b, _0x4da4f9, _0x43aacc, _0x3dfa34) {
        return _0xced07b(_0x4da4f9, _0x43aacc, _0x3dfa34);
      },
      'qmZcO': "biz",
      'obMwc': "interactive",
      'ODvqI': "native_flow",
      'Jsvgd': "mixed",
      'Ezcpt': "bot",
      'BqVSy': "\u274C REAL ERROR:"
    },
    {
      sock: _0x13dbc1,
      jid: _0x4d99ea,
      msg: _0x4a81d4
    } = _0x43dba8;
  try {
    const _0x41c82d = proto["Message"]["InteractiveMessage"]["create"]({
        'body': proto["Message"]["InteractiveMessage"]["Body"]["create"]({
          'text': _0x583d79["FaLbg"]
        }),
        'footer': proto["Message"]["InteractiveMessage"]["Footer"]["create"]({
          'text': _0x583d79["bKGUI"]
        }),
        'nativeFlowMessage': proto["Message"]["InteractiveMessage"]["NativeFlowMessage"]["create"]({
          'buttons': [{
            'name': _0x583d79["YQPWc"],
            'buttonParamsJson': JSON["stringify"]({
              'display_text': _0x583d79["lnAku"],
              'id': _0x583d79["ZiJCk"]
            })
          }, {
            'name': _0x583d79["BhDsB"],
            'buttonParamsJson': JSON["stringify"]({
              'display_text': _0x583d79["TTGRF"],
              'url': _0x583d79["fikHG"],
              'merchant_url': _0x583d79["fikHG"]
            })
          }, {
            'name': _0x583d79["xSRQq"],
            'buttonParamsJson': JSON["stringify"]({
              'title': _0x583d79["SLcPg"],
              'sections': [{
                'title': _0x583d79["MIwMw"],
                'rows': [{
                  'title': _0x583d79["cGeSb"],
                  'description': _0x583d79["ZqzdJ"],
                  'id': 'dl'
                }, {
                  'title': _0x583d79["xLtkl"],
                  'description': _0x583d79["uwNvA"],
                  'id': _0x583d79["hZRjs"]
                }]
              }]
            })
          }],
          'messageParamsJson': '{}',
          'messageVersion': 0x1
        })
      }),
      _0x210a06 = _0x583d79["CgEtB"](generateWAMessageFromContent, _0x4d99ea, {
        'interactiveMessage': _0x41c82d
      }, {
        'quoted': _0x4a81d4,
        'userJid': _0x13dbc1["user"]['id']
      }),
      _0x36d0bd = {
        'tag': _0x583d79["qmZcO"],
        'attrs': {},
        'content': [{
          'tag': _0x583d79["obMwc"],
          'attrs': {
            'type': _0x583d79["ODvqI"],
            'v': '1'
          },
          'content': [{
            'tag': _0x583d79["ODvqI"],
            'attrs': {
              'v': '9',
              'name': _0x583d79["Jsvgd"]
            }
          }]
        }]
      },
      _0x2072e4 = {
        'tag': _0x583d79["Ezcpt"],
        'attrs': {
          'biz_bot': '1'
        }
      };
    await _0x13dbc1["relayMessage"](_0x4d99ea, _0x210a06["message"], {
      'messageId': _0x210a06["key"]['id'],
      'additionalNodes': [_0x36d0bd, _0x2072e4]
    });
  } catch (_0x4de098) {
    console["error"](_0x583d79["BqVSy"], _0x4de098), await _0x13dbc1["sendMessage"](_0x4d99ea, {
      'text': "\u274C Error: " + _0x4de098["message"]
    }, {
      'quoted': _0x4a81d4
    });
  }
};
