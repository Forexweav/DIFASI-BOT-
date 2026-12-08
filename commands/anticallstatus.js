const {
  getStatus,
  getMessage
} = require("../lib/anticallhelper");
module["exports"] = async _0x4185de => {
  const _0x4033a0 = {
      'LhtcI': function (_0x59f833, _0x52345f) {
        return _0x59f833(_0x52345f);
      },
      'LDeIT': function (_0x4b2206, _0x52db04) {
        return _0x4b2206 + _0x52db04;
      },
      'lFkGV': function (_0x55f191, _0x4f6dc8) {
        return _0x55f191 + _0x4f6dc8;
      },
      'tqQSS': "\u274C *ACCESS DENIED*\n",
      'HWBqn': "\uD83D\uDD12 Owner/Sudo only command.\n",
      'Dnzqo': function (_0x5873ff) {
        return _0x5873ff();
      },
      'hVzRe': function (_0x50fb16, _0x2df621) {
        return _0x50fb16(_0x2df621);
      },
      'AcZwZ': function (_0x546094, _0x5d6e77) {
        return _0x546094 + _0x5d6e77;
      },
      'zFTfj': function (_0x9859b7, _0x5ebc7f) {
        return _0x9859b7 + _0x5ebc7f;
      },
      'DzYpr': "\uD83D\uDCCA *ANTI-CALL STATUS*\n",
      'NPJmv': "\u2705 Yes",
      'xAAJB': "\u274C No",
      'ybqSE': "\uD83D\uDCAC *Current Message:*\n",
      'hWWPI': "\uD83D\uDEE0\uFE0F *COMMANDS:*\n",
      'tbFEN': "\u2022 .anticallmode \u2014 Switch modes\n",
      'vSHCA': "\u2022 .anticallmsg \u2014 Set message\n",
      'XRbVA': "\u2022 .anticallreset \u2014 Reset defaults\n",
      'vQJtj': "\u2022 .anticalltest \u2014 Test message\n"
    },
    {
      reply: _0x2fdea5,
      isSudo: _0x378c26
    } = _0x4185de;
  if (!_0x378c26) return _0x4033a0["LhtcI"](_0x2fdea5, _0x4033a0["LDeIT"](_0x4033a0["lFkGV"](_0x4033a0["tqQSS"], _0x4033a0["HWBqn"]), ''));
  const _0x103fdb = _0x4033a0["Dnzqo"](getStatus),
    _0x2b859b = _0x4033a0["Dnzqo"](getMessage);
  return _0x4033a0["hVzRe"](_0x2fdea5, _0x4033a0["LDeIT"](_0x4033a0["lFkGV"](_0x4033a0["LDeIT"](_0x4033a0["lFkGV"](_0x4033a0["LDeIT"](_0x4033a0["LDeIT"](_0x4033a0["LDeIT"](_0x4033a0["lFkGV"](_0x4033a0["lFkGV"](_0x4033a0["LDeIT"](_0x4033a0["AcZwZ"](_0x4033a0["zFTfj"](_0x4033a0["DzYpr"], "\uD83D\uDD18 *Enabled:* " + (_0x103fdb["enabled"] ? _0x4033a0["NPJmv"] : _0x4033a0["xAAJB"]) + '\x0a'), "\uD83C\uDF9A\uFE0F *Mode:* " + _0x103fdb["mode"]["toUpperCase"]() + '\x0a'), "\uD83D\uDD14 *Notify Owner:* " + (_0x103fdb["notifyOwner"] ? _0x4033a0["NPJmv"] : _0x4033a0["xAAJB"]) + '\x0a'), "\uD83D\uDCDD *Custom Message:* " + (_0x103fdb["useCustomMessage"] ? _0x4033a0["NPJmv"] : _0x4033a0["xAAJB"]) + '\x0a'), _0x4033a0["ybqSE"]), '_' + _0x2b859b + '_\x0a'), _0x4033a0["hWWPI"]), _0x4033a0["tbFEN"]), _0x4033a0["vSHCA"]), _0x4033a0["XRbVA"]), _0x4033a0["vQJtj"]), ''));
};
