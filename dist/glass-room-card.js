/**
 * Glass Room Card for Home Assistant
 * One compact tile per room: light, climate, covers, open windows and running media.
 * Swipe sideways to dim the light. No dependencies, no build step.
 *
 * Copyright (C) 2026 Minski87
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * This program is free software: you can redistribute it and/or modify it under
 * the terms of the GNU General Public License as published by the Free Software
 * Foundation, either version 3 of the License, or (at your option) any later
 * version. It is distributed WITHOUT ANY WARRANTY. See the LICENSE file or
 * <https://www.gnu.org/licenses/> for details.
 */
const VERSION = '1.1.0';

/* ---------- Translations ---------- */
const I18N = {
  en: {
    room: 'Room', music: 'Music', tv_on: 'TV on', live_tv: 'Live TV',
    light_on: 'light on', light_off: 'light off', open_door: 'door open', open_window: 'window open', cover: 'cover {n} % open',
    f_area: 'Area', f_name: 'Name', f_light: 'Lights', f_temperature: 'Temperature', f_humidity: 'Humidity',
    f_openings: 'Windows and doors', f_covers: 'Covers', f_media: 'Media players',
    f_interactions: 'Interactions', f_swipe: 'Swipe sideways to dim', f_tap_action: 'Tap', f_hold_action: 'Hold', f_double_tap_action: 'Double tap',
    f_covers_tap_action: 'Tap on the cover icon', f_openings_tap_action: 'Tap on the window icon',
    f_look: 'Look', f_animations: 'Animations', f_blur: 'Blur the background', f_night_entity: 'Calm mode while this is on',
    f_limits: 'Colour limits', f_temp_cold: 'Cold below', f_temp_warm: 'Warm from', f_hum_dry: 'Dry below (%)', f_hum_humid: 'Humid from (%)',
    h_area: 'The card finds the entities of this area by itself. Anything you choose below replaces what it found.',
    h_night_entity: 'Dims cards without light and stops the animations.',
    h_covers_tap_action: 'Without a choice, a popup opens that controls the covers.',
    h_openings_tap_action: 'Without a choice, a popup opens that lists the sensors.',
    p_covers: 'Covers', p_openings: 'Windows and doors', close: 'Close', pos: '{n} % open', is_open: 'Open', is_closed: 'Closed', opening: 'Opening', closing: 'Closing',
    offline: 'Not available', up: 'Open', stop: 'Stop', down: 'Close', all_up: 'Open all', all_down: 'Close all', count: '{n} of {m} open', none_open: 'All closed',
    since: 'for {t}', now: 'just now', min: '{n} min', hour: '{n} h', day: '1 day', days: '{n} days', battery: 'Battery {n} %',
  },
  de: {
    room: 'Raum', music: 'Musik', tv_on: 'TV an', live_tv: 'Live-TV',
    light_on: 'Licht an', light_off: 'Licht aus', open_door: 'Tür offen', open_window: 'Fenster offen', cover: 'Rollo {n} % offen',
    f_area: 'Bereich', f_name: 'Name', f_light: 'Lichter', f_temperature: 'Temperatur', f_humidity: 'Luftfeuchtigkeit',
    f_openings: 'Fenster und Türen', f_covers: 'Rollos', f_media: 'Mediengeräte',
    f_interactions: 'Bedienung', f_swipe: 'Seitlich wischen zum Dimmen', f_tap_action: 'Antippen', f_hold_action: 'Gedrückt halten', f_double_tap_action: 'Doppelt tippen',
    f_covers_tap_action: 'Antippen des Rollo-Symbols', f_openings_tap_action: 'Antippen des Fenster-Symbols',
    f_look: 'Aussehen', f_animations: 'Animationen', f_blur: 'Hintergrund weichzeichnen', f_night_entity: 'Ruhemodus, solange dies an ist',
    f_limits: 'Farbgrenzen', f_temp_cold: 'Kalt unter', f_temp_warm: 'Warm ab', f_hum_dry: 'Trocken unter (%)', f_hum_humid: 'Feucht ab (%)',
    h_area: 'Die Karte findet die Geräte dieses Bereichs selbst. Was du unten auswählst, ersetzt das Gefundene.',
    h_night_entity: 'Dunkelt Karten ohne Licht ab und hält die Animationen an.',
    h_covers_tap_action: 'Ohne Auswahl öffnet sich ein Popup zum Steuern der Rollos.',
    h_openings_tap_action: 'Ohne Auswahl öffnet sich ein Popup mit allen Sensoren.',
    p_covers: 'Rollos', p_openings: 'Fenster und Türen', close: 'Schließen', pos: '{n} % offen', is_open: 'Offen', is_closed: 'Geschlossen', opening: 'Öffnet', closing: 'Schließt',
    offline: 'Nicht erreichbar', up: 'Öffnen', stop: 'Stopp', down: 'Schließen', all_up: 'Alle öffnen', all_down: 'Alle schließen', count: '{n} von {m} offen', none_open: 'Alles geschlossen',
    since: 'seit {t}', now: 'gerade eben', min: '{n} Min.', hour: '{n} Std.', day: '1 Tag', days: '{n} Tagen', battery: 'Akku {n} %',
  },
};
const tr = (lang, key) => (I18N[String(lang || 'en').split('-')[0]] || I18N.en)[key] || I18N.en[key] || key;

/* ---------- Media names ---------- */
// Matched against app name, app ID and source. First hit wins. A label starting with "@" is translated.
const APPS = [
  [/youtube.*kids|kids.*youtube/i, 'YouTube Kids', 'mdi:youtube'],
  [/youtube.*music/i, 'YT Music', 'mdi:music'],
  [/youtube/i, 'YouTube', 'mdi:youtube'],
  [/netflix/i, 'Netflix', 'mdi:netflix'],
  [/prime ?video|amazonvideo|amazon\.(avod|firebat)/i, 'Prime Video', 'mdi:filmstrip'],
  [/disney/i, 'Disney+', 'mdi:filmstrip'],
  [/spotify/i, 'Spotify', 'mdi:spotify'],
  [/plex/i, 'Plex', 'mdi:plex'],
  [/jellyfin/i, 'Jellyfin', 'mdi:filmstrip'],
  [/ps5|playstation/i, 'PlayStation', 'mdi:sony-playstation'],
  [/xbox/i, 'Xbox', 'mdi:microsoft-xbox'],
  [/nintendo/i, 'Nintendo', 'mdi:nintendo-switch'],
  [/waipu/i, 'waipu.tv', 'mdi:television-classic'],
  [/live ?tv/i, '@live_tv', 'mdi:television-classic'],
  [/music.?assistant/i, '@music', 'mdi:music'],
];
// Home screens and helper services: the TV is on, but no app is running.
const IDLE_APP = /launcher|katniss|remote\.service|webos\.app\.home|screensaver|backdrop/i;
const GONE = ['unavailable', 'unknown'];

/* ---------- Helpers ---------- */
const list = (v) => (v == null || v === '' ? [] : Array.isArray(v) ? v.filter(Boolean) : [v]);
const limit = (v, def) => { const n = Number(v); return v == null || v === '' || Number.isNaN(n) ? def : n; };
const domain = (id) => String(id).split('.')[0];
const alive = (s) => !!s && !GONE.includes(s.state);
const canDim = (s) => alive(s) && (s.attributes.supported_color_modes || []).some((m) => m !== 'onoff' && m !== 'unknown');
const fire = (node, type, detail) => {
  const e = new Event(type, { bubbles: true, composed: true });
  e.detail = detail;
  node.dispatchEvent(e);
};

const isDoor = (s) => {
  const dc = s.attributes.device_class;
  if (dc === 'window') return false;
  if (dc === 'door' || dc === 'garage_door') return true;
  const text = `${s.entity_id.split('.')[1].replace(/_/g, ' ')} ${s.attributes.friendly_name || ''}`;
  return !/window|fenster/i.test(text) && /door|gate\b|t(ü|ue|u)r(en)?(?![a-zäöüß])/i.test(text);
};

// What belongs to an area, as far as the card can show it.
const COVER_CLASSES = ['shutter', 'shade', 'blind', 'curtain', undefined];
const OPENING_CLASSES = ['window', 'door', 'opening', 'garage_door'];
const areaEntities = (hass, areaId) => {
  const out = { light: [], covers: [], openings: [], media: [], temperature: null, humidity: null };
  const area = hass.areas && hass.areas[areaId];
  if (!area) return out;
  const devices = hass.devices || {};
  const ids = Object.values(hass.entities || {}).filter((e) => {
    if (e.hidden || e.entity_category || !hass.states[e.entity_id]) return false;
    return (e.area_id || (devices[e.device_id] && devices[e.device_id].area_id)) === areaId;
  }).map((e) => e.entity_id);
  const dc = (id) => hass.states[id].attributes.device_class;
  const lights = ids.filter((id) => domain(id) === 'light');
  // A group that contains the other lights is better than each light on its own.
  const groups = lights.filter((id) => list(hass.states[id].attributes.entity_id).length);
  const members = new Set(groups.flatMap((id) => list(hass.states[id].attributes.entity_id)));
  out.light = lights.filter((id) => !members.has(id) && !(groups.length && !groups.includes(id) && hass.states[id].state === 'unavailable'));
  out.covers = ids.filter((id) => domain(id) === 'cover' && COVER_CLASSES.includes(dc(id)));
  out.openings = ids.filter((id) => domain(id) === 'binary_sensor' && OPENING_CLASSES.includes(dc(id)));
  out.media = ids.filter((id) => domain(id) === 'media_player');
  out.temperature = area.temperature_entity_id || null;
  out.humidity = area.humidity_entity_id || null;
  return out;
};

const coverPos = (s) => { const p = s.attributes.current_position; return p == null ? (s.state === 'closed' ? 0 : 100) : p; };
const COVER = { open: 1, close: 2, position: 4, stop: 8 };
const coverCan = (s, what) => alive(s) && ((s.attributes.supported_features || 0) & COVER[what]) > 0;
const html = (markup) => { const t = document.createElement('template'); t.innerHTML = markup.trim(); return t.content.firstElementChild; };

const DROP = 'M8.5 1.5C8.5 1.5 2 9 2 13.2a6.5 6.5 0 0 0 13 0C15 9 8.5 1.5 8.5 1.5Z';

const CSS = `
:host{display:block;height:100%;color:var(--primary-text-color)}
ha-card{position:relative;isolation:isolate;box-sizing:border-box;height:100%;min-height:112px;padding:11px 12px 8px;border-radius:24px;overflow:hidden;cursor:pointer;
  color:var(--primary-text-color);--mu:var(--secondary-text-color);--acc:#ffb300;
  background:linear-gradient(165deg,rgba(255,255,255,.115),rgba(255,255,255,.045));border:1px solid rgba(255,255,255,.13);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 8px 24px rgba(0,0,0,.22);
  touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;
  transition:transform .4s cubic-bezier(.34,1.56,.64,1),opacity .6s ease,color .4s ease,border-color .6s ease}
ha-card.bright{background:linear-gradient(165deg,rgba(255,255,255,.5),rgba(255,255,255,.26));border-color:rgba(0,0,0,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 6px 18px rgba(0,0,0,.08)}
ha-card.blur{backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
ha-card.on{color:#1c1c1e;--mu:#4c4d50;border-color:rgba(255,255,255,.55)}
ha-card.noswipe{touch-action:manipulation}
ha-card.press{transform:scale(.97);transition-duration:.08s}
ha-card.calm:not(.on){opacity:.72}
ha-card.gone{opacity:.45}
ha-card:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
ha-card::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .6s ease;
  background:radial-gradient(110% 85% at 50% 115%,color-mix(in srgb,var(--acc) 42%,#fff),transparent 72%),linear-gradient(165deg,rgba(255,255,255,.93),rgba(246,248,244,.76))}
ha-card.on::before{opacity:1}
[hidden]{display:none !important}
.in{height:100%;display:flex;flex-direction:column;white-space:nowrap}
.top{display:flex;align-items:center;justify-content:space-between;gap:6px;height:28px}
.name{min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:15px;font-weight:600}
.icons{display:flex;gap:5px;flex:none}
.mid{display:flex;align-items:center;gap:7px;min-height:26px}
.temp{font-size:21px;line-height:26px;font-weight:600;transition:color .4s ease}
.hum{display:flex;align-items:center;gap:2px;font-size:10px;font-weight:500;color:var(--mu)}
.hum svg{display:block}
.bot{margin:auto 0 8px;display:flex;align-items:center;gap:8px;height:28px}
.pct{font-size:15px;font-weight:600}
.cov,.open{width:23px;height:23px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.cov,.open{position:relative;outline:none;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.tap:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
.tap.hit{transform:scale(.84);transition-duration:.08s}
/* A larger area for the finger than the small circle */
.tap::after{content:'';position:absolute;inset:-12px -3px -10px -9px}
.tap.last::after{right:-13px}
.cov{--c:190,220,240;--full:#c4dfee;flex-direction:column;gap:1.7px;background:rgba(var(--c),.17)}
.ink .cov{--c:52,86,108;--full:#34566c}
.cov i{display:block;width:11px;height:2px;border-radius:1px;background:rgba(var(--c),.28);transition:background .4s ease}
.cov i.f{background:var(--full)}
.open{color:#fff;background:linear-gradient(160deg,#ea5a4e,#cf352b);box-shadow:0 2px 8px rgba(207,53,43,.35);isolation:isolate}
.open::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:50%;background:#e2483d;opacity:0}
.open ha-icon{--mdc-icon-size:14px;display:flex}
.media{margin-left:auto;min-width:0;box-sizing:border-box;height:28px;border-radius:14px;padding:0 11px 0 8px;display:flex;align-items:center;gap:5px;font-size:13px;font-weight:600;background:rgba(185,166,245,.18);color:#d3c7fb}
.ink .media{background:rgba(91,63,168,.17);color:#452a91}
.media ha-icon{--mdc-icon-size:16px;display:flex;flex:none}
.media span{overflow:hidden;text-overflow:ellipsis}
.eq{display:flex;align-items:flex-end;gap:2px;height:11px;margin-left:2px;flex:none}
.eq i{width:2.5px;height:100%;border-radius:1px;background:currentColor;transform-origin:bottom;transform:scaleY(.6)}
.bar{position:absolute;left:14px;right:14px;bottom:8px;height:3px;border-radius:2px;overflow:hidden;background:rgba(255,255,255,.18);pointer-events:none}
.ink .bar{background:rgba(0,0,0,.1)}
.bar i{display:block;height:100%;border-radius:2px;background:var(--acc);transition:width .7s ease,background .4s ease}
.drag .bar i{transition:none}
.live{animation:in .45s cubic-bezier(.22,1,.36,1)}
.live .open::before{animation:ring 2.6s ease-out infinite}
.live .eq i{animation:eq 1s ease-in-out infinite}
.live .eq i:nth-child(2){animation-duration:.75s;animation-delay:-.3s}
.live .eq i:nth-child(3){animation-duration:1.2s;animation-delay:-.6s}
.live .cov.move i{animation:wave 1.3s ease-in-out infinite;animation-delay:calc(var(--i)*.16s)}
.live .cov.move.up i{animation-delay:calc((3 - var(--i))*.16s)}
@keyframes in{from{opacity:0;transform:translateY(8px)}}
@keyframes ring{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(1.65);opacity:0}}
@keyframes eq{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@keyframes wave{0%,60%,100%{opacity:1}25%{opacity:.15}}
@media (prefers-reduced-motion:reduce){*,*::before{animation:none !important;transition:none !important}}
`;

const POPUP_CSS = `
dialog{--ink:#eef2ec;--mu:#aab5a9;--line:rgba(255,255,255,.13);--fill:rgba(255,255,255,.09);--slat:#b9c6c0;--slat2:#8f9f98;
  position:fixed;inset:0;box-sizing:border-box;margin:auto;width:min(384px,calc(100vw - 24px));max-width:none;max-height:min(640px,calc(100dvh - 32px));padding:0;border:1px solid var(--line);border-radius:28px;overflow:auto;outline:none;
  color:var(--ink);background:linear-gradient(165deg,rgba(52,62,54,.93),rgba(22,28,24,.95));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 24px 70px rgba(0,0,0,.5);
  backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);font-size:14px;line-height:1.3;cursor:default;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:contain}
dialog.wide{width:min(560px,calc(100vw - 24px))}
dialog.lt{--ink:#1c1f1b;--mu:#586056;--line:rgba(0,0,0,.1);--fill:rgba(0,0,0,.06);--slat:#a9b5af;--slat2:#84928b;background:linear-gradient(165deg,rgba(255,255,255,.96),rgba(240,244,238,.94))}
dialog::backdrop{background:rgba(0,0,0,.45)}
dialog.live[open]{animation:pop .32s cubic-bezier(.22,1,.36,1)}
dialog.live[open]::backdrop{animation:fade .25s ease}
@keyframes pop{from{opacity:0;transform:translateY(24px) scale(.97)}}
@keyframes fade{from{opacity:0}}
@media (max-width:600px){dialog{margin-bottom:max(12px,env(safe-area-inset-bottom))}}
dialog button{font:inherit;color:inherit;border:0;margin:0;padding:0;background:var(--fill);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .2s ease,opacity .3s ease}
dialog button:active{transform:scale(.95)}
dialog button:disabled{opacity:.35;cursor:default;transform:none}
dialog :focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
.ph{display:flex;align-items:center;gap:12px;padding:18px 16px 14px 20px}
.ph>div{flex:1;min-width:0}
.ph b{display:block;font-size:18px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ph span{color:var(--mu)}
.ph button{width:40px;height:40px;border-radius:50%;flex:none;display:grid;place-items:center}
.pb{padding:0 16px 16px}
dialog ha-icon{--mdc-icon-size:20px;display:flex}
.warn{display:flex;align-items:center;gap:8px;margin:0 0 14px;padding:8px 12px;border-radius:14px;background:rgba(226,72,61,.2);font-weight:500}
.wins{display:flex;flex-wrap:wrap;justify-content:center;gap:18px 14px}
.cv{flex:0 1 160px;min-width:140px;display:flex;flex-direction:column;align-items:center}
.cv.solo{flex-basis:200px}
.win{position:relative;box-sizing:border-box;width:100%;height:176px;border-radius:18px;overflow:hidden;border:4px solid var(--line);background:linear-gradient(180deg,#8cc3e6,#d8ecf2 70%,#cfe0c4) padding-box;touch-action:none;cursor:ns-resize}
.win.fix{touch-action:auto;cursor:default}
.win::before{content:'';position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;background:rgba(255,255,255,.6)}
.sh{position:absolute;left:0;right:0;top:0;transition:height .9s cubic-bezier(.3,.8,.3,1);background:repeating-linear-gradient(180deg,var(--slat) 0 9px,var(--slat2) 9px 11px);box-shadow:0 3px 10px rgba(0,0,0,.3)}
.drag .sh{transition:none}
.sh::after{content:'';position:absolute;left:50%;bottom:4px;width:36px;height:5px;margin-left:-18px;border-radius:3px;background:rgba(255,255,255,.95);box-shadow:0 1px 3px rgba(0,0,0,.35)}
.fix .sh::after{display:none}
.goal{position:absolute;left:0;right:0;height:0;border-top:2px dashed #1c5f8c}
.cv.off .win{opacity:.35}
.nm{display:block;max-width:100%;margin-top:8px;padding:4px 8px !important;border-radius:10px;background:none !important;font-weight:600 !important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.st{color:var(--mu);margin-bottom:10px;font-variant-numeric:tabular-nums}
.ctl{display:flex;gap:8px}
.ctl button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center}
.all{display:flex;gap:8px;margin-top:18px;padding-top:16px;border-top:1px solid var(--line)}
.all button{flex:1;height:44px;border-radius:22px;font-weight:600}
.row{box-sizing:border-box;width:100%;min-height:60px;display:flex;align-items:center;gap:12px;padding:9px 12px !important;border-radius:18px;text-align:left}
.row+.row{margin-top:8px !important}
.row .ic{width:40px;height:40px;border-radius:50%;flex:none;display:grid;place-items:center;background:var(--fill)}
.row.o .ic{color:#fff;background:linear-gradient(160deg,#ea5a4e,#cf352b)}
.row.off{opacity:.6}
.row .tx{flex:1;min-width:0}
.row .tx b{display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row .tx span{color:var(--mu)}
.bat{display:flex;align-items:center;gap:3px;font-size:13px;color:var(--mu);flex:none}
.bat ha-icon{--mdc-icon-size:16px}
.bat.low{color:#ff8a80}
.lt .bat.low{color:#b3261e}
@media (prefers-reduced-motion:reduce){dialog,dialog *,dialog::backdrop{animation:none !important;transition:none !important}}
`;

/* ---------- Popup for covers ("covers") or window sensors ("openings") ---------- */
class Popup {
  constructor(card, kind) {
    this.card = card;
    this.kind = kind;
    this.goals = {}; // position a cover was sent to, until it gets there
    this.rows = {};
    const d = this.el = html(`<dialog tabindex="-1" autofocus><div class="ph"><div><b></b><span></span></div><button><ha-icon icon="mdi:close"></ha-icon></button></div><div class="pb"></div></dialog>`);
    this.body = d.querySelector('.pb');
    const x = d.querySelector('.ph button');
    x.setAttribute('aria-label', this.t('close'));
    x.addEventListener('click', () => this.close());
    // Nothing that happens in here may reach the dashboard behind it, such as swipe navigation or shortcuts.
    let outside = false;
    d.addEventListener('pointerdown', (e) => { outside = e.target === d; });
    d.addEventListener('click', (e) => { if (outside && e.target === d && this.beyond(e)) this.close(); });
    ['click', 'pointerdown', 'pointermove', 'pointerup', 'mousedown', 'touchstart', 'touchmove', 'touchend', 'keydown', 'wheel', 'contextmenu'].forEach((t) => d.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
    d.addEventListener('close', () => this.gone());
    if (kind === 'covers') this.buildCovers(); else this.buildOpenings();
    this.update();
    card.shadowRoot.append(d);
    d.showModal();
    d.focus(); // otherwise the close button gets a focus ring right away
    this.timer = setInterval(() => this.update(), 15000);
  }

  t(key, values = {}) { return Object.entries(values).reduce((text, [k, v]) => text.replace(`{${k}}`, v), this.card._t(key)); }

  get hass() { return this.card._hass; }

  get ids() { return this.card._found[this.kind].filter((id) => this.hass.states[id]); }

  beyond(e) { const r = this.el.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; }

  close() { if (this.el.open) this.el.close(); this.gone(); }

  gone() {
    clearInterval(this.timer);
    this.el.remove();
    if (this.card._popup === this) this.card._popup = null;
  }

  more(id) { this.close(); fire(this.card, 'hass-more-info', { entityId: id }); }

  // "Living room window" is just "Window" in the popup of the living room.
  label(s) {
    const name = s.attributes.friendly_name || s.entity_id;
    const room = this.card._name || '';
    if (room && name.toLowerCase().startsWith(`${room.toLowerCase()} `)) {
      const rest = name.slice(room.length).trim();
      return rest.charAt(0).toUpperCase() + rest.slice(1);
    }
    return name;
  }

  update() {
    this.el.className = `${this.card._dark ? '' : 'lt'}${this.card._card.classList.contains('live') ? ' live' : ''}${this.kind === 'covers' && this.ids.length > 2 ? ' wide' : ''}`;
    const title = this.t(`p_${this.kind}`);
    this.el.setAttribute('aria-label', `${title}, ${this.card._name}`);
    this.el.querySelector('.ph b').textContent = title;
    const states = this.ids.map((id) => this.hass.states[id]);
    if (this.kind === 'covers') this.drawCovers(states); else this.drawOpenings(states);
  }

  /* Covers */
  buildCovers() {
    this.warn = html('<div class="warn"><ha-icon></ha-icon><span></span></div>');
    const wins = html('<div class="wins"></div>');
    this.ids.forEach((id) => {
      const el = html(`<div class="cv"><div class="win" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical"><div class="sh"></div><div class="goal"></div></div>
        <button class="nm"></button><div class="st"></div><div class="ctl">${['up', 'stop', 'down'].map((b) => `<button data-b="${b}" aria-label="${this.t(b)}"><ha-icon icon="${{ up: 'mdi:arrow-up', stop: 'mdi:stop', down: 'mdi:arrow-down' }[b]}"></ha-icon></button>`).join('')}</div></div>`);
      const q = (c) => el.querySelector(c);
      const row = this.rows[id] = { el, win: q('.win'), sh: q('.sh'), goal: q('.goal'), name: q('.nm'), st: q('.st'), up: q('[data-b=up]'), stop: q('[data-b=stop]'), down: q('[data-b=down]') };
      row.name.addEventListener('click', () => this.more(id));
      ['up', 'stop', 'down'].forEach((b) => row[b].addEventListener('click', () => this.move([id], b)));
      this.slider(id, row);
      wins.append(el);
    });
    this.body.append(this.warn, wins);
    if (this.ids.length > 1) {
      const all = html(`<div class="all">${[['up', 'all_up'], ['stop', 'stop'], ['down', 'all_down']].map(([b, k]) => `<button data-b="${b}">${this.t(k)}</button>`).join('')}</div>`);
      all.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => this.move(this.ids, b.dataset.b)));
      this.body.append(all);
    }
  }

  drawCovers(states) {
    const usable = states.filter(alive);
    const avg = usable.length ? Math.round(usable.reduce((n, s) => n + coverPos(s), 0) / usable.length) : null;
    this.el.querySelector('.ph span').textContent = [this.card._name, avg == null ? this.t('offline') : this.where(avg)].join(' · ');
    const open = this.card._states(this.card._found.openings).filter((s) => s.state === 'on');
    const door = open.length > 0 && open.every(isDoor);
    this.warn.hidden = !open.length;
    if (open.length) {
      this.warn.querySelector('ha-icon').setAttribute('icon', door ? 'mdi:door-open' : 'mdi:window-open-variant');
      this.warn.querySelector('span').textContent = open.map((s) => `${this.label(s)}: ${this.t('is_open')}`).join(', ');
    }
    states.forEach((s) => {
      const row = this.rows[s.entity_id];
      if (!row) return;
      const ok = alive(s);
      const real = coverPos(s);
      const goal = this.goals[s.entity_id];
      if (goal && (Math.abs(goal.pos - real) <= 2 || goal.until < Date.now())) delete this.goals[s.entity_id];
      const aim = this.goals[s.entity_id];
      const shown = row.drag ? row.pos : real;
      row.el.classList.toggle('off', !ok);
      row.el.classList.toggle('solo', states.length === 1);
      row.win.classList.toggle('fix', !coverCan(s, 'position'));
      row.sh.style.height = `${100 - shown}%`;
      row.goal.hidden = !aim || !!row.drag;
      if (aim) row.goal.style.top = `${Math.min(99, Math.max(1, 100 - aim.pos))}%`;
      const name = this.label(s);
      row.name.textContent = name;
      row.win.setAttribute('aria-label', name);
      row.win.setAttribute('aria-valuenow', shown);
      row.win.setAttribute('aria-valuetext', this.where(shown));
      const moving = { opening: 'opening', closing: 'closing' }[s.state];
      row.st.textContent = !ok ? this.t('offline') : row.drag ? this.where(row.pos) : aim ? `${real} → ${aim.pos} %` : moving ? `${this.t(moving)} · ${real} %` : this.where(real);
      const sure = !s.attributes.assumed_state && !moving && !aim;
      row.up.hidden = ok && !coverCan(s, 'open');
      row.down.hidden = ok && !coverCan(s, 'close');
      row.stop.hidden = ok && !coverCan(s, 'stop');
      row.up.disabled = !ok || (sure && real >= 100);
      row.down.disabled = !ok || (sure && real <= 0);
      row.stop.disabled = !ok;
    });
  }

  where(pos) { return pos >= 100 ? this.t('is_open') : pos <= 0 ? this.t('is_closed') : this.t('pos', { n: pos }); }

  move(ids, button) {
    const [service, what] = { up: ['open_cover', 'open'], stop: ['stop_cover', 'stop'], down: ['close_cover', 'close'] }[button];
    const targets = ids.filter((id) => coverCan(this.hass.states[id], what));
    if (!targets.length) return;
    targets.forEach((id) => { delete this.goals[id]; });
    this.card._haptic('light');
    this.hass.callService('cover', service, { entity_id: targets });
    this.update();
  }

  send(id, pos) {
    this.goals[id] = { pos, until: Date.now() + 90000 };
    this.card._haptic('light');
    this.hass.callService('cover', 'set_cover_position', { entity_id: id, position: pos });
    this.update();
  }

  slider(id, row) {
    const { win } = row;
    const can = () => coverCan(this.hass.states[id], 'position');
    const at = (e) => {
      const r = win.getBoundingClientRect();
      const pos = 100 - ((e.clientY - r.top - win.clientTop) / win.clientHeight) * 100;
      return Math.min(100, Math.max(0, Math.round(pos / 5) * 5));
    };
    const show = (e) => { row.pos = at(e); this.update(); };
    const stop = () => { row.drag = null; row.el.classList.remove('drag'); };
    win.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0 || !can()) return;
      row.drag = { id: e.pointerId };
      try { win.setPointerCapture(e.pointerId); } catch (_) { /* pointer already gone */ }
      row.el.classList.add('drag');
      show(e);
    });
    win.addEventListener('pointermove', (e) => { if (row.drag && row.drag.id === e.pointerId) show(e); });
    win.addEventListener('pointerup', (e) => {
      if (!row.drag || row.drag.id !== e.pointerId) return;
      const pos = at(e);
      stop();
      this.send(id, pos);
    });
    win.addEventListener('pointercancel', (e) => { if (row.drag && row.drag.id === e.pointerId) { stop(); this.update(); } });
    win.addEventListener('keydown', (e) => {
      const step = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5 }[e.key];
      if (!step || !can()) return;
      e.preventDefault();
      const aim = this.goals[id];
      const pos = Math.min(100, Math.max(0, (aim ? aim.pos : coverPos(this.hass.states[id])) + step));
      this.goals[id] = { pos, until: Date.now() + 90000 };
      this.update();
      clearTimeout(row.keys); // several key presses, one command
      row.keys = setTimeout(() => this.send(id, pos), 500);
    });
  }

  /* Windows and doors */
  buildOpenings() {
    const rank = (id) => { const s = this.hass.states[id]; return s.state === 'on' ? 0 : alive(s) ? 2 : 1; };
    [...this.ids].sort((a, b) => rank(a) - rank(b)).forEach((id) => {
      const el = html('<button class="row"><span class="ic"><ha-icon></ha-icon></span><span class="tx"><b></b><span></span></span><span class="bat"><ha-icon></ha-icon><span></span></span></button>');
      const q = (c) => el.querySelector(c);
      this.rows[id] = { el, icon: q('.ic ha-icon'), name: q('b'), st: q('.tx > span'), bat: q('.bat'), batIcon: q('.bat ha-icon'), batText: q('.bat > span'), battery: this.battery(id) };
      el.addEventListener('click', () => this.more(id));
      this.body.append(el);
    });
  }

  battery(id) {
    const { entities = {}, states } = this.hass;
    const device = entities[id] && entities[id].device_id;
    const hit = device && Object.values(entities).find((e) => e.device_id === device && domain(e.entity_id) === 'sensor' && states[e.entity_id] && states[e.entity_id].attributes.device_class === 'battery');
    return hit && hit.entity_id;
  }

  since(s) {
    const min = Math.floor((Date.now() - Date.parse(s.last_changed)) / 60000);
    if (Number.isNaN(min)) return '';
    if (min < 1) return this.t('now');
    const days = Math.floor(min / 1440);
    return this.t('since', { t: min < 60 ? this.t('min', { n: min }) : min < 1440 ? this.t('hour', { n: Math.floor(min / 60) }) : days === 1 ? this.t('day') : this.t('days', { n: days }) });
  }

  drawOpenings(states) {
    const open = states.filter((s) => s.state === 'on').length;
    const lost = states.some((s) => !alive(s));
    this.el.querySelector('.ph span').textContent = [this.card._name, open || lost ? this.t('count', { n: open, m: states.length }) : this.t('none_open')].join(' · ');
    states.forEach((s) => {
      const row = this.rows[s.entity_id];
      if (!row) return;
      const ok = alive(s);
      const on = s.state === 'on';
      row.el.classList.toggle('o', on);
      row.el.classList.toggle('off', !ok);
      row.icon.setAttribute('icon', isDoor(s) ? (on ? 'mdi:door-open' : 'mdi:door-closed') : on ? 'mdi:window-open-variant' : 'mdi:window-closed-variant');
      row.name.textContent = this.label(s);
      row.st.textContent = [this.t(!ok ? 'offline' : on ? 'is_open' : 'is_closed'), this.since(s)].filter(Boolean).join(' · ');
      const b = row.battery && this.hass.states[row.battery];
      const level = b ? parseFloat(b.state) : NaN;
      row.bat.hidden = Number.isNaN(level);
      if (Number.isNaN(level)) return;
      const ten = Math.round(level / 10) * 10;
      row.bat.classList.toggle('low', level < 20);
      row.bat.setAttribute('aria-label', this.t('battery', { n: Math.round(level) }));
      row.batIcon.setAttribute('icon', ten >= 100 ? 'mdi:battery' : ten <= 0 ? 'mdi:battery-outline' : `mdi:battery-${ten}`);
      row.batText.textContent = `${Math.round(level)} %`;
    });
  }
}

class GlassRoomCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._pct = 0; // brightness shown by the bar
    this._hold = 0; // until then, a swiped value wins over an older state
  }

  static getStubConfig(hass) {
    const areas = Object.keys(hass.areas || {});
    const area = areas.find((id) => areaEntities(hass, id).light.length) || areas[0];
    if (area) return { area };
    const light = Object.keys(hass.states).find((id) => id.startsWith('light.'));
    return light ? { light } : {};
  }

  static getConfigForm() {
    const root = document.querySelector('home-assistant');
    const lang = (root && root.hass && root.hass.locale && root.hass.locale.language) || document.documentElement.lang;
    const t = (k) => tr(lang, k);
    const entity = (filter, multiple = false) => ({ entity: { multiple, filter: [filter] } });
    const number = (min, max, step) => ({ number: { min, max, step, mode: 'box' } });
    return {
      schema: [
        { name: 'area', selector: { area: {} } },
        { name: 'name', selector: { text: {} } },
        { name: 'light', selector: entity({ domain: 'light' }, true) },
        { type: 'grid', name: '', schema: [
          { name: 'temperature', selector: entity({ domain: 'sensor', device_class: 'temperature' }) },
          { name: 'humidity', selector: entity({ domain: 'sensor', device_class: 'humidity' }) },
        ] },
        { name: 'openings', selector: entity({ domain: 'binary_sensor' }, true) },
        { name: 'covers', selector: entity({ domain: 'cover' }, true) },
        { name: 'media', selector: entity({ domain: 'media_player' }, true) },
        { type: 'expandable', name: 'interactions', flatten: true, icon: 'mdi:gesture-tap', schema: [
          { name: 'swipe', default: true, selector: { boolean: {} } },
          { name: 'tap_action', selector: { ui_action: {} } },
          { name: 'hold_action', selector: { ui_action: {} } },
          { name: 'double_tap_action', selector: { ui_action: {} } },
          { name: 'covers_tap_action', selector: { ui_action: {} } },
          { name: 'openings_tap_action', selector: { ui_action: {} } },
        ] },
        { type: 'expandable', name: 'look', flatten: true, icon: 'mdi:palette-outline', schema: [
          { name: 'animations', default: true, selector: { boolean: {} } },
          { name: 'blur', selector: { boolean: {} } },
          { name: 'night_entity', selector: entity({ domain: ['binary_sensor', 'input_boolean', 'switch', 'schedule'] }) },
        ] },
        { type: 'expandable', name: 'limits', flatten: true, icon: 'mdi:thermometer-lines', schema: [
          { type: 'grid', name: '', schema: [
            { name: 'temp_cold', selector: number(-40, 120, 0.5) },
            { name: 'temp_warm', selector: number(-40, 120, 0.5) },
            { name: 'hum_dry', selector: number(0, 100, 1) },
            { name: 'hum_humid', selector: number(0, 100, 1) },
          ] },
        ] },
      ],
      computeLabel: (s) => t(`f_${s.name}`),
      computeHelper: (s) => (['area', 'night_entity', 'covers_tap_action', 'openings_tap_action'].includes(s.name) ? t(`h_${s.name}`) : undefined),
    };
  }

  setConfig(config) {
    if (!config || typeof config !== 'object') throw new Error('Invalid configuration');
    this._c = config;
    this._found = null;
    this._seen = null;
    if (this._popup) this._popup.close();
    if (this._hass) this.hass = this._hass;
  }

  getCardSize() { return 2; }

  getGridOptions() { return { columns: 6, rows: 2, min_columns: 4, min_rows: 2 }; }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._c) return;
    if (!old || old.entities !== hass.entities || old.devices !== hass.devices || old.areas !== hass.areas) this._found = null;
    if (!this._found) this._resolve();
    if (!old || old.themes !== hass.themes) this._look();
    const dark = this._isDark();
    const lang = (hass.locale && hass.locale.language) || hass.language || 'en';
    const now = this._ids.map((id) => hass.states[id]);
    if (this._popup) this._popup.update();
    if (this._seen && dark === this._dark && lang === this._lang && now.every((s, i) => s === this._seen[i])) return;
    this._seen = now;
    this._dark = dark;
    this._lang = lang;
    this._render();
  }

  get hass() { return this._hass; }

  connectedCallback() { this._look(); }

  // A view can have a dark theme while the device is in light mode, so the text colour decides.
  // Themes are applied after the cards are created, hence the second look.
  _look() {
    this._themeDark = undefined;
    clearTimeout(this._lookTimer);
    this._lookTimer = setTimeout(() => {
      this._themeDark = undefined;
      if (this._hass && this._c) this.hass = this._hass;
    }, 300);
  }

  _isDark() {
    if (this._themeDark === undefined) {
      const fallback = !(this._hass.themes && this._hass.themes.darkMode === false);
      if (!this.isConnected) return fallback;
      const probe = document.createElement('canvas').getContext('2d');
      probe.fillStyle = getComputedStyle(this).color;
      probe.fillRect(0, 0, 1, 1);
      const [red, green, blue] = probe.getImageData(0, 0, 1, 1).data;
      this._themeDark = red * 0.299 + green * 0.587 + blue * 0.114 > 127;
    }
    return this._themeDark;
  }

  disconnectedCallback() {
    clearTimeout(this._holdTimer);
    clearTimeout(this._tapTimer);
    clearTimeout(this._backTimer);
    clearTimeout(this._lookTimer);
    this._down = null;
    this._drag = false;
    if (this._popup) this._popup.close();
    if (this._card) this._card.classList.remove('press', 'drag');
  }

  /* Entities: own choice first, then whatever the area offers */
  _resolve() {
    const c = this._c;
    const a = areaEntities(this._hass, c.area);
    const pick = (key) => (c[key] === undefined || c[key] === null || c[key] === '' ? list(a[key]) : list(c[key]));
    this._found = {
      light: pick('light'), covers: pick('covers'), openings: pick('openings'), media: pick('media'),
      temperature: pick('temperature')[0], humidity: pick('humidity')[0],
    };
    const f = this._found;
    this._ids = [...f.light, ...f.covers, ...f.openings, ...f.media, f.temperature, f.humidity, c.night_entity].filter(Boolean);
  }

  _t(key) { return tr(this._lang, key); }

  _states(ids) { return ids.map((id) => this._hass.states[id]).filter(Boolean); }

  /* Static markup and listeners */
  _shell() {
    this.shadowRoot.innerHTML = `<style>${CSS}${POPUP_CSS}</style><ha-card role="button" tabindex="0"><div class="in">
      <div class="top"><span class="name"></span><span class="icons">
        <span class="cov">${[0, 1, 2, 3].map((i) => `<i style="--i:${i}"></i>`).join('')}</span><span class="open"><ha-icon></ha-icon></span></span></div>
      <div class="mid"><span class="temp"></span><span class="hum"><svg width="9" height="11" viewBox="0 0 17 21" aria-hidden="true"><defs><clipPath id="d"><path d="${DROP}"/></clipPath></defs>
        <rect width="17" height="21" clip-path="url(#d)"/><path d="${DROP}" fill="none" stroke-width="1.8"/></svg><span></span></span></div>
      <div class="bot"><span class="pct" hidden></span><span class="media"><ha-icon></ha-icon><span></span><span class="eq"><i></i><i></i><i></i></span></span></div>
      </div><div class="bar"><i></i></div></ha-card>`;
    const q = (s) => this.shadowRoot.querySelector(s);
    this._card = q('ha-card');
    this._el = {
      name: q('.name'), cov: q('.cov'), lines: [...this.shadowRoot.querySelectorAll('.cov i')], open: q('.open'), openIcon: q('.open ha-icon'),
      temp: q('.temp'), hum: q('.hum'), humText: q('.hum > span'), humFill: q('.hum rect'), humLine: q('.hum svg > path'),
      pct: q('.pct'), media: q('.media'), mediaIcon: q('.media ha-icon'), mediaText: q('.media > span'), eq: q('.eq'), bar: q('.bar'), fill: q('.bar i'),
    };
    this._listen();
  }

  /* ---------- Drawing ---------- */
  _render() {
    if (!this._card) this._shell();
    const { _hass: hass, _c: c, _found: f, _el: el, _card: card } = this;
    const lights = this._states(f.light);
    const lit = lights.filter((s) => s.state === 'on');
    const on = lit.length > 0;
    const ink = on || !this._dark; // dark text and icons
    const night = c.night_entity && hass.states[c.night_entity];
    const calm = !!night && night.state === 'on';
    const say = [];

    const area = hass.areas && hass.areas[c.area];
    const name = c.name || (area && area.name) || (lights[0] && lights[0].attributes.friendly_name) || this._t('room');
    el.name.textContent = name;
    this._name = name;

    card.classList.toggle('on', on);
    card.classList.toggle('ink', ink);
    card.classList.toggle('bright', !this._dark);
    card.classList.toggle('blur', !!c.blur);
    card.classList.toggle('calm', calm);
    card.classList.toggle('live', !calm && c.animations !== false);
    card.classList.toggle('gone', lights.length > 0 && lights.every((s) => s.state === 'unavailable'));
    card.classList.toggle('noswipe', !this._swipeable());

    const rgb = on && (lit.find((s) => s.attributes.rgb_color) || lit[0]).attributes.rgb_color;
    card.style.setProperty('--acc', rgb && Math.max(...rgb) - Math.min(...rgb) > 60 ? `rgb(${rgb.join(',')})` : '#ffb300');
    if (lights.length) say.push(this._t(on ? 'light_on' : 'light_off'));

    this._drawCovers(f, say);
    const open = this._states(f.openings).filter((s) => s.state === 'on');
    el.open.hidden = !open.length;
    if (open.length) {
      const door = open.every(isDoor);
      el.openIcon.setAttribute('icon', door ? 'mdi:door-open' : 'mdi:window-open-variant');
      say.push(this._t(door ? 'open_door' : 'open_window'));
    }
    [[el.cov, 'covers'], [el.open, 'openings']].forEach(([icon, kind]) => {
      const live = this._iconAction(kind).action !== 'none';
      icon.classList.toggle('tap', live);
      if (live) { icon.setAttribute('role', 'button'); icon.setAttribute('tabindex', '0'); } else { icon.removeAttribute('role'); icon.removeAttribute('tabindex'); }
      icon.setAttribute('aria-label', this._t(`p_${kind}`));
    });
    el.cov.classList.toggle('last', el.open.hidden);
    el.open.classList.add('last');
    this._drawClimate(f, on, ink, say);
    this._drawMedia(f, say);

    const dimmed = lit.filter((s) => s.attributes.brightness);
    this._real = dimmed.length ? Math.max(1, Math.round(dimmed.reduce((n, s) => n + s.attributes.brightness, 0) / dimmed.length / 2.55)) : 0;
    this._drawBar();
    card.setAttribute('aria-label', [name, ...say].join(', '));
  }

  _drawCovers(f, say) {
    const { cov, lines } = this._el;
    const covers = this._states(f.covers).filter(alive);
    const move = covers.find((s) => s.state === 'opening' || s.state === 'closing');
    const pos = covers.map(coverPos);
    const avg = pos.length ? Math.round(pos.reduce((a, b) => a + b, 0) / pos.length) : 100;
    cov.hidden = avg >= 98 && !move;
    if (cov.hidden) return;
    // All four lines only when the cover is really closed, so a gap is never hidden.
    const n = avg <= 2 ? 4 : Math.max(1, Math.min(3, Math.round((100 - avg) / 25)));
    lines.forEach((l, i) => l.classList.toggle('f', i < n));
    cov.classList.toggle('move', !!move);
    cov.classList.toggle('up', !!move && move.state === 'opening');
    say.push(this._t('cover').replace('{n}', avg));
  }

  _drawClimate(f, on, ink, say) {
    const { _c: c, _el: el } = this;
    const read = (id) => { const s = id && this._hass.states[id]; const v = s ? parseFloat(s.state) : NaN; return Number.isNaN(v) ? null : v; };
    const t = read(f.temperature);
    el.temp.hidden = t == null;
    if (t != null) {
      const unit = this._hass.states[f.temperature].attributes.unit_of_measurement || '';
      const us = /F/.test(unit);
      const cold = limit(c.temp_cold, us ? 64.5 : 18);
      const warm = limit(c.temp_warm, us ? 70.5 : 21.5);
      const tone = t < cold ? 0 : t < warm ? 1 : 2;
      el.temp.style.color = on ? '' : (ink ? ['#1f6f9e', '#2e7d43', '#a85a00'] : ['#82b8ea', '#8ad39a', '#f2c76e'])[tone];
      el.temp.textContent = `${this._num(t, 1)}°`;
      say.push(`${this._num(t, 1)} ${unit}`.trim());
    }
    const h = read(f.humidity);
    el.hum.hidden = h == null;
    if (h != null) {
      const tone = h < limit(c.hum_dry, 40) ? 0 : h < limit(c.hum_humid, 65) ? 1 : 2;
      const color = (ink ? ['#a85a00', '#2e7d43', '#1f6f9e'] : ['#f2c76e', '#8ad39a', '#82b8ea'])[tone];
      el.humFill.setAttribute('y', (20 - 0.17 * Math.min(100, Math.max(0, h))).toFixed(1));
      el.humFill.setAttribute('fill', color);
      el.humLine.setAttribute('stroke', color);
      el.humText.textContent = `${Math.round(h)} %`;
      say.push(`${Math.round(h)} %`);
    }
  }

  _num(v, digits) {
    const format = { comma_decimal: 'en-US', decimal_comma: 'de', space_comma: 'fr', quote_decimal: 'de-CH' }[this._hass.locale && this._hass.locale.number_format] || this._lang;
    try { return v.toLocaleString(format, { minimumFractionDigits: digits, maximumFractionDigits: digits }); } catch (_) { return v.toFixed(digits); }
  }

  /* Which app or source is running? Returns [label, icon] or null. */
  _what(s) {
    const a = s.attributes;
    const text = [a.app_name, a.app_id, a.source].filter(Boolean).join(' ');
    const hit = APPS.find(([re]) => re.test(text));
    // Live TV: the name of the channel says more than "Live TV".
    const channel = a.media_channel || (a.media_content_type === 'channel' && a.media_title);
    if (channel && (!hit || hit[1] === '@live_tv')) return [String(channel), 'mdi:television-classic'];
    if (hit) return [hit[1][0] === '@' ? this._t(hit[1].slice(1)) : hit[1], hit[2]];
    if (a.device_class !== 'tv') return [this._t('music'), 'mdi:music'];
    return a.source && !IDLE_APP.test(text) ? [a.source, 'mdi:television'] : null;
  }

  _drawMedia(f, say) {
    const { _el: el } = this;
    const players = this._states(f.media);
    const tv = (s) => s.attributes.device_class === 'tv';
    const tvOn = players.some((s) => tv(s) && !['off', 'standby', 'idle', ...GONE].includes(s.state));
    const first = (test) => { for (const s of players) if (test(s)) { const w = this._what(s); if (w) return w; } return null; };
    // Many TVs only report "on" for live TV or a console, without a play state. That counts as running.
    const running = first((s) => s.state === 'playing') || first((s) => tv(s) && s.state === 'on');
    // Speakers often stay "paused" for hours, so that only counts while a TV in the room is on.
    const media = running
      || first((s) => tv(s) && ['paused', 'buffering'].includes(s.state))
      || (tvOn && (first((s) => s.state === 'paused') || [this._t('tv_on'), 'mdi:television']))
      || null;
    el.media.hidden = !media;
    if (!media) return;
    el.mediaText.textContent = media[0];
    el.mediaIcon.setAttribute('icon', media[1]);
    el.eq.hidden = !running;
    say.push(media[0]);
  }

  _drawBar() {
    const { _el: el } = this;
    if (this._drag || (this._hold > Date.now() && Math.abs(this._real - this._pct) > 1)) {
      // keep the swiped value
    } else {
      this._hold = 0;
      this._pct = this._real;
    }
    el.bar.hidden = !this._drag && this._pct === 0;
    el.fill.style.width = `${this._pct}%`;
    el.pct.hidden = !this._drag;
    el.pct.textContent = `${this._pct} %`;
    this._card.classList.toggle('drag', !!this._drag);
  }

  /* ---------- Touch, mouse and keyboard ---------- */
  _swipeable() { return this._c.swipe !== false && this._states(this._found.light).some(canDim); }

  _listen() {
    const card = this._card;
    const { cov, open } = this._el;
    const iconOf = (e) => [cov, open].find((i) => i.classList.contains('tap') && e.composedPath().includes(i));
    const release = () => { clearTimeout(this._holdTimer); card.classList.remove('press'); cov.classList.remove('hit'); open.classList.remove('hit'); };
    card.addEventListener('contextmenu', (e) => e.preventDefault());
    card.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      this._down = { id: e.pointerId, x: e.clientX, y: e.clientY, w: Math.max(80, card.offsetWidth - 28), base: this._pct, held: false, moved: false };
      const icon = iconOf(e);
      if (icon) icon.classList.add('hit'); else card.classList.add('press');
      clearTimeout(this._holdTimer);
      this._holdTimer = setTimeout(() => { if (this._down) { this._down.held = true; this._haptic('medium'); } }, 500);
    });
    card.addEventListener('pointermove', (e) => {
      const d = this._down;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (this._drag) {
        this._pct = Math.round(Math.min(100, Math.max(d.base ? 1 : 0, d.base + (dx / d.w) * 100)));
        this._drawBar();
        return;
      }
      if (Math.hypot(dx, dy) < 10) return;
      if (!d.moved) { d.moved = true; release(); }
      if (d.held || d.stop) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.2 || !this._swipeable()) { d.stop = true; return; }
      this._drag = true;
      d.x = e.clientX;
      try { card.setPointerCapture(d.id); } catch (_) { /* pointer already gone */ }
      this._drawBar();
    });
    card.addEventListener('pointerup', (e) => {
      const d = this._down;
      if (!d || d.id !== e.pointerId) return;
      release();
      this._down = null;
      this._skip = this._drag || d.moved || d.held ? Date.now() + 400 : 0;
      if (this._drag) this._endDrag(d, true);
      else if (d.held && !d.moved) this._act('hold');
    });
    card.addEventListener('pointercancel', (e) => {
      const d = this._down;
      if (!d || d.id !== e.pointerId) return;
      release();
      this._down = null;
      if (this._drag) this._endDrag(d, false);
    });
    // Taps wait for the click, so a dialog that opens is not hit by it.
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this._skip > Date.now()) { this._skip = 0; return; }
      const icon = iconOf(e);
      if (icon) this._iconTap(icon === cov ? 'covers' : 'openings'); else this._tap();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { 
        e.preventDefault();
        const icon = iconOf(e);
        if (e.repeat) return;
        if (icon) this._iconTap(icon === cov ? 'covers' : 'openings'); else this._act('tap');
      }
      const step = { ArrowLeft: -5, ArrowRight: 5 }[e.key];
      if (step && this._swipeable()) {
        e.preventDefault();
        this._dim(Math.min(100, Math.max(1, this._pct + step)));
      }
    });
  }

  _endDrag(d, ok) {
    this._drag = false;
    if (ok && this._pct > 0 && this._pct !== d.base) this._dim(this._pct);
    else { this._pct = d.base; this._drawBar(); }
  }

  _dim(pct) {
    const lights = this._states(this._found.light).filter(canDim);
    const lit = lights.filter((s) => s.state === 'on');
    this._pct = pct;
    this._hold = Date.now() + 3000;
    this._hass.callService('light', 'turn_on', { entity_id: (lit.length ? lit : lights).map((s) => s.entity_id), brightness_pct: pct });
    this._drawBar();
    clearTimeout(this._backTimer);
    this._backTimer = setTimeout(() => this._drawBar(), 3100);
  }

  _tap() {
    const double = this._c.double_tap_action;
    if (!double || double.action === 'none') { this._act('tap'); return; }
    if (this._tapTimer) {
      clearTimeout(this._tapTimer);
      this._tapTimer = null;
      this._act('double_tap');
    } else this._tapTimer = setTimeout(() => { this._tapTimer = null; this._act('tap'); }, 250);
  }

  // "popup" is the built-in view. With "none" the icon is just a part of the card.
  _iconAction(kind) {
    const action = this._c[`${kind}_tap_action`];
    return action && action.action && action.action !== 'default' ? action : { action: 'popup' };
  }

  _iconTap(kind) {
    const action = this._iconAction(kind);
    const states = this._states(this._found[kind]);
    if (action.action === 'popup') {
      this._haptic('light');
      if (!this._popup) this._popup = new Popup(this, kind);
      return;
    }
    this._haptic('light');
    if (action.action === 'toggle' && kind === 'covers') {
      this._hass.callService('cover', 'toggle', { entity_id: this._found.covers });
      return;
    }
    const first = states.find((s) => (kind === 'covers' ? alive(s) : s.state === 'on')) || states[0];
    fire(this, 'hass-action', { config: { entity: first && first.entity_id, tap_action: action }, action: 'tap' });
  }

  _act(kind) {
    const { _found: f, _c: c } = this;
    const entity = [...f.light, ...f.openings, ...f.covers, ...f.media, f.temperature, f.humidity].find(Boolean);
    const action = c[`${kind}_action`] || { action: kind === 'tap' && f.light.length ? 'toggle' : kind === 'double_tap' ? 'none' : 'more-info' };
    if (action.action === 'none') return;
    this._haptic('light');
    if (action.action === 'toggle' && f.light.length) {
      const any = this._states(f.light).some((s) => s.state === 'on');
      this._hass.callService('light', any ? 'turn_off' : 'turn_on', { entity_id: f.light });
      return;
    }
    // Home Assistant runs all other actions itself, including confirmations.
    fire(this, 'hass-action', { config: { entity, [`${kind}_action`]: action }, action: kind });
  }

  _haptic(type) { const e = new Event('haptic'); e.detail = type; window.dispatchEvent(e); }
}

if (!customElements.get('glass-room-card')) {
  customElements.define('glass-room-card', GlassRoomCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: 'glass-room-card', name: 'Glass Room Card', preview: true,
    description: 'One tile per room: light, climate, covers, open windows and running media. Swipe to dim.',
    documentationURL: 'https://github.com/Minski87/glass-room-card',
  });
  console.info(`%c GLASS-ROOM-CARD %c ${VERSION} `, 'background:#5b3fa8;color:#fff', 'background:#333;color:#fff');
}
