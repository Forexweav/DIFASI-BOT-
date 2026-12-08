const SEP = "[\\W_]*",
  IDENTITY_PATTERNS = [new RegExp("who[\\W_]*(made|created|built)[\\W_]*you", 'i'), new RegExp("who[\\W_]*is[\\W_]*your[\\W_]*(creator|developer|maker|owner|father|parent)", 'i'), new RegExp("what('?s| is)[\\W_]*your[\\W_]*name\\??", 'i'), new RegExp("who[\\W_]*are[\\W_]*you\\??", 'i'), new RegExp("who[\\W_]*a?[\\W_]*you\\??", 'i'), new RegExp("who[\\W_]*au\\??", 'i'), new RegExp("what('?s| is)[\\W_]*ur[\\W_]*name\\??", 'i'), new RegExp("wat('?s| is)[\\W_]*(ur|your)[\\W_]*name\\??", 'i'), new RegExp("wats?[\\W_]*(ur|your)[\\W_]*name\\??", 'i'), new RegExp("wot('?s| is)[\\W_]*(ur|your)[\\W_]*name\\??", 'i'), new RegExp("hoo[\\W_]*r[\\W_]*u\\??", 'i'), new RegExp("who[\\W_]*u\\??", 'i'), new RegExp("whos[\\W_]*u\\??", 'i'), new RegExp("whos?[\\W_]*this\\??", 'i'), new RegExp("you[\\W_]*called[\\W_]*admin", 'i'), new RegExp("are[\\W_]*you[\\W_]*blue", 'i'), new RegExp("are[\\W_]*u[\\W_]*YOUR_NAME", 'i'), new RegExp("u[\\W_]*gifted\\??", 'i'), new RegExp("who[\\W_]*is[\\W_]*your[\\W_]*boss\\??", 'i'), new RegExp("who[\\W_]*ur[\\W_]*boss\\??", 'i'), new RegExp("who[\\W_]*your[\\W_]*boss\\??", 'i'), new RegExp("whoa[\\W_]*created[\\W_]*you\\??", 'i'), new RegExp("who[\\W_]*made[\\W_]*u\\??", 'i'), new RegExp("who[\\W_]*create[\\W_]*u\\??", 'i'), new RegExp("who[\\W_]*built[\\W_]*u\\??", 'i'), new RegExp("who[\\W_]*ur[\\W_]*owner\\??", 'i'), new RegExp("who[\\W_]*is[\\W_]*u\\??", 'i'), new RegExp("what[\\W_]*are[\\W_]*you\\??", 'i'), new RegExp("what[\\W_]*r[\\W_]*u\\??", 'i'), new RegExp("wat[\\W_]*r[\\W_]*u\\??", 'i')],
  IDENTITY_REPLIES = ["I'm a WhatsApp bot assistant made by YOUR_NAME \uD83C\uDDFA\uD83C\uDDEC\uD83D\uDD25", "I'm VANGUARD MAX \u2014 crafted by YOUR_NAME with love and code \uD83D\uDC99", "YOUR_NAME designed me to be your WhatsApp companion \uD83E\uDD16", "I'm VANGUARD MAX, created by the one and only YOUR_NAME \uD83D\uDDFF", "Built by YOUR_NAME, powered by Baileys and a lot of late nights \uD83D\uDE02", "I'm a bot, yes \u2014 but a very cool one. Made by YOUR_NAME \u2728"];
function matchIdentity(_0x443849) {
  const _0x4df016 = {
    'KEOeO': function (_0x488991, _0xd93f17) {
      return _0x488991 !== _0xd93f17;
    },
    'xzhHj': "string"
  };
  if (!_0x443849 || _0x4df016["KEOeO"](typeof _0x443849, _0x4df016["xzhHj"])) return ![];
  return IDENTITY_PATTERNS["some"](_0x344b73 => _0x344b73["test"](_0x443849));
}
function getRandomIdentityReply() {
  const _0x2138eb = {
    'HxRJB': function (_0x3bcb24, _0x3bc571) {
      return _0x3bcb24 * _0x3bc571;
    }
  };
  return IDENTITY_REPLIES[Math["floor"](_0x2138eb["HxRJB"](Math["random"](), IDENTITY_REPLIES["length"]))];
}
module["exports"] = {
  'matchIdentity': matchIdentity,
  'getRandomIdentityReply': getRandomIdentityReply
};
