'use strict';

const {
  getGroupSettings,
  saveGroupSettings,
  isBotAdmin
} = require("../lib/utils");
module["exports"] = async _0x26acfd => {
  const _0x462a4f = {
      'SwXTJ': function (_0x53d655, _0x19fc84) {
        return _0x53d655(_0x19fc84);
      },
      'uHagl': "\u274C This command can only be used in groups!",
      'tksVl': function (_0x2f6def, _0x46cc20) {
        return _0x2f6def(_0x46cc20);
      },
      'rqaOD': "\u274C Only sudo/owner can use this command!",
      'IWDJh': function (_0x4d2ee8, _0x5ba92f, _0x529909) {
        return _0x4d2ee8(_0x5ba92f, _0x529909);
      },
      'mLgEs': function (_0x57fd72, _0x55f92e) {
        return _0x57fd72(_0x55f92e);
      },
      'zRJHy': "\u274C *I need to be an admin first!*",
      'larYe': "off",
      'OVWrw': function (_0x5d73c4, _0x538d1c) {
        return _0x5d73c4(_0x538d1c);
      },
      'OVgau': function (_0x59c29c, _0x1bc86f) {
        return _0x59c29c(_0x1bc86f);
      },
      'IsDBf': function (_0x1d0dfc, _0x3496b4) {
        return _0x1d0dfc + _0x3496b4;
      },
      'QXxQz': function (_0x18fd19, _0x345ffd) {
        return _0x18fd19 + _0x345ffd;
      },
      'pBPDA': function (_0x46bce1, _0x9e5246) {
        return _0x46bce1 + _0x9e5246;
      },
      'bCRmn': function (_0x5801ec, _0x2db3ba) {
        return _0x5801ec + _0x2db3ba;
      },
      'ZPIaD': function (_0x1e708b, _0x107432) {
        return _0x1e708b + _0x107432;
      },
      'fmcIi': function (_0x1d7d22, _0x539013) {
        return _0x1d7d22 + _0x539013;
      },
      'gceya': function (_0x48dad3, _0x38405e) {
        return _0x48dad3 + _0x38405e;
      },
      'teQrv': function (_0x4cc239, _0x4a5733) {
        return _0x4cc239 + _0x4a5733;
      },
      'gBGTs': function (_0x44cdee, _0x497142) {
        return _0x44cdee + _0x497142;
      },
      'BFsLa': function (_0x96148b, _0xfd193) {
        return _0x96148b + _0xfd193;
      },
      'JnPHW': "\uD83D\uDEE1\uFE0F *ANTI SPAM*\n\n",
      'iRMXk': "*Usage:* .antispam on/off\n\n",
      'iIwar': "*Detects:*\n",
      'gSghL': "\u2022 Text velocity spam\n",
      'UpipO': "\u2022 Media spam (images, videos, docs)\n",
      'SWPzJ': "\u2022 Sticker spam\n\n",
      'aNzzd': "*Logic:*\n",
      'DFLnO': "\u2022 3+ messages in 10s window\n",
      'gnAzf': "\u2022 Average gap < 3 seconds = nuke\n",
      'mMVdW': "\u2022 Instant kick, message sent after 4s\n\n",
      'gKSDw': "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n",
      'beYCE': "\uD83D\uDCCD *Status:* ",
      'YWKpG': "\u2705 ON",
      'yCIEp': "\u274C OFF",
      'BPBBw': function (_0x4db72c, _0x3344df) {
        return _0x4db72c === _0x3344df;
      },
      'PnIvH': function (_0x202dfe, _0x1aab51) {
        return _0x202dfe === _0x1aab51;
      },
      'UovLi': function (_0x238451, _0x3d5705) {
        return _0x238451(_0x3d5705);
      }
    },
    {
      reply: _0x4a7fad,
      sock: _0x6e85b1,
      jid: _0x52a3e3,
      fromGroup: _0x96fca2,
      args: _0x2196ad,
      isSudo: _0x5b01e7
    } = _0x26acfd;
  if (!_0x96fca2) return _0x462a4f["SwXTJ"](_0x4a7fad, _0x462a4f["uHagl"]);
  if (!_0x5b01e7) return _0x462a4f["tksVl"](_0x4a7fad, _0x462a4f["rqaOD"]);
  const _0x1cc78f = await _0x462a4f["IWDJh"](isBotAdmin, _0x6e85b1, _0x52a3e3);
  if (!_0x1cc78f) return _0x462a4f["mLgEs"](_0x4a7fad, _0x462a4f["zRJHy"]);
  const _0x3ad536 = _0x2196ad[0]?.["toLowerCase"]();
  if (!['on', _0x462a4f["larYe"]]["includes"](_0x3ad536)) {
    const _0x141d7e = _0x462a4f["OVWrw"](getGroupSettings, _0x52a3e3);
    return _0x462a4f["OVgau"](_0x4a7fad, _0x462a4f["IsDBf"](_0x462a4f["QXxQz"](_0x462a4f["pBPDA"](_0x462a4f["bCRmn"](_0x462a4f["ZPIaD"](_0x462a4f["pBPDA"](_0x462a4f["fmcIi"](_0x462a4f["gceya"](_0x462a4f["bCRmn"](_0x462a4f["teQrv"](_0x462a4f["gBGTs"](_0x462a4f["BFsLa"](_0x462a4f["JnPHW"], _0x462a4f["iRMXk"]), _0x462a4f["iIwar"]), _0x462a4f["gSghL"]), _0x462a4f["UpipO"]), _0x462a4f["SWPzJ"]), _0x462a4f["aNzzd"]), _0x462a4f["DFLnO"]), _0x462a4f["gnAzf"]), _0x462a4f["mMVdW"]), _0x462a4f["gKSDw"]), _0x462a4f["beYCE"]), _0x141d7e["antispam"] ? _0x462a4f["YWKpG"] : _0x462a4f["yCIEp"]));
  }
  _0x462a4f["IWDJh"](saveGroupSettings, _0x52a3e3, {
    'antispam': _0x462a4f["BPBBw"](_0x3ad536, 'on')
  });
  const _0xe09553 = _0x462a4f["PnIvH"](_0x3ad536, 'on') ? '✅' : '❌';
  await _0x462a4f["UovLi"](_0x4a7fad, _0xe09553 + " *ANTI SPAM* " + _0x3ad536["toUpperCase"]() + "\n_Instant nuke on detection. Message deferred 4s._");
};
