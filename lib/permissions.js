const {
    isBotAdmin,
    isSenderAdmin
  } = require("./utils"),
  RULES = {
    'ban': {
      'level': "sudo"
    },
    'block': {
      'level': "sudo"
    },
    'broadcast': {
      'level': "sudo"
    },
    'cc': {
      'level': "sudo"
    },
    'cf': {
      'level': "sudo"
    },
    'channeljid': {
      'level': "sudo"
    },
    'chatbotadd': {
      'level': "sudo"
    },
    'chatbotclear': {
      'level': "sudo"
    },
    'chatbotlist': {
      'level': "sudo"
    },
    'chatbotrem': {
      'level': "sudo"
    },
    'chjid': {
      'level': "sudo"
    },
    'clear': {
      'level': "sudo"
    },
    'clearban': {
      'level': "sudo"
    },
    'cleartemp': {
      'level': "sudo"
    },
    'delete': {
      'level': "sudo"
    },
    'dump': {
      'level': "sudo"
    },
    'emojicmd': {
      'level': "sudo"
    },
    'emojicmddel': {
      'level': "sudo"
    },
    'emojicmdset': {
      'level': "sudo"
    },
    'exit': {
      'level': "sudo",
      'group': !![]
    },
    'gcp': {
      'level': "sudo"
    },
    'getpp': {
      'level': "sudo"
    },
    'groups': {
      'level': "sudo"
    },
    'inbox': {
      'level': "sudo"
    },
    'join': {
      'level': "sudo"
    },
    'lastseen': {
      'level': "sudo"
    },
    'leave': {
      'level': "sudo",
      'group': !![]
    },
    'listban': {
      'level': "sudo"
    },
    'listblocked': {
      'level': "sudo"
    },
    'listp': {
      'level': "sudo"
    },
    'mode': {
      'level': "sudo"
    },
    'online': {
      'level': "sudo"
    },
    'pair': {
      'level': "open"
    },
    'pair2': {
      'level': "open"
    },
    'pcommand': {
      'level': "sudo"
    },
    'pcommandclear': {
      'level': "sudo"
    },
    'pcommanddel': {
      'level': "sudo"
    },
    'pcommandlist': {
      'level': "sudo"
    },
    'pcommandset': {
      'level': "sudo"
    },
    'phrasecommand': {
      'level': "sudo"
    },
    'phrasecommandclear': {
      'level': "sudo"
    },
    'phrasecommanddel': {
      'level': "sudo"
    },
    'phrasecommandlist': {
      'level': "sudo"
    },
    'phrasecommandset': {
      'level': "sudo"
    },
    'ppp': {
      'level': "sudo"
    },
    'private': {
      'level': "sudo"
    },
    'public': {
      'level': "sudo"
    },
    'resetmenuimg': {
      'level': "sudo"
    },
    'restart': {
      'level': "sudo"
    },
    'setbotname': {
      'level': "sudo"
    },
    'setmenucontext': {
      'level': "sudo"
    },
    'setmenuimg': {
      'level': "sudo"
    },
    'setmenustyle': {
      'level': "sudo"
    },
    'setmenuvideo': {
      'level': "sudo"
    },
    'setownername': {
      'level': "sudo"
    },
    'setownernumber': {
      'level': "sudo"
    },
    'setpp': {
      'level': "sudo"
    },
    'spam': {
      'level': "sudo"
    },
    'stickercmd': {
      'level': "sudo"
    },
    'stickercmddel': {
      'level': "sudo"
    },
    'stickercmdlist': {
      'level': "sudo"
    },
    'stickercmdset': {
      'level': "sudo"
    },
    'temprepo': {
      'level': "sudo"
    },
    'unban': {
      'level': "sudo"
    },
    'unbanall': {
      'level': "sudo"
    },
    'unblock': {
      'level': "sudo"
    },
    'update': {
      'level': "sudo"
    },
    'vanguardsend': {
      'level': "sudo"
    },
    'vanguardspam': {
      'level': "sudo"
    },
    'vanguardspam2': {
      'level': "sudo"
    },
    'vanguardspam3': {
      'level': "sudo"
    },
    'vv': {
      'level': "sudo"
    },
    'vv2': {
      'level': "sudo"
    },
    'adddmban': {
      'level': "sudo"
    },
    'adddmsudo': {
      'level': "sudo"
    },
    'addgban': {
      'level': "sudo"
    },
    'addgsudo': {
      'level': "sudo"
    },
    'addignorelist': {
      'level': "sudo"
    },
    'addsudo': {
      'level': "sudo"
    },
    'cleardmban': {
      'level': "sudo"
    },
    'cleardmsudo': {
      'level': "sudo"
    },
    'cleargban': {
      'level': "sudo"
    },
    'cleargsudo': {
      'level': "sudo"
    },
    'clearignorelist': {
      'level': "sudo"
    },
    'clearsudo': {
      'level': "sudo"
    },
    'listdmban': {
      'level': "sudo"
    },
    'listdmsudo': {
      'level': "sudo"
    },
    'listgban': {
      'level': "sudo"
    },
    'listgsudo': {
      'level': "sudo"
    },
    'listignorelist': {
      'level': "sudo"
    },
    'listsudo': {
      'level': "sudo"
    },
    'remdmban': {
      'level': "sudo"
    },
    'remdmsudo': {
      'level': "sudo"
    },
    'remgban': {
      'level': "sudo"
    },
    'remgsudo': {
      'level': "sudo"
    },
    'remignorelist': {
      'level': "sudo"
    },
    'remsudo': {
      'level': "sudo"
    },
    'alwayonline': {
      'level': "sudo"
    },
    'anticall': {
      'level': "sudo"
    },
    'anticallmode': {
      'level': "sudo"
    },
    'anticallmsg': {
      'level': "sudo"
    },
    'anticallreset': {
      'level': "sudo"
    },
    'anticallstatus': {
      'level': "sudo"
    },
    'anticalltest': {
      'level': "sudo"
    },
    'antidelete': {
      'level': "sudo"
    },
    'antideletestatus': {
      'level': "sudo"
    },
    'antiedit': {
      'level': "sudo"
    },
    'autobio': {
      'level': "sudo"
    },
    'autoreact': {
      'level': "sudo"
    },
    'autoreactstatus': {
      'level': "sudo"
    },
    'autoread': {
      'level': "sudo"
    },
    'autorecord': {
      'level': "sudo"
    },
    'autorecordtype': {
      'level': "sudo"
    },
    'autosavestatus': {
      'level': "sudo"
    },
    'autotype': {
      'level': "sudo"
    },
    'autoviewstatus': {
      'level': "sudo"
    },
    'chatbot': {
      'level': "sudo"
    },
    'chatbotall': {
      'level': "sudo"
    },
    'chatbotdms': {
      'level': "sudo"
    },
    'chatbotgc': {
      'level': "sudo"
    },
    'chatbotgroup': {
      'level': "sudo"
    },
    'chatbotoff': {
      'level': "sudo"
    },
    'close': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'open': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'setprefix': {
      'level': "sudo"
    },
    'statusemoji': {
      'level': "sudo"
    },
    'togstatus': {
      'level': "sudo"
    },
    'tostatus': {
      'level': "sudo"
    },
    'addbadword': {
      'level': "sudo"
    },
    'antibadword': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antigroupmention': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antigroupstatus': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antilink': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antimedia': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antisticker': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antilinkgc': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'anticontact': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antiforward': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antiviewonce': {
      'level': "sudo"
    },
    'resetlink': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'toviewonce': {
      'level': "sudo"
    },
    'alive': {
      'level': "open"
    },
    'botstatus': {
      'level': "open"
    },
    'check': {
      'level': "open"
    },
    'device': {
      'level': "open"
    },
    'getsettings': {
      'level': "open"
    },
    'gset': {
      'level': "sudo"
    },
    'help': {
      'level': "open"
    },
    'ms': {
      'level': "open"
    },
    'owner': {
      'level': "open"
    },
    'ping': {
      'level': "open"
    },
    'ping2': {
      'level': "open"
    },
    'repo': {
      'level': "open"
    },
    'runtime': {
      'level': "open"
    },
    'speed': {
      'level': "open"
    },
    'status': {
      'level': "open"
    },
    'time': {
      'level': "open"
    },
    'totalmembers': {
      'level': "open"
    },
    'uptime': {
      'level': "open"
    },
    'userid': {
      'level': "open"
    },
    'claude': {
      'level': "open"
    },
    'gemini': {
      'level': "open"
    },
    'gpt': {
      'level': "open"
    },
    'grok': {
      'level': "open"
    },
    'liama': {
      'level': "open"
    },
    'meta': {
      'level': "open"
    },
    'story': {
      'level': "open"
    },
    'vangai': {
      'level': "open"
    },
    'active': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'add': {
      'level': "sudo"
    },
    'admins': {
      'level': "open",
      'group': !![]
    },
    'antibot': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antispam': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antitagadmin': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'antitagmem': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'approve': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'approveall': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'cancel': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'cancelkick': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'cancelkickinactive': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'closetime': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'demote': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'gcgc': {
      'level': "open"
    },
    'gcgc2': {
      'level': "open"
    },
    'goodbye': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'groupinfo': {
      'level': "open",
      'group': !![]
    },
    'groupreset': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'gstatus': {
      'level': "sudo"
    },
    'hidetag': {
      'level': "sudo"
    },
    'kick': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'kickall': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'kickinactive': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'link': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'listactive': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'listinactive': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'lock': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'locktime': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'members': {
      'level': "open",
      'group': !![]
    },
    'mtag': {
      'level': "sudo",
      'group': !![]
    },
    'opentime': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'poll': {
      'level': "sudo"
    },
    'promactive': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'promote': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'remove': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'setdesc': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'setgpp': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'setgroupname': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'stalk': {
      'level': "open"
    },
    'tagall': {
      'level': "sudo",
      'group': !![]
    },
    'togstatus': {
      'level': "sudo"
    },
    'topactive': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'warn': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'welcome': {
      'level': "admin",
      'group': !![],
      'botAdmin': !![]
    },
    'analyse': {
      'level': "open"
    },
    'archive': {
      'level': "open"
    },
    'base64': {
      'level': "open"
    },
    'binary': {
      'level': "open"
    },
    'calculate': {
      'level': "open"
    },
    'cb': {
      'level': "open"
    },
    'clipboard': {
      'level': "sudo"
    },
    'contacts': {
      'level': "sudo"
    },
    'find': {
      'level': "open"
    },
    'genpass': {
      'level': "open"
    },
    'getfile': {
      'level': "sudo"
    },
    'gfile': {
      'level': "sudo"
    },
    'image': {
      'level': "open"
    },
    'morse': {
      'level': "open"
    },
    'qrcode': {
      'level': "open"
    },
    'sentence': {
      'level': "open"
    },
    'shazam': {
      'level': "open"
    },
    'ss': {
      'level': "sudo"
    },
    'steal': {
      'level': "open"
    },
    'sticker': {
      'level': "open"
    },
    'stream': {
      'level': "open"
    },
    'take': {
      'level': "open"
    },
    'toimage': {
      'level': "open"
    },
    'toimg': {
      'level': "open"
    },
    'tomp4': {
      'level': "open"
    },
    'tovideo': {
      'level': "open"
    },
    'unarchive': {
      'level': "open"
    },
    'upload': {
      'level': "open"
    },
    'vcf': {
      'level': "sudo",
      'group': !![]
    },
    'audiofx': {
      'level': "open"
    },
    'bass': {
      'level': "open"
    },
    'blown': {
      'level': "open"
    },
    'chipmunk': {
      'level': "open"
    },
    'deep': {
      'level': "open"
    },
    'earrape': {
      'level': "open"
    },
    'fast': {
      'level': "open"
    },
    'fat': {
      'level': "open"
    },
    'nightcore': {
      'level': "open"
    },
    'reverse': {
      'level': "open"
    },
    'robot': {
      'level': "open"
    },
    'slow': {
      'level': "open"
    },
    'toaudio': {
      'level': "open"
    },
    'tts': {
      'level': "open"
    },
    'tts2': {
      'level': "open"
    },
    'tts3': {
      'level': "open"
    },
    '1917': {
      'level': "open"
    },
    'arena': {
      'level': "open"
    },
    'blankpink': {
      'level': "open"
    },
    'devil': {
      'level': "open"
    },
    'fire': {
      'level': "open"
    },
    'glitch': {
      'level': "open"
    },
    'hacker': {
      'level': "open"
    },
    'ice': {
      'level': "open"
    },
    'leaves': {
      'level': "open"
    },
    'light': {
      'level': "open"
    },
    'matrix': {
      'level': "open"
    },
    'metallic': {
      'level': "open"
    },
    'neon': {
      'level': "open"
    },
    'purple': {
      'level': "open"
    },
    'sand': {
      'level': "open"
    },
    'snow': {
      'level': "open"
    },
    'thunder': {
      'level': "open"
    },
    '1917style': {
      'level': "open"
    },
    'advancedglow': {
      'level': "open"
    },
    'blackpinklogo': {
      'level': "open"
    },
    'blackpinkstyle': {
      'level': "open"
    },
    'cartoonstyle': {
      'level': "open"
    },
    'deletingtext': {
      'level': "open"
    },
    'dragonball': {
      'level': "open"
    },
    'effectclouds': {
      'level': "open"
    },
    'flag3dtext': {
      'level': "open"
    },
    'flagtext': {
      'level': "open"
    },
    'galaxystyle': {
      'level': "open"
    },
    'glitchtext': {
      'level': "open"
    },
    'glowingtext': {
      'level': "open"
    },
    'gradienttext': {
      'level': "open"
    },
    'graffiti': {
      'level': "open"
    },
    'incandescent': {
      'level': "open"
    },
    'lighteffects': {
      'level': "open"
    },
    'luxurygold': {
      'level': "open"
    },
    'makingneon': {
      'level': "open"
    },
    'multicoloredneon': {
      'level': "open"
    },
    'neonglitch': {
      'level': "open"
    },
    'papercutstyle': {
      'level': "open"
    },
    'pixelglitch': {
      'level': "open"
    },
    'royaltext': {
      'level': "open"
    },
    'summerbeach': {
      'level': "open"
    },
    'topography': {
      'level': "open"
    },
    'typography': {
      'level': "open"
    },
    'watercolortext': {
      'level': "open"
    },
    'writetext': {
      'level': "open"
    },
    'anime': {
      'level': "open"
    },
    'hneko': {
      'level': "open"
    },
    'hwaifu': {
      'level': "open"
    },
    'konachan': {
      'level': "open"
    },
    'loli': {
      'level': "open"
    },
    'megumin': {
      'level': "open"
    },
    'milf': {
      'level': "open"
    },
    'neko': {
      'level': "open"
    },
    'random': {
      'level': "open"
    },
    'waifu': {
      'level': "open"
    },
    'app': {
      'level': "open"
    },
    'facebook': {
      'level': "open"
    },
    'hentai': {
      'level': "open"
    },
    'hentaidl': {
      'level': "open"
    },
    'ig': {
      'level': "open"
    },
    'instagram': {
      'level': "open"
    },
    'iplay': {
      'level': "open"
    },
    'iplay2': {
      'level': "open"
    },
    'mediafire': {
      'level': "open"
    },
    'music': {
      'level': "open"
    },
    'music2': {
      'level': "open"
    },
    'pinterest': {
      'level': "open"
    },
    'play': {
      'level': "open"
    },
    'play2': {
      'level': "open"
    },
    'song': {
      'level': "open"
    },
    'song2': {
      'level': "open"
    },
    'spotify': {
      'level': "open"
    },
    'telesticker': {
      'level': "open"
    },
    'tiktok': {
      'level': "open"
    },
    'tt': {
      'level': "open"
    },
    'twitter': {
      'level': "open"
    },
    'video': {
      'level': "open"
    },
    'video2': {
      'level': "open"
    },
    'xndl': {
      'level': "open"
    },
    'xnsearch': {
      'level': "open"
    },
    'xxdl': {
      'level': "open"
    },
    'xxsearch': {
      'level': "open"
    },
    'fetch': {
      'level': "sudo"
    },
    'fetch2': {
      'level': "sudo"
    },
    'save': {
      'level': "sudo"
    },
    'save2': {
      'level': "sudo"
    },
    '8ball': {
      'level': "open"
    },
    'apk': {
      'level': "open"
    },
    'bible': {
      'level': "open"
    },
    'compliment': {
      'level': "open"
    },
    'dare': {
      'level': "open"
    },
    'didyk': {
      'level': "open"
    },
    'emojimix': {
      'level': "open"
    },
    'fact': {
      'level': "open"
    },
    'flirt': {
      'level': "open"
    },
    'goodnight': {
      'level': "open"
    },
    'impressive': {
      'level': "open"
    },
    'joke': {
      'level': "open"
    },
    'lyrics': {
      'level': "open"
    },
    'meme': {
      'level': "open"
    },
    'menu': {
      'level': "open"
    },
    'quote': {
      'level': "open"
    },
    'quran': {
      'level': "open"
    },
    'rate': {
      'level': "open"
    },
    'roast': {
      'level': "open"
    },
    'say': {
      'level': "open"
    },
    'ship': {
      'level': "open"
    },
    'tag': {
      'level': "open"
    },
    'translate': {
      'level': "open"
    },
    'truth': {
      'level': "open"
    },
    'wasted': {
      'level': "open"
    },
    'weather': {
      'level': "open"
    },
    'coin': {
      'level': "open"
    },
    'dice': {
      'level': "open"
    },
    'guess': {
      'level': "open"
    },
    'move': {
      'level': "open"
    },
    'quizz': {
      'level': "open"
    },
    'rps': {
      'level': "open"
    },
    'tictactoe': {
      'level': "open"
    },
    'balance': {
      'level': "open"
    },
    'daily': {
      'level': "open"
    },
    'farm': {
      'level': "open"
    },
    'ffarm': {
      'level': "open"
    },
    'leaderboard': {
      'level': "open"
    },
    'rob': {
      'level': "open"
    },
    'transfer': {
      'level': "open"
    },
    'work': {
      'level': "open"
    },
    'akira': {
      'level': "open"
    },
    'akiyama': {
      'level': "open"
    },
    'anna': {
      'level': "open"
    },
    'asuna': {
      'level': "open"
    },
    'ayuzawa': {
      'level': "open"
    },
    'boruto': {
      'level': "open"
    },
    'chiho': {
      'level': "open"
    },
    'chitoge': {
      'level': "open"
    },
    'deidara': {
      'level': "open"
    },
    'eba': {
      'level': "open"
    },
    'elaina': {
      'level': "open"
    },
    'emilia': {
      'level': "open"
    },
    'erza': {
      'level': "open"
    },
    'hestia': {
      'level': "open"
    },
    'hinata': {
      'level': "open"
    },
    'inori': {
      'level': "open"
    },
    'isuzu': {
      'level': "open"
    },
    'itachi': {
      'level': "open"
    },
    'itori': {
      'level': "open"
    },
    'kaga': {
      'level': "open"
    },
    'kagura': {
      'level': "open"
    },
    'kaori': {
      'level': "open"
    },
    'keneki': {
      'level': "open"
    },
    'kotori': {
      'level': "open"
    },
    'kurumi': {
      'level': "open"
    },
    'madara': {
      'level': "open"
    },
    'mikasa': {
      'level': "open"
    },
    'miku': {
      'level': "open"
    },
    'minato': {
      'level': "open"
    },
    'naruto': {
      'level': "open"
    },
    'nezuko': {
      'level': "open"
    },
    'sagiri': {
      'level': "open"
    },
    'sakura': {
      'level': "open"
    },
    'sasuke': {
      'level': "open"
    },
    'bundesliga': {
      'level': "open"
    },
    'cl': {
      'level': "open"
    },
    'epltable': {
      'level': "open"
    },
    'fixtures\x20pl': {
      'level': "open"
    },
    'laliga': {
      'level': "open"
    },
    'leagues': {
      'level': "open"
    },
    'ligue1': {
      'level': "open"
    },
    'live': {
      'level': "open"
    },
    'pl': {
      'level': "open"
    },
    'results\x20pl': {
      'level': "open"
    },
    'seriea': {
      'level': "open"
    },
    'standings\x20pl': {
      'level': "open"
    },
    'topscorers\x20pl': {
      'level': "open"
    },
    'bookid': {
      'level': "open"
    },
    'booksearch': {
      'level': "open"
    },
    'chemistry': {
      'level': "open"
    },
    'dictionary': {
      'level': "open"
    },
    'fruitinfo': {
      'level': "open"
    },
    'grammar': {
      'level': "open"
    },
    'maths': {
      'level': "open"
    },
    'physics': {
      'level': "open"
    },
    'randompoem': {
      'level': "open"
    },
    'angella': {
      'level': "open"
    },
    'annah': {
      'level': "open"
    },
    'elonmusk': {
      'level': "open"
    },
    'eminem': {
      'level': "open"
    },
    'goku': {
      'level': "open"
    },
    'kendrick': {
      'level': "open"
    },
    'mickeymouse': {
      'level': "open"
    },
    'nahida': {
      'level': "open"
    },
    'nami': {
      'level': "open"
    },
    'optimusprime': {
      'level': "open"
    },
    'arrows': {
      'level': "open"
    },
    'asian': {
      'level': "open"
    },
    'braille': {
      'level': "open"
    },
    'bubble': {
      'level': "open"
    },
    'cherokee': {
      'level': "open"
    },
    'circled': {
      'level': "open"
    },
    'circlenegative': {
      'level': "open"
    },
    'currency': {
      'level': "open"
    },
    'cyrillic': {
      'level': "open"
    },
    'diacritics': {
      'level': "open"
    },
    'dotted': {
      'level': "open"
    },
    'doublestruck': {
      'level': "open"
    },
    'doubleunderlined': {
      'level': "open"
    }
  };
function getRule(_0x18e1f0) {
  const _0x488247 = {
    'OFIov': "open"
  };
  return RULES[_0x18e1f0] || {
    'level': _0x488247["OFIov"]
  };
}
async function checkPermission(_0x1598d9, {
  sock: _0x2b216f,
  jid: _0xffe63e,
  sender: _0x2262f5,
  fromGroup: _0x2eaccc,
  isOwner: _0x718df7,
  isSudo: _0x3848fc
}) {
  const _0x55a14e = {
      'MqtWF': function (_0x1c8b1c, _0x5d66ab) {
        return _0x1c8b1c(_0x5d66ab);
      },
      'FEbnO': function (_0x5f16fa, _0x1a29ac) {
        return _0x5f16fa || _0x1a29ac;
      },
      'FnpDY': "group",
      'Ghyum': "\u274C This command only works in groups.",
      'umLdg': function (_0x2cf73b, _0x5ebfd0, _0x5b889a) {
        return _0x2cf73b(_0x5ebfd0, _0x5b889a);
      },
      'fHFjN': function (_0x3e8dea, _0x50643a, _0x57e688, _0x186a34) {
        return _0x3e8dea(_0x50643a, _0x57e688, _0x186a34);
      },
      'sPhKj': "botadmin",
      'XwRxQ': "\u274C I need to be an admin in this group first.",
      'oEnNI': function (_0xe66ee2, _0x7bba7d) {
        return _0xe66ee2 === _0x7bba7d;
      },
      'QzFyE': "admin",
      'LcMJn': function (_0xf3d551, _0x44b3f3, _0x408b9f, _0x1ff784) {
        return _0xf3d551(_0x44b3f3, _0x408b9f, _0x1ff784);
      },
      'YxhXR': "\u274C You need to be a group admin to use this command.",
      'jfzcc': function (_0x19380d, _0x435177) {
        return _0x19380d === _0x435177;
      },
      'OUQMB': "sudo",
      'NXmTG': "\u274C This command is reserved for the bot owner/sudo."
    },
    _0x2eb6e3 = _0x55a14e["MqtWF"](getRule, _0x1598d9),
    _0x484371 = _0x55a14e["FEbnO"](_0x718df7, _0x3848fc);
  if (_0x2eb6e3["group"] && !_0x2eaccc) return {
    'allowed': ![],
    'reason': _0x55a14e["FnpDY"],
    'message': _0x55a14e["Ghyum"]
  };
  if (_0x2eb6e3["botAdmin"]) {
    if (!_0x2eaccc) return {
      'allowed': ![],
      'reason': _0x55a14e["FnpDY"],
      'message': _0x55a14e["Ghyum"]
    };
    let _0x3d1775 = await _0x55a14e["umLdg"](isBotAdmin, _0x2b216f, _0xffe63e);
    !_0x3d1775 && (_0x3d1775 = await _0x55a14e["fHFjN"](isBotAdmin, _0x2b216f, _0xffe63e, !![]));
    if (!_0x3d1775) return {
      'allowed': ![],
      'reason': _0x55a14e["sPhKj"],
      'message': _0x55a14e["XwRxQ"]
    };
  }
  if (_0x55a14e["oEnNI"](_0x2eb6e3["level"], _0x55a14e["QzFyE"])) {
    if (_0x484371) return {
      'allowed': !![]
    };
    if (!_0x2eaccc) return {
      'allowed': ![],
      'reason': _0x55a14e["FnpDY"],
      'message': _0x55a14e["Ghyum"]
    };
    const _0x8970a7 = await _0x55a14e["LcMJn"](isSenderAdmin, _0x2b216f, _0xffe63e, _0x2262f5);
    if (!_0x8970a7) return {
      'allowed': ![],
      'reason': _0x55a14e["QzFyE"],
      'message': _0x55a14e["YxhXR"]
    };
    return {
      'allowed': !![]
    };
  }
  if (_0x55a14e["jfzcc"](_0x2eb6e3["level"], _0x55a14e["OUQMB"])) {
    if (!_0x484371) return {
      'allowed': ![],
      'reason': _0x55a14e["OUQMB"],
      'message': _0x55a14e["NXmTG"]
    };
    return {
      'allowed': !![]
    };
  }
  return {
    'allowed': !![]
  };
}
module["exports"] = {
  'checkPermission': checkPermission,
  'RULES': RULES
};
