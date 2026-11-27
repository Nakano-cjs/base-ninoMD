import fs from 'fs'
import { setAssetFromInput } from '../../src/lib/nakano-uploader.js'
import path from 'path'
import te from '../../src/lib/nakano-error.js'
import { resolveMediaOrLink, hasLinkInput } from '../../src/lib/nakano-media-input.js'
const pluginConfig = {
    name: 'ganti-nakano.mp4',
    alias: ['gantinakanovideo', 'setnakanovideo'],
    category: 'owner',
    description: 'Ganti video nakano.mp4',
    usage: '.ganti-nakano.mp4 (reply/kirim video) atau .ganti-nakano.mp4 <url>',
    example: '.ganti-nakano.mp4 https://contoh.com/video.mp4',
    isOwner: true,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 0,
    isEnabled: true
}

async function handler(m, { sock }) {
    const isVideo = m.type === 'videoMessage' || (m.quoted && m.quoted.type === 'videoMessage')
    const hasLink = hasLinkInput(m)

    if (!isVideo && !hasLink) {
        return m.reply(`🎬 *ɢᴀɴᴛɪ ᴄʟᴏᴜᴅ.ᴍᴘ4*\n\n> Kirim/reply video untuk mengganti\n> atau kirim link: ${m.prefix}${m.command} <url>\n> File: assets/video/nakano.mp4`)
    }

    try {
        const { buffer, isLink, linkUrl } = await resolveMediaOrLink(m)

        if (!buffer) {
            return m.reply(`❌ Gagal mendownload video${isLink ? ' dari link' : ''}`)
        }

        const newUrl = await setAssetFromInput('nakano-mp4', { buffer, linkUrl, filename: 'nakano.mp4' })

        m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Video nakano.mp4 telah diganti\n> Link: ${newUrl}${isLink ? `\n> Sumber: link (${linkUrl})` : ''}`)

    } catch (error) {
        await m.reply(te(m.prefix, m.command, m.pushName))
    }
}

export { pluginConfig as config, handler }
