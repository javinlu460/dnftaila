// index.js
Page({
  data: {
    banners: [
      { id: 1, image: 'https://via.placeholder.com/750x400/1296db/ffffff?text=Banner+1' },
      { id: 2, image: 'https://via.placeholder.com/750x400/ff6b6b/ffffff?text=Banner+2' },
      { id: 3, image: 'https://via.placeholder.com/750x400/4ecdc4/ffffff?text=Banner+3' }
    ],
    features: [
      { id: 1, icon: '🎮', name: '游戏' },
      { id: 2, icon: '🏆', name: '竞技' },
      { id: 3, icon: '📚', name: '攻略' },
      { id: 4, icon: '🎁', name: '福利' },
      { id: 5, icon: '👥', name: '社区' },
      { id: 6, icon: '⚙️', name: '工具' },
      { id: 7, icon: '📰', name: '资讯' },
      { id: 8, icon: '🎯', name: '活动' }
    ],
    recommendList: [
      {
        id: 1,
        image: 'https://via.placeholder.com/200x150/1296db/ffffff?text=Item+1',
        title: '勇士泰拉新手攻略',
        desc: '从零开始的冒险之旅',
        views: '1.2k',
        likes: '256'
      },
      {
        id: 2,
        image: 'https://via.placeholder.com/200x150/ff6b6b/ffffff?text=Item+2',
        title: '顶级装备获取指南',
        desc: '快速提升战斗力的秘诀',
        views: '2.5k',
        likes: '512'
      },
      {
        id: 3,
        image: 'https://via.placeholder.com/200x150/4ecdc4/ffffff?text=Item+3',
        title: 'BOSS挑战技巧分享',
        desc: '高手进阶必看内容',
        views: '3.8k',
        likes: '768'
      }
    ]
  },

  onLoad() {
    console.log('首页加载完成')
  },

  onFeatureTap(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    })
  },

  onMoreTap() {
    wx.showToast({
      title: '更多内容即将上线',
      icon: 'none'
    })
  }
})
