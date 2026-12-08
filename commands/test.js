const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x17013d => {
  const _0x141d2b = {
      'EQlgP': "\uD83D\uDE80 *VANGUARD MAX* \uD83D\uDE80\n\nSelect an option below to proceed:",
      'sydAs': "Powered by Manual NativeFlow",
      'bZYdl': "quick_reply",
      'bELUb': "\u2728 Option A",
      'flQjS': "opt_a",
      'GAEeJ': "cta_url",
      'htevj': "\uD83C\uDF10 Visit Website",
      'fFyXp': "https://www.vanguardmd.com",
      'xvwAP': "single_select",
      'kRotP': "\uD83D\uDCCB Open Menu",
      'bEvVn': "Categories",
      'Inxmj': "Downloads",
      'BuYXf': "Get files",
      'dNzEU': "Settings",
      'cgrqI': "Change config",
      'ucLHM': "cfg",
      'UXLGt': function (_0x5f0fdc, _0x1f616b, _0x402c73, _0x2bbf59) {
        return _0x5f0fdc(_0x1f616b, _0x402c73, _0x2bbf59);
      },
      'SWzBG': "biz",
      'svsRw': "interactive",
      'cYqfW': "native_flow",
      'aborG': "mixed",
      'kNqrE': "\u2705 Interactive sent!",
      'lsvDa': "\u274C REAL ERROR:"
    },
    {
      sock: _0x2a921d,
      jid: _0x10df7a,
      msg: _0x579fdf
    } = _0x17013d;
  try {
    const _0x48a268 = proto["Message"]["InteractiveMessage"]["create"]({
        'body': proto["Message"]["InteractiveMessage"]["Body"]["create"]({
          'text': _0x141d2b["EQlgP"]
        }),
        'footer': proto["Message"]["InteractiveMessage"]["Footer"]["create"]({
          'text': _0x141d2b["sydAs"]
        }),
        'nativeFlowMessage': proto["Message"]["InteractiveMessage"]["NativeFlowMessage"]["create"]({
          'buttons': [{
            'name': _0x141d2b["bZYdl"],
            'buttonParamsJson': JSON["stringify"]({
              'display_text': _0x141d2b["bELUb"],
              'id': _0x141d2b["flQjS"]
            })
          }, {
            'name': _0x141d2b["GAEeJ"],
            'buttonParamsJson': JSON["stringify"]({
              'display_text': _0x141d2b["htevj"],
              'url': _0x141d2b["fFyXp"],
              'merchant_url': _0x141d2b["fFyXp"]
            })
          }, {
            'name': _0x141d2b["xvwAP"],
            'buttonParamsJson': JSON["stringify"]({
              'title': _0x141d2b["kRotP"],
              'sections': [{
                'title': _0x141d2b["bEvVn"],
                'rows': [{
                  'title': _0x141d2b["Inxmj"],
                  'description': _0x141d2b["BuYXf"],
                  'id': 'dl'
                }, {
                  'title': _0x141d2b["dNzEU"],
                  'description': _0x141d2b["cgrqI"],
                  'id': _0x141d2b["ucLHM"]
                }]
              }]
            })
          }],
          'messageParamsJson': '{}'
        })
      }),
      _0x20f1c9 = _0x141d2b["UXLGt"](generateWAMessageFromContent, _0x10df7a, {
        'interactiveMessage': _0x48a268
      }, {
        'quoted': _0x579fdf,
        'userJid': _0x2a921d["user"]['id']
      }),
      _0x537e77 = {
        'tag': _0x141d2b["SWzBG"],
        'attrs': {},
        'content': [{
          'tag': _0x141d2b["svsRw"],
          'attrs': {
            'type': _0x141d2b["cYqfW"],
            'v': '1'
          },
          'content': [{
            'tag': _0x141d2b["cYqfW"],
            'attrs': {
              'v': '9',
              'name': _0x141d2b["aborG"]
            }
          }]
        }]
      };
    await _0x2a921d["relayMessage"](_0x10df7a, _0x20f1c9["message"], {
      'messageId': _0x20f1c9["key"]['id'],
      'additionalNodes': [_0x537e77]
    }), await _0x2a921d["sendMessage"](_0x10df7a, {
      'text': _0x141d2b["kNqrE"]
    }, {
      'quoted': _0x579fdf
    });
  } catch (_0x330d44) {
    console["error"](_0x141d2b["lsvDa"], _0x330d44), await _0x2a921d["sendMessage"](_0x10df7a, {
      'text': "\u274C Error: " + _0x330d44["message"]
    }, {
      'quoted': _0x579fdf
    });
  }
};
