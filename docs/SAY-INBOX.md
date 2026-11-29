# Say inbox

Another program on the same computer can ask Blink to say one short line, with up to three buttons, and learn what the reader did with it. It is off by default. The switch is in Settings ("Lines from other apps"), stored as `sayInbox` in `settings.json`.

While the switch is off nothing is created and nothing is watched.

## Where

Two folders under Blink's user data directory, the one that holds `settings.json`:

- `<user data>/say/inbox/`
- `<user data>/say/outbox/`

With the plugin install that is `~/.blinkling/runtime/electron/say/`. Both folders are made with mode 0700 the first time the switch is turned on.

## Sending a line

Write `<id>.json.tmp` into the inbox, then rename it to `<id>.json`. Blink only reads names ending in `.json`, so it never sees a half-written file.

```json
{
  "v": 1,
  "id": "dots-1795965912345",
  "from": "dots",
  "text": "A session is waiting for you.",
  "buttons": [
    { "id": "detail", "label": "Details" },
    { "id": "mute_1h", "label": "Quiet for an hour" }
  ],
  "mood": "waiting",
  "ttl": 14,
  "created": "2026-11-29T23:25:12+08:00"
}
```

| Field     | Meaning                                                                                                                           |
| --------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `v`       | Format version, `1`. Anything else is answered `not_shown`.                                                                       |
| `id`      | Chosen by the sender and equal to the file name. Letters, digits, `.`, `_` and `-`, starting with a letter or digit, at most 64.  |
| `from`    | Who is speaking. Optional. Kept for later use and not shown yet.                                                                  |
| `text`    | Plain text. Line breaks are kept, other control characters are removed, and anything past 300 characters is cut with an ellipsis. |
| `buttons` | Zero to three. `label` is shown (cut at 24 characters), `id` comes back. Button ids follow the same rule as `id`, at most 32.     |
| `mood`    | `idle`, `working`, `waiting`, `success` or `problem`. Optional. Read and checked, and not used for the face yet.                  |
| `ttl`     | Seconds on show, kept between 3 and 120. Without it, 14.                                                                          |
| `created` | When the line was made, ISO 8601. A line older than five minutes, or dated more than a minute ahead, is answered `not_shown`.     |

A file larger than 16 KB, a symbolic link, or a file that is not valid JSON is removed and answered `not_shown`. A file whose name is not a valid id is removed and not answered.

## The answer

Blink deletes the file from the inbox as soon as it has read it. That is the receipt. A sender whose file is still there after a few seconds knows Blink is not running or the switch is off, and can take the file back and use another way to reach the reader.

When the line has ended, Blink writes `<id>.json` into the outbox (through a `.tmp` file and a rename, mode 0600):

```json
{
  "v": 1,
  "id": "dots-1795965912345",
  "result": "button",
  "button": "mute_1h",
  "at": "2026-11-29T15:25:20.000Z"
}
```

| `result`    | Meaning                                                                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `button`    | A button was pressed. `button` is its id, always one the message offered.                                                                     |
| `dismissed` | The reader closed it with its close button.                                                                                                   |
| `timeout`   | It stayed up for `ttl` seconds and nobody touched it.                                                                                         |
| `not_shown` | It was not shown: unknown version, too old, unreadable, another line was already up, the chat card was open, or Blink was hidden or quitting. |

The sender removes the answer after reading it. Answers left for more than a day are cleared the next time the inbox starts.

## What Blink does with a line

- One line is up at a time. A second one that arrives meanwhile is answered `not_shown` at once.
- The line is drawn beside Blink in Blink's own window, where the idle thought goes. Blink does not come out and no window takes the focus.
- The text and the labels are set as text. They are never treated as markup, never run, and never sent to a Claude session.
- The idle thought stays away while a line is up.
- A click somewhere else on the screen leaves the line where it is, as it does the idle thought. It goes by a button, its close button or its time.
- Turning the switch off, or quitting, takes a line that is up away and answers `not_shown`.

## Who can write there

Any program running as the same user. The folders are private to that user, and the switch is off until the reader turns it on. A line can only put words and buttons on the screen; a button press is only reported back to the outbox.
