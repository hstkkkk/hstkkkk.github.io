# Blog Personal Profile — Design Spec

**Date:** 2026-06-27
**Status:** Approved

## Overview

Add personal information display to a Hexo blog using the landscape theme, deployed on GitHub Pages. The profile appears in two places: a sidebar profile card and a standalone About page.

## Content

| Field | Value |
|-------|-------|
| Name | Yuanmou Ju |
| School | Software Institute, Nanjing University |
| Major | B.Sc. Software Engineering |
| Year | Junior (3rd year undergraduate) |
| Links | GitHub, Email |
| Photo | Avatar image (placeholder initially, real photo later) |
| Language | English |

## Design

### Sidebar Profile Card

- **Style:** Full vertical card (option A from design review)
- **Placement:** Top of sidebar, above all other widgets (category, tag, tagcloud, archive, recent_posts)
- **Layout:** Centered, with circular avatar (80×80px), name, school, major, year badge, and GitHub + Email link buttons
- **Content:**
  ```
  [Avatar]
  Yuanmou Ju
  Software Institute, NJU
  B.Sc. Software Engineering
  [Junior · Class of 2027]
  [GitHub] [Email]
  ```

### About Page (`/about`)

- **Layout:** Centered, larger and more spacious version of the sidebar card
- **Avatar:** 100×100px circular
- **Content:** Same fields as sidebar card but with full school name (Nanjing University)
- **Navigation:** Accessible via "About" link in the header navigation bar

### Navigation Menu

- Home → `/`
- Archives → `/archives`
- About → `/about`

## Implementation Steps

1. **Update `_config.yml`**
   - `title`: Yuanmou Ju's Blog
   - `subtitle`: Software Engineering @ NJU
   - `author`: Yuanmou Ju
   - `language`: en
   - `url`: https://hstkkkk.github.io (to be confirmed)

2. **Copy landscape theme to local `themes/landscape/`**
   - Copy from `node_modules/hexo-theme-landscape/` to `themes/landscape/`
   - This allows safe customization without touching node_modules

3. **Create profile widget** — `themes/landscape/layout/_widget/profile.ejs`
   - HTML + inline CSS for the profile card
   - Renders avatar, name, school, major, year, GitHub/Email links
   - Configurable via theme `_config.yml` (profile section for links)

4. **Update theme `_config.yml`** (`themes/landscape/_config.yml`)
   - Add `profile` to the top of the `widgets` list
   - Add profile configuration section: avatar path, name, school, major, year, github, email
   - Add "About" to navigation menu

5. **Create About page** — `source/about/index.md`
   - Use Markdown with embedded HTML for centered profile layout
   - Larger avatar, full school name, same link buttons

6. **Add avatar placeholder**
   - Create `source/images/avatar.jpg` (placeholder, user replaces with real photo)

## Files Changed

| File | Action | Description |
|------|--------|-------------|
| `_config.yml` | Edit | Site metadata (title, author, language, url) |
| `themes/landscape/` (dir) | Copy | Copy theme from node_modules for customization |
| `themes/landscape/layout/_widget/profile.ejs` | Create | New sidebar widget for profile card |
| `themes/landscape/_config.yml` | Edit | Add profile widget config, navigation |
| `source/about/index.md` | Create | About page content |
| `source/images/avatar.jpg` | Create | Placeholder avatar image |

## Constraints

- Minimal changes to the landscape theme — only add, don't modify existing widgets
- All display text in English
- GitHub/Email links should be configurable (not hardcoded)
- Avatar path should be configurable, with a fallback placeholder
