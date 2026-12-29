# stremio-enhanced-config
My themes and plugins for stremio enhanced

# About
The lack of good anime streaming services in the west forces me to subscribe to japanese services;

The hostility of japanese streaming services to VPN connections forces me to resort to Stremio;

The bloated Stremio GUI forces me to use REVENGE977's client;

These are my custom config files for the unbloated client experience:
- `themes/amoledmod.theme.css` is a copy of REVENGE977's amoled theme, but keeping only the Library and Settings icons visible on the sidebar... and getting rid of the profile picture on the top bar;
- `plugins/libonstart.plugin.js` redirects the initial route ('#/', which leads to the Board) to the Library.

# Setup
- Move `amoledmod.theme.css` to `stremio-enhanced/themes/`;
- Move `libonstart.plugin.js` to `stremio-enhanced/plugins/`;
- Change the GUI language to 日本語, on the application, at `Settings/Interface`;
- Apply the theme and the plugin, on the application, under `Settings/Stremio Enhanced`.
