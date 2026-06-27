# Blog Personal Profile — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a sidebar profile card and an About page displaying Yuanmou Ju's personal info on a Hexo + landscape theme blog.

**Architecture:** Hexo site with landscape theme. The theme is copied from `node_modules` to `themes/landscape/` for safe customization. A new EJS widget partial (`profile.ejs`) is added to the theme and registered in the widgets list. An About page is created as a standard Hexo page with inline HTML. The site `_config.yml` is updated with correct metadata.

**Tech Stack:** Hexo 8.x, EJS templates, landscape theme

---

### Task 1: Update Site Configuration

**Files:**
- Modify: `_config.yml`

- [ ] **Step 1: Update site metadata in `_config.yml`**

Replace the Site section (lines 5-11) with:

```yaml
# Site
title: Yuanmou Ju's Blog
subtitle: Software Engineering @ NJU
description: Personal blog of Yuanmou Ju — thoughts on software engineering and beyond.
keywords:
author: Yuanmou Ju
language: en
timezone: ''
```

Replace the URL section (line 16) with:

```yaml
url: https://hstkkkk.github.io
```

- [ ] **Step 2: Verify config parses correctly**

Run: `npx hexo config`
Expected: Output shows `title: Yuanmou Ju's Blog`, `author: Yuanmou Ju`, `language: en`, `url: https://hstkkkk.github.io`

- [ ] **Step 3: Commit**

```bash
git add _config.yml
git commit -m "feat: update site config with personal metadata

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 2: Copy Landscape Theme Locally

**Files:**
- Create: `themes/landscape/` (entire directory, copied from `node_modules/hexo-theme-landscape/`)

- [ ] **Step 1: Copy theme from node_modules to themes/landscape**

Run: `cp -r node_modules/hexo-theme-landscape themes/landscape`

- [ ] **Step 2: Verify the copy**

Run: `ls themes/landscape/_config.yml themes/landscape/layout/ themes/landscape/source/`
Expected: All three paths exist.

- [ ] **Step 3: Commit**

```bash
git add themes/landscape/
git commit -m "feat: copy landscape theme locally for customization

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 3: Update Theme Configuration

**Files:**
- Modify: `themes/landscape/_config.yml`

- [ ] **Step 1: Add About page to navigation menu**

Replace the `menu` section (lines 6-7):

```yaml
menu:
  Home: /
  About: /about
  Archives: /archives
```

- [ ] **Step 2: Add profile widget to widgets list**

Replace the `widgets` section (lines 46-51):

```yaml
widgets:
- profile
- category
- tag
- tagcloud
- archive
- recent_posts
```

- [ ] **Step 3: Add profile configuration section**

Replace the `links` section (lines 17-19) — adding GitHub link and a new profile block after it:

```yaml
links:
  github: https://github.com/hstkkkk

# Profile widget settings
profile:
  avatar: /images/avatar.png
  name: Yuanmou Ju
  school: Software Institute, NJU
  major: B.Sc. Software Engineering
  year: Junior
  github: https://github.com/hstkkkk
  email: 2460636513@qq.com
```

- [ ] **Step 4: Verify config parses correctly**

Run: `npx hexo config`
Expected: Output includes the `profile` section with the values above.

- [ ] **Step 5: Commit**

```bash
git add themes/landscape/_config.yml
git commit -m "feat: configure theme nav, widgets, and profile settings

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 4: Create Profile Sidebar Widget

**Files:**
- Create: `themes/landscape/layout/_widget/profile.ejs`

- [ ] **Step 1: Write the profile widget EJS template**

Create `themes/landscape/layout/_widget/profile.ejs`:

```ejs
<% if (theme.profile) { %>
  <div class="widget-wrap profile-widget">
    <div class="widget profile-card">
      <div class="profile-avatar">
        <img src="<%- url_for(theme.profile.avatar) %>" alt="<%= theme.profile.name %>" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
        <div class="profile-avatar-placeholder" style="display:none;">
          <span><%= theme.profile.name.charAt(0) %></span>
        </div>
      </div>
      <div class="profile-name"><%= theme.profile.name %></div>
      <div class="profile-school"><%= theme.profile.school %></div>
      <div class="profile-major"><%= theme.profile.major %></div>
      <div class="profile-year-badge"><%= theme.profile.year %></div>
      <div class="profile-links">
        <% if (theme.profile.github) { %>
          <a class="profile-link" href="<%= theme.profile.github %>" target="_blank" rel="noopener">
            <span class="fa fa-github"></span> GitHub
          </a>
        <% } %>
        <% if (theme.profile.email) { %>
          <a class="profile-link" href="mailto:<%= theme.profile.email %>">
            <span class="fa fa-envelope"></span> Email
          </a>
        <% } %>
      </div>
    </div>
  </div>
<% } %>
```

- [ ] **Step 2: Add profile widget CSS**

Append to `themes/landscape/source/css/_partial/sidebar.styl`:

```stylus
.profile-widget
  .profile-card
    text-align: center
    padding: 20px 16px

  .profile-avatar
    width: 80px
    height: 80px
    border-radius: 50%
    overflow: hidden
    margin: 0 auto 12px
    img
      width: 100%
      height: 100%
      object-fit: cover
    .profile-avatar-placeholder
      width: 100%
      height: 100%
      background: #e8f0fe
      display: flex
      align-items: center
      justify-content: center
      span
        font-size: 32px
        font-weight: bold
        color: #5a8de0

  .profile-name
    font-size: 16px
    font-weight: bold
    color: #333

  .profile-school
    font-size: 13px
    color: #666
    margin-top: 4px

  .profile-major
    font-size: 12px
    color: #999
    margin-top: 2px

  .profile-year-badge
    display: inline-block
    background: #f5f5f5
    padding: 4px 12px
    border-radius: 12px
    font-size: 11px
    color: #888
    margin-top: 8px

  .profile-links
    display: flex
    justify-content: center
    gap: 8px
    margin-top: 12px

  .profile-link
    display: inline-flex
    align-items: center
    gap: 4px
    background: #f0f0f0
    padding: 4px 12px
    border-radius: 12px
    font-size: 11px
    color: #555
    text-decoration: none
    &:hover
      background: #e0e0e0
      color: #333
```

- [ ] **Step 3: Generate the site to verify widget renders**

Run: `npx hexo generate`
Expected: No errors. The `public/` directory is created.

- [ ] **Step 4: Commit**

```bash
git add themes/landscape/layout/_widget/profile.ejs themes/landscape/source/css/_partial/sidebar.styl
git commit -m "feat: add profile sidebar widget with avatar and links

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 5: Create About Page

**Files:**
- Create: `source/about/index.md`

- [ ] **Step 1: Write the About page**

Create `source/about/index.md`:

```markdown
---
title: About
date: 2026-06-27 00:00:00
---

<div class="about-page">
  <div class="about-avatar">
    <img src="/images/avatar.jpg" alt="Yuanmou Ju" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
    <div class="about-avatar-placeholder" style="display:none;">
      <span>Y</span>
    </div>
  </div>
  <h2>Yuanmou Ju</h2>
  <p class="about-school">Software Institute, Nanjing University</p>
  <p class="about-major">B.Sc. Software Engineering · Junior Year</p>

  <div class="about-links">
    <a href="https://github.com/hstkkkk" target="_blank" rel="noopener" class="about-link">
      <span class="fa fa-github"></span> GitHub
    </a>
    <a href="mailto:2460636513@qq.com" class="about-link">
      <span class="fa fa-envelope"></span> Email
    </a>
  </div>
</div>

<style>
.about-page {
  text-align: center;
  padding: 40px 20px;
}
.about-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 24px;
}
.about-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.about-avatar-placeholder {
  width: 100%;
  height: 100%;
  background: #e8f0fe;
  display: flex;
  align-items: center;
  justify-content: center;
}
.about-avatar-placeholder span {
  font-size: 48px;
  font-weight: bold;
  color: #5a8de0;
}
.about-page h2 {
  margin: 0 0 8px;
  font-size: 28px;
  color: #333;
}
.about-school {
  color: #666;
  font-size: 16px;
  margin: 4px 0;
}
.about-major {
  color: #999;
  font-size: 14px;
  margin: 4px 0;
}
.about-links {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}
.about-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f5f5f5;
  padding: 10px 24px;
  border-radius: 24px;
  font-size: 14px;
  color: #555;
  text-decoration: none;
}
.about-link:hover {
  background: #e8e8e8;
  color: #333;
}
</style>
```

- [ ] **Step 2: Verify About page generates**

Run: `npx hexo generate`
Expected: No errors. Check that `public/about/index.html` exists.

- [ ] **Step 3: Commit**

```bash
git add source/about/index.md
git commit -m "feat: add About page with profile and contact links

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 6: Add Avatar Placeholder

**Files:**
- Create: `source/images/avatar.jpg`

- [ ] **Step 1: Generate a simple placeholder avatar**

The profile widget and About page both include a fallback (letter initial shown when image fails to load). Create a minimal placeholder so the `<img>` tag resolves:

Run: `npx hexo generate` will copy images from `source/images/` — but first create a minimal placeholder file:

```bash
# Create a 1-pixel transparent PNG as placeholder
# (Use a hex-encoded minimal valid PNG)
printf '\x89PNG\x0D\x0A\x1A\x0A\x00\x00\x00\x0D\x49\x48\x44\x52\x00\x00\x00\x01\x00\x00\x00\x01\x08\x02\x00\x00\x00\x90\x77\x53\xDE\x00\x00\x00\x0C\x49\x44\x41\x54\x08\xD7\x63\x60\x60\x60\x00\x00\x00\x04\x00\x01\x27\x34\x27\x00\x00\x00\x00\x49\x45\x4E\x44\xAE\x42\x60\x82' > source/images/avatar.png
```

> **Note for user:** Replace `source/images/avatar.jpg` (or `.png`) with your real photo later. The CSS fallback (initial letter "Y" on a blue circle) will display until then.

- [ ] **Step 2: Update avatar path in theme config**

Edit `themes/landscape/_config.yml` — change the avatar path:

```yaml
profile:
  avatar: /images/avatar.png
  ...
```

And update `source/about/index.md` — change the img src:

```html
<img src="/images/avatar.png" alt="Yuanmou Ju" ...>
```

- [ ] **Step 3: Test the full site locally**

Run: `npx hexo server`
Then open `http://localhost:4000` in your browser and verify:
- Sidebar shows profile card with name, school, major, year badge, GitHub and Email links
- Navigation bar has Home | About | Archives
- Clicking "About" goes to `/about` page with centered profile
- Avatar placeholder (letter "Y" in blue circle) displays correctly

- [ ] **Step 4: Commit**

```bash
git add source/images/avatar.png themes/landscape/_config.yml source/about/index.md
git commit -m "feat: add avatar placeholder and finalize profile config

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

### Task 7: Final Verification & Clean Build

- [ ] **Step 1: Clean and rebuild**

```bash
npx hexo clean
npx hexo generate
```

Expected: Clean build with no errors.

- [ ] **Step 2: Verify output files**

```bash
ls public/index.html public/about/index.html
```

Expected: Both files exist.

- [ ] **Step 3: Check sidebar profile renders in generated HTML**

```bash
grep -c "Yuanmou Ju" public/index.html
```

Expected: Greater than 0 (profile appears on homepage sidebar).

- [ ] **Step 4: Commit any remaining changes**

```bash
git status
git add -A
git commit -m "chore: final verification and clean build

Co-Authored-By: Claude <noreply@anthropic.com>"
```
