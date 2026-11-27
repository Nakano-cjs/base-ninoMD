import fs from 'fs'
import { setAssetFromInput } from '../../src/lib/nakano-uploader.js'
import path from 'path'
import te from '../../src/lib/nakano-error.js'
import { resolveMediaOrLink, hasLinkInput } from '../../src/lib/nakano-media-input.js'
const pluginConfig = {
    name: 'ganti-nakano-winner.jpg',
    alias: ['gantinakanowinner', 'setnakanowinner'],
    category: 'owner',
    description: 'Ganti gambar nakano-winner.jpg (thumbnail game winner)',
    usage: '.ganti-nakano-winner.jpg (reply/kirim gambar) atau .ganti-nakano-winner.jpg <url>',
    example: '.ganti-nakano-winner.jpg https://contoh.com/gambar.jpg',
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
        return m.reply(`🏆 *ɢᴀɴᴛɪ ᴄʟᴏᴜᴅ-ᴡɪɴɴᴇʀ.ᴊᴘɢ*\n\n> Kirim/reply gambar untuk mengganti\n> atau kirim link: ${m.prefix}${m.command} <url>\n> File: assets/images/nakano-winner.jpg`)
    }

    try {
        const { buffer, isLink, linkUrl } = await resolveMediaOrLink(m)

        if (!buffer) {
            return m.reply(`❌ Gagal mendownload gambar${isLink ? ' dari link' : ''}`)
        }

        const newUrl = await setAssetFromInput('nakano-winner', { buffer, linkUrl, filename: 'nakano-winner.jpg' })

        m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar nakano-winner.jpg telah diganti${isLink ? `\n> Sumber: link (${linkUrl})` : ''}`)

    } catch (error) {
        await m.reply(te(m.prefix, m.command, m.pushName))
    }
}

export { pluginConfig as config, handler }