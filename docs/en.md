# Viber

Send Gladys notifications and scene messages through a Viber bot (cloud service, send only).

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **Viber** and click **Install**.
3. Wait for the container to start: the integration shows up in the list.

## Configuration

1. Create a bot account on the [Viber admin panel](https://partners.viber.com/account/create-bot-account) and copy its **authentication token**.
2. In the **Configuration** tab, paste the token in **Bot token**, optionally change the **Sender name**, then save.
3. Click **Test the connection**: the bot name and its number of subscribers are displayed.
4. In **My account**, enter your **Viber user id** (the id Viber gives your account for this bot). You must have subscribed to the bot in Viber first: a bot can only write to its subscribers.

The integration only sends messages: it does not receive what you write to the bot.

## Usage

Once your user id is set, Gladys sends your notifications and chat replies to you in Viber.

## Scenes and dashboards

- **Scene action "Send a Viber message"**: sends a text to a Viber user id. Outputs: `sent` and `message_token`. Variables of the scene can be used in the message.
- **Scene triggers**: none, the integration does not receive messages.
- **Widget "Viber bot"**: connection state, bot name and number of subscribers.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-viber/issues).
