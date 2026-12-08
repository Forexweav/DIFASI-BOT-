'use strict';

const axios = require("axios"),
  config = require("../config"),
  defaults = require("../defaults"),
  API_URL = "https://apix.wolvarex.com/api/ai/gemini",
  API_KEY = "wxa_f_2a17b79830",
  AI_MAP = {
    'deepseek': {
      'name': "DeepSeek AI",
      'emoji': '🐋'
    },
    'mistral': {
      'name': "Mistral AI",
      'emoji': "\uD83C\uDF2A\uFE0F"
    },
    'blackbox': {
      'name': "Blackbox AI",
      'emoji': '⬛'
    },
    'copilot': {
      'name': "GitHub Copilot",
      'emoji': '🚁'
    },
    'qwen': {
      'name': "Qwen AI",
      'emoji': '🧠'
    },
    'perplexity': {
      'name': "Perplexity AI",
      'emoji': '🔍'
    },
    'bard': {
      'name': "Google Bard",
      'emoji': '🎭'
    },
    'vinci': {
      'name': "DaVinci AI",
      'emoji': '🎨'
    },
    'cincinnati': {
      'name': "Cincinnati AI",
      'emoji': '🌰'
    }
  };
module["exports"] = async _0x1f34f1 => {
  const _0x436e74 = {
      'bRrSW': function (_0x4b4219, _0x394c14) {
        return _0x4b4219 === _0x394c14;
      },
      'IlrDs': "none",
      'sfRhx': function (_0x56b72c, _0x11a24b) {
        return _0x56b72c == _0x11a24b;
      },
      'JvtmN': function (_0x571c33, _0x515063) {
        return _0x571c33(_0x515063);
      },
      'IqryF': function (_0x52e614, _0x317f94) {
        return _0x52e614 + _0x317f94;
      },
      'tSVmO': function (_0x54ee42, _0x3c9c56) {
        return _0x54ee42 + _0x3c9c56;
      },
      'IaRpr': "composing",
      'PhLUh': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      'evuoB': "paused",
      'sXLtn': "The AI returned an empty response.",
      'BKUgv': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'iYBEn': function (_0x57b18f, _0x4114a3, _0x4b9f96) {
        return _0x57b18f(_0x4114a3, _0x4b9f96);
      },
      'MGgoP': function (_0x4ae1b9, _0xda4d7d) {
        return _0x4ae1b9(_0xda4d7d);
      },
      'DAkRr': function (_0x3ab313, _0x57807a) {
        return _0x3ab313(_0x57807a);
      }
    },
    {
      sock: _0x297517,
      msg: _0x19deaf,
      jid: _0xe807a7,
      args: _0xd267ee,
      reply: _0x33cded,
      react: _0x2c8ae5,
      prefix: _0x5e6f36,
      command: _0x26b68f
    } = _0x1f34f1,
    _0x14aeec = _0x436e74["bRrSW"](_0x5e6f36, _0x436e74["IlrDs"]) || _0x436e74["bRrSW"](_0x5e6f36, '') || _0x436e74["sfRhx"](_0x5e6f36, null) ? '' : _0x5e6f36,
    _0x3fb554 = '' + _0x14aeec + _0x26b68f,
    _0x59719c = _0xd267ee["join"]('\x20')["trim"](),
    _0x3c8103 = AI_MAP[_0x26b68f["toLowerCase"]()] || AI_MAP["deepseek"];
  if (!_0x59719c) return _0x436e74["JvtmN"](_0x33cded, _0x436e74["IqryF"](_0x436e74["tSVmO"](_0x3c8103["emoji"] + '\x20*' + _0x3c8103["name"] + "*\n\n", "Usage: `" + _0x3fb554 + " <your question>`\n"), "Example: `" + _0x3fb554 + " What is the capital of France?`"));
  await _0x436e74["JvtmN"](_0x2c8ae5, '🧠'), await _0x297517["sendPresenceUpdate"](_0x436e74["IaRpr"], _0xe807a7);
  try {
    const {
      data: _0x8c75b0
    } = await axios["get"](API_URL, {
      'params': {
        'q': _0x59719c,
        'key': API_KEY
      },
      'timeout': 0x7530,
      'headers': {
        'User-Agent': _0x436e74["PhLUh"]
      }
    });
    await _0x297517["sendPresenceUpdate"](_0x436e74["evuoB"], _0xe807a7);
    if (!_0x8c75b0 || !_0x8c75b0["status"] || !_0x8c75b0["result"]) throw new Error(_0x436e74["sXLtn"]);
    const _0x279955 = config["botName"] || defaults["botName"] || _0x436e74["BKUgv"],
      _0x20f331 = "\n\n> *Powered By " + _0x279955 + "* \uD83E\uDD16";
    return await _0x436e74["JvtmN"](_0x2c8ae5, '✅'), _0x436e74["iYBEn"](setTimeout, () => {
      _0x297517["sendMessage"](_0xe807a7, {
        'react': {
          'text': '',
          'key': _0x19deaf["key"]
        }
      })["catch"](() => {});
    }, 3000), _0x436e74["JvtmN"](_0x33cded, _0x3c8103["emoji"] + '\x20*' + _0x3c8103["name"] + "*:\n\n" + _0x8c75b0["result"] + _0x20f331);
  } catch (_0xa0d34) {
    return await _0x297517["sendPresenceUpdate"](_0x436e74["evuoB"], _0xe807a7), console["error"]("[AI_" + _0x26b68f["toUpperCase"]() + ']', _0xa0d34["message"]), await _0x436e74["MGgoP"](_0x2c8ae5, '❌'), _0x436e74["DAkRr"](_0x33cded, "\u274C *" + _0x3c8103["name"] + " Error*\n_" + _0xa0d34["message"] + '_');
  }
};
