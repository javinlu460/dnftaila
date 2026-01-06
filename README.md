# 勇士泰拉微信小程序

这是一个基于微信小程序开发的勇士泰拉项目,包含首页、榜单和我的三个主要Tab页面。

## 项目结构

```
dnftaila-miniprogram/
├── pages/                  # 页面目录
│   ├── index/             # 首页
│   │   ├── index.js
│   │   ├── index.json
│   │   ├── index.wxml
│   │   └── index.wxss
│   ├── ranking/           # 榜单页
│   │   ├── ranking.js
│   │   ├── ranking.json
│   │   ├── ranking.wxml
│   │   └── ranking.wxss
│   └── mine/              # 我的页面
│       ├── mine.js
│       ├── mine.json
│       ├── mine.wxml
│       └── mine.wxss
├── images/                # 图片资源目录
├── utils/                 # 工具函数目录
├── app.js                 # 小程序主入口
├── app.json               # 小程序配置文件
├── app.wxss               # 全局样式文件
├── sitemap.json           # 站点地图配置
└── README.md              # 项目说明文档
```

## 功能特性

### 首页
- 轮播图展示
- 功能入口网格布局
- 推荐内容列表
- 精美的渐变色设计

### 榜单页
- 多榜单切换(总榜/周榜/月榜)
- 排行榜列表展示
- 前三名特殊标识
- 我的排名固定底部显示
- 支持下拉刷新

### 我的页面
- 用户信息展示
- 数据统计面板
- 功能菜单分组
- 设置选项
- 退出登录功能

## 开发说明

### 环境要求
- 微信开发者工具
- 微信小程序账号

### 使用方法
1. 下载并安装微信开发者工具
2. 在微信开发者工具中导入本项目
3. 填入你的小程序AppID
4. 点击编译运行

### 注意事项
- 项目中的图片使用了占位图,实际使用时需要替换为真实图片
- TabBar图标需要自行准备并放入images目录
- 部分功能为演示功能,实际使用需要对接后端API

## TabBar图标说明

项目需要以下图标文件(需自行准备):
- images/home.png (首页默认图标)
- images/home-active.png (首页选中图标)
- images/ranking.png (榜单默认图标)
- images/ranking-active.png (榜单选中图标)
- images/mine.png (我的默认图标)
- images/mine-active.png (我的选中图标)

图标尺寸建议: 81px * 81px

## 技术栈
- 微信小程序原生开发
- WXML + WXSS + JavaScript
- 响应式布局设计

## 版本信息
- 版本: 1.0.0
- 创建日期: 2026-01-06

## 许可证
MIT License
