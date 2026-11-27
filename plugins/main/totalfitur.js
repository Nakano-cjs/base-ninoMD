import { getAllPlugins, getCategories } from '../../src/lib/nakano-plugins.js'
import config from '../../config.js'
import te from '../../src/lib/nakano-error.js'
import { generateWAMessageFromContent } from 'nakano'
import crypto from 'crypto'

const pluginConfig = {
    name: 'totalfitur',
    alias: ['totalfeature', 'totalcmd', 'countplugin', 'distribusi'],
    category: 'main',
    description: 'Lihat total fitur/command bot',
    usage: '.totalfitur',
    example: '.totalfitur',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 10,
    energi: 0,
    isEnabled: true
}

function formatNumber(number) {
    return new Intl.NumberFormat('id-ID').format(Number(number) || 0)
}

function formatPercent(part, total) {
    if (!total) return '0%'
    return `${((part / total) * 100).toFixed(1)}%`
}

async function handler(m, { sock }) {
    try {

        let total = 0
        let enabled = 0
        let disabled = 0

        for (const plugin of getAllPlugins()) {
            if (!plugin?.config) continue
            total++
            if (plugin.config.isEnabled !== false) enabled++
            else disabled++
        }

        const totalCategories = getCategories().length
        const botName = config.bot?.name || 'BOT'

        await m.react('📊')

        const saluranId = config.saluran?.id || '120363412274875891@newsletter'
        const saluranName = config.saluran?.name || botName

        const content = {
            pollResultSnapshotMessage: {
                name: `📊 ${botName} · ${formatNumber(totalCategories)} Kategori`,
                pollVotes: [
                    {
                        optionName: `📦 Total Fitur • ${formatNumber(total)}`,
                        optionVoteCount: total
                    },
                    {
                        optionName: `🟢 Aktif • ${formatNumber(enabled)} (${formatPercent(enabled, total)})`,
                        optionVoteCount: enabled
                    },
                    {
                        optionName: `🔴 Nonaktif • ${formatNumber(disabled)} (${formatPercent(disabled, total)})`,
                        optionVoteCount: disabled
                    }
                ],
                pollType: 'POLL',
                contextInfo: {
                    isForwarded: true,
                    forwardingScore: 999,
                    forwardedNewsletterMessageInfo: {
                        newsletterJid: saluranId,
                        newsletterName: saluranName
                    }
                }
            }
        }

        const waMessage = generateWAMessageFromContent(m.chat, content, {
            quoted: m,
            userJid: sock.user?.id,
            messageId: crypto.randomBytes(8).toString('hex').toUpperCase()
        })

        await sock.relayMessage(m.chat, waMessage.message, {
            messageId: waMessage.key.id
        })

        await m.react('✅')
    } catch (error) {
        console.error('[totalfitur]', error)
        await m.react('☢')
        m.reply(te(m.prefix, m.command, m.pushName))
    }
}

export { pluginConfig as config, handler }