// -----------------------------------------------------------------------------
// Manifest actions (buttons of the Configuration screen). The resolved
// multi-language message is displayed under the button.
// -----------------------------------------------------------------------------

import { getAccountInfo } from './viber.js';

export const ACTIONS = {
  async test_connection(_gladys, { config, fetchImpl }) {
    const { name, subscribers } = await getAccountInfo({ token: config.auth_token }, fetchImpl);
    return {
      en: `Connected to the Viber bot "${name}" (${subscribers} subscribers).`,
      fr: `Connecté au bot Viber « ${name} » (${subscribers} abonnés).`,
      de: `Mit dem Viber-Bot „${name}“ verbunden (${subscribers} Abonnenten).`,
      es: `Conectado al bot de Viber «${name}» (${subscribers} suscriptores).`,
    };
  },
};
