const {
    randItem
  } = require("../lib/utils"),
  quizzes = [{
    'q': "What is the capital of Kenya?",
    'options': ["A. Mombasa", "B. Nairobi", "C. Kisumu", "D. Nakuru"],
    'answer': 'B',
    'explanation': "Nairobi is the capital and largest city of Kenya \uD83C\uDDF0\uD83C\uDDEA"
  }, {
    'q': "How many planets are in our Solar System?",
    'options': ["A. 7", "B. 9", "C. 8", "D. 10"],
    'answer': 'C',
    'explanation': "There are 8 planets after Pluto was reclassified in 2006 \uD83E\uDE90"
  }, {
    'q': "What is the chemical symbol for Water?",
    'options': ["A. WA", "B. H2O", "C. HO2", "D. OW"],
    'answer': 'B',
    'explanation': "H2O \u2014 2 Hydrogen atoms + 1 Oxygen atom \uD83D\uDCA7"
  }, {
    'q': "Who painted the Mona Lisa?",
    'options': ["A. Picasso", "B. Van Gogh", "C. Da Vinci", "D. Rembrandt"],
    'answer': 'C',
    'explanation': "Leonardo da Vinci painted the Mona Lisa around 1503 \uD83C\uDFA8"
  }, {
    'q': "What is the largest ocean on Earth?",
    'options': ["A. Atlantic", "B. Indian", "C. Arctic", "D. Pacific"],
    'answer': 'D',
    'explanation': "The Pacific Ocean covers about 165 million km\xB2 \uD83C\uDF0A"
  }, {
    'q': "How many sides does a hexagon have?",
    'options': ["A. 5", "B. 6", "C. 7", "D. 8"],
    'answer': 'B',
    'explanation': "Hexa means 6 in Greek \uD83D\uDD37"
  }, {
    'q': "What is the fastest land animal?",
    'options': ["A. Lion", "B. Horse", "C. Cheetah", "D. Leopard"],
    'answer': 'C',
    'explanation': "Cheetahs can reach speeds of up to 112 km/h! \uD83D\uDC06"
  }, {
    'q': "In which year did World War II end?",
    'options': ["A. 1943", "B. 1944", "C. 1945", "D. 1946"],
    'answer': 'C',
    'explanation': "World War II ended in 1945 with Allied victory \u270C\uFE0F"
  }, {
    'q': "What is the smallest country in the world?",
    'options': ["A. Monaco", "B. San Marino", "C. Vatican City", "D. Liechtenstein"],
    'answer': 'C',
    'explanation': "Vatican City covers just 0.44 km\xB2 \uD83C\uDDFB\uD83C\uDDE6"
  }, {
    'q': "What is 15% of 200?",
    'options': ["A. 25", "B. 30", "C. 35", "D. 40"],
    'answer': 'B',
    'explanation': "15% \xD7 200 = 30 \uD83D\uDD22"
  }, {
    'q': "Which planet is known as the Red Planet?",
    'options': ["A. Venus", "B. Jupiter", "C. Mars", "D. Saturn"],
    'answer': 'C',
    'explanation': "Mars appears red due to iron oxide on its surface \uD83D\uDD34"
  }, {
    'q': "What language has the most native speakers?",
    'options': ["A. English", "B. Spanish", "C. Hindi", "D. Mandarin"],
    'answer': 'D',
    'explanation': "Mandarin Chinese has the most native speakers worldwide \uD83C\uDDE8\uD83C\uDDF3"
  }, {
    'q': "What is the hardest natural substance on Earth?",
    'options': ["A. Gold", "B. Iron", "C. Diamond", "D. Quartz"],
    'answer': 'C',
    'explanation': "Diamond scores 10 on the Mohs hardness scale \uD83D\uDC8E"
  }, {
    'q': "How many bones are in the adult human body?",
    'options': ["A. 196", "B. 206", "C. 216", "D. 226"],
    'answer': 'B',
    'explanation': "Adults have 206 bones \u2014 babies are born with around 270! \uD83E\uDDB4"
  }, {
    'q': "Which continent is the largest by area?",
    'options': ["A. Americas", "B. Africa", "C. Asia", "D. Antarctica"],
    'answer': 'C',
    'explanation': "Asia covers about 44.6 million km\xB2 \uD83C\uDF0F"
  }],
  activeQuizzes = new Map();
module["exports"] = async _0x54971d => {
  const _0x383817 = {
      'jwdSd': function (_0x5f2c14, _0x3098f5) {
        return _0x5f2c14(_0x3098f5);
      },
      'NsSFu': "\u274C No active quiz! Start one with *.quiz*",
      'oYVbb': function (_0x222f9e, _0x2904cd) {
        return _0x222f9e === _0x2904cd;
      },
      'ULWfK': function (_0x268d21, _0x270f03) {
        return _0x268d21 + _0x270f03;
      },
      'HLLPY': function (_0x2a2ad4, _0xef5cc2) {
        return _0x2a2ad4 + _0xef5cc2;
      },
      'oFEMW': "\u2705 *Correct Answer!* \uD83C\uDF89\n\uD83D\uDCA1 _",
      'NxWGO': function (_0x19251c, _0x5d64ae) {
        return _0x19251c + _0x5d64ae;
      },
      'TYpvo': function (_0x986ffc, _0x300694) {
        return _0x986ffc + _0x300694;
      },
      'wCdOj': function (_0x3011cc, _0x3abc5c) {
        return _0x3011cc + _0x3abc5c;
      },
      'rwZSP': "\u274C *Wrong!* The correct answer was *",
      'FRIjU': "*\n\uD83D\uDCA1 _",
      'HWoyO': function (_0xe61743, _0x4a125) {
        return _0xe61743(_0x4a125);
      },
      'pfOwq': function (_0x99be17, _0x4f75d2) {
        return _0x99be17 + _0x4f75d2;
      },
      'zZUJO': function (_0x180142, _0x386c8c) {
        return _0x180142 + _0x386c8c;
      },
      'nOsCO': function (_0x3efb9f, _0x385df9) {
        return _0x3efb9f + _0x385df9;
      },
      'rbnOI': function (_0x2a80f7, _0x1637c1) {
        return _0x2a80f7 + _0x1637c1;
      },
      'aaViH': function (_0x266fa6, _0xfe95eb) {
        return _0x266fa6 + _0xfe95eb;
      },
      'akQru': function (_0x251060, _0x48fa18) {
        return _0x251060 + _0x48fa18;
      },
      'EYFxY': function (_0x3bb237, _0x36fddd) {
        return _0x3bb237 + _0x36fddd;
      },
      'dYJmq': function (_0x266c80, _0x16ad44) {
        return _0x266c80 + _0x16ad44;
      },
      'fhsZe': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'yeAyd': "\u2503 \uD83E\uDDE0 *QUIZ TIME!*\n",
      'PdkoU': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'hhJUe': "\u2503 \u2753 ",
      'qyljA': "\u2503 \uD83D\uDCAC Reply with *.quiz A/B/C/D* to answer!\n",
      'uyKyU': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    },
    {
      reply: _0x7c3253,
      jid: _0x9be692,
      args: _0x8e136a
    } = _0x54971d,
    _0x2ca033 = _0x8e136a[0]?.["toUpperCase"]();
  if (_0x2ca033 && ['A', 'B', 'C', 'D']["includes"](_0x2ca033)) {
    const _0x557186 = activeQuizzes["get"](_0x9be692);
    if (!_0x557186) return _0x383817["jwdSd"](_0x7c3253, _0x383817["NsSFu"]);
    const _0x58256d = _0x383817["oYVbb"](_0x2ca033, _0x557186["answer"]);
    return activeQuizzes["delete"](_0x9be692), _0x58256d ? _0x383817["jwdSd"](_0x7c3253, _0x383817["ULWfK"](_0x383817["HLLPY"](_0x383817["oFEMW"], _0x557186["explanation"]), '_')) : _0x383817["jwdSd"](_0x7c3253, _0x383817["NxWGO"](_0x383817["TYpvo"](_0x383817["wCdOj"](_0x383817["NxWGO"](_0x383817["rwZSP"], _0x557186["answer"]), _0x383817["FRIjU"]), _0x557186["explanation"]), '_'));
  }
  const _0x4193c0 = _0x383817["jwdSd"](randItem, quizzes);
  activeQuizzes["set"](_0x9be692, _0x4193c0), await _0x383817["HWoyO"](_0x7c3253, _0x383817["TYpvo"](_0x383817["pfOwq"](_0x383817["zZUJO"](_0x383817["nOsCO"](_0x383817["rbnOI"](_0x383817["wCdOj"](_0x383817["zZUJO"](_0x383817["aaViH"](_0x383817["NxWGO"](_0x383817["akQru"](_0x383817["EYFxY"](_0x383817["dYJmq"](_0x383817["fhsZe"], _0x383817["yeAyd"]), _0x383817["PdkoU"]), _0x383817["fhsZe"]), _0x383817["hhJUe"]), _0x4193c0['q']), '\x0a'), '┃\x0a'), _0x4193c0["options"]["map"](_0x24ce27 => '┃\x20' + _0x24ce27)["join"]('\x0a')), '\x0a'), '┃\x0a'), _0x383817["qyljA"]), _0x383817["uyKyU"]));
};
