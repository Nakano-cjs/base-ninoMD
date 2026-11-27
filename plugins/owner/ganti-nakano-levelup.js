import fs from 'fs'
import { setAssetFromInput } from '../../src/lib/nakano-uploader.js'
import path from 'path'
import te from '../../src/lib/nakano-error.js'
import { resolveMediaOrLink, hasLinkInput } from '../../src/lib/nakano-media-input.js'
const pluginConfig = {
    name: 'ganti-nakano-levelup.jpg',
    alias: ['gantinakanolevelup', 'setnakanolevelup'],
    category: 'owner',
    description: 'Ganti gambar nakano-levelup.jpg',
    usage: '.ganti-nakano-levelup.jpg (reply/kirim gambar) atau .ganti-nakano-levelup.jpg <url>',
    example: '.ganti-nakano-levelup.jpg https://contoh.com/gambar.jpg',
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
        return m.reply(`🖼️ *ɢᴀɴᴛɪ NAKANO NINO-LEVELUP.JPG*\n\n> Kirim/reply gambar untuk mengganti\n> atau kirim link: ${m.prefix}${m.command} <url>\n> File: assets/images/nakano-levelup.jpg`)
    }

    try {
        const { buffer, isLink, linkUrl } = await resolveMediaOrLink(m)

        if (!buffer) {
            return m.reply(`❌ Gagal mendownload gambar${isLink ? ' dari link' : ''}`)
        }

        const newUrl = await setAssetFromInput('nakano-levelup', { buffer, linkUrl, filename: 'nakano-levelup.jpg' })

        m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar nakano-levelup.jpg telah diganti${isLink ? `\n> Sumber: link (${linkUrl})` : ''}`)

    } catch (error) {
        await m.reply(te(m.prefix, m.command, m.pushName))
    }
}

export { pluginConfig as config, handler }