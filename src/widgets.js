// -----------------------------------------------------------------------------
// Dashboard widget: state of the Viber bot (connection, name, subscribers).
// Declarative content, rendered by the Gladys core (see the SDK README).
// -----------------------------------------------------------------------------

import { createLogger, WIDGET_COLORS } from '@gladysassistant/integration-sdk';
import { getAccountInfo } from './viber.js';

const logger = createLogger({ name: 'widgets' });

export const BOT_STATUS_WIDGET = 'bot_status';

const label = (en, fr, de, es) => ({ en, fr, de, es });

function statusItem(connection, extra = []) {
  return { type: 'status', items: [connection, ...extra] };
}

export const WIDGETS = {
  [BOT_STATUS_WIDGET]: {
    async get(_gladys, { config, fetchImpl }) {
      logger.debug(`onWidgetGet <- ${BOT_STATUS_WIDGET}`);
      const connectionLabel = label('Connection', 'Connexion', 'Verbindung', 'Conexión');
      if (!config.auth_token) {
        return {
          ttl_seconds: 60,
          components: [
            statusItem({
              label: connectionLabel,
              icon: 'wifi',
              value: label(
                'Not configured',
                'Non configuré',
                'Nicht konfiguriert',
                'No configurado',
              ),
              color: WIDGET_COLORS.WARNING,
            }),
          ],
        };
      }
      try {
        const { name, subscribers } = await getAccountInfo({ token: config.auth_token }, fetchImpl);
        return {
          ttl_seconds: 300,
          components: [
            statusItem(
              {
                label: connectionLabel,
                icon: 'wifi',
                value: label('Connected', 'Connecté', 'Verbunden', 'Conectado'),
                color: WIDGET_COLORS.SUCCESS,
              },
              [
                {
                  label: label('Bot', 'Bot', 'Bot', 'Bot'),
                  icon: 'message-circle',
                  value: name,
                  color: WIDGET_COLORS.NEUTRAL,
                },
                {
                  label: label('Subscribers', 'Abonnés', 'Abonnenten', 'Suscriptores'),
                  icon: 'users',
                  value: String(subscribers),
                  color: WIDGET_COLORS.NEUTRAL,
                },
              ],
            ),
          ],
        };
      } catch (err) {
        logger.warn(`Bot status unavailable: ${err.message}`);
        return {
          ttl_seconds: 60,
          components: [
            statusItem({
              label: connectionLabel,
              icon: 'wifi',
              value: label('Unreachable', 'Injoignable', 'Nicht erreichbar', 'Inaccesible'),
              color: WIDGET_COLORS.DANGER,
            }),
          ],
        };
      }
    },
  },
};

/** Ask the core to re-pull the widgets now (config changed, reconnection). */
export function refreshWidgets(gladys) {
  for (const key of Object.keys(WIDGETS)) {
    gladys.requestWidgetRefresh(key);
  }
}
