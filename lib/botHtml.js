'use strict';

const crypto = require("crypto");
let generateMessageID = null;
try {
  ({
    generateMessageID
  } = require("@whiskeysockets/baileys"));
} catch (_0x239da3) {}
function makeMessageId() {
  const _0x16bf64 = {
    'vUTjt': function (_0x43cf28, _0x249ccc) {
      return _0x43cf28 === _0x249ccc;
    },
    'PPzLi': "function",
    'OFReE': function (_0x50aed4) {
      return _0x50aed4();
    },
    'StyYD': function (_0x1c3b0e, _0x2c9567) {
      return _0x1c3b0e + _0x2c9567;
    },
    'TsTsE': "hex"
  };
  if (_0x16bf64["vUTjt"](typeof generateMessageID, _0x16bf64["PPzLi"])) try {
    return _0x16bf64["OFReE"](generateMessageID);
  } catch (_0x2ff977) {}
  return _0x16bf64["StyYD"]('VA', crypto["randomBytes"](8)["toString"](_0x16bf64["TsTsE"])["toUpperCase"]());
}
async function sendHtml(_0x432d8d, _0x16d410, _0x54cabb, _0x41fbd1) {
  const _0x2549a5 = {
      'fLJHs': "sendHtml: missing remoteJid",
      'dxxaE': function (_0x15cf4c, _0x4663d9) {
        return _0x15cf4c + _0x4663d9;
      },
      'tMrAn': "bot-html-",
      'FMYZN': function (_0x5ce1f2, _0x47cd4b) {
        return _0x5ce1f2 || _0x47cd4b;
      },
      'vHhTr': "VANGUARD",
      'ivCOS': "GenAIUnifiedResponseSection",
      'QCPGj': "GenAISingleLayoutViewModel",
      'WbrDU': "GenAIBotProgressStatusPrimitive",
      'BVVXg': "FOAIDNixelButtonSheets",
      'AUHUS': "tab_0",
      'SDbNG': "GenAIaeacdsnwHtmlPrimitive",
      'nsqFo': "https://vanguard.local",
      'natlb': "vanguard.local",
      'LJokf': "utf8",
      'YisHd': "base64",
      'HdTzq': "867051314767696@bot",
      'ARxtR': function (_0x246588) {
        return _0x246588();
      }
    },
    _0x5ed9b4 = _0x16d410["remoteJid"];
  if (!_0x5ed9b4) throw new Error(_0x2549a5["fLJHs"]);
  const _0x4381f0 = _0x2549a5["dxxaE"](_0x2549a5["tMrAn"], Date["now"]()),
    _0x5e9267 = _0x2549a5["FMYZN"](_0x41fbd1, _0x2549a5["vHhTr"]),
    _0x279a03 = Buffer["from"](JSON["stringify"]({
      'response_id': _0x4381f0,
      'sections': [{
        '__typename': _0x2549a5["ivCOS"],
        'view_model': {
          '__typename': _0x2549a5["QCPGj"],
          'primitive': {
            '__typename': _0x2549a5["WbrDU"],
            'title': "OPEN " + _0x5e9267["toUpperCase"](),
            'is_in_progress': !![]
          }
        }
      }],
      'embedded_screens': [{
        'title': _0x5e9267,
        'content': [{
          '__typename': _0x2549a5["BVVXg"],
          'tabs': [{
            'id': _0x2549a5["AUHUS"],
            'tab_header': _0x5e9267,
            'sections': [{
              '__typename': _0x2549a5["ivCOS"],
              'view_model': {
                '__typename': _0x2549a5["QCPGj"],
                'primitive': {
                  '__typename': _0x2549a5["SDbNG"],
                  'payload': _0x54cabb,
                  'url': _0x2549a5["nsqFo"],
                  'trusted_sources': [_0x2549a5["natlb"]]
                }
              }
            }],
            'step_entries': []
          }]
        }]
      }]
    }), _0x2549a5["LJokf"])["toString"](_0x2549a5["YisHd"]);
  await _0x432d8d["relayMessage"](_0x5ed9b4, {
    'messageContextInfo': {
      'deviceListMetadata': {},
      'deviceListMetadataVersion': 0x2,
      'botMetadata': {
        'messageDisclaimerText': '',
        'botResponseId': _0x4381f0
      }
    },
    'botForwardedMessage': {
      'message': {
        'richResponseMessage': {
          'messageType': 0x1,
          'submessages': [{
            'messageType': 0x2,
            'messageText': _0x5e9267
          }],
          'unifiedResponse': {
            'data': Buffer["from"](_0x279a03, _0x2549a5["YisHd"])
          },
          'contextInfo': {
            'forwardingScore': 0x1,
            'isForwarded': !![],
            'forwardedAiBotMessageInfo': {
              'botJid': _0x2549a5["HdTzq"]
            },
            'forwardOrigin': 0x4
          }
        }
      }
    }
  }, {
    'messageId': _0x2549a5["ARxtR"](makeMessageId),
    'useCachedGroupMetadata': ![]
  });
}
module["exports"] = {
  'sendHtml': sendHtml
};
