// -----------------------------------------------------------------------------
// Integration configuration, filled in by the user from the manifest
// `config_schema` and delivered by the SDK (`getConfig`, `onConfigUpdated`).
// This module only provides defaults and normalizes the received object.
// -----------------------------------------------------------------------------

// Must stay consistent with the `default` values of the manifest `config_schema`.
export const DEFAULT_CONFIG = {
  // Name shown to the receiver as the author of the message.
  sender_name: 'Gladys',
};

/**
 * Merge the user config with the defaults.
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const senderName = typeof raw.sender_name === 'string' ? raw.sender_name.trim() : '';
  return {
    ...DEFAULT_CONFIG,
    ...raw,
    auth_token: typeof raw.auth_token === 'string' ? raw.auth_token.trim() : '',
    sender_name: senderName || DEFAULT_CONFIG.sender_name,
  };
}
