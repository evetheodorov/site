/**
 * 网站导航数据源配置文件
 *
 * 【如何新增或修改网站】
 * 在对应分类的 items 数组中添加或编辑对象即可：
 * {
 *   name: '网站名称',
 *   url: 'https://example.com',
 *   desc: '一句话简介（可选）',
 *   icon: '',      // 可选：留空自动获取站点 ico 缩略图，或填 Emoji / 图片路径
 *   tags: ['标签'] // 可选：用于展示与搜索
 * }
 *
 * 每个分类支持配置 collapseLimit（默认 8）：超过该数量时启用折叠，设为 0 则不折叠。
 */

window.SITE_CONFIG = {
  title: '蓝海导航',
  subtitle: '持续收录中，个人常用站点',
  createdAt: '2026-12-04T22:30:00+08:00',
  categories: [
    {
      id: 'ai',
      name: 'AI 与效率工具',
      icon: '✨',
      collapseLimit: 9,
      items: [
        {
          name: 'Google Translate',
          url: 'https://translate.google.com/',
          desc: 'Google 多语言在线文本与网页翻译工具',
          tags: ['翻译', '效率']
        },
        {
          name: 'ChatGPT',
          url: 'https://chatgpt.com',
          desc: 'OpenAI 对话式人工智能助手',
          tags: ['AI', '对话']
        },
        {
          name: 'Notion',
          url: 'https://www.notion.so',
          desc: '集笔记、文档与项目管理于一体的协作空间',
          tags: ['效率', '笔记']
        },
        {
          name: 'CloudConvert',
          url: 'https://cloudconvert.com/',
          desc: '强大的在线文件格式转换工具，支持字体、音视频与文档转换',
          tags: ['格式转换', '字体', '工具']
        },
        {
          name: 'Grok',
          url: 'https://grok.com/',
          desc: 'xAI 推出的实时联网对话式人工智能助手',
          tags: ['AI', 'xAI']
        },
        {
          name: '豆包',
          url: 'https://www.doubao.com/',
          desc: '字节跳动旗下的多功能 AI 对话与创作助手',
          tags: ['AI', '字节跳动']
        },
        {
          name: 'Gemini',
          url: 'https://gemini.google.com',
          desc: 'Google 多模态人工智能助手',
          tags: ['AI', 'Google']
        },
        {
          name: 'DeepSeek',
          url: 'https://chat.deepseek.com',
          desc: '深度求索大模型对话平台',
          tags: ['AI', '推理']
        },
        {
          name: 'Claude',
          url: 'https://claude.ai',
          desc: 'Anthropic 智能写作与编程助手',
          tags: ['AI', '编程']
        }
      ]
    },
    {
      id: 'dev',
      name: '开发与技术',
      icon: '💻',
      collapseLimit: 9,
      items: [
        {
          name: 'GitHub',
          url: 'https://github.com',
          desc: '全球最大的开源代码托管与协作平台',
          tags: ['代码', '开源']
        },
        {
          name: 'MDN Web Docs',
          url: 'https://developer.mozilla.org',
          desc: '权威的 Web 前端开发技术文档',
          tags: ['文档', '前端']
        },
        {
          name: 'Stack Overflow',
          url: 'https://stackoverflow.com',
          desc: '全球程序员技术问答社区',
          tags: ['问答', '论坛']
        },
        {
          name: 'Can I use',
          url: 'https://caniuse.com/',
          desc: '查询 CSS、JS 与 HTML 特性在各浏览器中的兼容性支持',
          tags: ['前端', '兼容性']
        },
        {
          name: 'NameSilo',
          url: 'https://www.namesilo.com/',
          desc: '高性价比域名注册、续费与免费隐私保护服务商',
          tags: ['域名', '建站']
        }
      ]
    },
    {
      id: 'assets',
      name: '素材',
      icon: '🎬',
      collapseLimit: 9,
      items: [
        {
          name: 'Pixabay',
          url: 'https://www.pixabay.com',
          desc: '免费高清图片、视频与音频素材平台',
          tags: ['图片', '视频', '音频']
        },
        {
          name: 'Pexels',
          url: 'https://www.pexels.com',
          desc: '免费高清图片与短视频素材平台',
          tags: ['图片', '视频']
        },
        {
          name: 'Google Fonts',
          url: 'https://fonts.google.com',
          desc: 'Google 出品的免费多语言 Web 与桌面字体库',
          tags: ['字体', '开源']
        },
        {
          name: 'Get Emoji',
          url: 'https://getemoji.com/',
          desc: '一键复制使用的在线 Emoji 表情大全',
          tags: ['Emoji', '表情']
        },
        {
          name: 'Iconfont',
          url: 'https://www.iconfont.cn',
          desc: '阿里妈妈旗下矢量图标与插画素材库',
          tags: ['图标', '矢量']
        },
        {
          name: '100font',
          url: 'https://www.100font.com/',
          desc: '免费商用字体收集与下载整理平台',
          tags: ['字体', '免费商用']
        },
        {
          name: '24bit',
          url: 'https://www.24bit.net/',
          desc: '高解析度无损音乐分享与下载平台',
          tags: ['音乐', '无损']
        },
        {
          name: 'Color Hunt',
          url: 'https://colorhunt.co/',
          desc: '免费配色方案精选与灵感参考平台',
          tags: ['配色', '灵感']
        },
        {
          name: 'WebGradients',
          url: 'https://webgradients.com/',
          desc: '渐变配色方案精选与 CSS 代码一键复制',
          tags: ['渐变', '配色']
        },
        {
          name: 'Unsplash',
          url: 'https://unsplash.com',
          desc: '高质量免费商用摄影图片素材库',
          tags: ['图片', '摄影']
        },
        {
          name: 'Mixkit',
          url: 'https://mixkit.co',
          desc: '免费免版税视频片段、音效与配乐资源',
          tags: ['视频', '音频']
        },
        {
          name: 'Freesound',
          url: 'https://freesound.org',
          desc: '全球创作者共享的开放音效与采样库',
          tags: ['音频', '音效']
        }
      ]
    },
    {
      id: 'social',
      name: '社交与视频',
      icon: '💬',
      collapseLimit: 9,
      items: [
        {
          name: 'X',
          url: 'https://x.com',
          desc: '全球实时信息与社交讨论平台（原 Twitter）',
          tags: ['社交', '资讯']
        },
        {
          name: 'YouTube',
          url: 'https://www.youtube.com',
          desc: '全球最大的视频分享与创作者平台',
          tags: ['视频', '长视频']
        },
        {
          name: 'bilibili',
          url: 'https://www.bilibili.com',
          desc: '中国知名的弹幕视频与兴趣文化社区',
          tags: ['视频', '社区']
        },
        {
          name: '抖音',
          url: 'https://www.douyin.com',
          desc: '热门短视频与直播创作分享平台',
          tags: ['短视频', '娱乐']
        },
        {
          name: '百度贴吧',
          url: 'https://tieba.baidu.com/',
          desc: '百度旗下围绕各类兴趣主题的中文交流社区',
          tags: ['社区', '论坛']
        },
        {
          name: '知乎',
          url: 'https://www.zhihu.com/',
          desc: '中文互联网高质量问答社区与原创内容分享平台',
          tags: ['问答', '社区']
        },
        {
          name: 'Instagram',
          url: 'https://www.instagram.com',
          desc: 'Meta 旗下图片、Reels 短视频社交平台',
          tags: ['社交', '图片']
        },
        {
          name: 'TikTok',
          url: 'https://www.tiktok.com',
          desc: '全球热门短视频创作与娱乐社交平台',
          tags: ['短视频', '国际']
        },
        {
          name: 'IMDb',
          url: 'https://www.imdb.com/',
          desc: '全球权威电影、剧集与影人资料及评分库（不提供在线播放）',
          tags: ['影视', '数据库']
        }
      ]
    },
    {
      id: 'news',
      name: '资讯',
      icon: '🌐',
      collapseLimit: 9,
      items: [
        {
          name: 'Reuters',
          url: 'https://www.reuters.com',
          desc: '路透社全球财经、商业与国际时政新闻',
          tags: ['财经', '时政']
        },
        {
          name: 'Bloomberg',
          url: 'https://www.bloomberg.com',
          desc: '彭博社全球金融市场与商业深度报道',
          tags: ['财经', '商业']
        },
        {
          name: 'Financial Times',
          url: 'https://www.ft.com',
          desc: '英国《金融时报》全球经济与时政评论',
          tags: ['财经', '时政']
        },
        {
          name: 'The Economist',
          url: 'https://www.economist.com',
          desc: '《经济学人》全球政治、经济与科技洞察',
          tags: ['时政', '财经']
        },
        {
          name: 'BBC News',
          url: 'https://www.bbc.com/news',
          desc: 'BBC 全球突发新闻与国际时事报道',
          tags: ['时政', '国际']
        },
        {
          name: 'AP News',
          url: 'https://apnews.com',
          desc: '美联社全球即时新闻与权威事实报道',
          tags: ['时政', '快讯']
        },
        {
          name: 'TechCrunch',
          url: 'https://techcrunch.com',
          desc: '全球科技创业、投融资与前沿产品资讯',
          tags: ['科技', '创投']
        },
        {
          name: 'The Verge',
          url: 'https://www.theverge.com',
          desc: '关注消费电子、互联网文化与前沿科技',
          tags: ['科技', '数码']
        }
      ]
    },
    {
      id: 'design',
      name: '设计与灵感',
      icon: '🎨',
      collapseLimit: 9,
      items: [
        {
          name: 'Figma',
          url: 'https://www.figma.com',
          desc: '在线协同界面设计与原型工具',
          tags: ['UI', '设计']
        },
        {
          name: 'Dribbble',
          url: 'https://dribbble.com',
          desc: '全球设计师作品展示与灵感社区',
          tags: ['灵感', 'UI']
        },
        {
          name: 'Iconify',
          url: 'https://iconify.design',
          desc: '海量开源矢量图标统一检索平台',
          tags: ['图标', 'SVG']
        }
      ]
    },
    {
      id: 'me',
      name: 'For me',
      icon: '😊',
      collapseLimit: 6,
      items: [
        {
          name: 'Eve Theodorov',
          url: 'https://github.com/evetheodorov',
          desc: 'Hello, this is eve!',
          tags: ['Github']
        },
        {
          name: 'Xingshi Blog',
          url: 'https://xingshi.blog',
          desc: '一个树洞，倾听、记录自己的碎碎念。',
          icon: 'https://xingshi.blog/img/custom/favicon_xingshi.ico',
          tags: ['个人博客', '随笔']
        }
      ]
    }
  ]
};
