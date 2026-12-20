export const name = '在浙学助手'
export const origin = 'https://pages.zaizhexue.top'
export const repository = 'https://github.com/Miaozeqiu/ZjoocEasyJS'
export const installer = repository + '/releases/latest/download/zaizhexue.user.js'
export const scriptCat = 'https://scriptcat.org/zh-CN/script-show-page/2522'
export const greasyFork = 'https://greasyfork.org/zh-CN/scripts/520141'
export const bank = 'https://tiku.zerrorai.com'

export const features = [
  { key: 'answers', title: '题边答案', description: '在题目旁查看参考答案，点击填空题的备选答案即可复制。' },
  { key: 'automatic', title: '自动答题', description: '在可作答的练习或作业页面查看答题进度，随时停止。可在设置中左右拖动数字，按秒调整答题间隔。' },
  { key: 'course', title: '课件自动播放', description: '按章节选择课件，也可以点击「仅选未完成」。播放时可以静音和调整倍速。' },
  { key: 'editor', title: '粘贴解锁与验证码识别', description: '把文字粘贴到下方输入框，同步到原编辑器。登录时可自动识别图片验证码。' },
] as const

export const questions = [
  {
    id: 'install', title: '如何安装在浙学助手？',
    answer: '在电脑浏览器中安装脚本猫，允许它运行用户脚本，再打开在浙学助手安装链接并确认安装。刷新已经打开的在浙学页面即可。',
    link: '/home/web-plugin', label: '查看图文安装步骤',
  },
  {
    id: 'panel', title: '安装后看不到助手面板怎么办？',
    answer: '先确认脚本猫和在浙学助手均已启用，再刷新在浙学页面。点击网页空白处，按 F9 切换显示。若面板移到了屏幕外，按 Shift+F9 展开并重置位置。',
  },
  {
    id: 'login', title: '已经登录在浙学，为什么还提示登录？',
    answer: '在浙学账号和助手账号需要分别登录。使用题边答案或自动答题前，请打开助手设置，按面板提示向「未耕之地」公众号发送面板中的验证码。课件自动播放不需要登录助手。',
  },
  {
    id: 'answers', title: '为什么有些页面没有自动答题按钮？',
    answer: '请进入可以填写答案的练习或作业页面。课程目录、视频页和只读的试卷回看页不会显示自动答题入口。在支持的题目页面可按 F2 切换答案显示。',
  },
  {
    id: 'loading', title: '自动答题提示「题目未加载完整」怎么办？',
    answer: '切题后，助手会等待选项或填空框加载。若等待 5 秒后仍未就绪，助手会停止并提示题号。请先检查该题，等控件显示完整后再点击「自动答题」。重新开始会从第一题检查，保留已选的选项和已填的内容。',
  },
  {
    id: 'playback', title: '怎样连续播放未完成的课件？视频卡住怎么办？',
    answer: '在课件页点击「自动播放」，选择「仅选未完成」，确认列表后点击「开始任务」。如果视频卡住，助手会尝试恢复播放。若仍然卡顿，可暂停任务，切换到标清后再继续。',
  },
  {
    id: 'watch-progress', title: '任务点都已完成，为什么还没满分？',
    answer: '视频播放结束后，如果观看时长仍显示为 0，任务点即使已完成，分数也可能未满。可以重新观看该视频，再打开进度详情确认观看时长是否更新。',
  },
  {
    id: 'ocs', title: '在浙学助手能用于其他平台吗？如何给 OCS 配置题库？',
    answer: '在浙学助手仅适用于在浙学。其他学习平台可使用 OCS 网课助手。登录 ZError 在线题库，在「OCS 配置」复制自己的配置，粘贴到 OCS 的题库配置中并保存。',
    link: bank, label: '打开 ZError 在线题库',
  },
]
