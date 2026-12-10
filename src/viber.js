// -----------------------------------------------------------------------------
// Minimal client of the Viber Bot API (https://developers.viber.com/docs/api/rest-bot-api/).
//
// Every call is a POST on chatapi.viber.com authenticated by the bot token in
// the `X-Viber-Auth-Token` header. Viber answers HTTP 200 even on failure: the
// outcome is the `status` field of the body (0 = success).
// `fetchImpl` is injectable so the tests never touch the network. The token is
// never logged nor included in error messages.
// -----------------------------------------------------------------------------

export const VIBER_API_URL = 'https://chatapi.viber.com/pa';

// Viber refuses longer texts; Gladys itself caps messages at 4096 characters.
export const MAX_TEXT_LENGTH = 7000;

const REQUEST_TIMEOUT_MS = 10_000;

export class ViberError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ViberError';
    this.status = status;
  }
}

async function call(path, body, token, fetchImpl) {
  if (!token) {
    throw new ViberError('The Viber bot token is not set in the configuration.', null);
  }
  let response;
  try {
    response = await fetchImpl(`${VIBER_API_URL}/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Viber-Auth-Token': token },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new ViberError('Viber is unreachable.', null);
  }
  if (!response.ok) {
    throw new ViberError(`Viber answered HTTP ${response.status}.`, null);
  }
  const data = await response.json().catch(() => null);
  if (!data || typeof data.status !== 'number') {
    throw new ViberError('Unexpected answer from Viber.', null);
  }
  if (data.status !== 0) {
    throw new ViberError(
      `Viber refused the request: ${data.status_message ?? data.status}`,
      data.status,
    );
  }
  return data;
}

/**
 * Send a text message to one Viber user.
 * @returns {Promise<string>} the Viber message token
 */
export async function sendTextMessage(
  { token, receiver, text, senderName },
  fetchImpl = globalThis.fetch,
) {
  const cleanReceiver = String(receiver ?? '').trim();
  const cleanText = String(text ?? '').trim();
  if (!cleanReceiver) {
    throw new ViberError('The Viber receiver id is empty.', null);
  }
  if (!cleanText) {
    throw new ViberError('The message is empty.', null);
  }
  const data = await call(
    'send_message',
    {
      receiver: cleanReceiver,
      min_api_version: 1,
      sender: { name: senderName },
      type: 'text',
      text: cleanText.slice(0, MAX_TEXT_LENGTH),
    },
    token,
    fetchImpl,
  );
  return String(data.message_token ?? '');
}

/**
 * Read the bot account: `{ name, subscribers }`. Also proves the token works.
 */
export async function getAccountInfo({ token }, fetchImpl = globalThis.fetch) {
  const data = await call('get_account_info', {}, token, fetchImpl);
  return {
    name: String(data.name ?? ''),
    subscribers: Number(data.subscribers_count ?? 0),
  };
}
