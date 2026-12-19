import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`hello <@${event.user}>!! welcome to my (alyah's) slack channel!`);
        }
    });

    app.message(/hello|hi|hey/i, async ({ message, client }) => {
        if (!message.subtype) {
            await client.reactions.add({
                channel: message.channel,
                name: 'wave',
                timestamp: message.ts,
            });
        }
    });

    app.message("wingardium leviosaa", async ({ say }) => {
        await say("it's leviOHHsa not leviosaa >:(");
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!!!!!');
})();