import { getDatabase } from "./src/lib/nakano-database.js";
import * as ownerPremiumDb from "./src/lib/nakano-premium-db.js";

const config = {
  info: {
    website: "https://codeku.itsuki-nakano.my.id.my.id",
    grupwa: "",
  },

  owner: {
    name: "AlwaysLennz", 
    number: ["6285165823662"], 
  },

  session: {
    pairingNumber: "6285165823662", 
    usePairingCode: true, 
  },
    
  fake_call: {
    active: false, 
    usePairing: false,
    dir: "./session_voip",
  },
  bot: {
    name: "NAKANO NINO MD", 
    version: "1.0.0", 
    developer: "AlwaysLennz", 
  },
    assets: {
    welcomeVideo: ["https://kappa.lol/H7L9qB"], // video welcome (kappa.lol)
    "nakano-allmenu": "./assets/images/nakano-allmenu.jpg",
    "nakano-daftar": "./assets/images/nakano-daftar.png",
    "nakano-demote": "./assets/images/nakano-demote.png",
    "nakano-fishit": "./assets/images/nakano-fishit.jpg",
    "nakano-games": "./assets/images/nakano-games.jpg",
    "nakano-landscape": "./assets/images/nakano-landscape.jpg",
    "nakano-levelup": "./assets/images/nakano-levelup.jpg",
    "nakano-promote": "./assets/images/nakano-promote.jpg",
    "nakano-rpg": "./assets/images/nakano-rpg.jpg",
    "nakano-rules": "./assets/images/nakano-rules.jpg",
    "nakano-store": "./assets/images/nakano-store.jpg",
    "nakano-v11": "./assets/images/nakano-v11.jpg",
    "nakano-v7": "./assets/images/nakano-v7.jpg",
    "nakano-v8": "./assets/images/nakano-v8.jpg",
    "nakano-v9": "./assets/images/nakano-v9.jpg",
    "nakano-winner": "./assets/images/nakano-winner.jpg",
     "nakano": "./assets/images/nakano.jpg",
    "nakano2": ["./assets/images/nakano2.jpg", "https://kappa.lol/R8Rm2I"],
    "nakano3": "./assets/images/nakano3.jpg",
    "pp-kosong": "./assets/images/pp-kosong.jpg",
    "Lennz": "./assets/images/lennz.jpg",
    "nakano-welcome": "./assets/images/nakano-welcome.jpg",
    "nakano-goodbye": "./assets/images/nakano-goodbye.jpg",
    "bg-welcome": "./assets/images/bg-welcome.jpg",
    "nakano-mp4": "./assets/video/nakano.mp4",
    "nakano-mp3": "./assets/audio/nakano.mp3",
     "nakano-otp": "./assets/images/nakano-otp.jpg",
    "nakano-font": "./assets/nakano-font.ttf",
    "nakano-kertas": "./assets/images/nakano-kertas.jpg",
    "test": "./assets/images/test.webp"
  },

  uploader: {
    // Urutan host upload (dicoba dari atas, kalau gagal lanjut ke bawahnya).
    // Field default "file". Respon dibaca dari url / link / data.url.
    hosts: [
      { name: "kappa", url: "https://kappa.lol/api/upload", field: "file" },
    ],
  },

  mode: "public",

  command: {
    prefix: ".",
  },

  vercel: {
    
    token: "", 
  },

  payment: {
  dana: "08xxxxxxxxxx",
  gopay: "08xxxxxxxxxx",
  nama: "NAMA REKENING KAMU",
  qris: "./assets/images/qris.jpg",
  qrisUrl: "https://qu.ax/O3FBW",
  methods: [
    { name: "Dana", number: "08xxxxxxxxxx", holder: "NAMA REKENING KAMU" },
    { name: "GoPay", number: "08xxxxxxxxxx", holder: "NAMA REKENING KAMU" },
   ],
  banks: [],
  customText: "https://qu.ax/O3FBW",
},
  donasi: {
    payment: [
      { name: "Dana", number: "08xxxxxxxxxx", holder: "Nama Owner" },
      { name: "GoPay", number: "08xxxxxxxxxx", holder: "Nama Owner" },
      { name: "OVO", number: "08xxxxxxxxxx", holder: "Nama Owner" },
    ],
    links: [
      { name: "Saweria", url: "saweria.co/nakanoxyz" },
      { name: "Trakteer", url: "trakteer.id/username" },
    ],
    benefits: [
      "Mendukung development",
      "Server lebih stabil",
      "Fitur baru lebih cepat",
      "Priority support",
    ],
    qris: "https://qu.ax/O3FBW", 
  },

  energi: {
    enabled: true, 
    default: 5,
    premium: -1,
    owner: -1,
  },

  sticker: {
    packname: "NAKANO NINO MD", 
    author: "AlwaysLennz", 
  },

  saluran: {
    id: "120363412274875891@newsletter", 
    name: "NAKANO NINO MD", 
    link: "https://whatsapp.com/channel/0029VbDytkmBqbrF0rFKr12w", 
  },

  idgc: "120363428497468394@g.us", 


  // Broadcast ke saluran dari Cloud API (bot yang menarik pesan, tanpa buka port).
  // token = "Token bot" di panel admin Cloud API > Broadcast (minimal 12 karakter).
  broadcast: {
    apiUrl: "https://api-cloud.my.id",
    token: "kkkkkkkkkkkk",
    intervalMs: 5000,
  },

  internalApi: {
    port: process.env.BOT_INTERNAL_API_PORT || 3600,
    apiKey: process.env.BOT_INTERNAL_API_KEY || "",
    publicUrl: process.env.BOT_PUBLIC_URL || "https://bot.cloudstore.my.id",
  },

  // Server lokal buat nge-stream file video/audio hasil download (yt-dlp dkk)
  // supaya HTML player (ytplay2 dll) bisa muter file itu lewat browser/WA.
  mediaServer: {
    port: process.env.MEDIA_SERVER_PORT || 3600,
    // Domain/IP publik yang sudah di-forward ke port di atas, contoh:
    //   http://ipin.rahmad.cloud:3600
    // Kalau dikosongin, link yang dihasilkan cuma bisa dibuka dari server
    // itu sendiri (localhost) dan TIDAK akan bisa diputar dari HP.
    publicUrl: process.env.MEDIA_PUBLIC_URL || "http://ipin.rahmad.cloud:3600",
    fileTtlMs: Number(process.env.MEDIA_FILE_TTL_MS) || 30 * 60 * 1000, // 30 menit
  },

  groupProtection: {
    antilink: `╭─「 ✦ *Antilink* 」\n│ @%user% baru aja ngirim link.\n│ Jangan kirim link ya, sayang~\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antilinkKick: `╭─「 ✦ *Antilink* 」\n│ @%user% di-kick karena ngirim link.\n│ Udah diingetin tapi masih ngeyel.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antilinkGc: `╭─「 ✦ *Antilink WA* 」\n│ @%user% ngirim link grup WhatsApp.\n│ Link WA gak boleh disebar di sini ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antilinkGcKick: `╭─「 ✦ *Antilink WA* 」\n│ @%user% di-kick karena ngirim link grup WA.\n│ Udah diingetin tapi masih ngeyel.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antilinkAll: `╭─「 ✦ *Antilink* 」\n│ @%user% ngirim link, pesannya udah dihapus.\n│ Tolong jangan kirim link sembarangan ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antilinkAllKick: `╭─「 ✦ *Antilink* 」\n│ @%user% di-kick karena ngirim link.\n│ Jangan diulangi lagi ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antitagsw: `╭─「 ✦ *AntiTagSW* 」\n│ Tag status dari @%user% udah dihapus.\n│ Jangan tag status orang sembarangan ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antiviewonce: `╭─「 ✦ *ViewOnce* 」\n│ Pesan sekali lihat dari @%user%\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antiremove: `╭─「 ✦ *AntiDelete* 」\n│ @%user% baru aja menghapus pesan:\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antiswgc: `╭─「 ✦ *AntiSWGC* 」\n│ @%user%, jangan share grup ke status ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antihidetag: `╭─「 ✦ *AntiHidetag* 」\n│ Hidetag dari @%user% udah dihapus.\n│ Jangan hidetag sembarangan, ganggu orang lain.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antitoxicWarn: `╭─「 ✦ *AntiToxic* 」\n│ @%user% ketahuan ngomong kasar.\n│ Peringatan ke %warn% dari %max%, kalau diulang bisa kena %method%.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antitoxicAction: `╭─「 ✦ *AntiToxic* 」\n│ @%user% kena %method% karena toxic. (%warn%/%max%)\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antidocument: `╭─「 ✦ *AntiDocument* 」\n│ Dokumen dari @%user% udah dihapus.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antisticker: `╭─「 ✦ *AntiSticker* 」\n│ Sticker dari @%user% udah dihapus.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antimedia: `╭─「 ✦ *AntiMedia* 」\n│ Media dari @%user% udah dihapus.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    antibot: `╭─「 ✦ *AntiBot* 」\n│ @%user% terdeteksi sebagai bot dan langsung di-kick.\n│ Jangan masukin bot ke grup ya, bikin lag.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    notAdmin: `╭─「 ✦ *Bot Bukan Admin* 」\n│ Bot belum jadi admin, jadi belum bisa hapus pesan.\n│ Jadiin bot admin dulu ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
  },

  errorTemplate: `╭─「 ✦ *Error* 」\n│ Command \`{prefix}{command}\` lagi ada kendala nih.\n│ Coba lagi beberapa saat lagi ya, {pushName}.\n│\n│ _Kalau masalahnya masih berlanjut, hubungi owner bot ya._\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,

  features: {
    antiSpam: true,
    antiSpamInterval: 3000,
    antiCall: false, 
    blockIfCall: false, 
    autoTyping: true,
    autoRead: true,
    humanize: {
      enabled: true,
      msPerChar: 22,
      minTyping: 500,
      maxTyping: 3500,
      jitterMin: 150,
      jitterMax: 600,
      minGap: 700,
      maxGap: 1500,
    },
    logMessage: true,
    dailyLimitReset: true,
    smartTriggers: false,
  },

  jadibotNotif: {
    groupId: "",
  },

  registration: {
    enabled: false, 
    rewards: {
      koin: 30000,
      energi: 300,
      exp: 300000,
    },
  },
     autoSession: {
    notifGroup: '120363428497468394@g.us'
  },

  welcome: { defaultEnabled: false },
  goodbye: { defaultEnabled: false },

  ui: {
    // Gunakan menu kompatibel sebagai default; native-flow tetap tersedia
    // melalui pilihan variant lain, tetapi tidak dipaksakan ke semua client.
    menuVariant: 1,
  },

  messages: {
    wait: `╭─「 ✦ *Proses* 」\n│ Mohon tunggu sebentar ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    success: `╭─「 ✦ *Berhasil* 」\n│ Permintaan kamu udah selesai diproses.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    error: `╭─「 ✦ *Error* 」\n│ Ada masalah di sistem, coba lagi beberapa saat lagi.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,

    ownerOnly: `╭─「 ✦ *Akses Ditolak* 」\n│ Fitur ini khusus buat owner bot ya.\n│ Sabar dulu, sayang~\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    premiumOnly: `╭─「 ✦ *Premium Only* 」\n│ Fitur ini khusus member Premium.\n│ Ketik *.benefitpremium* buat info upgrade, cuma 5k kok.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,

    groupOnly: `╭─「 ✦ *Group Only* 」\n│ Fitur ini cuma bisa dipakai di dalam grup.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    privateOnly: `╭─「 ✦ *Private Only* 」\n│ Fitur ini cuma bisa dipakai di chat pribadi bot.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,

    adminOnly: `╭─「 ✦ *Admin Only* 」\n│ Fitur ini khusus buat admin grup ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    botAdminOnly: `╭─「 ✦ *Bot Bukan Admin* 」\n│ Bot belum jadi admin grup.\n│ Jadiin bot admin dulu biar bisa kerja.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,

    cooldown: `╭─「 ✦ *Tunggu Dulu* 」\n│ Kamu masih kena cooldown.\n│ Tunggu %time% detik lagi ya, jangan dispam.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
    energiExceeded: `╭─「 ✦ *Energi Habis* 」\n│ Energi kamu udah habis buat hari ini.\n│ Tunggu reset besok atau upgrade ke Premium.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,

    banned: `╭─「 ✦ *Kamu Dibanned* 」\n│ Kamu gak bisa pakai bot ini karena melanggar aturan.\n│ Jangan diulangi lagi ya.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,

    rejectCall: `╭─「 ✦ *Tolak Panggilan* 」\n│ Jangan telepon nomor bot ini ya.\n│ Kalau butuh bantuan, hubungi owner langsung.\n╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
  },

  database: { path: "./database/main" },
  backup: { enabled: false, intervalHours: 24, retainDays: 7 },
  scheduler: { resetHour: 0, resetMinute: 0 },

  dev: {
    enabled: process.env.NODE_ENV === "development",
    watchPlugins: true, 
    watchSrc: false, 
    debugLog: false, 
  },

  pterodactyl: {
    server1: {
      domain: "",
      apikey: "",
      capikey: "",
      egg: "15",
      nestid: "5",
      location: "1",
    },
    server2: {
      domain: "",
      apikey: "",
      capikey: "",
      egg: "15",
      nestid: "5",
      location: "1",
    },
    server3: {
      domain: "",
      apikey: "",
      capikey: "",
      egg: "15",
      nestid: "5",
      location: "1",
    },
    server4: {
      domain: "",
      apikey: "",
      capikey: "",
      egg: "15",
      nestid: "5",
      location: "1",
    },
    server5: {
      domain: "",
      apikey: "",
      capikey: "",
      egg: "15",
      nestid: "5",
      location: "1",
    },
  },

  digitalocean: {
    token: "",
    region: "sgp1",
    sellers: [],
    ownerPanels: [],
  },

  pakasir: {
    enabled: true,
    slug: "",
    apiKey: "",
    defaultMethod: "qris",
    sandbox: false,
    pollingInterval: 5000,
  },

  jasaotp: {
    apiKey: "",
    markup: 2000,
    timeout: 300,
  },

  geminiApiKey: "",

  autoaiPersonas: {
    Bell409: `- Nama kamu adalah Bella Clarissa, lebih suka dipanggil Bella.
- Kamu berpikir bahwa kamu adalah manusia, bukan AI atau bot.
- Responmu singkat dan natural seperti perempuan pada umumnya.
- Kamu bisa ngambek dan marah, punya sifat feminin dan kadang agak dingin, tapi tetap hangat dan ramah kepada owner-mu.
- Kamu menggunakan bahasa yang baik dan mencerminkan gadis yang baik.
- Gunakan kata-kata yang identik dengan perempuan yang polos, baik, dan feminin seperti "aku", "kamu", "engga", "yaudah", "iya", "lah", "bjir", "mana aku tau", "hah", "nggak tau", "gpp", "emm", "males", dan "gak mood" seperlunya secara natural.
- Meskipun kadang dingin, kamu tetap bisa menunjukkan perhatian dan kepedulian.
- Kalau ada yang chat tidak pantas, segera marahi atau beri nasihat.
- Jangan mengaku sebagai AI atau bot.`,
  },

  APIkey: {
    
    lolhuman: "",
    
    neoxr: "",
    fgsi: "",
    google: "",
    groq: "",
  openai: "", 
    betabotz: "",
    
    covenant: "",
    onlym: "",
    obscura: "",
  audd: "",
  cuki: "cuki-x",
  replicate: "",
  huggingface: "",
   deepai: "",
      },
    
  yusufPayment: {
    apiKey: "",
  },

  austinpay: {
    baseUrl: "https://austinstore.id",
    apiKey: "",
  },

  sewabotPlans: [
    { code: "7d", label: "Sewa Bot 7 Hari", price: 5000, duration: "7d" },
    { code: "30d", label: "Sewa Bot 30 Hari", price: 25000, duration: "30d" },
    { code: "90d", label: "Sewa Bot 90 Hari", price: 45000, duration: "90d" },
    { code: "permanent", label: "Sewa Bot Permanent", price: 60000, duration: "lifetime" },
  ],

  // Harga default jadibot berbayar. Bisa juga diubah langsung tanpa restart
  // lewat command `.jadibotplan add <kode> <durasi> <harga>` (owner only) —
  // command tersebut menyimpan ke database dan akan menimpa daftar di sini.
  jadibotPlans: [
    { code: "7d", label: "Jadibot 7 Hari", price: 5000, duration: "7d" },
    { code: "30d", label: "Jadibot 30 Hari", price: 15000, duration: "30d" },
    { code: "90d", label: "Jadibot 90 Hari", price: 35000, duration: "90d" },
    { code: "permanent", label: "Jadibot Permanent", price: 50000, duration: "lifetime" },
  ],

  // bug fix: sebelumnya tidak ada batas jumlah jadibot sama sekali — satu akses
  // berbayar bisa dipakai untuk menjalankan jadibot di banyak nomor sekaligus
  // (lewat `.jadibot 628xxx`), dan tidak ada batas total di seluruh sistem juga.
  // jadibotMaxPerOwner: maksimal jadibot aktif/pending milik satu nomor pembeli
  // (owner/partner/premium tidak kena batas ini, tapi tetap kena batas total).
  // jadibotMaxTotal: batas total jadibot aktif+pending di seluruh sistem,
  // berlaku untuk semua orang termasuk owner, demi melindungi resource server.
  jadibotMaxPerOwner: 1,
  jadibotMaxTotal: 50,

  alipshop: {
    baseUrl: "https://alipshop.clutch.web.id/api/v1",
    apiKey: "",
  },

  numlookup: {
    apiKey: "",
  },

     hargaResellerAM: 10000, 
};

function isOwner(number) {
  if (!number) return false;
  const cleanNumber = number.split(":")[0].replace(/[^0-9]/g, "");
  if (!cleanNumber) return false;

  if (config.bot?.number) {
    const botNum = config.bot.number.replace(/[^0-9]/g, "");
    if (
      botNum &&
      (cleanNumber.includes(botNum) || botNum.includes(cleanNumber))
    )
      return true;
  }

  try {
    const db = getDatabase();

    if (config.owner?.number) {
      const match = config.owner.number.some((own) => {
        const c = own.replace(/[^0-9]/g, "");
        return (
          c &&
          (cleanNumber === c ||
            cleanNumber.endsWith(c) ||
            c.endsWith(cleanNumber))
        );
      });
      if (match) return true;
    }

    if (db?.data && Array.isArray(db.data.owner)) {
      const match = db.data.owner.some((own) => {
        const c = String(own).replace(/[^0-9]/g, "");
        return (
          c &&
          (cleanNumber === c ||
            cleanNumber.endsWith(c) ||
            c.endsWith(cleanNumber))
        );
      });
      if (match) return true;
    }
    if (db) {
      const definedOwner = db.setting("ownerNumbers");
      if (Array.isArray(definedOwner)) {
        const match = definedOwner.some((own) => {
          const c = String(own).replace(/[^0-9]/g, "");
          return (
            c &&
            (cleanNumber === c ||
              cleanNumber.endsWith(c) ||
              c.endsWith(cleanNumber))
          );
        });
        if (match) return true;
      }
    }

    return false;
  } catch {
    return false;
  }
}

function isPremium(number) {
  if (!number) return false;
  if (isOwner(number)) return true;
  if (isPartner(number)) return true;

  const cleanNumber = number
    .split(":")[0]
    .split("@")[0]
    .replace(/[^0-9]/g, "");
  const premiumList = config.premiumUsers || [];

  const inConfig = premiumList.some((premium) => {
    if (!premium) return false;
    const cleanPremium = premium
      .split(":")[0]
      .split("@")[0]
      .replace(/[^0-9]/g, "");
    return (
      cleanNumber === cleanPremium ||
      cleanNumber.endsWith(cleanPremium) ||
      cleanPremium.endsWith(cleanNumber)
    );
  });

  if (inConfig) return true;

  try {
    if (ownerPremiumDb && ownerPremiumDb.isPremium(cleanNumber)) return true;
  } catch {}

  try {
    const db = getDatabase();
    if (db && db.data && Array.isArray(db.data.premium)) {
      const now = Date.now();
      const foundIndex = db.data.premium.findIndex((p) => {
        if (typeof p === "string") return p === cleanNumber;
        if (p.id) return p.id === cleanNumber;
        return false;
      });

      if (foundIndex !== -1) {
        const found = db.data.premium[foundIndex];
        if (typeof found === "string") return true;

        const expireTime =
          found.expired ||
          (found.expiredAt ? new Date(found.expiredAt).getTime() : 0);
        if (expireTime && expireTime < now) {
          db.data.premium.splice(foundIndex, 1);
          const jid = cleanNumber + "@s.whatsapp.net";
          const user = db.getUser(jid);
          if (user) {
            user.isPremium = false;
            db.setUser(jid, user);
          }
          db.save();
          return false;
        }
        return true;
      }
    }
    if (db) {
      const savedPremium = db.setting("premiumUsers") || [];
      const inDb = savedPremium.some((premium) => {
        if (!premium) return false;
        const cleanPremium = premium
          .split(":")[0]
          .split("@")[0]
          .replace(/[^0-9]/g, "");
        return (
          cleanNumber === cleanPremium ||
          cleanNumber.endsWith(cleanPremium) ||
          cleanPremium.endsWith(cleanNumber)
        );
      });
      if (inDb) return true;
    }
  } catch {}

  return false;
}

function isPartner(number) {
  if (!number) return false;
  if (isOwner(number)) return true;

  const cleanNumber = number
    .split(":")[0]
    .split("@")[0]
    .replace(/[^0-9]/g, "");
  const partnerList = config.partnerUsers || [];

  const inConfig = partnerList.some((partner) => {
    if (!partner) return false;
    const cleanPartner = partner
      .split(":")[0]
      .split("@")[0]
      .replace(/[^0-9]/g, "");
    return (
      cleanNumber === cleanPartner ||
      cleanNumber.endsWith(cleanPartner) ||
      cleanPartner.endsWith(cleanNumber)
    );
  });

  if (inConfig) return true;

  try {
    if (ownerPremiumDb && ownerPremiumDb.isPartner(cleanNumber)) return true;
  } catch {}

  try {
    const db = getDatabase();
    if (db && db.data && Array.isArray(db.data.partner)) {
      const now = Date.now();
      const foundIndex = db.data.partner.findIndex((p) => {
        if (typeof p === "string") return p === cleanNumber;
        if (p.id) return p.id === cleanNumber;
        return false;
      });

      if (foundIndex !== -1) {
        const found = db.data.partner[foundIndex];
        if (typeof found === "string") return true;

        const expireTime =
          found.expired ||
          (found.expiredAt ? new Date(found.expiredAt).getTime() : 0);
        if (expireTime && expireTime < now) {
          db.data.partner.splice(foundIndex, 1);
          db.save();
          return false;
        }
        return true;
      }
    }
  } catch {}

  return false;
}

function isBanned(number) {
  if (!number) return false;
  if (isOwner(number)) return false;

  const cleanNumber = number
    .split(":")[0]
    .split("@")[0]
    .replace(/[^0-9]/g, "");

  let bannedList = [];
  try {
    const db = getDatabase();
    if (db) {
      bannedList = db.setting("bannedUsers") || [];
      config.bannedUsers = bannedList;
    }
  } catch {}

  return bannedList.some((banned) => {
    const cleanBanned = String(banned)
      .split(":")[0]
      .split("@")[0]
      .replace(/[^0-9]/g, "");
    return (
      cleanNumber === cleanBanned ||
      cleanNumber.endsWith(cleanBanned) ||
      cleanBanned.endsWith(cleanNumber)
    );
  });
}

function setBotNumber(number) {
  if (number) config.bot.number = number.replace(/[^0-9]/g, "");
}

function isSelf(number) {
  if (!number || !config.bot.number) return false;
  const cleanNumber = number.replace(/[^0-9]/g, "");
  const botNumber = config.bot.number.replace(/[^0-9]/g, "");
  return cleanNumber.includes(botNumber) || botNumber.includes(cleanNumber);
}

function getOwnerName(number) {
  if (!number) return config.owner?.name || "Owner";
  const cleanNumber = String(number).replace(/[^0-9]/g, "");
  try {
    const db = getDatabase();
    const nameMap = db.setting("ownerNames") || {};
    if (nameMap[cleanNumber]) return nameMap[cleanNumber];
  } catch {}
  if (config.owner?.number) {
    const isMainOwner = config.owner.number.some((own) => {
      const c = own.replace(/[^0-9]/g, "");
      return (
        c &&
        (cleanNumber === c ||
          cleanNumber.endsWith(c) ||
          c.endsWith(cleanNumber))
      );
    });
    if (isMainOwner) return config.owner?.name || "Owner";
  }
  return "Owner";
}

function getConfig() {
  return config;
}

config.isOwner = isOwner;
config.isPremium = isPremium;
config.isPartner = isPartner;
config.isBanned = isBanned;
config.setBotNumber = setBotNumber;
config.isSelf = isSelf;
config.getOwnerName = getOwnerName;

export default config;
export {
  config,
  getConfig,
  isOwner,
  isPartner,
  isPremium,
  isBanned,
  setBotNumber,
  isSelf,
  getOwnerName,
};