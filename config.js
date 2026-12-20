/**
 * 导航配置：新增按钮 = 在 items 里加一行
 * 字段说明：
 *   label    必填，按钮文字
 *   url      必填，跳转地址（相对/绝对均可）
 *   desc     选填，副标题说明
 *   icon     选填，emoji 或文字
 *   blank    选填，true = 新标签页打开
 *   disabled 选填，true = 置灰不可点
 *   tag      选填，右上角小标签
 */
window.NAV_CONFIG = {
    title: '测试页面导航',
    subtitle: '点击按钮进入对应子页面',
    groups: [
        {
            name: '测试页面',
            items: [
                { label: '垃圾分类小游戏', url: 'assets/sorting_game', icon: '🗑️' },
            ],
        },
        {
            name: '待开发',
            items: [
                { label: '图表测试', url: 'pages/chart.html', desc: '尚未完成', icon: '📊', disabled: true, tag: 'TODO' },
            ],
        },
    ],
};
