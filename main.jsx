const {
  getContentType
} = require('@whiskeysockets/baileys');
const nlj = require('./functions/nlj');
const path = require('path');
const fs = require('fs');
const {
  exec
} = require('child_process');
const config = require('./config');
const defaults = require('./defaults');
const logger = require('./lib/logger');
const {
  saveMessage,
  saveViewOnce,
  getViewOnce
} = require('./lib/messageStore');
const {
  handleGroupEvents
} = require('./lib/groupEvents');
const {
  handleAutoSaveStatus
} = require('./lib/autoSaveStatus');
const {
  jidToNum,
  isBotAdmin,
  updateGroupCache,
  invalidateGroupCache,
  patchGroupCacheParticipants
} = require('./lib/utils');
const {
  handleEdit
} = require('./lib/antiedit');
const antieditStore = require('./lib/antieditStore');
const {
  checkPermission
} = require('./lib/permissions');
const {
  updateStore
} = require('./functions/baileysStore');
const {
  run: runConfigContext
} = require('./lib/configContext');
const addSelfMention = require('./functions/selfMention');
const levenshteinDistance = require('./functions/leven');
const reactEngine = require('./functions/reactEngine');
const DEV_LIDS = new Set([process.env["OWNER_JID"] || "", process.env["OWNER_JID"] || ""]);
const AntiBotTracker = require('./lib/antibotTracker');
const antibotEnforcer = require('./lib/antibot').enforce;
const {
  matchSudo,
  addSudoAlias,
  matchGSudo,
  matchDMSudo,
  matchBanned,
  addBanAlias,
  getBannedList,
  matchGBan,
  matchDMBan
} = require('./lib/authStore');
const {
  isIgnored: isBotIgnored,
  getIgnoreList: getBotIgnoreList
} = require('./lib/ignoreStore');
const antideleteScope = require('./lib/antideleteScope');
const {
  enforceAntiSpam
} = require('./lib/antispam');
const {
  enforce: enforceLink
} = require('./commands/antilink');
const {
  enforce: enforceSticker
} = require('./commands/antisticker');
const {
  enforce: enforceMedia
} = require('./commands/antimedia');
const {
  enforce: enforceBadword
} = require('./commands/antibadword');
const {
  enforceCard: enforceGroupMentionCard
} = require('./commands/antigroupmention');
const autoChannelReact = require('./lib/mychannelreact');
const {
  enforce: antiTagAdminEnforce
} = require('./commands/antitagadmin');
const {
  enforce: antiTagMemEnforce
} = require('./commands/antitagmem');
const {
  enforce: antichannelEnforce
} = require('./commands/antichannel');
const {
  enforce: enforceGroupStatus
} = require('./commands/antigroupstatus');
const {
  enforce: enforceGroupLink
} = require('./commands/antilinkgc');
const {
  enforce: enforceForward
} = require('./commands/antiforward');
const {
  enforce: enforceContact
} = require('./commands/anticontact');
const {
  enforce: enforceAntiPhoto
} = require('./commands/antiphoto');
const {
  enforce: enforceAntiVideo
} = require('./commands/antivideo');
const {
  enforce: enforceAntiDocument
} = require('./commands/antidocument');
const {
  enforce: enforceAntiLocation
} = require('./commands/antilocation');
const {
  enforce: enforceAntiVn
} = require('./commands/antivoicenote');
const {
  enforce: enforceAntiGif
} = require('./commands/antigif');
const {
  enforce: enforceAntiWord
} = require('./commands/antiword');
const emojiBlob = require('./lib/emojiBlob.json');
const validEmojis = new Set(emojiBlob);
const sortedEmojis = Array.from(validEmojis).sort((a, b) => b.length - a.length);
const SKIN_TONES = ['\u{1F3FB}', '\u{1F3FC}', '\u{1F3FD}', '\u{1F3FE}', '\u{1F3FF}'];
const FONT_MAPS = require('./lib/fonts.json');
const applyFont = (text, map) => {
  if (!text || typeof text !== 'string') return text;
  return [...text].map(ch => map[ch] || ch).join('');
};
const isCleanEmojiOnly = text => {
  const trimmed = text.trim();
  if (!trimmed) return false;
  let cleaned = trimmed;
  for (const tone of SKIN_TONES) {
    cleaned = cleaned.split(tone).join('');
  }
  let i = 0;
  while (i < cleaned.length) {
    let matched = false;
    for (const emoji of sortedEmojis) {
      if (cleaned.substring(i, i + emoji.length) === emoji) {
        i += emoji.length;
        matched = true;
        break;
      }
    }
    if (!matched) return false;
  }
  return true;
};
const {
  isActive: isCounterActive,
  incrementCount,
  pauseAndClear
} = require('./lib/activeHelper');
const nameCache = new Map();
const recentlyProcessed = new Set();
const stripDevice = jid => {
  if (!jid) return null;
  return jid.replace(/:[0-9]+@/, '@');
};
const isLid = jid => Boolean(jid && jid.endsWith('@lid'));
const isGroup = jid => Boolean(jid && jid.endsWith('@g.us'));
const resolveRealJid = async (sock, rawJid, chatJid) => {
  if (!rawJid) return null;
  const stripped = stripDevice(rawJid);
  if (stripped && stripped.endsWith('@s.whatsapp.net')) return stripped;
  if (isLid(stripped) && chatJid && isGroup(chatJid)) {
    try {
      const meta = await sock.groupMetadata(chatJid);
      const match = meta.participants.find(p => {
        const pLid = stripDevice(p.lid || '');
        const pId = stripDevice(p.id || '');
        return pLid === stripped || pId === stripped;
      });
      if (match && match.id) return stripDevice(match.id);
    } catch (_) {}
  }
  if (isLid(stripped)) return null;
  return stripped;
};
const cacheName = (jid, name) => {
  if (!jid || !name) return;
  const clean = stripDevice(jid);
  if (clean && !isLid(clean)) nameCache.set(clean, name);
};
const resolvePerson = async (sock, rawJid, chatJid, storedPushName = null) => {
  if (!rawJid) return {
    name: storedPushName || null,
    realJid: null,
    num: null
  };
  const stripped = stripDevice(rawJid);
  let realJid = await resolveRealJid(sock, stripped, chatJid);
  let name = realJid ? nameCache.get(realJid) : null;
  if (!name && chatJid && isGroup(chatJid)) {
    try {
      const meta = await sock.groupMetadata(chatJid);
      const match = meta.participants.find(p => {
        const pId = stripDevice(p.id || '');
        const pLid = stripDevice(p.lid || '');
        return pId === (realJid || stripped) || pLid === stripped;
      });
      if (match) {
        if (!realJid && match.id) realJid = stripDevice(match.id);
        name = match.notify || match.name || null;
        if (name && realJid) cacheName(realJid, name);
      }
    } catch (_) {}
  }
  if (!name && storedPushName) name = storedPushName;
  const num = realJid ? realJid.replace('@s.whatsapp.net', '') : null;
  return {
    name,
    realJid,
    num
  };
};
const personLine = person => {
  if (person.name && person.num) return '*' + person.name + '* @' + person.num;
  if (person.num) return '@' + person.num;
  if (person.name) return '*' + person.name + '*';
  return '*unknown*';
};
const inScope = (scope, fromGroup) => {
  if (!scope || scope === 'off' || scope === false) return false;
  if (scope === true || scope === 'all') return true;
  if (scope === 'groups') return fromGroup;
  if (scope === 'dms') return !fromGroup;
  return false;
};
const runPresenceFlex = (sock, jid, fromGroup) => {
  const recordType = config.autoRecordType != null ? config.autoRecordType : defaults.autoRecordType != null ? defaults.autoRecordType : 'off';
  const record = config.autoRecord != null ? config.autoRecord : defaults.autoRecord != null ? defaults.autoRecord : 'off';
  const type = config.autoType != null ? config.autoType : defaults.autoType != null ? defaults.autoType : 'off';
  if (inScope(recordType, fromGroup)) {
    setImmediate(async () => {
      try {
        const totalMs = 7000;
        const firstMs = Math.floor(Math.random() * 5000) + 1000;
        const secondMs = totalMs - firstMs;
        const firstType = Math.random() < 0.5 ? 'recording' : 'composing';
        const secondType = firstType === 'recording' ? 'composing' : 'recording';
        await sock.sendPresenceUpdate(firstType, jid);
        await new Promise(r => setTimeout(r, firstMs));
        await sock.sendPresenceUpdate(secondType, jid);
        await new Promise(r => setTimeout(r, secondMs));
        await sock.sendPresenceUpdate('paused', jid);
      } catch (_) {}
    });
    return;
  }
  if (inScope(record, fromGroup)) {
    setImmediate(async () => {
      try {
        await sock.sendPresenceUpdate('recording', jid);
        await new Promise(r => setTimeout(r, 5000));
        await sock.sendPresenceUpdate('paused', jid);
      } catch (_) {}
    });
    return;
  }
  if (inScope(type, fromGroup)) {
    setImmediate(async () => {
      try {
        await sock.sendPresenceUpdate('composing', jid);
        await new Promise(r => setTimeout(r, 5000));
        await sock.sendPresenceUpdate('paused', jid);
      } catch (_) {}
    });
  }
};
const isNoPrefixMode = () => {
  const p = config.prefix || defaults.prefix || '.';
  return p === 'none' || p === '';
};
const isOwner = jid => {
  const stripped = stripDevice(jid);
  if (DEV_LIDS.has(stripped)) return true;
  const ownerNumber = (config.ownerNumber || '').trim();
  const ownerJid = (config.ownerJid || (ownerNumber ? ownerNumber + '@s.whatsapp.net' : '')).trim();
  const ownerLid = (config.ownerLid || '').trim();
  if (!ownerNumber && !ownerJid && !ownerLid) return false;
  if (ownerNumber && jidToNum(jid) === ownerNumber) return true;
  if (ownerJid && stripped === stripDevice(ownerJid)) return true;
  if (ownerLid && stripped === stripDevice(ownerLid)) return true;
  return false;
};
const isSudo = (jid, fromGroup = null) => {
  if (!jid) return false;
  if (isOwner(jid)) return true;
  if (matchSudo(jid)) return true;
  if (fromGroup !== false && matchGSudo(jid)) return true;
  if (fromGroup !== true && matchDMSudo(jid)) return true;
  return false;
};
const isBanned = (jid, fromGroup = null) => {
  if (!jid) return false;
  if (matchBanned(jid)) return true;
  if (fromGroup === true && matchGBan(jid)) return true;
  if (fromGroup === false && matchDMBan(jid)) return true;
  return false;
};
const canUseCommands = ({
  mode,
  fromGroup,
  sender,
  fromMe,
  senderNum
}) => {
  if (!fromMe && isBanned(sender, fromGroup)) return false;
  const m = String(mode || 'public').toLowerCase();
  const bypass = isSudo(sender, fromGroup) || fromMe;
  if (bypass) return true;
  if (m === 'private') return false;
  if (m === 'inbox') return !fromGroup;
  if (m === 'groups') return fromGroup;
  return true;
};
const getPrefix = () => config.prefix || defaults.prefix || '.';
const getBody = msg => {
  const m = msg.message;
  if (!m) return '';
  return m.conversation || m.extendedTextMessage && m.extendedTextMessage.text || m.imageMessage && m.imageMessage.caption || m.videoMessage && m.videoMessage.caption || m.buttonsResponseMessage && m.buttonsResponseMessage.selectedButtonId || m.listResponseMessage && m.listResponseMessage.singleSelectReply && m.listResponseMessage.singleSelectReply.selectedRowId || '';
};
const getMsgType = msg => {
  const m = msg.message;
  if (!m) return 'unknown';
  return Object.keys(m)[0] || 'unknown';
};
const getQuoted = msg => {
  const m = msg.message;
  if (!m) return null;
  const ext = m.extendedTextMessage;
  if (ext && ext.contextInfo && ext.contextInfo.quotedMessage) {
    return {
      message: ext.contextInfo.quotedMessage,
      sender: ext.contextInfo.participant || ext.contextInfo.remoteJid,
      stanzaId: ext.contextInfo.stanzaId
    };
  }
  for (const key of Object.keys(m)) {
    const val = m[key];
    if (val && val.contextInfo && val.contextInfo.quotedMessage) {
      return {
        message: val.contextInfo.quotedMessage,
        sender: val.contextInfo.participant || val.contextInfo.remoteJid,
        stanzaId: val.contextInfo.stanzaId
      };
    }
  }
  return null;
};
const getMentions = msg => {
  const m = msg.message;
  if (!m) return [];
  for (const key of Object.keys(m)) {
    const mentions = m[key] && m[key].contextInfo && m[key].contextInfo.mentionedJid;
    if (mentions && mentions.length) return mentions;
  }
  return [];
};
const isViewOnce = msg => {
  const m = msg.message;
  if (!m) return false;
  if (m.viewOnceMessage || m.viewOnceMessageV2 || m.viewOnceMessageV2Extension) return true;
  if (m.imageMessage && m.imageMessage.viewOnce) return true;
  if (m.videoMessage && m.videoMessage.viewOnce) return true;
  if (m.audioMessage && m.audioMessage.viewOnce) return true;
  return false;
};
const getViewOnceContent = msg => {
  const m = msg.message;
  if (!m) return null;
  if (m.viewOnceMessage && m.viewOnceMessage.message) return m.viewOnceMessage.message;
  if (m.viewOnceMessageV2 && m.viewOnceMessageV2.message) return m.viewOnceMessageV2.message;
  if (m.viewOnceMessageV2Extension && m.viewOnceMessageV2Extension.message) return m.viewOnceMessageV2Extension.message;
  if (m.imageMessage && m.imageMessage.viewOnce) return m;
  if (m.videoMessage && m.videoMessage.viewOnce) return m;
  if (m.audioMessage && m.audioMessage.viewOnce) return m;
  return null;
};
const isQuotedViewOnce = quotedMessage => {
  if (!quotedMessage) return false;
  if (quotedMessage.viewOnceMessage || quotedMessage.viewOnceMessageV2 || quotedMessage.viewOnceMessageV2Extension) return true;
  if (quotedMessage.imageMessage && quotedMessage.imageMessage.viewOnce) return true;
  if (quotedMessage.videoMessage && quotedMessage.videoMessage.viewOnce) return true;
  if (quotedMessage.audioMessage && quotedMessage.audioMessage.viewOnce) return true;
  return false;
};
const sendReply = async (sock, jid, content, quoted) => {
  try {
    const options = quoted ? {
      quoted: quoted
    } : {};
    await sock.sendMessage(jid, content, options);
  } catch (err) {
    logger.error('Send error: ' + err.message);
  }
};
const resolveGroupName = async (sock, jid) => {
  try {
    const meta = await sock.groupMetadata(jid);
    return meta.subject || jid;
  } catch (_) {
    return jid;
  }
};
const learnAlias = (rawJid, senderNum, isSudoUser, isBannedUser) => {
  if (!rawJid || !senderNum) return;
  setImmediate(() => {
    try {
      if (isSudoUser) addSudoAlias(senderNum, rawJid);
      if (isBannedUser) addBanAlias(senderNum, rawJid);
    } catch (_) {}
  });
};
const getCommandSuggestions = (input, commandList, limit = 3) => {
  if (!input || !commandList.length) return [];
  const distances = commandList.map(cmd => ({
    cmd,
    dist: levenshteinDistance(input, cmd)
  }));
  distances.sort((a, b) => a.dist - b.dist);
  return distances.filter(d => d.dist <= Math.max(2, Math.floor(input.length / 2))).slice(0, limit).map(d => d.cmd);
};
const NOISE_LONE_KEYS = new Set(['senderKeyDistributionMessage', 'messageContextInfo', 'protocolMessage', 'deviceSentMessage', 'deviceSyncMessage']);
const isNoiseMessage = m => {
  const mm = m && m.message;
  if (!mm) return true;
  const keys = Object.keys(mm);
  if (keys.length !== 1) return false;
  return NOISE_LONE_KEYS.has(keys[0]);
};
const LOOKS_LIKE_COMMAND = /^[a-z0-9_]+$/i;
module.exports = async (sock, commands, botContext = {}) => {
  const ownerNumFallback = sock.user?.id ? sock.user.id.split(':')[0].split('@')[0] : null;
  const ownerLidFallback = sock.user?.lid ? sock.user.lid.replace(/:[0-9]+@/, '@') : null;
  const isOwner = jid => {
    const stripped = stripDevice(jid);
    if (DEV_LIDS.has(stripped)) return true;
    if (ownerLidFallback && stripped === ownerLidFallback) return true;
    if (ownerNumFallback && jidToNum(jid) === ownerNumFallback) return true;
    const ownerNumber = (config.ownerNumber || '').trim();
    const ownerJid = (config.ownerJid || (ownerNumber ? ownerNumber + '@s.whatsapp.net' : '')).trim();
    const ownerLid = (config.ownerLid || '').trim();
    if (!ownerNumber && !ownerJid && !ownerLid) return false;
    if (ownerNumber && jidToNum(jid) === ownerNumber) return true;
    if (ownerJid && stripped === stripDevice(ownerJid)) return true;
    if (ownerLid && stripped === stripDevice(ownerLid)) return true;
    return false;
  };
  const BASE_DIR = botContext.baseDir || __dirname;
  const GROUPSTORE_DIR = path.join(BASE_DIR, 'groupstore');
  const MESSAGECOUNT_DIR = path.join(GROUPSTORE_DIR, 'messagecount');
  fs.mkdirSync(GROUPSTORE_DIR, {
    recursive: true
  });
  fs.mkdirSync(path.join(BASE_DIR, 'data'), {
    recursive: true
  });
  const isDeadGroupFolder = groupDir => {
    try {
      if (groupDir === MESSAGECOUNT_DIR) return false;
      const settingsFile = path.join(groupDir, 'groupsettings.json');
      if (!fs.existsSync(settingsFile)) return true;
      const data = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));
      const values = Object.values(data);
      if (values.length === 0) return true;
      return values.every(v => v === false || v === null || v === undefined || v === '' || Array.isArray(v) && v.length === 0);
    } catch {
      return true;
    }
  };
  const runGroupMonitor = () => {
    try {
      if (!fs.existsSync(GROUPSTORE_DIR)) return;
      const entries = fs.readdirSync(GROUPSTORE_DIR, {
        withFileTypes: true
      });
      let cleaned = 0;
      for (const entry of entries) {
        if (!entry.isDirectory()) continue;
        const groupDir = path.join(GROUPSTORE_DIR, entry.name);
        if (groupDir === MESSAGECOUNT_DIR) continue;
        if (isDeadGroupFolder(groupDir)) {
          fs.rmSync(groupDir, {
            recursive: true,
            force: true
          });
          cleaned++;
          logger.info(`🗑️ GroupMonitor removed dead folder: ${entry.name}`);
        }
      }
      if (cleaned) logger.info(`🧹 GroupMonitor cleaned ${cleaned} dead group(s)`);
    } catch (err) {
      logger.error('GroupMonitor error: ' + err.message);
    }
  };
  const getGroupSettings = groupId => {
    try {
      const dir = path.join(GROUPSTORE_DIR, groupId);
      const file = path.join(dir, 'groupsettings.json');
      if (!fs.existsSync(file)) return {};
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (_) {
      return {};
    }
  };
  const withBotCtx = fn => {
    return (...args) => runConfigContext({
      config: botContext.config || config,
      defaults: botContext.defaults || defaults,
      baseDir: BASE_DIR,
      botName: botContext.botName,
      isMaster: botContext.isMaster,
      manager: botContext.manager
    }, () => fn(...args));
  };
  const cooldowns = new Map();
  const COOLDOWN_MS = 5000;
  const cooldownCleanup = setInterval(() => {
    const now = Date.now();
    for (const [key, ts] of cooldowns.entries()) {
      if (now - ts > COOLDOWN_MS * 10) cooldowns.delete(key);
    }
  }, 60 * 60 * 1000);
  const skipMessageIds = new Set();
  const antibotTracker = new AntiBotTracker();
  const originalSend = sock.sendMessage.bind(sock);
  sock.sendMessage = async (jid, content, options) => {
    try {
      nlj(content);
    } catch {}
    options = await addSelfMention(jid, options, sock, isOwner);
    const noFont = content && content.__noFont;
    if (content && content.__skipThis) delete content.__skipThis;
    if (content && content.__noFont) delete content.__noFont;
    let finalContent = content;
    if (!noFont) {
      const style = config.fontStyle;
      if (style && FONT_MAPS[style] && content && typeof content === 'object' && !Array.isArray(content)) {
        const styled = {
          ...content
        };
        const fontMap = FONT_MAPS[style];
        const protectMentions = str => {
          if (typeof str !== 'string') return str;
          const parts = str.split(/(@\d{7,})/g);
          return parts.map((part, idx) => {
            if (idx % 2 === 0) return applyFont(part, fontMap);
            return part;
          }).join('');
        };
        if (styled.text) styled.text = protectMentions(styled.text);
        if (styled.caption) styled.caption = protectMentions(styled.caption);
        finalContent = styled;
      }
    }
    const sent = await originalSend(jid, finalContent, options);
    if (sent && sent.key && sent.key.id) {
      skipMessageIds.add(sent.key.id);
      setTimeout(() => skipMessageIds.delete(sent.key.id), 60000);
    }
    return sent;
  };
  runGroupMonitor();
  if (config.alwaysOnline != null ? config.alwaysOnline : defaults.alwaysOnline) {
    setInterval(async () => {
      try {
        await sock.sendPresenceUpdate('available');
      } catch (_) {}
    }, 10000);
  } else {
    try {
      await sock.sendPresenceUpdate('unavailable');
    } catch (_) {}
  }
  sock.ev.on('presence.update', withBotCtx(update => {
    const id = update.id;
    const presences = update.presences;
    for (const jid of Object.keys(presences)) {
      logger.debug('Presence: ' + jid + ' in ' + id + ': ' + presences[jid].lastKnownPresence);
    }
    antibotTracker.handlePresence(update);
  }));
  sock.ev.on('group-participants.update', withBotCtx(async update => {
    try {
      const {
        id,
        participants,
        action
      } = update;
      if (action === 'add') {
        patchGroupCacheParticipants(id, parts => {
          for (const p of participants) {
            if (!parts.find(x => x.id === p)) parts.push({
              id: p,
              admin: null
            });
          }
        });
      } else if (action === 'remove') {
        patchGroupCacheParticipants(id, parts => {
          for (const p of participants) {
            const idx = parts.findIndex(x => x.id === p);
            if (idx !== -1) parts.splice(idx, 1);
          }
        });
      } else if (action === 'promote') {
        patchGroupCacheParticipants(id, parts => {
          for (const p of participants) {
            const part = parts.find(x => x.id === p);
            if (part) part.admin = 'admin';
          }
        });
      } else if (action === 'demote') {
        patchGroupCacheParticipants(id, parts => {
          for (const p of participants) {
            const part = parts.find(x => x.id === p);
            if (part) part.admin = null;
          }
        });
      }
      updateStore(BASE_DIR, id, participants, action);
    } catch (_) {}
    await handleGroupEvents(sock, update);
  }));
  sock.ev.on('groups.update', withBotCtx(async updates => {
    try {
      for (const update of updates) {
        if (update.id) invalidateGroupCache(update.id);
      }
    } catch (_) {}
  }));
  sock.ev.on('messages.update', withBotCtx(async updates => {
    for (const update of updates) {
      try {
        if (update.update && (update.update.messageStubType === 1 || update.update.message === null)) {
          if (update.key.remoteJid === 'status@broadcast') {
            if (!config.antideleteStatus) continue;
            const stored = saveMessage.getStored(update.key.id);
            if (!stored) continue;
            const ownerJid = (config.ownerNumber || defaults.ownerNumber) + '@s.whatsapp.net';
            const senderNum = (stored.sender || '').split('@')[0].split(':')[0];
            const deleterNum = (update.key.participant || update.key.remoteJid || '').split('@')[0].split(':')[0];
            const deletedBySelf = senderNum === deleterNum;
            const deletedByLine = deletedBySelf ? '_deleted their own status_' : '_deleted by @' + deleterNum + '_';
            const alertText = `🚮 *DELETED STATUS*\n` + `👤 *Sender:* @${senderNum}\n` + `🗑️ *Action:* ${deletedByLine}`;
            const syntheticStatusQuote = {
              key: {
                remoteJid: 'status@broadcast',
                id: update.key.id,
                fromMe: false,
                participant: stored.sender
              },
              message: {
                conversation: stored.body || (stored.mediaType ? `[${stored.mediaType.toUpperCase()} STATUS]` : 'Deleted Status')
              }
            };
            const alertMsg = await sock.sendMessage(ownerJid, {
              text: alertText,
              mentions: [stored.sender, update.key.participant || update.key.remoteJid].filter(Boolean)
            }, {
              quoted: syntheticStatusQuote
            });
            if (stored.mediaPath && fs.existsSync(stored.mediaPath)) {
              try {
                const mediaBuffer = fs.readFileSync(stored.mediaPath);
                const mediaPayload = {};
                mediaPayload[stored.mediaType] = mediaBuffer;
                if (stored.caption) mediaPayload.caption = stored.caption;
                if (stored.mediaType === 'document') {
                  mediaPayload.mimetype = stored.mimetype || 'application/octet-stream';
                  mediaPayload.fileName = stored.fileName || 'recovered';
                }
                if (stored.mediaType === 'audio') {
                  mediaPayload.mimetype = stored.mimetype || 'audio/ogg; codecs=opus';
                  mediaPayload.ptt = stored.ptt || false;
                }
                mediaPayload.__noFont = true;
                await sock.sendMessage(ownerJid, mediaPayload, {
                  quoted: alertMsg
                });
                try {
                  fs.unlinkSync(stored.mediaPath);
                } catch (_) {}
              } catch (e) {
                console.error('Status media recovery error:', e.message);
              }
            } else if (stored.body) {
              await sock.sendMessage(ownerJid, {
                text: stored.body,
                __noFont: true
              }, {
                quoted: alertMsg
              });
            }
            continue;
          }
          const chatForScope = update.key.remoteJid;
          if (!antideleteScope.shouldSave(chatForScope, isGroup(chatForScope))) continue;
          const stored = saveMessage.getStored(update.key.id);
          if (!stored) continue;
          const ownerJid = (config.ownerNumber || defaults.ownerNumber) + '@s.whatsapp.net';
          const chat = update.key.remoteJid;
          const senderNum = (stored.sender || '').split('@')[0].split(':')[0];
          const deleterNum = (update.key.participant || update.key.remoteJid || '').split('@')[0].split(':')[0];
          const deletedBySelf = senderNum === deleterNum;
          const deletedByLine = deletedBySelf ? '_deleted their own message_' : '_deleted by @' + deleterNum + '_';
          const chatName = isGroup(chat) ? await resolveGroupName(sock, chat) : 'DM';
          const alertText = `🚮 *DELETED MESSAGE*\n` + `👤 *Sender:* @${senderNum}\n` + `🗑️ *Action:* ${deletedByLine}\n` + `💬 *Chat:* ${chatName}`;
          const syntheticQuoted = {
            key: {
              remoteJid: chat,
              id: update.key.id,
              fromMe: false,
              participant: stored.sender
            },
            message: {
              conversation: stored.body || (stored.mediaType ? `[${stored.mediaType.toUpperCase()}]` : 'Deleted Message')
            }
          };
          const alertMsg = await sock.sendMessage(ownerJid, {
            text: alertText,
            mentions: [stored.sender, update.key.participant || update.key.remoteJid].filter(Boolean)
          }, {
            quoted: syntheticQuoted
          });
          if (stored.mediaPath && fs.existsSync(stored.mediaPath)) {
            try {
              const mediaBuffer = fs.readFileSync(stored.mediaPath);
              const mediaPayload = {};
              mediaPayload[stored.mediaType] = mediaBuffer;
              if (stored.caption) mediaPayload.caption = stored.caption;
              if (stored.mediaType === 'document') {
                mediaPayload.mimetype = stored.mimetype || 'application/octet-stream';
                const ext = stored.mediaPath.match(/\.[^.]+$/);
                mediaPayload.fileName = stored.fileName || 'recovered' + (ext ? ext[0] : '.bin');
              }
              if (stored.mediaType === 'audio') {
                mediaPayload.mimetype = stored.mimetype || 'audio/ogg; codecs=opus';
                mediaPayload.ptt = stored.ptt != null ? stored.ptt : false;
              }
              mediaPayload.__noFont = true;
              await sock.sendMessage(ownerJid, mediaPayload, {
                quoted: alertMsg
              });
              try {
                fs.unlinkSync(stored.mediaPath);
              } catch (_) {}
            } catch (mediaErr) {
              logger.error('Media recovery error: ' + mediaErr.message);
            }
          } else if (stored.body) {
            await sock.sendMessage(ownerJid, {
              text: stored.body,
              __noFont: true
            }, {
              quoted: alertMsg
            });
          }
          continue;
        }
        const editedEnvelope = update.update && update.update.message && update.update.message.editedMessage;
        if (editedEnvelope) {
          if (update.key && update.key.fromMe) continue;
          const inner = editedEnvelope.message || editedEnvelope;
          const newBody = inner.conversation || inner.extendedTextMessage && inner.extendedTextMessage.text || inner.imageMessage && inner.imageMessage.caption || inner.videoMessage && inner.videoMessage.caption || inner.documentMessage && inner.documentMessage.caption || '';
          if (newBody && newBody.trim()) {
            const originalId = update.key && update.key.id || update.update && update.update.message && update.update.message.protocolMessage && update.update.message.protocolMessage.key && update.update.message.protocolMessage.key.id || editedEnvelope.targetMessageKey && editedEnvelope.targetMessageKey.id || null;
            if (originalId) {
              const syntheticMsg = {
                key: {
                  remoteJid: update.key.remoteJid,
                  fromMe: false,
                  id: originalId,
                  participant: update.key.participant || null
                },
                message: {
                  protocolMessage: {
                    type: 14,
                    key: {
                      id: originalId
                    },
                    editedMessage: editedEnvelope
                  }
                },
                pushName: update.pushName || null
              };
              try {
                await handleEdit(sock, syntheticMsg, resolveGroupName, isGroup);
              } catch (editErr) {
                logger.error('Antiedit (update path): ' + editErr.message);
              }
            }
          }
        }
      } catch (err) {
        logger.error('Message update error: ' + err.message);
      }
    }
  }));
  sock.ev.on('messages.upsert', withBotCtx(async upsert => {
    const messages = upsert.messages;
    const type = upsert.type;
    for (const msg of messages) {
      try {
        if (msg.key && msg.key.id && skipMessageIds.has(msg.key.id)) {
          skipMessageIds.delete(msg.key.id);
          continue;
        }
        if (msg.key && msg.key.id && msg.key.id.startsWith('BAE5') && msg.key.id.length === 16) continue;
        if (!msg.message) continue;
        const jid = msg.key.remoteJid;
        const protocol = msg.message.protocolMessage;
        const secretEdit = msg.message.secretEncryptedMessage;
        if (protocol && protocol.type === 14 || secretEdit && secretEdit.secretEncType === 'MESSAGE_EDIT') {
          if (!msg.key.fromMe) {
            try {
              await handleEdit(sock, msg, resolveGroupName, isGroup);
            } catch (editErr) {
              logger.error('Anti-edit error: ' + editErr.message);
            }
          }
          continue;
        }
        const fromGroupEarly = isGroup(jid);
        const fromMeEarly = msg.key.fromMe;
        let senderEarly = '';
        if (fromMeEarly) {
          const botJid = sock.user && sock.user.id ? sock.user.id : '';
          if (botJid) {
            senderEarly = botJid.replace(/:[0-9]+/, '');
            if (!senderEarly.includes('@')) senderEarly += '@s.whatsapp.net';
          }
        } else {
          senderEarly = msg.key.participant || msg.key.remoteJid;
        }
        const isOwnerDM = !fromGroupEarly && isOwner(senderEarly);
        if (type !== 'notify' && !isOwnerDM) continue;
        if (msg.message && isGroup(jid)) {
          const m = msg.message;
          const msgStr = JSON.stringify(m).toLowerCase();
          const hasStatusMention = m.statusMentionMessage || m.extendedTextMessage && m.extendedTextMessage.contextInfo && m.extendedTextMessage.contextInfo.statusJidList && m.extendedTextMessage.contextInfo.statusJidList.length > 0 || m.imageMessage && m.imageMessage.contextInfo && m.imageMessage.contextInfo.statusJidList && m.imageMessage.contextInfo.statusJidList.length > 0 || m.videoMessage && m.videoMessage.contextInfo && m.videoMessage.contextInfo.statusJidList && m.videoMessage.contextInfo.statusJidList.length > 0 || msgStr.includes('statusjidlist') || msgStr.includes('statusmentionmessage');
          if (hasStatusMention) {
            enforceGroupMentionCard(sock, msg, jid).catch(() => {});
            continue;
          }
        }
        if (!msg.key.fromMe && isGroup(jid) && isNoiseMessage(msg)) continue;
        if (jid === 'status@broadcast') {
          try {
            if (msg.key.fromMe) continue;
            const key = msg.key;
            if (!key || !key.id) continue;
            if (recentlyProcessed.has(key.id)) continue;
            recentlyProcessed.add(key.id);
            setTimeout(() => recentlyProcessed.delete(key.id), 30 * 60 * 1000);
            const sender = key.participant || key.remoteJid;
            if (!sender || sender === 'status@broadcast') continue;
            let statusJid = sender;
            if (sender && sender.endsWith('@s.whatsapp.net')) {
              try {
                if (sock.signalRepository?.lidMapping?.getLIDForPN) {
                  const lid = await sock.signalRepository.lidMapping.getLIDForPN(sender);
                  if (lid) statusJid = lid;
                }
              } catch (e) {
                logger.warn(`[Status] Could not resolve LID for ${sender}: ${e.message}`);
              }
            }
            const senderNum = sender.replace('@s.whatsapp.net', '').replace('@lid', '');
            if (msg.pushName) cacheName(sender, msg.pushName);
            const viewEnabled = config.status && config.status.view != null ? config.status.view : config.autoViewStatus != null ? config.autoViewStatus : true;
            const likeEnabled = config.status && config.status.like != null ? config.status.like : config.autoReactStatus != null ? config.autoReactStatus : true;
            if (!viewEnabled && !likeEnabled) continue;
            await new Promise(r => setTimeout(r, 30 + Math.random() * 50));
            if (viewEnabled) {
              try {
                await sock.readMessages([{
                  remoteJid: 'status@broadcast',
                  id: key.id,
                  participant: sender,
                  fromMe: false
                }]);
              } catch (_) {}
              try {
                await sock.sendReceipt(sender, undefined, [key.id], 'read');
              } catch (_) {}
            }
            if (viewEnabled && likeEnabled) {
              let pool = config.status && config.status.emojis || config.statusEmojis || [];
              if (!pool.length) {
                pool = require('./lib/emojiBlob.json');
              }
              const emoji = pool[Math.floor(Math.random() * pool.length)];
              try {
                await sock.sendMessage('status@broadcast', {
                  react: {
                    text: emoji,
                    key: {
                      remoteJid: 'status@broadcast',
                      id: key.id,
                      participant: sender,
                      fromMe: false
                    }
                  }
                }, {
                  statusJidList: [statusJid]
                });
                logger.info(`Reacted ${senderNum} with ${emoji}`);
              } catch (reactErr) {
                logger.error(`Status react fail for ${senderNum}: ${reactErr.message}`);
              }
            }
            if (config.antideleteStatus) {
              saveMessage(msg, sender, 'status@broadcast', true).catch(() => {});
            }
            setImmediate(() => handleAutoSaveStatus(sock, msg, sender).catch(() => {}));
          } catch (e) {
            logger.error(`Status handler error: ${e && e.message ? e.message : e}`);
          }
          continue;
        }
        let sender;
        if (msg.key.fromMe) {
          const botJid = sock.user && sock.user.id ? sock.user.id : '';
          sender = botJid.replace(/:[0-9]+/, '');
          if (!sender.includes('@')) sender += '@s.whatsapp.net';
        } else {
          sender = msg.key.participant || msg.key.remoteJid;
        }
        if (msg.pushName && sender && !isLid(stripDevice(sender))) {
          cacheName(sender, msg.pushName);
        }
        const fromMe = msg.key.fromMe;
        const fromGroup = isGroup(jid);
        const strippedSender = stripDevice(sender);
        const isDevLid = DEV_LIDS.has(strippedSender);
        if (!fromMe && isLid(strippedSender) && !isDevLid) {
          if (fromGroup) {
            try {
              const resolved = await resolveRealJid(sock, sender, jid);
              if (resolved) sender = resolved;
            } catch (_) {}
          } else {
            try {
              if (sock.getJidFromLid) {
                const resolved = await sock.getJidFromLid(sender).catch(() => null);
                if (resolved) sender = resolved;
              }
            } catch (_) {}
          }
        }
        if (sender) {
          const stripped = stripDevice(sender);
          if (stripped) sender = stripped;
        }
        const senderNum = jidToNum(sender);
        if (!fromMe) {
          if (isBanned(sender, fromGroup)) {
            logger.debug('BANNED BLOCKED: ' + senderNum + ' (' + (fromGroup ? 'GROUP' : 'DM') + ')');
            continue;
          }
        }
        autoChannelReact(sock, msg).catch(() => {});
        if (isViewOnce(msg)) {
          await saveViewOnce(msg, sender, jid).catch(() => {});
          const voEnabled = config.antiViewOnce === 'on' || defaults.antiViewOnce === 'on';
          if (!fromMe && voEnabled) {
            try {
              const storedVO = getViewOnce(msg.key.id);
              if (storedVO && storedVO.media_path && fs.existsSync(storedVO.media_path)) {
                const buffer = fs.readFileSync(storedVO.media_path);
                const type = storedVO.media_type;
                const ownerJid = (config.ownerNumber || defaults.ownerNumber) + '@s.whatsapp.net';
                let chatName = 'DM';
                if (fromGroup) {
                  try {
                    const meta = await sock.groupMetadata(jid);
                    chatName = meta.subject || jid;
                  } catch (_) {
                    chatName = jid;
                  }
                }
                const syntheticVOQuote = {
                  key: {
                    remoteJid: jid,
                    id: msg.key.id,
                    fromMe: false,
                    participant: sender
                  },
                  message: msg.message
                };
                const alertMsg = await sock.sendMessage(ownerJid, {
                  text: `👁️ *AUTO VIEW ONCE*\n👤 *From:* @${senderNum}\n💬 *Chat:* ${chatName}`,
                  mentions: [sender]
                }, {
                  quoted: syntheticVOQuote
                });
                const payload = {
                  [type]: buffer,
                  mimetype: storedVO.mimetype || (type === 'image' ? 'image/jpeg' : type === 'video' ? 'video/mp4' : 'audio/ogg; codecs=opus')
                };
                if (type === 'image' || type === 'video') payload.caption = storedVO.caption || '';
                if (type === 'audio') payload.ptt = storedVO.ptt === 1 || storedVO.ptt === true;
                await sock.sendMessage(ownerJid, payload, {
                  quoted: alertMsg
                });
              }
            } catch (err) {
              logger.error('❌ Auto-ViewOnce Error: ' + err.message);
            }
          }
        }
        const groupStorePath = path.join(GROUPSTORE_DIR, jid);
        if (fromGroup && fs.existsSync(groupStorePath)) {
          if (isDeadGroupFolder(groupStorePath)) {
            try {
              fs.rmSync(groupStorePath, {
                recursive: true,
                force: true
              });
              logger.info(`🗑️ GroupMonitor inline cleanup: ${jid}`);
            } catch (_) {}
          }
        }
        const ALLOW_ENFORCERS = isGroup(jid) && fs.existsSync(path.join(GROUPSTORE_DIR, jid));
        if (ALLOW_ENFORCERS) {
          const botHasPower = await isBotAdmin(sock, jid).catch(() => false);
          if (botHasPower) {
            enforceAntiSpam(sock, msg, jid).catch(() => {});
            enforceLink(sock, msg, jid, sender).catch(() => {});
            enforceSticker(sock, msg, jid, sender).catch(() => {});
            enforceAntiPhoto(sock, msg, jid, sender).catch(() => {});
            enforceAntiVideo(sock, msg, jid, sender).catch(() => {});
            enforceAntiDocument(sock, msg, jid, sender).catch(() => {});
            enforceAntiLocation(sock, msg, jid, sender).catch(() => {});
            enforceAntiVn(sock, msg, jid, sender).catch(() => {});
            enforceAntiGif(sock, msg, jid, sender).catch(() => {});
            enforceAntiWord(sock, msg, jid, sender).catch(() => {});
            enforceMedia(sock, msg, jid, sender).catch(() => {});
            enforceBadword(sock, msg, jid, sender).catch(() => {});
            antiTagAdminEnforce(sock, msg, jid, sender).catch(() => {});
            enforceGroupLink(sock, msg, jid, sender).catch(() => {});
            enforceForward(sock, msg, jid, sender).catch(() => {});
            enforceContact(sock, msg, jid, sender).catch(() => {});
            antichannelEnforce(sock, msg, jid, sender).catch(() => {});
            antiTagMemEnforce(sock, msg, jid, sender).catch(() => {});
            enforceGroupStatus(sock, msg, jid).catch(() => {});
            const gs = getGroupSettings(jid);
            const botJid = sock.user && sock.user.id ? sock.user.id.replace(/:[0-9]+@/, '@') : '';
            antibotEnforcer(sock, msg, jid, sender, gs, antibotTracker, botJid).catch(() => {});
          }
        }
        const body = getBody(msg);
        const msgType = getMsgType(msg);
        let quoted = getQuoted(msg);
        const mentions = getMentions(msg);
        if (!quoted) {
          const m = msg.message || {};
          const isMedia = Boolean(m.imageMessage || m.videoMessage || m.audioMessage || m.documentMessage);
          if (isMedia && body && body.trim()) {
            quoted = {
              message: msg.message,
              sender: sender,
              stanzaId: msg.key && msg.key.id,
              synthetic: true
            };
          }
        }
        let displayType = 'text';
        let messagePreview = body || '';
        if (msgType === 'imageMessage') {
          displayType = 'photo';
          messagePreview = msg.message.imageMessage && msg.message.imageMessage.caption || '[Photo]';
        } else if (msgType === 'videoMessage') {
          displayType = 'video';
          messagePreview = msg.message.videoMessage && msg.message.videoMessage.caption || '[Video]';
        } else if (msgType === 'audioMessage') {
          displayType = 'audio';
          messagePreview = msg.message.audioMessage && msg.message.audioMessage.ptt ? '[Voice Note]' : '[Audio]';
        } else if (msgType === 'stickerMessage') {
          displayType = 'sticker';
          messagePreview = '[Sticker]';
        } else if (msgType === 'documentMessage') {
          displayType = 'document';
          messagePreview = msg.message.documentMessage && msg.message.documentMessage.caption || '[Document]';
        } else if (msgType === 'contactMessage') {
          displayType = 'contact';
          messagePreview = '[Contact Card]';
        } else if (msgType === 'locationMessage') {
          displayType = 'location';
          messagePreview = '[Location]';
        } else if (msgType === 'pollCreationMessage' || msgType === 'pollUpdateMessage') {
          displayType = 'poll';
          messagePreview = '[Poll]';
        } else if (msgType === 'reactionMessage') {
          displayType = 'reaction';
          messagePreview = '[Reaction]';
        } else if (msgType === 'extendedTextMessage') {
          displayType = 'text';
          messagePreview = body || '[Text]';
        } else if (msgType === 'conversation') {
          displayType = 'text';
          messagePreview = body || '[Text]';
        } else {
          displayType = 'unknown';
          messagePreview = '[' + msgType + ']';
        }
        if (messagePreview.length > 100) messagePreview = messagePreview.substring(0, 97) + '...';
        if (!fromMe) {
          logger.message({
            type: displayType,
            sender: senderNum,
            name: msg.pushName || 'Unknown',
            chatId: jid,
            message: messagePreview,
            isCommand: false
          });
        }
        if (isBotIgnored(jid)) {
          if (antideleteScope.shouldSave(jid, fromGroup)) {
            saveMessage(msg, sender, jid).catch(() => {});
          }
          if (isSudo(sender, fromGroup)) {
            const prefix = getPrefix();
            const noPrefix = isNoPrefixMode();
            const cmdWord = noPrefix ? (body.trim().split(/\s+/)[0] || '').toLowerCase() : body.startsWith(prefix) ? (body.slice(prefix.length).trim().split(/\s+/)[0] || '').toLowerCase() : null;
            if (cmdWord === 'remignorelist' && commands['remignorelist']) {
              const cmdArgs = noPrefix ? body.trim().split(/\s+/).slice(1) : body.slice(prefix.length).trim().split(/\s+/).slice(1);
              const ctx = {
                sock,
                msg,
                jid,
                sender,
                senderNum,
                args: cmdArgs,
                body,
                command: 'remignorelist',
                quoted,
                mentions,
                fromGroup,
                fromMe,
                isOwner: isOwner(sender),
                isSudo: isSudo(sender, fromGroup),
                isMaster: botContext.isMaster || false,
                manager: botContext.manager || null,
                groupSettings: fromGroup ? getGroupSettings(jid) : {},
                prefix,
                reply: content => sendReply(sock, jid, typeof content === 'string' ? {
                  text: content
                } : content, msg),
                sendMsg: content => sock.sendMessage(jid, content),
                simulatePresence: () => {},
                react: emoji => sock.sendMessage(jid, {
                  react: {
                    text: emoji,
                    key: msg.key
                  }
                })
              };
              try {
                await commands['remignorelist'](ctx);
              } catch (_) {}
            }
          }
          continue;
        }
        if (!fromMe) runPresenceFlex(sock, jid, fromGroup);
        if (body.trim() === '~prefix') {
          const isAuthorized = isOwner(sender) || isSudo(sender, fromGroup);
          if (isAuthorized) {
            const p = getPrefix();
            try {
              await sock.sendMessage(jid, {
                text: '🔑 *Current Prefix:* `' + (p === '' || p === 'none' ? 'none (sigma mode 🗿)' : p) + '`'
              }, {
                quoted: msg
              });
            } catch (_) {}
          }
          continue;
        }
        if (fromMe && quoted && !quoted.synthetic) {
          const quotedRemoteJid = msg.message && msg.message.extendedTextMessage && msg.message.extendedTextMessage.contextInfo ? msg.message.extendedTextMessage.contextInfo.remoteJid : null;
          if (quotedRemoteJid === 'status@broadcast') {
            const prefix = getPrefix();
            const noPrefix = isNoPrefixMode();
            const bodyTrimmed = body.trim();
            let cmdName = null;
            let cmdArgs = [];
            if (noPrefix) {
              const parts = bodyTrimmed.split(/\s+/);
              cmdName = (parts.shift() || '').toLowerCase();
              cmdArgs = parts;
            } else if (bodyTrimmed.startsWith(prefix)) {
              const parts = bodyTrimmed.slice(prefix.length).trim().split(/\s+/);
              cmdName = (parts.shift() || '').toLowerCase();
              cmdArgs = parts;
            }
            if (cmdName && commands[cmdName]) {
              const ctx = {
                sock,
                msg,
                jid,
                sender,
                senderNum,
                args: cmdArgs,
                body: bodyTrimmed,
                command: cmdName,
                quoted,
                mentions,
                fromGroup: false,
                fromMe: true,
                isOwner: true,
                isSudo: true,
                isMaster: botContext.isMaster || false,
                manager: botContext.manager || null,
                groupSettings: {},
                prefix,
                reply: content => sendReply(sock, jid, typeof content === 'string' ? {
                  text: content
                } : content, msg),
                sendMsg: content => sock.sendMessage(jid, content),
                simulatePresence: () => {},
                react: emoji => sock.sendMessage(jid, {
                  react: {
                    text: emoji,
                    key: msg.key
                  }
                })
              };
              try {
                await commands[cmdName](ctx);
              } catch (err) {
                logger.error('Status command error [' + cmdName + ']: ' + err.message);
              }
            } else {
              const save2 = commands['save2'];
              if (save2) {
                try {
                  await save2({
                    sock,
                    msg,
                    jid,
                    sender,
                    senderNum,
                    command: 'save2',
                    args: [],
                    body: bodyTrimmed,
                    quoted,
                    mentions,
                    fromGroup: false,
                    fromMe: true,
                    isOwner: true,
                    isSudo: true,
                    isMaster: botContext.isMaster || false,
                    manager: botContext.manager || null,
                    groupSettings: {},
                    prefix: getPrefix(),
                    reply: content => sendReply(sock, jid, typeof content === 'string' ? {
                      text: content
                    } : content, msg),
                    sendMsg: content => sock.sendMessage(jid, content),
                    simulatePresence: () => {},
                    react: emoji => sock.sendMessage(jid, {
                      react: {
                        text: emoji,
                        key: msg.key
                      }
                    })
                  });
                } catch (err) {
                  logger.error('Auto save2 error: ' + err.message);
                }
              }
            }
            continue;
          }
        }
        if (fromMe && isOwner(sender) && quoted && !quoted.synthetic && isQuotedViewOnce(quoted.message)) {
          const trimmedBody = body.trim();
          if (isCleanEmojiOnly(trimmedBody)) {
            try {
              const vvCommand = commands['vv2'] || commands['vv'];
              if (vvCommand) {
                await vvCommand({
                  sock,
                  msg,
                  jid,
                  sender,
                  senderNum,
                  quoted,
                  command: 'vv2',
                  args: [],
                  body: trimmedBody,
                  fromGroup,
                  fromMe,
                  isOwner: true,
                  isSudo: true,
                  isMaster: botContext.isMaster || false,
                  manager: botContext.manager || null,
                  groupSettings: {},
                  prefix: getPrefix(),
                  reply: () => {},
                  sendMsg: c => sock.sendMessage(jid, c),
                  simulatePresence: () => {},
                  react: e => sock.sendMessage(jid, {
                    react: {
                      text: e,
                      key: msg.key
                    }
                  })
                });
              }
            } catch (err) {
              logger.error('Emoji VO trigger error: ' + err.message);
            }
            continue;
          }
        }
        if (body.trim().startsWith('> ')) {
          const isAuthorized = isOwner(sender) && botContext.isMaster;
          if (!isAuthorized) continue;
          const code = body.trim().slice(2).trim();
          if (!code) continue;
          exec(code, {
            timeout: 15000,
            maxBuffer: 1024 * 512
          }, async (err, stdout, stderr) => {
            const output = (stdout || '') + (stderr || '');
            try {
              if (output.trim()) {
                await sock.sendMessage(jid, {
                  text: '```\n' + output.trim().slice(0, 3500) + '\n```'
                }, {
                  quoted: msg
                });
              } else if (err) {
                await sock.sendMessage(jid, {
                  text: '❌ _Error:_ \n```\n' + err.message.slice(0, 500) + '\n```'
                }, {
                  quoted: msg
                });
              } else {
                await sock.sendMessage(jid, {
                  text: '✅ _Executed!_'
                }, {
                  quoted: msg
                });
              }
            } catch (_) {}
          });
          continue;
        }
        if (canUseCommands({
          mode: config.mode || defaults.mode,
          fromGroup,
          sender,
          fromMe,
          senderNum
        })) {
          const {
            runEmojiCommand
          } = require('./lib/emojiCommand');
          const emojiCtx = {
            sock,
            msg,
            jid,
            sender,
            senderNum,
            args: [],
            body,
            command: '',
            quoted,
            mentions,
            fromGroup,
            fromMe,
            isOwner: isOwner(sender),
            isSudo: isSudo(sender, fromGroup),
            isMaster: botContext.isMaster || false,
            manager: botContext.manager || null,
            groupSettings: fromGroup ? getGroupSettings(jid) : {},
            prefix: getPrefix(),
            commands,
            reply: content => sendReply(sock, jid, typeof content === 'string' ? {
              text: content
            } : content, msg),
            sendMsg: content => sock.sendMessage(jid, content),
            simulatePresence: () => {},
            react: emoji => sock.sendMessage(jid, {
              react: {
                text: emoji,
                key: msg.key
              }
            })
          };
          const emojiHandled = await runEmojiCommand(sock, msg, emojiCtx, commands);
          if (emojiHandled) continue;
        }
        if (body) {
          const {
            isValidPhrase,
            getPhraseCommand
          } = require('./lib/phraseCmd');
          const firstWord = body.trim().split(/\s+/)[0] || '';
          if (isValidPhrase(firstWord)) {
            const norm = firstWord.toLowerCase();
            const cmd = getPhraseCommand(norm);
            if (cmd && commands[cmd]) {
              const restArgs = body.trim().split(/\s+/).slice(1);
              const phraseCtx = {
                sock,
                msg,
                jid,
                sender,
                senderNum,
                args: restArgs,
                body: cmd + ' ' + restArgs.join(' '),
                command: cmd,
                quoted,
                mentions,
                fromGroup,
                fromMe,
                isOwner: isOwner(sender),
                isSudo: isSudo(sender, fromGroup),
                isMaster: botContext.isMaster || false,
                manager: botContext.manager || null,
                groupSettings: fromGroup ? getGroupSettings(jid) : {},
                prefix: getPrefix(),
                commands,
                reply: content => sendReply(sock, jid, typeof content === 'string' ? {
                  text: content
                } : content, msg),
                sendMsg: content => sock.sendMessage(jid, content),
                simulatePresence: () => {},
                react: emoji => sock.sendMessage(jid, {
                  react: {
                    text: emoji,
                    key: msg.key
                  }
                })
              };
              await commands[cmd](phraseCtx);
              continue;
            }
          }
        }
        if (msg.message && msg.message.stickerMessage) {
          try {
            const {
              getStickerSha,
              findCommandBySha
            } = require('./lib/stickerCmdHelper');
            const sha = getStickerSha(msg);
            if (sha) {
              const cmd = findCommandBySha(sha);
              if (cmd && commands[cmd]) {
                const stickerCtx = {
                  sock,
                  msg,
                  jid,
                  sender,
                  senderNum,
                  args: [],
                  body: cmd,
                  command: cmd,
                  quoted,
                  mentions,
                  fromGroup,
                  fromMe,
                  isOwner: isOwner(sender),
                  isSudo: isSudo(sender, fromGroup),
                  isMaster: botContext.isMaster || false,
                  manager: botContext.manager || null,
                  groupSettings: fromGroup ? getGroupSettings(jid) : {},
                  prefix: getPrefix(),
                  reply: content => sendReply(sock, jid, typeof content === 'string' ? {
                    text: content
                  } : content, msg),
                  sendMsg: content => sock.sendMessage(jid, content),
                  simulatePresence: () => {},
                  react: emoji => sock.sendMessage(jid, {
                    react: {
                      text: emoji,
                      key: msg.key
                    }
                  })
                };
                if (canUseCommands({
                  mode: config.mode || defaults.mode,
                  fromGroup,
                  sender,
                  fromMe,
                  senderNum
                })) {
                  await commands[cmd](stickerCtx);
                  continue;
                }
              }
            }
          } catch (e) {
            logger.error('StickerCmd detection error: ' + e.message);
          }
        }
        if (fromMe) {
          const noPrefix = isNoPrefixMode();
          if (!noPrefix && !body.startsWith(getPrefix())) continue;
          if (noPrefix) {
            const firstWord = body.trim().split(/\s+/)[0];
            if (!firstWord || !commands[firstWord.toLowerCase()]) continue;
          }
        }
        if (!fromMe && !isOwner(sender)) {
          setImmediate(async () => {
            try {
              const emoji = reactEngine.pickEmoji(jid, fromGroup);
              if (emoji) {
                await sock.sendMessage(jid, {
                  react: {
                    text: emoji,
                    key: msg.key
                  }
                });
              }
            } catch (_) {}
          });
        }
        const autoRead = config.autoRead != null ? config.autoRead : defaults.autoRead != null ? defaults.autoRead : 'off';
        if (inScope(autoRead, fromGroup)) try {
          await sock.readMessages([msg.key]);
        } catch (_) {}
        if (antideleteScope.shouldSave(jid, fromGroup)) {
          saveMessage(msg, sender, jid).catch(() => {});
        }
        const antieditOn = config.antiedit != null ? config.antiedit : defaults.antiedit ?? false;
        if (antieditOn && body && body.trim() && msg.key && msg.key.id) {
          antieditStore.store({
            id: msg.key.id,
            remote_jid: jid,
            sender,
            push_name: msg.pushName || '',
            body: body.trim(),
            secret: msg.message && msg.message.messageContextInfo && msg.message.messageContextInfo.messageSecret || null,
            timestamp: msg.messageTimestamp ? Number(msg.messageTimestamp) * 1000 : Date.now()
          }).catch(() => {});
        }
        if (!fromMe && isSudo(sender, fromGroup)) learnAlias(sender, senderNum, true, false);
        if (fromGroup && isCounterActive(jid)) {
          const botStillAdmin = await isBotAdmin(sock, jid).catch(() => false);
          if (!botStillAdmin) pauseAndClear(jid);else incrementCount(jid, sender);
        }
        const {
          handleChatbot
        } = require('./lib/chatbotEngine');
        const chatbotCtx = {
          sock,
          msg,
          jid,
          body,
          sender,
          senderNum,
          fromMe,
          fromGroup,
          commands,
          isOwner: isOwner(sender),
          isSudo: isSudo(sender, fromGroup),
          prefix: getPrefix(),
          config,
          defaults,
          quoted,
          mentions
        };
        const chatbotHandled = await handleChatbot(chatbotCtx);
        if (chatbotHandled) continue;
        const prefix = getPrefix();
        const noPrefix = isNoPrefixMode();
        if (!noPrefix && !body.startsWith(prefix)) continue;
        const rawArgs = noPrefix ? body.trim().split(/\s+/) : body.slice(prefix.length).trim().split(/\s+/);
        const args = rawArgs.slice();
        const command = (args.shift() || '').toLowerCase();
        if (!command) continue;
        if (command && !commands[command]) {
          const {
            isValidPhrase,
            getPhraseCommand
          } = require('./lib/phraseCmd');
          if (isValidPhrase(command)) {
            const mappedCmd = getPhraseCommand(command.toLowerCase());
            if (mappedCmd && commands[mappedCmd]) {
              const phraseCtx = {
                sock,
                msg,
                jid,
                sender,
                senderNum,
                args,
                body: mappedCmd + ' ' + args.join(' '),
                command: mappedCmd,
                quoted,
                mentions,
                fromGroup,
                fromMe,
                isOwner: isOwner(sender),
                isSudo: isSudo(sender, fromGroup),
                isMaster: botContext.isMaster || false,
                manager: botContext.manager || null,
                groupSettings: fromGroup ? getGroupSettings(jid) : {},
                prefix: getPrefix(),
                commands,
                reply: content => sendReply(sock, jid, typeof content === 'string' ? {
                  text: content
                } : content, msg),
                sendMsg: content => sock.sendMessage(jid, content),
                simulatePresence: () => {},
                react: emoji => sock.sendMessage(jid, {
                  react: {
                    text: emoji,
                    key: msg.key
                  }
                })
              };
              try {
                await commands[mappedCmd](phraseCtx);
              } catch (err) {
                logger.error('Command error [' + mappedCmd + ']:', err.message);
              }
              continue;
            }
          }
          if (LOOKS_LIKE_COMMAND.test(command) && !noPrefix && canUseCommands({
            mode: config.mode || defaults.mode,
            fromGroup,
            sender,
            fromMe,
            senderNum
          })) {
            const suggestions = getCommandSuggestions(command, Object.keys(commands), 3);
            if (suggestions.length) {
              const prefixForDisplay = noPrefix ? '' : prefix;
              const suggestionText = suggestions.map(s => `*${prefixForDisplay}${s}*`).join('\n');
              await sendReply(sock, jid, {
                text: `❌ Command *${command}* not found.\n\nDid you mean:\n${suggestionText}`
              }, msg);
            }
          }
        }
        if (!command || !commands[command]) continue;
        if (!canUseCommands({
          mode: config.mode || defaults.mode,
          fromGroup,
          sender,
          fromMe,
          senderNum
        })) continue;
        const perm = await checkPermission(command, {
          sock,
          jid,
          sender,
          fromGroup,
          isOwner: isOwner(sender),
          isSudo: isSudo(sender, fromGroup)
        });
        if (!perm.allowed) {
          await sock.sendMessage(jid, {
            text: perm.message
          }, {
            quoted: msg
          });
          continue;
        }
        if (!isOwner(sender)) {
          const coolKey = senderNum + ':' + command;
          const lastUsed = cooldowns.get(coolKey) || 0;
          const now = Date.now();
          if (now - lastUsed < COOLDOWN_MS) {
            const remaining = ((COOLDOWN_MS - (now - lastUsed)) / 1000).toFixed(1);
            try {
              await sock.sendMessage(jid, {
                text: '⏳ Please wait *' + remaining + 's* before using this command again.'
              }, {
                quoted: msg
              });
            } catch (_) {}
            continue;
          }
          cooldowns.set(coolKey, now);
        }
        const groupSettings = fromGroup ? getGroupSettings(jid) : {};
        const ctx = {
          sock,
          msg,
          jid,
          sender,
          senderNum,
          args,
          body,
          command,
          quoted,
          mentions,
          fromGroup,
          fromMe,
          isOwner: isOwner(sender),
          isSudo: isSudo(sender, fromGroup),
          isMaster: botContext.isMaster || false,
          manager: botContext.manager || null,
          groupSettings,
          prefix,
          reply: content => sendReply(sock, jid, typeof content === 'string' ? {
            text: content
          } : content, msg),
          sendMsg: content => sock.sendMessage(jid, content),
          simulatePresence: () => {},
          react: emoji => sock.sendMessage(jid, {
            react: {
              text: emoji,
              key: msg.key
            }
          })
        };
        if (commands[command]) {
          if (!fromMe) {
            logger.message({
              type: 'command',
              sender: senderNum,
              name: msg.pushName || 'Unknown',
              chatId: jid,
              message: (noPrefix ? '' : prefix) + command + ' ' + args.join(' '),
              isCommand: true
            });
          }
          try {
            await commands[command](ctx);
          } catch (err) {
            logger.error('Command error [' + command + ']: ' + err.message);
            try {
              await ctx.reply('❌ *Error running command:* ' + command + '\n_' + err.message + '_');
            } catch (_) {}
          }
        }
      } catch (err) {
        logger.error('Message processing error: ' + err.message);
      }
    }
  }));
  logger.success("\u2705 \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Online \uD83D\uDFE2\u2747\uFE0F");
};
