---
title: 用 Hugo + GitHub Pages 搭一个免费博客
date: 2026-12-23T12:00:00+08:00
draft: false
tags:
  - Hugo
  - GitHub Pages
  - 教程
categories:
  - 技术
collections:
  - 博客搭建
featured_image_preview: /images/uploads/bird.jpg
description: 把这次搭博客的过程整理成一篇小教程：Hugo 生成静态站，GitHub Pages 免费托管，Actions 自动部署。
---

这次搭博客，用的组合是 **Hugo + GitHub Pages**。全程免费，不用买服务器，也不用维护数据库。把过程记下来，方便以后自己查，也给想搭博客的人一个参考。

<!--more-->

## 为什么选这个组合

- **Hugo** 是静态站点生成器，文章用 Markdown 写，构建速度极快，生成的就是一堆 HTML 文件。
- **GitHub Pages** 免费托管静态站，自带 HTTPS，域名就是 `用户名.github.io`。
- **GitHub Actions** 负责自动构建：每次把文章推送到仓库，它就自动重新生成并发布网站。

## 大致步骤

1. 本地安装 Hugo，初始化站点，选一个主题（我最后用的是 FixIt）。
2. 在 GitHub 上建一个名为 `用户名.github.io` 的仓库，把站点源码推上去。
3. 在仓库的 Settings → Pages 里，把发布来源选为 GitHub Actions。
4. 加一个 Actions 工作流文件，内容就是：安装 Hugo、构建、上传、部署。
5. 之后每次写完文章，`git push` 一下，网站就自动更新了。

## 几个小提醒

- 免费版 GitHub Pages 要求仓库是公开的，所以别把私密草稿和密钥提交进去。
- 主题如果通过 Hugo Modules 引入，构建环境需要有 Go；FixIt 这类主题还需要 Dart Sass，记得在工作流里装上。
- 换主题之前先备份旧配置，万一不喜欢还能切回来。

整个流程跑通之后，写博客就只剩下写字本身了。这大概就是静态博客最舒服的地方。
