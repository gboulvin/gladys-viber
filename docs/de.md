# Viber

Senden Sie Gladys-Benachrichtigungen und Szenen-Nachrichten über einen Viber-Bot (Cloud-Dienst, nur Senden).

## Installation

1. Öffnen Sie in Gladys **Integrationen** und dann den Store für externe Integrationen.
2. Suchen Sie **Viber** und klicken Sie auf **Installieren**.
3. Warten Sie, bis der Container gestartet ist: Die Integration erscheint in der Liste.

## Konfiguration

1. Erstellen Sie ein Bot-Konto im [Viber-Adminbereich](https://partners.viber.com/account/create-bot-account) und kopieren Sie das **Authentifizierungs-Token**.
2. Fügen Sie im Tab **Konfiguration** das Token bei **Bot-Token** ein, ändern Sie optional den **Absendernamen** und speichern Sie.
3. Klicken Sie auf **Verbindung testen**: Der Botname und die Zahl der Abonnenten werden angezeigt.
4. Geben Sie unter **Mein Konto** Ihre **Viber-Benutzer-ID** ein (die ID, die Viber Ihrem Konto für diesen Bot zuweist). Sie müssen den Bot zuvor in Viber abonniert haben: Ein Bot kann nur seinen Abonnenten schreiben.

Die Integration sendet nur Nachrichten: Sie empfängt nicht, was Sie dem Bot schreiben.

## Verwendung

Sobald Ihre ID eingetragen ist, sendet Gladys Ihnen Benachrichtigungen und Chat-Antworten in Viber.

## Szenen und Dashboards

- **Szenen-Aktion „Viber-Nachricht senden"**: sendet einen Text an eine Viber-Benutzer-ID. Ausgaben: `sent` und `message_token`. Szenen-Variablen können in der Nachricht verwendet werden.
- **Szenen-Auslöser**: keine, die Integration empfängt keine Nachrichten.
- **Widget „Viber-Bot"**: Verbindungsstatus, Botname und Anzahl der Abonnenten.

## Hilfe

Eine Frage oder ein Problem? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder eröffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-viber/issues).
