---
title: About
date: 2026-06-27 00:00:00
---

<div class="about-page">
  <div class="about-avatar">
    <img src="/images/avatar.png" alt="Yuanmou Ju" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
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
