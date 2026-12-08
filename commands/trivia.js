const axios = require("axios"),
  activeGames = new Map();
module["exports"] = async _0x12fc19 => {
  const _0x1b09c9 = {
      'cALys': function (_0x50757b, _0x252219) {
        return _0x50757b + _0x252219;
      },
      'ISUXq': function (_0x12af64, _0x1e2466) {
        return _0x12af64 === _0x1e2466;
      },
      'vBDsy': "start",
      'vDVXa': function (_0x22ae69, _0x58c902) {
        return _0x22ae69(_0x58c902);
      },
      'UBVeW': "\u274C A trivia game is already running in this chat!",
      'nCYYt': "https://opentdb.com/api.php?amount=1&type=multiple",
      'aGyzP': function (_0x251f08, _0x24ab8a) {
        return _0x251f08 - _0x24ab8a;
      },
      'cpjBP': function (_0x1eb70a, _0x381e1b) {
        return _0x1eb70a > _0x381e1b;
      },
      'kALxN': function (_0x2ef537, _0x153864) {
        return _0x2ef537 * _0x153864;
      },
      'WLMas': function (_0x5a4af4, _0xb6be19, _0x2b8b72) {
        return _0x5a4af4(_0xb6be19, _0x2b8b72);
      },
      'yiFVN': function (_0xb5e135, _0x285a1a) {
        return _0xb5e135(_0x285a1a);
      },
      'RQbKf': "\u274C Failed to fetch trivia question. Try again later.",
      'mccDW': function (_0x89ef07, _0x3762a6) {
        return _0x89ef07(_0x3762a6);
      },
      'XcAkq': "\u274C No active trivia game in this chat!",
      'iOiuO': function (_0x297dd6, _0x5b5705) {
        return _0x297dd6(_0x5b5705);
      },
      'lMdOB': function (_0x5bafda, _0x40b865) {
        return _0x5bafda(_0x40b865);
      },
      'QclcU': function (_0x3746d8, _0x25c3ce) {
        return _0x3746d8(_0x25c3ce);
      }
    },
    {
      sock: _0x4a90ac,
      jid: _0x40768a,
      msg: _0x4b444d,
      args: _0x379282,
      reply: _0x1b8fbe
    } = _0x12fc19,
    _0x341ef1 = _0x379282[0]?.["toLowerCase"](),
    _0x2ecd17 = _0x379282[1]?.["toUpperCase"]();
  if (!_0x341ef1 || _0x1b09c9["ISUXq"](_0x341ef1, _0x1b09c9["vBDsy"])) {
    if (activeGames["has"](_0x40768a)) return _0x1b09c9["vDVXa"](_0x1b8fbe, _0x1b09c9["UBVeW"]);
    try {
      const _0x531182 = await axios["get"](_0x1b09c9["nCYYt"]),
        _0x2dc6bc = _0x531182["data"]["results"][0],
        _0x1650b3 = [..._0x2dc6bc["incorrect_answers"], _0x2dc6bc["correct_answer"]];
      for (let _0x404657 = _0x1b09c9["aGyzP"](_0x1650b3["length"], 1); _0x1b09c9["cpjBP"](_0x404657, 0); _0x404657--) {
        const _0x1b92e0 = Math["floor"](_0x1b09c9["kALxN"](Math["random"](), _0x1b09c9["cALys"](_0x404657, 1)));
        [_0x1650b3[_0x404657], _0x1650b3[_0x1b92e0]] = [_0x1650b3[_0x1b92e0], _0x1650b3[_0x404657]];
      }
      const _0x3ee3da = {
          'question': _0x2dc6bc["question"],
          'correctAnswer': _0x2dc6bc["correct_answer"],
          'options': _0x1650b3,
          'answerMap': {},
          'startTime': Date["now"]()
        },
        _0x4cceb1 = ['A', 'B', 'C', 'D'];
      _0x1650b3["forEach"]((_0x1ff1fc, _0x466fd2) => {
        _0x3ee3da["answerMap"][_0x4cceb1[_0x466fd2]] = _0x1ff1fc;
      }), activeGames["set"](_0x40768a, _0x3ee3da);
      let _0x10ab88 = "\uD83E\uDDE0 *TRIVIA TIME!*\n\n";
      _0x10ab88 += '❓\x20' + _0x3ee3da["question"] + '\x0a\x0a', _0x4cceb1["forEach"](_0x543af0 => {
        _0x10ab88 += '*' + _0x543af0 + '*\x20' + _0x3ee3da["answerMap"][_0x543af0] + '\x0a';
      }), _0x10ab88 += "\n_You have 30 seconds to answer_\n", _0x10ab88 += "Reply with: .trivia A / B / C / D", await _0x4a90ac["sendMessage"](_0x40768a, {
        'text': _0x10ab88
      }, {
        'quoted': _0x4b444d
      }), _0x1b09c9["WLMas"](setTimeout, async () => {
        if (!activeGames["has"](_0x40768a)) return;
        const _0x4e0973 = activeGames["get"](_0x40768a);
        await _0x4a90ac["sendMessage"](_0x40768a, {
          'text': _0x1b09c9["cALys"](_0x1b09c9["cALys"]("\u23F0 *TIME UP!*\n\n", "The correct answer was:\n"), '*' + _0x4e0973["correctAnswer"] + '*')
        }), activeGames["delete"](_0x40768a);
      }, 30000);
    } catch (_0xf92729) {
      console["error"](_0xf92729), await _0x1b09c9["yiFVN"](_0x1b8fbe, _0x1b09c9["RQbKf"]);
    }
    return;
  }
  if (['a', 'b', 'c', 'd']["includes"](_0x341ef1)) {
    const _0x42dba6 = activeGames["get"](_0x40768a);
    if (!_0x42dba6) return _0x1b09c9["mccDW"](_0x1b8fbe, _0x1b09c9["XcAkq"]);
    const _0x5d01b0 = _0x341ef1["toUpperCase"](),
      _0x52a89f = Object["keys"](_0x42dba6["answerMap"])["find"](_0x4ce10e => _0x42dba6["answerMap"][_0x4ce10e] === _0x42dba6["correctAnswer"]);
    _0x1b09c9["ISUXq"](_0x5d01b0, _0x52a89f) ? await _0x1b09c9["iOiuO"](_0x1b8fbe, "\u2705 *Correct!* The answer is **" + _0x42dba6["correctAnswer"] + '**') : await _0x1b09c9["lMdOB"](_0x1b8fbe, "\u274C Wrong! The correct answer was **" + _0x42dba6["correctAnswer"] + '**');
    activeGames["delete"](_0x40768a);
    return;
  }
  await _0x1b09c9["QclcU"](_0x1b8fbe, _0x1b09c9["cALys"](_0x1b09c9["cALys"](_0x1b09c9["cALys"]("\uD83E\uDDE0 *TRIVIA*\n\n", "\u2022 .trivia \u2192 Start new trivia question\n"), "\u2022 .trivia A / B / C / D \u2192 Answer the question\n\n"), "_Answer within 30 seconds or it will auto-reveal_"));
};
