const {
    isBotAdmin,
    isSenderAdmin,
    jidToNum
  } = require("../lib/utils"),
  {
    isActive,
    getTopActive
  } = require("../lib/activeHelper");
module["exports"] = async _0x285e4c => {
  const _0x583bb9 = {
      'EifXi': function (_0x25d236, _0x2fd5f6) {
        return _0x25d236(_0x2fd5f6);
      },
      'ZGLkr': "\u274C This command can only be used in groups!",
      'WuVaZ': function (_0x5c7e5a, _0x4a3ae1, _0x3a4ce3, _0x43a2ba) {
        return _0x5c7e5a(_0x4a3ae1, _0x3a4ce3, _0x43a2ba);
      },
      'EGkFu': function (_0x162a7b, _0x2ed0af) {
        return _0x162a7b && _0x2ed0af;
      },
      'fcbJg': "\u274C Only admins can use this command!",
      'dgpmd': function (_0x49ea2b, _0x333e3b, _0x197f7f) {
        return _0x49ea2b(_0x333e3b, _0x197f7f);
      },
      'jIeOU': "\u274C I need to be an admin to promote members!",
      'jHhsR': function (_0x17bb38, _0x2fa83d) {
        return _0x17bb38(_0x2fa83d);
      },
      'eMuUu': "\u23F8\uFE0F *Active counter is OFF*\nUse `.active on` to enable tracking first.",
      'SgtBk': function (_0x113af8, _0x5837a2) {
        return _0x113af8 === _0x5837a2;
      },
      'cvALd': function (_0x5910a9, _0x4b46d9) {
        return _0x5910a9(_0x4b46d9);
      },
      'JZQoC': "\uD83D\uDCCA No active users to promote yet!",
      'RqovO': function (_0x43889d, _0x2a3f12) {
        return _0x43889d + _0x2a3f12;
      },
      'tcfTr': "@s.whatsapp.net",
      'ilmKg': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \u2B50 *PROACTIVE RESULTS*\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'BccHT': function (_0x360544, _0x4f30e2) {
        return _0x360544 > _0x4f30e2;
      },
      'xDJXn': "promote",
      'UwRAI': function (_0x25ad09, _0x16825e) {
        return _0x25ad09(_0x16825e);
      }
    },
    {
      reply: _0x1cbb1b,
      sock: _0x23bf3f,
      jid: _0xb0a5e4,
      fromGroup: _0x26f424,
      sender: _0x28d09c,
      isSudo: _0x2610ac
    } = _0x285e4c;
  if (!_0x26f424) return _0x583bb9["EifXi"](_0x1cbb1b, _0x583bb9["ZGLkr"]);
  const _0x43d56f = await _0x583bb9["WuVaZ"](isSenderAdmin, _0x23bf3f, _0xb0a5e4, _0x28d09c);
  if (_0x583bb9["EGkFu"](!_0x2610ac, !_0x43d56f)) return _0x583bb9["EifXi"](_0x1cbb1b, _0x583bb9["fcbJg"]);
  const _0x53310e = await _0x583bb9["dgpmd"](isBotAdmin, _0x23bf3f, _0xb0a5e4);
  if (!_0x53310e) return _0x583bb9["EifXi"](_0x1cbb1b, _0x583bb9["jIeOU"]);
  if (!_0x583bb9["EifXi"](isActive, _0xb0a5e4)) return _0x583bb9["jHhsR"](_0x1cbb1b, _0x583bb9["eMuUu"]);
  const _0x100b42 = _0x583bb9["dgpmd"](getTopActive, _0xb0a5e4, 3)["filter"](_0x50a13b => _0x50a13b["count"] > 0);
  if (_0x583bb9["SgtBk"](_0x100b42["length"], 0)) return _0x583bb9["cvALd"](_0x1cbb1b, _0x583bb9["JZQoC"]);
  const _0x77501b = await _0x23bf3f["groupMetadata"](_0xb0a5e4),
    _0x3991d5 = new Set(_0x77501b["participants"]["filter"](_0x1a0328 => _0x1a0328["admin"] === "admin" || _0x1a0328["admin"] === "superadmin")["map"](_0x551b89 => jidToNum(_0x551b89['id']))),
    _0x3642d8 = [],
    _0x1e8448 = [],
    _0x344896 = [];
  for (const _0x22b99d of _0x100b42) {
    _0x344896["push"](_0x583bb9["RqovO"](_0x22b99d["num"], _0x583bb9["tcfTr"])), _0x3991d5["has"](_0x22b99d["num"]) ? _0x1e8448["push"](_0x22b99d) : _0x3642d8["push"](_0x22b99d);
  }
  let _0x313b97 = _0x583bb9["ilmKg"];
  if (_0x583bb9["BccHT"](_0x3642d8["length"], 0)) {
    const _0x4be57e = _0x3642d8["map"](_0x49e4d1 => _0x49e4d1["num"] + "@s.whatsapp.net");
    try {
      await _0x23bf3f["groupParticipantsUpdate"](_0xb0a5e4, _0x4be57e, _0x583bb9["xDJXn"]), _0x313b97 += "\u2705 *Promoted (" + _0x3642d8["length"] + "):*\n", _0x3642d8["forEach"]((_0x55fc2e, _0x3bbf0b) => {
        const _0x27fec7 = ['🥇', '🥈', '🥉'];
        _0x313b97 += _0x27fec7[_0x3bbf0b] + '\x20@' + _0x55fc2e["num"] + " \u2014 \uD83D\uDCAC" + _0x55fc2e["count"] + " msgs\n";
      });
    } catch (_0x5580f5) {
      _0x313b97 += "\u274C Failed to promote: " + _0x5580f5["message"] + '\x0a';
    }
  }
  _0x583bb9["BccHT"](_0x1e8448["length"], 0) && (_0x313b97 += "\n\uD83D\uDE0E *Already Admin (" + _0x1e8448["length"] + "):*\n", _0x1e8448["forEach"]((_0x32348d, _0x3f328a) => {
    _0x313b97 += "\u2022 @" + _0x32348d["num"] + " \u2014 \uD83D\uDCAC" + _0x32348d["count"] + " msgs\n";
  })), await _0x583bb9["UwRAI"](_0x1cbb1b, {
    'text': _0x313b97,
    'mentions': _0x344896
  });
};
