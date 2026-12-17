# Glass Room Card

One compact glass tile per room for Home Assistant. It shows what matters when you walk past: light, temperature, humidity, covers, open windows and what is playing. Swipe sideways to dim the light.

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Minski87&repository=glass-room-card&category=plugin)

![Six rooms in dark mode](images/dark.png)

## Features

- Pick an area and the card finds its lights, covers, windows, doors and media players by itself
- The whole tile lights up when the light is on, tinted in the color of the lamp
- Swipe sideways to dim, tap to switch, hold for anything you like
- Tap the cover icon to control the covers, tap the window icon to see every sensor. Or choose your own actions
- Shows only what differs from normal: no icon means the windows are closed and the covers are open
- Names the running app or source, such as YouTube, Netflix, Spotify or a game console
- Calm mode at night, light and dark themes, English and German
- Visual editor, no other cards required

![The same rooms in light mode](images/light.png)

![The popups for covers and for windows and doors](images/popups.png)

## Installation

1. Select the button above, or go to **Settings** > **Marketplace**, choose **Add from link** and enter the address of this repository. On Home Assistant 2026.10 or older, add it in HACS as a custom repository of type *Dashboard*.
2. Install **Glass Room Card** and reload the browser.
3. Edit a dashboard, add a card and search for *Glass Room Card*.

Manual: copy `dist/glass-room-card.js` to `/config/www/` and add `/local/glass-room-card.js` as a JavaScript module under **Settings** > **Dashboards** > **Resources**.

## Configuration

The shortest version:

```yaml
type: custom:glass-room-card
area: living_room
```

With your own choice of entities:

```yaml
type: custom:glass-room-card
name: Living room
light: light.living_room
temperature: sensor.living_room_temperature
humidity: sensor.living_room_humidity
openings:
  - binary_sensor.living_room_window
  - binary_sensor.patio_door
covers:
  - cover.living_room_left
  - cover.living_room_right
media:
  - media_player.living_room_tv
hold_action:
  action: navigate
  navigation_path: /lovelace/living-room
```

You can combine both. Anything you name replaces what the card found in the area. An empty list, such as `media: []`, hides that part.

### Options

| Option | Default | Description |
| --- | --- | --- |
| `area` | | Area to take the entities from |
| `name` | Name of the area | Title of the tile |
| `light` | From the area | One or more lights. A light group is used instead of its members |
| `temperature` | From the area settings | Temperature sensor |
| `humidity` | From the area settings | Humidity sensor |
| `openings` | From the area | `binary_sensor` entities of windows and doors |
| `covers` | From the area | One or more covers. Several covers are shown as their average |
| `media` | From the area | Media players, most important first |
| `swipe` | `true` | Swipe sideways to dim |
| `tap_action` | Toggle the light | [Action](https://www.home-assistant.io/dashboards/actions/). Without a light: more info |
| `hold_action` | More info | Action |
| `double_tap_action` | None | Action. Setting one delays a single tap by a quarter of a second |
| `covers_tap_action` | Popup with the covers | Action for a tap on the cover icon |
| `openings_tap_action` | Popup with the sensors | Action for a tap on the window icon |
| `animations` | `true` | Pulse, equalizer and moving covers |
| `blur` | `false` | Blur what is behind the tile. Looks best on photos, costs power on older tablets |
| `night_entity` | | While this entity is on, tiles without light are dimmed and animations stop |
| `temp_cold`, `temp_warm` | `18`, `21.5` | Limits for the temperature color, in the unit of the sensor. Fahrenheit: `64.5`, `70.5` |
| `hum_dry`, `hum_humid` | `40`, `65` | Limits for the humidity color in percent |

The area finds temperature and humidity only if you set the two sensors under **Settings** > **Areas** > your area > **Edit**. Otherwise name them in the card.

## How to read it

| Sign | Meaning |
| --- | --- |
| Red circle | A window or door is open |
| Circle with lines | The covers are not fully open. One to three lines: partly closed. Four lines: closed |
| Drop | Humidity. Yellow is dry, green is fine, blue is humid |
| Purple pill | Something is playing. The small equalizer moves during playback, and while a TV is on that reports an app or source but no play state |
| Line at the bottom | Brightness |

## The two popups

**Covers:** drag the cover in the window to the position you want, or use the buttons. A dashed line marks the target until the cover gets there. If a window or door of the room is open, the popup says so. Tap a name for more info.

**Windows and doors:** every sensor with its state, since when, and the battery if the device reports one. Tap a row for more info.

To use something else, set an action. With `none`, the icon is just a part of the tile again:

```yaml
covers_tap_action:
  action: navigate
  navigation_path: /lovelace/covers
openings_tap_action:
  action: none
```

## Good to know

- The icons only show when a cover is not fully open or a window is open, so the popups are only within reach then.
- "Since when" is the last change Home Assistant knows. After a restart it can start over.

- Swiping sends the new brightness when you let go. It never turns the light off; tap for that. Swiping right on a dark tile turns the light on.
- If some lights of a room are on, swiping changes only those.
- What the purple pill says depends on what the media player reports. For live TV: the channel, otherwise "Live TV". For apps and inputs: the app, otherwise the name of the source. If a TV reports nothing useful, the card shows "TV on". Speakers without an app name show "Music".
- A paused speaker is not shown, because many speakers stay paused for hours. A paused TV is.
- With a keyboard: Enter or Space taps, the left and right arrow keys dim.

## Contributing

Issues and pull requests are welcome. Translations live in the `I18N` object and app names in the `APPS` list at the top of `dist/glass-room-card.js`. There is no build step.

## License

Copyright (C) 2026 Minski87

[GPL-3.0-or-later](LICENSE). You may use, change and share this card. If you distribute a modified version, it must stay under the same license and its source code must be available.
