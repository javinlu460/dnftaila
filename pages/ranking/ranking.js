// ranking.js
Page({
  data: {
    activeTab: 0,
    tabs: [
      { id: 1, name: '总榜' },
      { id: 2, name: '周榜' },
      { id: 3, name: '月榜' }
    ],
    rankingList: [
      {
        id: 1,
        rank: 1,
        avatar: 'https://via.placeholder.com/100/FFD700/ffffff?text=1',
        name: '传奇勇士',
        desc: '战无不胜',
        score: 99999
      },
      {
        id: 2,
        rank: 2,
        avatar: 'https://via.placeholder.com/100/C0C0C0/ffffff?text=2',
        name: '荣耀骑士',
        desc: '勇往直前',
        score: 88888
      },
      {
        id: 3,
        rank: 3,
        avatar: 'https://via.placeholder.com/100/CD7F32/ffffff?text=3',
        name: '精英战士',
        desc: '所向披靡',
        score: 77777
      },
      {
        id: 4,
        rank: 4,
        avatar: 'https://via.placeholder.com/100/1296db/ffffff?text=4',
        name: '冒险家',
        desc: '探索未知',
        score: 66666
      },
      {
        id: 5,
        rank: 5,
        avatar: 'https://via.placeholder.com/100/ff6b6b/ffffff?text=5',
        name: '守护者',
        desc: '坚守阵地',
        score: 55555
      },
      {
        id: 6,
        rank: 6,
        avatar: 'https://via.placeholder.com/100/4ecdc4/ffffff?text=6',
        name: '挑战者',
        desc: '永不放弃',
        score: 44444
      },
      {
        id: 7,
        rank: 7,
        avatar: 'https://via.placeholder.com/100/95e1d3/ffffff?text=7',
        name: '追梦人',
        desc: '勇攀高峰',
        score: 33333
      },
      {
        id: 8,
        rank: 8,
        avatar: 'https://via.placeholder.com/100/f38181/ffffff?text=8',
        name: '新星',
        desc: '冉冉升起',
        score: 22222
      }
    ],
    myRank: 42,
    myScore: 8888
  },

  onLoad() {
    console.log('榜单页面加载完成')
  },

  onTabChange(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      activeTab: index
    })
    wx.showToast({
      title: `切换到${this.data.tabs[index].name}`,
      icon: 'none'
    })
  },

  onPullDownRefresh() {
    // 模拟刷新数据
    setTimeout(() => {
      wx.stopPullDownRefresh()
      wx.showToast({
        title: '刷新成功',
        icon: 'success'
      })
    }, 1000)
  }
})
