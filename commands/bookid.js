const {
    fetchEduData
  } = require("../lib/eduHelper"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x12098c => {
  const _0x438d3e = {
      'zIvkF': function (_0x270f48, _0x5b3aba) {
        return _0x270f48(_0x5b3aba);
      },
      'EUZAK': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'IgiQL': function (_0x2bbab5, _0x49da9b, _0x79b5b6) {
        return _0x2bbab5(_0x49da9b, _0x79b5b6);
      },
      'xNsYU': "/bookid",
      'LVYbD': "No content found",
      'vljUJ': "utf8",
      'xCZyR': "text/plain",
      'NVtFo': function (_0x3b99ca, _0x1f6253) {
        return _0x3b99ca(_0x1f6253);
      }
    },
    {
      args: _0x411eae,
      reply: _0x57874b,
      react: _0x591d9a,
      sock: _0x258627,
      msg: _0xf7fb7,
      jid: _0x2042db,
      prefix: _0x3acc5f
    } = _0x12098c,
    _0x57ab24 = _0x411eae[0]?.["trim"]();
  if (!_0x57ab24) return _0x438d3e["zIvkF"](_0x57874b, "\u274C Usage: " + _0x3acc5f + "bookid <book id>\nExample: " + _0x3acc5f + "bookid 2542");
  const _0x48d037 = config["botName"] || defaults["botName"] || _0x438d3e["EUZAK"];
  await _0x438d3e["zIvkF"](_0x591d9a, '📖');
  try {
    const _0x306ec0 = await _0x438d3e["IgiQL"](fetchEduData, _0x438d3e["xNsYU"], _0x57ab24),
      _0x352bba = _0x306ec0["content"]?.["replace"](/&#39;/g, '\x27')["replace"](/&amp;/g, '&');
    if (!_0x352bba) throw new Error(_0x438d3e["LVYbD"]);
    const _0x53539c = Buffer["from"](_0x352bba, _0x438d3e["vljUJ"]);
    await _0x258627["sendMessage"](_0x2042db, {
      'document': _0x53539c,
      'fileName': "book_" + _0x57ab24 + ".txt",
      'mimetype': _0x438d3e["xCZyR"],
      'caption': "\uD83D\uDCD6 Full text of book ID " + _0x57ab24 + "\n> _Powered by " + _0x48d037 + '_'
    }, {
      'quoted': _0xf7fb7
    }), await _0x438d3e["zIvkF"](_0x591d9a, '✅');
  } catch (_0x24888e) {
    await _0x438d3e["NVtFo"](_0x591d9a, '❌'), await _0x438d3e["zIvkF"](_0x57874b, '❌\x20' + _0x24888e["message"]);
  }
};
