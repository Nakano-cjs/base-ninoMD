import fs from 'fs'
import { setAssetFromInput } from '../../src/lib/nakano-uploader.js'
import path from 'path'
import te from '../../src/lib/nakano-error.js'
const pluginConfig = {
    name: 'ganti-nakano-rpg.jpg',
    alias: ['gantirpg', 'setnakanorpg'],
    category: 'owner',
    description: 'Ganti gambar nakano-rpg.jpg (thumbnail rpg)',
    usage: '.ganti-nakano-rpg.jpg (reply/kirim gambar)',
    example: '.ganti-nakano-rpg.jpg',
    isOwner: true,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 0,
    isEnabled: true
}

async function handler(m, { sock }) {
    const isImage = m.isImage || (m.quoted && m.quoted.type === 'imageMessage')
    
    if (!isImage) {
        return m.reply(`🖼️ *ɢᴀɴᴛɪ ᴄʟᴏᴜᴅ-ʀᴘɢ.ᴊᴘɢ*\n\n> Kirim/reply gambar untuk mengganti\n> File: assets/images/nakano-rpg.jpg`)
    }
    
    try {
        let buffer
        if (m.quoted && m.quoted.isMedia) {
            buffer = await m.quoted.download()
        } else if (m.isMedia) {
            buffer = await m.download()
        }
        
        if (!buffer) {
            return m.reply(`❌ Gagal mendownload gambar`)
        }
        
        const newUrl = await setAssetFromInput('nakano-rpg', { buffer, filename: 'nakano-rpg.jpg' })
        
        m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar nakano-rpg.jpg telah diganti`)
        
    } catch (error) {
        await m.reply(te(m.prefix, m.command, m.pushName))
    }
}

export { pluginConfig as config, handler }