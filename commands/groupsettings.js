const {
  getGroupSettings,
  getGroupMetaCached
} = require("../lib/utils");
module["exports"] = async _0x137fa8 => {
  const _0x2c7051 = {
      'JGqwE': function (_0x29fbfc, _0x219a3d) {
        return _0x29fbfc === _0x219a3d;
      },
      'UylmO': "\u274C OFF",
      'RaARX': function (_0x11f4fd, _0x38cb41) {
        return _0x11f4fd + _0x38cb41;
      },
      'DpJCo': "Action",
      'HluPh': "\u2705 ON",
      'ydJfw': function (_0x4b007f, _0x13cd34) {
        return _0x4b007f(_0x13cd34);
      },
      'cYDNW': "\u274C This command can only be used inside a group.",
      'xiPdt': function (_0x2a8862, _0x3d543a) {
        return _0x2a8862(_0x3d543a);
      },
      'LZIwG': "Unknown Group",
      'DeaOf': function (_0x379f68, _0x390484, _0x239f69) {
        return _0x379f68(_0x390484, _0x239f69);
      },
      'xXTik': function (_0x682d72, _0x10656a) {
        return _0x682d72 + _0x10656a;
      },
      'dUzre': function (_0xde8f54, _0x5d9eac) {
        return _0xde8f54 + _0x5d9eac;
      },
      'tnoTD': function (_0x1fc31e, _0x493478) {
        return _0x1fc31e + _0x493478;
      },
      'jQMbK': function (_0x5b45ca, _0x5c136f) {
        return _0x5b45ca + _0x5c136f;
      },
      'ekjXW': function (_0x1fee14, _0x2a7015) {
        return _0x1fee14 + _0x2a7015;
      },
      'yAQxz': function (_0x3c6aca, _0x2e8f50) {
        return _0x3c6aca + _0x2e8f50;
      },
      'qdhUF': function (_0x211439, _0x1fb61a) {
        return _0x211439 + _0x1fb61a;
      },
      'Dqrbk': function (_0x403c53, _0x20c9de) {
        return _0x403c53 + _0x20c9de;
      },
      'KodUf': function (_0x1d04ea, _0xd2b0df) {
        return _0x1d04ea + _0xd2b0df;
      },
      'rdsLR': function (_0x474c5e, _0x523c7d) {
        return _0x474c5e + _0x523c7d;
      },
      'RuhCL': function (_0x4e8ee5, _0x2bbc56) {
        return _0x4e8ee5 + _0x2bbc56;
      },
      'mwCaB': function (_0x2cde41, _0x418235) {
        return _0x2cde41 + _0x418235;
      },
      'kGEKn': function (_0x1d8346, _0x46a6b9) {
        return _0x1d8346 + _0x46a6b9;
      },
      'kHUcF': function (_0x101419, _0x3a6701) {
        return _0x101419 + _0x3a6701;
      },
      'Gdoea': "\u2699\uFE0F *GROUP SETTINGS* \uD83C\uDFD8\uFE0F\n",
      'qpeda': "\uD83D\uDD17 *LINKS & INVITES*\n",
      'DYNGK': function (_0x5d872e, _0x4e67a0) {
        return _0x5d872e(_0x4e67a0);
      },
      'gAlnS': "Anti Link",
      'stGnE': "antilink",
      'HCBNq': function (_0x1f0909, _0x108d70) {
        return _0x1f0909(_0x108d70);
      },
      'Jcnbt': "Anti GroupLink",
      'Jyyiu': "antilinkgc",
      'jCqBw': function (_0x466a44, _0x27df6d) {
        return _0x466a44(_0x27df6d);
      },
      'VPJKh': "Anti Channel",
      'BImYZ': "antichannel",
      'OeDfY': "\uD83D\uDDBC\uFE0F *MEDIA & FILES*\n",
      'tNrBA': "Anti Sticker",
      'QSGht': "antisticker",
      'yWyuh': function (_0x27ffdf, _0x382428) {
        return _0x27ffdf(_0x382428);
      },
      'PSJrq': "Anti Photo",
      'zUjcV': "antiphoto",
      'ehWHT': function (_0x32c476, _0x1d82f9) {
        return _0x32c476(_0x1d82f9);
      },
      'ObyqR': "Anti Video",
      'gznCr': function (_0x538c79, _0x592a9d) {
        return _0x538c79(_0x592a9d);
      },
      'AonkZ': "antivideo",
      'wRdQb': "Anti Document",
      'CMKQm': "antidocument",
      'jwCXo': "Anti GIF",
      'QmLZx': "antigif",
      'MeIdx': "Anti VoiceNote",
      'xSdNO': function (_0x5cadea, _0x409783) {
        return _0x5cadea(_0x409783);
      },
      'npbpd': "antivn",
      'vYFPD': "Anti Location",
      'bWXtP': "antilocation",
      'aPNZQ': "Anti Media (All)",
      'Vlhbc': "antimedia",
      'wqtKO': "\uD83D\uDCAC *TEXT & MENTIONS*\n",
      'hpRuv': "Anti Badword",
      'oJwwt': "antibadword",
      'nUxBv': "Anti Word",
      'AAdQm': "antiword",
      'XPRyX': function (_0x1004b6, _0x46af12) {
        return _0x1004b6(_0x46af12);
      },
      'NWNhQ': "Anti TagAdmin",
      'pcqSK': function (_0x310753, _0x1112dd) {
        return _0x310753(_0x1112dd);
      },
      'Viyru': "antitagadmin",
      'kGbLx': "Anti TagMember",
      'FfPpz': function (_0x36cd5a, _0x2d035f) {
        return _0x36cd5a(_0x2d035f);
      },
      'GGAni': "antitagmem",
      'ybPur': function (_0x40fae4, _0x4c59ad) {
        return _0x40fae4(_0x4c59ad);
      },
      'kXLho': "Anti GroupStatus",
      'kilxq': "antigroupstatus",
      'UIHye': "Anti GroupMention",
      'wdkyi': function (_0x54b162, _0x1f6b08) {
        return _0x54b162(_0x1f6b08);
      },
      'KCrEw': "antigroupmention",
      'FxLki': "Anti Spam",
      'UdXxa': function (_0x190623, _0x3dd827) {
        return _0x190623(_0x3dd827);
      },
      'OtRue': "antispam",
      'ACsgh': "\uD83D\uDEE1\uFE0F *SECURITY*\n",
      'HQGQp': function (_0x534b6d, _0x1bbe67) {
        return _0x534b6d(_0x1bbe67);
      },
      'xFxbo': "Anti Bot",
      'BPfFk': "antibot",
      'Tpmqo': function (_0x19f743, _0x5a427d) {
        return _0x19f743(_0x5a427d);
      },
      'xGpwo': "Anti Forward",
      'lmyOH': "antiforward",
      'tSiGB': function (_0x343e6c, _0x57f04e) {
        return _0x343e6c(_0x57f04e);
      },
      'TQepl': "Anti Contact",
      'bVZue': function (_0x36a59d, _0x32d7f6) {
        return _0x36a59d(_0x32d7f6);
      },
      'pprgG': "anticontact",
      'mubSR': "\uD83D\uDC4B *GREETINGS*\n",
      'wjjNw': "Welcome",
      'MxTBb': "welcome",
      'ojvdb': function (_0x18ba42, _0x2a3736) {
        return _0x18ba42(_0x2a3736);
      },
      'VEbbZ': "Goodbye",
      'UyFJj': "goodbye",
      'HGDzS': "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_"
    },
    {
      reply: _0x3cbf07,
      sock: _0x5bbefa,
      jid: _0x3039a3,
      fromGroup: _0x3d0a7c
    } = _0x137fa8;
  if (!_0x3d0a7c) return _0x2c7051["ydJfw"](_0x3cbf07, _0x2c7051["cYDNW"]);
  const _0xb3ccb6 = _0x2c7051["xiPdt"](getGroupSettings, _0x3039a3) || {};
  let _0x3f5af2 = _0x2c7051["LZIwG"];
  try {
    const _0x1d3872 = await _0x2c7051["DeaOf"](getGroupMetaCached, _0x5bbefa, _0x3039a3);
    if (_0x1d3872 && _0x1d3872["subject"]) _0x3f5af2 = _0x1d3872["subject"];
  } catch (_0x32d8cb) {}
  const _0x4b2b86 = _0x44983c => {
      const _0x4db9c6 = _0x2c7051["JGqwE"](_0xb3ccb6[_0x44983c], !![]);
      if (!_0x4db9c6) return _0x2c7051["UylmO"];
      const _0x56c12c = _0xb3ccb6[_0x2c7051["RaARX"](_0x44983c, _0x2c7051["DpJCo"])];
      if (_0x56c12c) return "\u2705 ON (" + _0x56c12c["toUpperCase"]() + ')';
      return _0x2c7051["HluPh"];
    },
    _0xfb0ba = (_0x25fcdc, _0x58af8a = 18) => _0x25fcdc["padEnd"](_0x58af8a, '\x20'),
    _0x6dbdc0 = _0x2c7051["RaARX"](_0x2c7051["RaARX"](_0x2c7051["xXTik"](_0x2c7051["RaARX"](_0x2c7051["dUzre"](_0x2c7051["tnoTD"](_0x2c7051["jQMbK"](_0x2c7051["jQMbK"](_0x2c7051["tnoTD"](_0x2c7051["xXTik"](_0x2c7051["ekjXW"](_0x2c7051["yAQxz"](_0x2c7051["qdhUF"](_0x2c7051["tnoTD"](_0x2c7051["Dqrbk"](_0x2c7051["KodUf"](_0x2c7051["RaARX"](_0x2c7051["RaARX"](_0x2c7051["Dqrbk"](_0x2c7051["xXTik"](_0x2c7051["rdsLR"](_0x2c7051["Dqrbk"](_0x2c7051["RuhCL"](_0x2c7051["ekjXW"](_0x2c7051["jQMbK"](_0x2c7051["mwCaB"](_0x2c7051["kGEKn"](_0x2c7051["yAQxz"](_0x2c7051["rdsLR"](_0x2c7051["kHUcF"](_0x2c7051["Gdoea"], "\uD83D\uDCCC *Group:* " + _0x3f5af2 + '\x0a\x0a'), _0x2c7051["qpeda"]), '┃\x20' + _0x2c7051["DYNGK"](_0xfb0ba, _0x2c7051["gAlnS"]) + ':\x20' + _0x2c7051["ydJfw"](_0x4b2b86, _0x2c7051["stGnE"]) + '\x0a'), '┃\x20' + _0x2c7051["HCBNq"](_0xfb0ba, _0x2c7051["Jcnbt"]) + ':\x20' + _0x2c7051["ydJfw"](_0x4b2b86, _0x2c7051["Jyyiu"]) + '\x0a'), '┃\x20' + _0x2c7051["jCqBw"](_0xfb0ba, _0x2c7051["VPJKh"]) + ':\x20' + _0x2c7051["jCqBw"](_0x4b2b86, _0x2c7051["BImYZ"]) + '\x0a\x0a'), _0x2c7051["OeDfY"]), '┃\x20' + _0x2c7051["ydJfw"](_0xfb0ba, _0x2c7051["tNrBA"]) + ':\x20' + _0x2c7051["HCBNq"](_0x4b2b86, _0x2c7051["QSGht"]) + '\x0a'), '┃\x20' + _0x2c7051["yWyuh"](_0xfb0ba, _0x2c7051["PSJrq"]) + ':\x20' + _0x2c7051["HCBNq"](_0x4b2b86, _0x2c7051["zUjcV"]) + '\x0a'), '┃\x20' + _0x2c7051["ehWHT"](_0xfb0ba, _0x2c7051["ObyqR"]) + ':\x20' + _0x2c7051["gznCr"](_0x4b2b86, _0x2c7051["AonkZ"]) + '\x0a'), '┃\x20' + _0x2c7051["HCBNq"](_0xfb0ba, _0x2c7051["wRdQb"]) + ':\x20' + _0x2c7051["ehWHT"](_0x4b2b86, _0x2c7051["CMKQm"]) + '\x0a'), '┃\x20' + _0x2c7051["DYNGK"](_0xfb0ba, _0x2c7051["jwCXo"]) + ':\x20' + _0x2c7051["ydJfw"](_0x4b2b86, _0x2c7051["QmLZx"]) + '\x0a'), '┃\x20' + _0x2c7051["xiPdt"](_0xfb0ba, _0x2c7051["MeIdx"]) + ':\x20' + _0x2c7051["xSdNO"](_0x4b2b86, _0x2c7051["npbpd"]) + '\x0a'), '┃\x20' + _0x2c7051["ehWHT"](_0xfb0ba, _0x2c7051["vYFPD"]) + ':\x20' + _0x2c7051["ydJfw"](_0x4b2b86, _0x2c7051["bWXtP"]) + '\x0a'), '┃\x20' + _0x2c7051["gznCr"](_0xfb0ba, _0x2c7051["aPNZQ"]) + ':\x20' + _0x2c7051["ehWHT"](_0x4b2b86, _0x2c7051["Vlhbc"]) + '\x0a\x0a'), _0x2c7051["wqtKO"]), '┃\x20' + _0x2c7051["ydJfw"](_0xfb0ba, _0x2c7051["hpRuv"]) + ':\x20' + _0x2c7051["ehWHT"](_0x4b2b86, _0x2c7051["oJwwt"]) + '\x0a'), '┃\x20' + _0x2c7051["ehWHT"](_0xfb0ba, _0x2c7051["nUxBv"]) + ':\x20' + _0x2c7051["ehWHT"](_0x4b2b86, _0x2c7051["AAdQm"]) + '\x0a'), '┃\x20' + _0x2c7051["XPRyX"](_0xfb0ba, _0x2c7051["NWNhQ"]) + ':\x20' + _0x2c7051["pcqSK"](_0x4b2b86, _0x2c7051["Viyru"]) + '\x0a'), '┃\x20' + _0x2c7051["jCqBw"](_0xfb0ba, _0x2c7051["kGbLx"]) + ':\x20' + _0x2c7051["FfPpz"](_0x4b2b86, _0x2c7051["GGAni"]) + '\x0a'), '┃\x20' + _0x2c7051["ybPur"](_0xfb0ba, _0x2c7051["kXLho"]) + ':\x20' + _0x2c7051["yWyuh"](_0x4b2b86, _0x2c7051["kilxq"]) + '\x0a'), '┃\x20' + _0x2c7051["yWyuh"](_0xfb0ba, _0x2c7051["UIHye"]) + ':\x20' + _0x2c7051["wdkyi"](_0x4b2b86, _0x2c7051["KCrEw"]) + '\x0a'), '┃\x20' + _0x2c7051["ehWHT"](_0xfb0ba, _0x2c7051["FxLki"]) + ':\x20' + _0x2c7051["UdXxa"](_0x4b2b86, _0x2c7051["OtRue"]) + '\x0a\x0a'), _0x2c7051["ACsgh"]), '┃\x20' + _0x2c7051["HQGQp"](_0xfb0ba, _0x2c7051["xFxbo"]) + ':\x20' + _0x2c7051["ydJfw"](_0x4b2b86, _0x2c7051["BPfFk"]) + '\x0a'), '┃\x20' + _0x2c7051["Tpmqo"](_0xfb0ba, _0x2c7051["xGpwo"]) + ':\x20' + _0x2c7051["jCqBw"](_0x4b2b86, _0x2c7051["lmyOH"]) + '\x0a'), '┃\x20' + _0x2c7051["tSiGB"](_0xfb0ba, _0x2c7051["TQepl"]) + ':\x20' + _0x2c7051["bVZue"](_0x4b2b86, _0x2c7051["pprgG"]) + '\x0a\x0a'), _0x2c7051["mubSR"]), '┃\x20' + _0x2c7051["ehWHT"](_0xfb0ba, _0x2c7051["wjjNw"]) + ':\x20' + _0x2c7051["UdXxa"](_0x4b2b86, _0x2c7051["MxTBb"]) + '\x0a'), '┃\x20' + _0x2c7051["ojvdb"](_0xfb0ba, _0x2c7051["VEbbZ"]) + ':\x20' + _0x2c7051["ojvdb"](_0x4b2b86, _0x2c7051["UyFJj"]) + '\x0a\x0a'), _0x2c7051["HGDzS"]);
  return _0x2c7051["tSiGB"](_0x3cbf07, _0x6dbdc0);
};
