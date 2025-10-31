export default [
    {
        channelId: "1432997237922730026",
        serverId: "902273871133163530",
        token: process.env.token1,
        selfDeaf: true,
        autoReconnect: {
            enabled: true,
            delay: 60,
            maxRetries: 3,
        },
        presence: {
            status: "dnd",
        },
        selfMute: true,
    },

    {
        channelId: "1432997237922730026",
        serverId: "902273871133163530",
        token: process.env.token2,
        selfDeaf: true,
        autoReconnect: {
            enabled: true,
            delay: 60,
            maxRetries: 3,
        },
        presence: {
            status: "dnd",
        },
        selfMute: true,
    },

    {
        channelId: "1432997237922730026",
        serverId: "902273871133163530",
        token: process.env.token3,
        selfDeaf: true,
        autoReconnect: {
            enabled: true,
            delay: 60,
            maxRetries: 3,
        },
        presence: {
            status: "dnd",
        },
        selfMute: true,
    },
];
