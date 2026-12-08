const {
  isBotAdmin,
  numToJid,
  jidToNum
} = require("../lib/utils");
module["exports"] = async _0x485b8e => {
  const _0x42e5ba = {
      'CjuBA': function (_0x49e461, _0x59ac3c) {
        return _0x49e461(_0x59ac3c);
      },
      'fCLSX': "\u274C This command can only be used in groups!",
      'KMdwI': "\u274C Only owner and sudo users can use this command!",
      'kTcGU': function (_0x3538bf, _0x1f9ac8, _0x199d37) {
        return _0x3538bf(_0x1f9ac8, _0x199d37);
      },
      'GOyOu': "\u274C Provide a number to add!\n_Example: .add YOUR_WHATSAPP_NUMBER_",
      'iJfyc': "add",
      'zEkEZ': function (_0x4eb4ac, _0x1ec5d6) {
        return _0x4eb4ac === _0x1ec5d6;
      },
      'ygSJg': "200",
      'DqLWd': function (_0x191a8b, _0x5a78cf) {
        return _0x191a8b(_0x5a78cf);
      },
      'NCRFC': function (_0xc7b9ff, _0x4fdcbb) {
        return _0xc7b9ff + _0x4fdcbb;
      },
      'FKMPt': function (_0x37bff3, _0x1ec6de) {
        return _0x37bff3 + _0x1ec6de;
      },
      'YOfdT': function (_0x3ce634, _0x29d79e) {
        return _0x3ce634 + _0x29d79e;
      },
      'rYntL': "\u2795 *ADDED*\n",
      'aQXNZ': "\u2705 *+",
      'Oizgd': "* has been added!\n",
      'YjmDD': "\u2139\uFE0F _Added without admin rights (group allows it)_\n",
      'zFmvm': function (_0xe82cd, _0x47530e) {
        return _0xe82cd === _0x47530e;
      },
      'ZiXAV': "403",
      'qalwr': function (_0x3af12d, _0x61d79c) {
        return _0x3af12d(_0x61d79c);
      },
      'SQFbP': function (_0x210915, _0xf35a50) {
        return _0x210915 + _0xf35a50;
      },
      'ZsVmC': function (_0x5dd72b, _0x53f35e) {
        return _0x5dd72b + _0x53f35e;
      },
      'Ruxza': function (_0x3e6fad, _0x897032) {
        return _0x3e6fad + _0x897032;
      },
      'JUiyd': "\u2795 *ADD*\n",
      'rLwTL': "\u274C *+",
      'FhikE': "* has privacy settings on\n",
      'sNbWG': "\u2139\uFE0F _They need to join via invite link_\n",
      'fJAzO': function (_0x4447ab, _0x7d24a8) {
        return _0x4447ab === _0x7d24a8;
      },
      'URTxf': "409",
      'zSjNT': function (_0x2408e0, _0x1f829f) {
        return _0x2408e0 + _0x1f829f;
      },
      'emWWv': "\uD83D\uDE0C *+",
      'LOyrx': "* is already in the group!\n",
      'VzfgN': function (_0x5d5582, _0x1b9123) {
        return _0x5d5582(_0x1b9123);
      },
      'jFZIJ': function (_0x4b0a88, _0x4cb02e) {
        return _0x4b0a88 + _0x4cb02e;
      },
      'AhCIT': function (_0x1315d6, _0x589b40) {
        return _0x1315d6 + _0x589b40;
      },
      'PnCCX': function (_0x56ca86, _0x5c7711) {
        return _0x56ca86 + _0x5c7711;
      },
      'qIQNy': "\u26A0\uFE0F Could not add *+",
      'zntyt': function (_0x255bfd, _0x402ca7) {
        return _0x255bfd + _0x402ca7;
      },
      'HBHeB': function (_0x12c738, _0x8981eb) {
        return _0x12c738 + _0x8981eb;
      },
      'WuXzB': "\u274C _Unknown error (status: ",
      'jjUWX': ")_\n",
      'srhgQ': "\u2139\uFE0F _I may need admin rights in this group_\n",
      'iabUj': function (_0x39e373, _0x5b03fb) {
        return _0x39e373 + _0x5b03fb;
      },
      'dMWZa': function (_0x58cc81, _0x8f848) {
        return _0x58cc81 + _0x8f848;
      },
      'GJlPA': function (_0x333362, _0x465364) {
        return _0x333362 + _0x465364;
      },
      'JVvMW': "\u274C Failed to add: ",
      'LwQFZ': "\u2139\uFE0F _Try making me an admin, or check if group allows member invites_\n"
    },
    {
      reply: _0x1726d6,
      sock: _0xed8579,
      jid: _0x2c7d19,
      fromGroup: _0x1ace89,
      args: _0x3ca520,
      isSudo: _0x4e78df,
      sender: _0x5f010a
    } = _0x485b8e;
  if (!_0x1ace89) return _0x42e5ba["CjuBA"](_0x1726d6, _0x42e5ba["fCLSX"]);
  if (!_0x4e78df) return _0x42e5ba["CjuBA"](_0x1726d6, _0x42e5ba["KMdwI"]);
  const _0x1b146d = await _0x42e5ba["kTcGU"](isBotAdmin, _0xed8579, _0x2c7d19),
    _0x4276f8 = _0x3ca520[0]?.["replace"](/[^0-9]/g, '');
  if (!_0x4276f8) return _0x42e5ba["CjuBA"](_0x1726d6, _0x42e5ba["GOyOu"]);
  const _0x2a9214 = _0x42e5ba["CjuBA"](numToJid, _0x4276f8);
  try {
    const _0x1da59d = await _0xed8579["groupParticipantsUpdate"](_0x2c7d19, [_0x2a9214], _0x42e5ba["iJfyc"]),
      _0x3ec2aa = _0x1da59d?.[0]?.["status"];
    if (_0x42e5ba["zEkEZ"](_0x3ec2aa, _0x42e5ba["ygSJg"])) return _0x42e5ba["DqLWd"](_0x1726d6, _0x42e5ba["NCRFC"](_0x42e5ba["NCRFC"](_0x42e5ba["FKMPt"](_0x42e5ba["FKMPt"](_0x42e5ba["YOfdT"](_0x42e5ba["rYntL"], _0x42e5ba["aQXNZ"]), _0x4276f8), _0x42e5ba["Oizgd"]), _0x1b146d ? '' : _0x42e5ba["YjmDD"]), ''));else {
      if (_0x42e5ba["zFmvm"](_0x3ec2aa, _0x42e5ba["ZiXAV"])) return _0x42e5ba["qalwr"](_0x1726d6, _0x42e5ba["SQFbP"](_0x42e5ba["ZsVmC"](_0x42e5ba["Ruxza"](_0x42e5ba["Ruxza"](_0x42e5ba["Ruxza"](_0x42e5ba["JUiyd"], _0x42e5ba["rLwTL"]), _0x4276f8), _0x42e5ba["FhikE"]), _0x42e5ba["sNbWG"]), ''));else return _0x42e5ba["fJAzO"](_0x3ec2aa, _0x42e5ba["URTxf"]) ? _0x42e5ba["DqLWd"](_0x1726d6, _0x42e5ba["NCRFC"](_0x42e5ba["zSjNT"](_0x42e5ba["FKMPt"](_0x42e5ba["YOfdT"](_0x42e5ba["JUiyd"], _0x42e5ba["emWWv"]), _0x4276f8), _0x42e5ba["LOyrx"]), '')) : _0x42e5ba["VzfgN"](_0x1726d6, _0x42e5ba["Ruxza"](_0x42e5ba["jFZIJ"](_0x42e5ba["jFZIJ"](_0x42e5ba["AhCIT"](_0x42e5ba["PnCCX"](_0x42e5ba["JUiyd"], _0x42e5ba["qIQNy"]), _0x4276f8), '*\x0a'), _0x1b146d ? _0x42e5ba["zntyt"](_0x42e5ba["HBHeB"](_0x42e5ba["WuXzB"], _0x3ec2aa), _0x42e5ba["jjUWX"]) : _0x42e5ba["srhgQ"]), ''));
    }
  } catch (_0x377591) {
    return _0x42e5ba["CjuBA"](_0x1726d6, _0x42e5ba["iabUj"](_0x42e5ba["zSjNT"](_0x42e5ba["ZsVmC"](_0x42e5ba["dMWZa"](_0x42e5ba["GJlPA"](_0x42e5ba["JUiyd"], _0x42e5ba["JVvMW"]), _0x377591["message"]), '\x0a'), _0x1b146d ? '' : _0x42e5ba["LwQFZ"]), ''));
  }
};
