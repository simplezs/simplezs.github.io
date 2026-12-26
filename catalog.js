/* 作品清单：新增应用时只需在 CATALOG 数组中追加一项 */
window.CATALOG = [
  {
    id: 'Radio',
    name: '全球网络电台',
    icon: '📻',
    category: '工具',
    desc: '搜索全球 235 个国家的电台，支持收藏、在线播放、录音与回放。',
    tags: ['Radio Browser', 'HLS', '录音', '收藏'],
    repo: 'Radio',
    status: 'online',
    updated: '2026-12-26',
    featured: true,
  },
  {
    id: 'Gomoku',
    name: '五子棋',
    icon: '⚫',
    category: '游戏',
    desc: '15×15 标准盘，人机 4 档 AI、连珠禁手、双人、计时、悔棋、提示、复盘与棋谱。',
    tags: ['人机 AI', '连珠禁手', '复盘', '棋谱'],
    repo: 'Gomoku',
    status: 'online',
    updated: '2026-12-26',
  },
  {
    id: 'ChineseChess',
    name: '中国象棋',
    icon: '♟️',
    category: '游戏',
    desc: '9×10 标准棋盘，完整走法规则、4 档人机 AI、开局库、中文纵线记谱、复盘与棋谱。',
    tags: ['人机 AI', '中文记谱', '开局库', '复盘'],
    repo: 'ChineseChess',
    status: 'online',
    updated: '2026-12-26',
  },
  // 后续作品按同样格式追加：
];
