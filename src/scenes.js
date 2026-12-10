// -----------------------------------------------------------------------------
// Scene actions: "send a Viber message" placed in a scene. Declared in the
// manifest `scene_actions`, registered by index.js with `onSceneAction`.
// Fields arrive resolved (scene variables substituted); throwing fails this
// action only and the scene continues.
// -----------------------------------------------------------------------------

import { createLogger } from '@gladysassistant/integration-sdk';
import { sendTextMessage } from './viber.js';

const logger = createLogger({ name: 'scenes' });

export const SCENE_ACTIONS = {
  async send_message(_gladys, { fields, config, fetchImpl }) {
    logger.info('Scene action send_message');
    const messageToken = await sendTextMessage(
      {
        token: config.auth_token,
        receiver: fields.receiver,
        text: fields.text,
        senderName: config.sender_name,
      },
      fetchImpl,
    );
    return { sent: true, message_token: messageToken };
  },
};
