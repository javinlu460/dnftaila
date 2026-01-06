// mine.js
Page({
  data: {
    userInfo: {
      avatar: 'https://via.placeholder.com/150/1296db/ffffff?text=User',
      name: '勇士玩家',
      id: '10086',
      level: 25
    },
    stats: [
      { id: 1, value: '128', label: '游戏时长' },
      { id: 2, value: '56', label: '成就数' },
      { id: 3, value: '1.2k', label: '积分' },
      { id: 4, value: '89', label: '好友数' }
    ],
    serviceMenu: [
      { id: 1, icon: '📦', name: '我的背包' },
      { id: 2, icon: '🎖️', name: '我的成就' },
      { id: 3, icon: '💰', name: '我的钱包' },
      { id: 4, icon: '📝', name: '我的订单' },
      { id: 5, icon: '⭐', name: '我的收藏' },
      { id: 6, icon: '📊', name: '数据统计' }
    ],
    settingMenu: [
      { id: 7, icon: '⚙️', name: '账号设置' },
      { id: 8, icon: '🔔', name: '消息通知' },
      { id: 9, icon: '🔒', name: '隐私设置' },
      { id: 10, icon: '❓', name: '帮助与反馈' },
      { id: 11, icon: 'ℹ️', name: '关于我们' }
    ]
  },

  onLoad() {
    console.log('我的页面加载完成')
    this.loadUserInfo()
  },

  loadUserInfo() {
    // 模拟加载用户信息
    // 实际开发中这里应该从服务器获取用户信息
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.setData({
        userInfo: userInfo
      })
    }
  },

  onMenuTap(e) {
    const id = e.currentTarget.dataset.id
    const allMenus = [...this.data.serviceMenu, ...this.data.settingMenu]
    const menu = allMenus.find(item => item.id === id)
    
    wx.showToast({
      title: `${menu.name}功能开发中`,
      icon: 'none'
    })
  },

  onLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗?',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          })
          // 清除用户信息
          wx.removeStorageSync('userInfo')
        }
      }
    })
  },

  onShareAppMessage() {
    return {
      title: '勇士泰拉 - 一起来冒险吧!',
      path: '/pages/index/index'
    }
  }
})
