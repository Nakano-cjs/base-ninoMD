import fs from 'fs'
import { setAssetFromInput } from '../../src/lib/nakano-uploader.js'
import path from 'path'
import te from '../../src/lib/nakano-error.js'
import { resolveMediaOrLink, hasLinkInput } from '../../src/lib/nakano-media-input.js'
const pluginConfig = {
    name: 'ganti-nakano-goodbye.jpg',
    alias: ['gantigoodbye', 'setnakanogoodbye'],
    category: 'owner',
    description: 'Ganti gambar nakano-goodbye.jpg (thumbnail goodbye)',
    usage: '.ganti-nakano-goodbye.jpg (reply/kirim gambar) atau .ganti-nakano-goodbye.jpg <url>',
    example: '.ganti-nakano-goodbye.jpg https://contoh.com/gambar.jpg',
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
    const hasLink = hasLinkInput(m)

    if (!isImage && !hasLink) {
        return m.reply(`🖼️ *ɢᴀɴᴛɪ ᴄʟᴏᴜᴅ-ɢᴏᴏᴅʙʏᴇ.ᴊᴘɢ*\n\n> Kirim/reply gambar untuk mengganti\n> atau kirim link: ${m.prefix}${m.command} <url>\n> File: assets/images/nakano-goodbye.jpg`)
    }

    try {
        const { buffer, isLink, linkUrl } = await resolveMediaOrLink(m)

        if (!buffer) {
            return m.reply(`❌ Gagal mendownload gambar${isLink ? ' dari link' : ''}`)
        }

        const newUrl = await setAssetFromInput('nakano-goodbye', { buffer, linkUrl, filename: 'nakano-goodbye.jpg' })

        m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar nakano-goodbye.jpg telah diganti${isLink ? `\n> Sumber: link (${linkUrl})` : ''}`)

    } catch (error) {
        await m.reply(te(m.prefix, m.command, m.pushName))
    }
}

export { pluginConfig as config, handler }