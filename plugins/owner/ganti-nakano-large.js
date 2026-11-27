import fs from 'fs'
import { setAssetFromInput } from '../../src/lib/nakano-uploader.js'
import path from 'path'
import config from '../../config.js'
import te from '../../src/lib/nakano-error.js'
import { resolveMediaOrLink, hasLinkInput } from '../../src/lib/nakano-media-input.js'
const pluginConfig = {
    name: 'nakano-large',
    alias: ['setnakanolarge', 'gantinakanolarge'],
    category: 'owner',
    description: 'Preset: Ganti gambar nakano.jpg, serta nakano-v7 hingga nakano-v11.jpg sekaligus',
    usage: '.nakano-large (reply/kirim gambar) atau .nakano-large <url>',
    example: '.nakano-large https://contoh.com/gambar.jpg',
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
        return m.reply(`🖼️ *ᴄʟᴏᴜᴅ ʟᴀʀɢᴇ ᴘʀᴇsᴇᴛ*\n\n> Kirim/reply gambar untuk mengganti kumpulan foto besar (nakano.jpg, nakano-v7.jpg s/d nakano-v11.jpg) sekaligus.\n> atau kirim link: ${m.prefix}${m.command} <url>\n> Pastikan rasio gambar sesuai dengan yang diinginkan.`)
    }

    await m.react('🕕')

    try {
        const { buffer, isLink, linkUrl } = await resolveMediaOrLink(m)

        if (!buffer) {
            await m.react('❌')
            return m.reply(`❌ Gagal mendownload gambar${isLink ? ' dari link' : ''}`)
        }

        const targetKeys = ['nakano', 'nakano-v7', 'nakano-v8', 'nakano-v9', 'nakano-v11']
        const targetImages = targetKeys

        const newUrl = await setAssetFromInput(targetKeys[0], { buffer, linkUrl, filename: 'nakano.jpg' })
        for (const k of targetKeys.slice(1)) {
            await setAssetFromInput(k, { linkUrl: config.assets?.[targetKeys[0]] || newUrl })
        }

        await m.react('✅')
        m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar bundle *nakano-large* berhasil diganti secara massal.\n> Mencakup: ${targetImages.join(', ')}\n> Sudah aktif tanpa restart.\n> Link: ${newUrl}${isLink ? `\n> Sumber: link (${linkUrl})` : ''}`)

    } catch (error) {
        await m.react('☢')
        await m.reply(te(m.prefix, m.command, m.pushName))
    }
}

export { pluginConfig as config, handler }
