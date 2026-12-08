const {
  setCustomMessage,
  getMessage
} = require("../lib/anticallhelper");
module["exports"] = async _0x1363cb => {
  const _0x591de8 = {
      'laPgi': function (_0x2e1854, _0x148586) {
        return _0x2e1854(_0x148586);
      },
      'wqacj': function (_0x5b2702, _0x3bbc38) {
        return _0x5b2702 + _0x3bbc38;
      },
      'omnBx': function (_0x1e9d3a, _0x471d54) {
        return _0x1e9d3a + _0x471d54;
      },
      'rXwJc': "\u274C *ACCESS DENIED*\n",
      'kncWQ': "\uD83D\uDD12 Owner/Sudo only command.\n",
      'pxYZu': function (_0x583f79) {
        return _0x583f79();
      },
      'JqpzI': function (_0x2b3fcc, _0x5d88cb) {
        return _0x2b3fcc + _0x5d88cb;
      },
      'BruIX': function (_0x54a6fd, _0x2dacb6) {
        return _0x54a6fd + _0x2dacb6;
      },
      'LzhWk': function (_0x2516a9, _0x43da57) {
        return _0x2516a9 + _0x43da57;
      },
      'joBfj': function (_0x170680, _0x5afee6) {
        return _0x170680 + _0x5afee6;
      },
      'EgAHI': function (_0x445eab, _0x27e6eb) {
        return _0x445eab + _0x27e6eb;
      },
      'jTAAg': function (_0x4b13e9, _0x5fd4bb) {
        return _0x4b13e9 + _0x5fd4bb;
      },
      'mEeUD': function (_0x581508, _0x4a7322) {
        return _0x581508 + _0x4a7322;
      },
      'wukUs': "\uD83D\uDCDD *ANTI-CALL MESSAGE*\n",
      'iHuYW': "*Current message:*\n",
      'cmhqb': "\uD83D\uDEE0\uFE0F *USAGE:*\n",
      'Uaseo': ".anticallmsg <your message>\n",
      'jyYyS': "*Variables:*\n",
      'wBCSE': "\u2022 {caller} \u2014 Callers number\n",
      'yNmld': "\u2022 {me} \u2014 Bot name\n",
      'PKWCX': "\u2022 {calltype} \u2014 voice/video\n",
      'zKJzc': "\u2022 {time} \u2014 Current time\n",
      'wvOnj': "*Example:*\n",
      'ASmSE': ".anticallmsg Hey {caller}, {me} is busy!\n",
      'PQdFf': function (_0x4fd71e, _0x49bea1) {
        return _0x4fd71e(_0x49bea1);
      },
      'UCvUb': "2567XXXXXXX",
      'wCYUa': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'JOzTA': "voice",
      'grxhq': "en-KE",
      'crtLW': "Africa/Nairobi",
      'jnoCO': function (_0x4f2c68, _0x31283b) {
        return _0x4f2c68 + _0x31283b;
      },
      'xGfTA': function (_0x479ca0, _0x45673e) {
        return _0x479ca0 + _0x45673e;
      },
      'eDcBr': "\u2705 *MESSAGE SET*\n",
      'iVokp': "\uD83D\uDCDD *Preview:*\n",
      'YUoXL': function (_0x4011a6, _0x4785d2) {
        return _0x4011a6(_0x4785d2);
      },
      'GqgRq': function (_0x4edfce, _0xfaf12b) {
        return _0x4edfce + _0xfaf12b;
      },
      'eBVaa': function (_0x24eb86, _0x1fcc58) {
        return _0x24eb86 + _0x1fcc58;
      },
      'ouCJw': "\u274C *FAILED*\n",
      'flxos': "Could not save message.\n"
    },
    {
      reply: _0x3e15aa,
      args: _0x200e45,
      isSudo: _0x162551,
      sock: _0x1514f7
    } = _0x1363cb;
  if (!_0x162551) return _0x591de8["laPgi"](_0x3e15aa, _0x591de8["wqacj"](_0x591de8["omnBx"](_0x591de8["rXwJc"], _0x591de8["kncWQ"]), ''));
  const _0x21f2af = _0x200e45["join"]('\x20');
  if (!_0x21f2af) {
    const _0xa80eed = _0x591de8["pxYZu"](getMessage);
    return _0x591de8["laPgi"](_0x3e15aa, _0x591de8["omnBx"](_0x591de8["JqpzI"](_0x591de8["BruIX"](_0x591de8["wqacj"](_0x591de8["LzhWk"](_0x591de8["LzhWk"](_0x591de8["joBfj"](_0x591de8["EgAHI"](_0x591de8["EgAHI"](_0x591de8["jTAAg"](_0x591de8["BruIX"](_0x591de8["mEeUD"](_0x591de8["wukUs"], _0x591de8["iHuYW"]), '_' + _0xa80eed + '_\x0a'), _0x591de8["cmhqb"]), _0x591de8["Uaseo"]), _0x591de8["jyYyS"]), _0x591de8["wBCSE"]), _0x591de8["yNmld"]), _0x591de8["PKWCX"]), _0x591de8["zKJzc"]), _0x591de8["wvOnj"]), _0x591de8["ASmSE"]), ''));
  }
  const _0x23be4e = _0x591de8["PQdFf"](setCustomMessage, _0x21f2af);
  if (_0x23be4e) {
    const _0x36809d = _0x21f2af["replace"](/{caller}/gi, _0x591de8["UCvUb"])["replace"](/{me}/gi, _0x1514f7["user"]?.["name"] || _0x591de8["wCYUa"])["replace"](/{calltype}/gi, _0x591de8["JOzTA"])["replace"](/{time}/gi, new Date()["toLocaleString"](_0x591de8["grxhq"], {
      'timeZone': _0x591de8["crtLW"]
    }));
    return _0x591de8["laPgi"](_0x3e15aa, _0x591de8["omnBx"](_0x591de8["jnoCO"](_0x591de8["xGfTA"](_0x591de8["eDcBr"], _0x591de8["iVokp"]), '_' + _0x36809d + '_\x0a'), ''));
  } else return _0x591de8["YUoXL"](_0x3e15aa, _0x591de8["GqgRq"](_0x591de8["eBVaa"](_0x591de8["ouCJw"], _0x591de8["flxos"]), ''));
};
