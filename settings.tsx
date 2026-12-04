/*
Made with ❤️ by neoarz
Edited with 💜 by N0_.q3
Edited with ❤️‍🩹 by Vanitywya
I am not responsible for any damage caused by this plugin; use at your own risk
Vencord does not endorse/support this plugin (Works with Equicord as well)
dm @neoarz if u need help or have any questions
https://github.com/neoarz/NitroSniper
*/

import { definePluginSettings } from "@api/Settings";
import { Button } from "@components/Button";
import { OptionType } from "@utils/types";
import { showToast } from "@webpack/common";

import { sendTestWebhook } from "./webhook";

function getToastErrorMessage(error: unknown) {
    return error instanceof Error
        ? error.message
        : "Failed to send test webhook.";
}

function TestWebhookButton() {
    const { webhookUrl } = settings.use(["webhookUrl"]);
    const disabled = webhookUrl.trim().length === 0;

    return (
        <Button
            disabled={disabled}
            onClick={() => {
                void sendTestWebhook(webhookUrl)
                    .then(() => {
                        showToast({ text: "Test webhook sent successfully.", variant: "success" });
                    })
                    .catch((error: unknown) => {
                        showToast({ text: getToastErrorMessage(error), variant: "critical" });
                    });
            }}
        >
            Send Test Webhook
        </Button>
    );
}

export const settings = definePluginSettings({
    ignoreOwnGiftLinks: {
        type: OptionType.BOOLEAN,
        description: "Do not redeem Nitro gift links from messages sent by you.",
        default: false,
        restartNeeded: false
    },
    captchaAutoReload: {
        type: OptionType.BOOLEAN,
        description: "Reload Discord when a captcha stays on screen for too long.",
        default: true,
        restartNeeded: false
    },
    captchaStuckSeconds: {
        type: OptionType.NUMBER,
        description: "Reload Discord after a captcha has been visible for this many seconds.",
        default: 10,
        restartNeeded: false
    },
    webhookUrl: {
        type: OptionType.STRING,
        description: "Discord webhook URL to notify after each redeem attempt. Leave empty to disable.",
        default: "",
        restartNeeded: false
    },
    testWebhook: {
        type: OptionType.COMPONENT,
        description: "Send a test message to the configured webhook.",
        component: TestWebhookButton
    }
});
