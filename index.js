/** 衣柜 · Wardrobe Studio v2.3.1 for SillyTavern */
(function () {
    const EXT_KEY = 'cute_wardrobe_ext'; // 沿用存储键，无损迁移旧数据
    const PROMPT_KEY = 'cute_wardrobe_live_prompt';
    const WI_BOOK_NAME = '🌸剧情衣柜_实时穿搭'; // 沿用世界书名，无需重新挂载

    const DEFAULT_CATEGORIES = [
        '居家睡衣', '日常外出', '约会正式', '礼服/晚宴',
        '内衣/贴身', '情趣内衣', '泳衣/度假', '浴袍/沐浴',
        '运动休闲', '制服/职业', '校园/学院', '街头潮流',
        '古风仙侠', '战斗/武装', '节日/主题', '特殊场景'
    ];

    const DEFAULT_STYLES = [
        '通用/百搭', '清冷克制', '极简轻奢', '温柔法式',
        '纯欲暧昧', '甜酷辣妹', '优雅知性', '职场干练',
        '日系慵懒', '学院少年', '复古港风', '机能街头',
        '暗黑哥特', '东方仙侠', '权谋华贵', '飒爽英气'
    ];

    const SEASONS = ['四季通用', '春季', '夏季', '秋季', '冬季'];

    const THEMES = [
        { id: 'slate',     name: '雾岚灰蓝', kind: '浅色 · 极简', c1: '#f4f6f9', c2: '#3b5998' },
        { id: 'champagne', name: '燕麦香槟', kind: '浅色 · 杂志', c1: '#f6f2ec', c2: '#8c6a4a' },
        { id: 'ink',       name: '宣纸松烟', kind: '浅色 · 国风', c1: '#f1f2ee', c2: '#3d6b61' },
        { id: 'dusty',     name: '烟玫冷灰', kind: '浅色 · 莫兰迪', c1: '#f5eff1', c2: '#9b5d73' },
        { id: 'obsidian',  name: '雾夜曜石', kind: '深色 · 黑金', c1: '#14171d', c2: '#c8a96e' },
        { id: 'plum',      name: '暮紫丝绒', kind: '深色 · 氛围', c1: '#19141f', c2: '#b78fd4' }
    ];

    const ICONS = {
        hanger: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6a2 2 0 1 0-2-2c0 1.4 2 1.8 2 3.5V9"/><path d="M12 9 3.5 16.5A1.5 1.5 0 0 0 4.5 19h15a1.5 1.5 0 0 0 1-2.5L12 9Z"/></svg>',
        dashboard: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
        wardrobe: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="9" y1="10" x2="9" y2="13"/><line x1="15" y1="10" x2="15" y2="13"/></svg>',
        tags: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.42 0l8.58-8.58a1 1 0 0 0 0-1.42L12 2Z"/><circle cx="7" cy="7" r="1.5"/></svg>',
        settings: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
        eye: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
        eyeOff: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
        search: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
        image: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
        refresh: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>',
        plus: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
        close: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
        edit: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg>',
        trash: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
        lock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
        sparkle: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>',
        card: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h3"/><path d="M15 12h3"/><path d="M6 16h12"/></svg>',
        loader: '<svg class="cw-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>'
    };

    const VERSION = '2.3.1';
    const DEFAULT_REPO = 'Apricotcora/st-wardrobe-studio2.1';
    // 共享只读目录。用户修改的款式、隐藏记录按衣柜隔离。
    const BUILTINS = [
        {"category": "居家睡衣", "style": "日系慵懒", "season": "春季", "fit": "通", "name": "雨蓝格纹睡衣", "desc": "小翻领对襟衫，袖口与裤脚压白边，配同色直筒裤和软底拖鞋。"},
        {"category": "居家睡衣", "style": "通用/百搭", "season": "冬季", "fit": "通", "name": "燕麦色家居套装", "desc": "圆领绒衫叠穿白色打底，束脚长裤露出一截粗针袜，外搭有口袋的短开衫。"},
        {"category": "居家睡衣", "style": "纯欲暧昧", "season": "夏季", "fit": "女", "name": "杏白细肩带睡裙", "desc": "前襟细褶向下散开，裙摆到小腿中段，外罩一件浅桃色短睡袍。"},
        {"category": "居家睡衣", "style": "清冷克制", "season": "四季通用", "fit": "男", "name": "深灰长袖睡衣", "desc": "无领半开襟上衣配炭色抽绳长裤，领边与裤侧各有一道窄黑线。"},
        {"category": "日常外出", "style": "通用/百搭", "season": "秋季", "fit": "通", "name": "栗色短夹克", "desc": "落肩夹克内搭白色圆领衫，下配水洗直筒牛仔裤、浅棕便鞋和帆布包。"},
        {"category": "日常外出", "style": "极简轻奢", "season": "冬季", "fit": "通", "name": "砂岩色长大衣", "desc": "深驼色高领衫配同色阔腿裤，及膝大衣敞开，搭配黑色短靴和窄表带腕表。"},
        {"category": "日常外出", "style": "温柔法式", "season": "春季", "fit": "女", "name": "雏菊印花裙", "desc": "方领收腰连衣裙配奶油色短开衫，裙摆微微散开，脚穿棕色搭扣鞋。"},
        {"category": "日常外出", "style": "日系慵懒", "season": "夏季", "fit": "男", "name": "亚麻短袖衬衫", "desc": "浅灰短袖衬衫外穿，内搭白背心，配宽腿九分裤、凉鞋和斜背小包。"},
        {"category": "约会正式", "style": "温柔法式", "season": "春季", "fit": "通", "name": "鼠尾草绿开衫", "desc": "细针开衫露出白衬衣的圆角领，米色褶裥裤配深棕乐福鞋，胸前别一枚花形针。"},
        {"category": "约会正式", "style": "优雅知性", "season": "秋季", "fit": "女", "name": "酒红裹身裙", "desc": "交叠领口向腰侧收束，七分袖露出细链手表，搭配黑色低跟鞋与手提包。"},
        {"category": "约会正式", "style": "极简轻奢", "season": "冬季", "fit": "男", "name": "深蓝天鹅绒便西", "desc": "深蓝单排扣外套内搭灰白高领衫，搭配烟灰西裤、黑色德比鞋和银色袖扣。"},
        {"category": "约会正式", "style": "复古港风", "season": "夏季", "fit": "通", "name": "象牙白开领衫", "desc": "复古开领短衫束进咖色高腰裤，细皮带和双色拼接皮鞋呼应，配琥珀色镜框。"},
        {"category": "礼服/晚宴", "style": "权谋华贵", "season": "四季通用", "fit": "女", "name": "墨绿披肩礼裙", "desc": "长披肩从单侧肩扣垂至腰后，修身长裙带短拖尾，配金色手镯与缎面手包。"},
        {"category": "礼服/晚宴", "style": "暗黑哥特", "season": "四季通用", "fit": "男", "name": "乌黑燕尾服", "desc": "窄驳领燕尾外套搭酒红马甲、白色立领衬衣与黑色长裤，胸前别黑玫瑰。"},
        {"category": "礼服/晚宴", "style": "极简轻奢", "season": "四季通用", "fit": "通", "name": "月白晚宴套装", "desc": "长款礼服西装配同色高腰长裤，胸前用一枚珍珠胸针点缀，鞋面无多余装饰。"},
        {"category": "礼服/晚宴", "style": "优雅知性", "season": "夏季", "fit": "女", "name": "午夜蓝露背长裙", "desc": "挂颈领口在颈后打结，细褶从腰间垂到脚踝，配银色耳坠和细带凉鞋。"},
        {"category": "内衣/贴身", "style": "通用/百搭", "season": "四季通用", "fit": "通", "name": "云白贴身套装", "desc": "圆领无袖打底衫配同色平角内裤，袖窿细包边，腰头平整无印花。"},
        {"category": "内衣/贴身", "style": "清冷克制", "season": "夏季", "fit": "男", "name": "石墨灰背心套装", "desc": "窄肩工字背心配深灰四角内裤，腰带中央有一条浅灰横纹。"},
        {"category": "内衣/贴身", "style": "纯欲暧昧", "season": "四季通用", "fit": "女", "name": "淡粉刺绣内衣", "desc": "浅粉软杯内衣以花枝刺绣收边，配同色高腰内裤和一件短款薄罩衫。"},
        {"category": "内衣/贴身", "style": "日系慵懒", "season": "冬季", "fit": "通", "name": "暖杏保暖内搭", "desc": "细罗纹圆领上衣搭配收脚打底长裤，袖口加宽，外搭浅咖色针织长袜。"},
        {"category": "情趣内衣", "style": "纯欲暧昧", "season": "四季通用", "fit": "女", "name": "雾紫蕾丝套装", "desc": "花边长线条内衣搭配同色系带内裤，肩带缀小蝴蝶结，外罩雾紫轻纱睡袍。"},
        {"category": "情趣内衣", "style": "暗黑哥特", "season": "四季通用", "fit": "通", "name": "黑蔷薇束腰套装", "desc": "交叉缎带束腰搭配高腰贴身短裤，外罩宽袖黑色睡袍，领边绣有暗红花纹。"},
        {"category": "情趣内衣", "style": "甜酷辣妹", "season": "四季通用", "fit": "女", "name": "樱桃红拼色套装", "desc": "红黑拼色短款内衣配同色短裤，腰侧以银环连接，搭配黑色过膝袜。"},
        {"category": "情趣内衣", "style": "清冷克制", "season": "四季通用", "fit": "男", "name": "墨蓝系带浴衣套装", "desc": "墨蓝短睡袍松系窄腰带，内配同色低腰平角裤，黑色滚边沿衣襟延伸。"},
        {"category": "泳衣/度假", "style": "机能街头", "season": "夏季", "fit": "通", "name": "深海蓝冲浪服", "desc": "长袖防晒上衣拼接蓝灰侧片，配黑色及膝冲浪裤、防滑水鞋和防水腕表。"},
        {"category": "泳衣/度假", "style": "温柔法式", "season": "夏季", "fit": "女", "name": "柠檬黄度假泳装", "desc": "褶边连体泳衣外搭白色镂空罩裙，配宽檐草帽、编织提袋与系带凉鞋。"},
        {"category": "泳衣/度假", "style": "复古港风", "season": "夏季", "fit": "男", "name": "椰林印花泳裤", "desc": "深绿印花短泳裤配敞开的米白古巴领衬衣，脚穿人字拖，戴茶色墨镜。"},
        {"category": "泳衣/度假", "style": "甜酷辣妹", "season": "夏季", "fit": "女", "name": "海盐蓝运动泳装", "desc": "蓝白撞色背心式泳衣配高腰泳裤，外搭短款拉链防晒衣和亮橙色遮阳帽。"},
        {"category": "浴袍/沐浴", "style": "日系慵懒", "season": "四季通用", "fit": "通", "name": "米白浴袍", "desc": "宽松毛圈浴袍以同色腰带收拢，前襟两只大口袋，配浅灰防滑拖鞋。"},
        {"category": "浴袍/沐浴", "style": "极简轻奢", "season": "四季通用", "fit": "男", "name": "烟灰华夫格浴袍", "desc": "深灰披领浴袍长至膝下，袖口翻边，腰带打平结，搭配黑色浴室拖鞋。"},
        {"category": "浴袍/沐浴", "style": "温柔法式", "season": "春季", "fit": "女", "name": "玫瑰色浴后罩袍", "desc": "浅玫瑰色交领长袍缀细碎花边，腰间系蝴蝶结，配同色包发巾。"},
        {"category": "浴袍/沐浴", "style": "东方仙侠", "season": "四季通用", "fit": "通", "name": "竹青浴后中衣", "desc": "交领素色中衣外披浅青宽袖长衫，窄带束腰，衣角点缀疏竹纹样。"},
        {"category": "运动休闲", "style": "飒爽英气", "season": "春季", "fit": "通", "name": "山径跑步套装", "desc": "亮橙轻薄外套配黑色速干长裤，裤脚反光条与灰白跑鞋相接，戴运动手表。"},
        {"category": "运动休闲", "style": "学院少年", "season": "秋季", "fit": "男", "name": "蓝白棒球夹克", "desc": "拼袖棒球外套内穿灰色连帽衫，下搭直筒运动裤、高帮球鞋和棒球帽。"},
        {"category": "运动休闲", "style": "甜酷辣妹", "season": "夏季", "fit": "女", "name": "黑莓色网球裙", "desc": "短袖拉链球衫搭配内置安全裤的百褶短裙，配白色护腕和厚底网球鞋。"},
        {"category": "运动休闲", "style": "机能街头", "season": "冬季", "fit": "通", "name": "雪线滑雪套装", "desc": "防风连帽滑雪服搭背带雪裤，肩肘有深色补强，配雪镜、厚手套和高筒雪靴。"},
        {"category": "制服/职业", "style": "职场干练", "season": "秋季", "fit": "女", "name": "岩灰职业套裙", "desc": "短西装内搭浅蓝衬衣，及膝直裙后侧开衩，配黑色方跟鞋与文件包。"},
        {"category": "制服/职业", "style": "职场干练", "season": "四季通用", "fit": "男", "name": "海军蓝商务套装", "desc": "双扣西服搭浅灰细条衬衫与暗红领带，直筒西裤配棕色牛津鞋。"},
        {"category": "制服/职业", "style": "优雅知性", "season": "春季", "fit": "通", "name": "画廊讲解员套装", "desc": "米白立领衬衫叠穿长马甲，深色西裤配便鞋，胸前佩戴细长名牌。"},
        {"category": "制服/职业", "style": "职场干练", "season": "夏季", "fit": "通", "name": "浅卡其工作制服", "desc": "短袖翻领工装衬衣配深棕直筒裤，腰侧挂工作证，搭配防滑皮鞋。"},
        {"category": "校园/学院", "style": "学院少年", "season": "春季", "fit": "通", "name": "松绿学院针织衫", "desc": "白衬衣叠穿 V 领针织衫，领口有两道白边，搭配浅灰长裤和白色帆布鞋。"},
        {"category": "校园/学院", "style": "学院少年", "season": "秋季", "fit": "男", "name": "藏青学院西装", "desc": "胸袋绣校徽，条纹领带配白衬衣与深灰西裤，搭配棕色系带皮鞋和书包。"},
        {"category": "校园/学院", "style": "优雅知性", "season": "冬季", "fit": "女", "name": "格纹学院长裙", "desc": "深棕百褶长裙配米色高领衫，外搭牛角扣大衣和羊毛围巾，脚穿短靴。"},
        {"category": "校园/学院", "style": "通用/百搭", "season": "夏季", "fit": "通", "name": "白蓝夏季校服", "desc": "白色短袖衬衣搭海蓝直筒裤，袖口压蓝线，配轻便运动鞋和双肩包。"},
        {"category": "街头潮流", "style": "机能街头", "season": "秋季", "fit": "通", "name": "石青机能外套", "desc": "高领多袋外套配黑色工装裤，斜挎包固定在胸前，搭配灰色越野鞋。"},
        {"category": "街头潮流", "style": "甜酷辣妹", "season": "春季", "fit": "女", "name": "银灰短夹克", "desc": "银灰短款夹克内搭樱粉背心，搭配宽松低腰牛仔裤、链条腰饰和厚底板鞋。"},
        {"category": "街头潮流", "style": "复古港风", "season": "夏季", "fit": "男", "name": "褪色牛仔马甲", "desc": "水洗马甲内搭复古印字短袖，黑色直筒裤卷起裤脚，搭配高帮帆布鞋。"},
        {"category": "街头潮流", "style": "暗黑哥特", "season": "冬季", "fit": "通", "name": "黑色长风衣", "desc": "高领长风衣叠穿暗紫针织衫，下搭黑色长裤和系带厚底靴，领口扣银链。"},
        {"category": "古风仙侠", "style": "东方仙侠", "season": "春季", "fit": "女", "name": "海棠齐腰襦裙", "desc": "白色短襦外披浅粉半臂，裙褶间绣有海棠花，披帛绕臂，发间簪玉。"},
        {"category": "古风仙侠", "style": "东方仙侠", "season": "四季通用", "fit": "男", "name": "霜青道袍", "desc": "交领长袍外罩薄青鹤氅，腰系白玉佩与剑穗，发束木冠，足踏云纹靴。"},
        {"category": "古风仙侠", "style": "权谋华贵", "season": "冬季", "fit": "通", "name": "绛紫织金朝服", "desc": "圆领大袖袍暗织团云纹，腰束玉带，肩披玄色毛领斗篷，配皂靴。"},
        {"category": "古风仙侠", "style": "飒爽英气", "season": "秋季", "fit": "通", "name": "玄青行侠短打", "desc": "窄袖交领劲装配绑腿长裤，皮革护腕与腰封相连，布靴外裹绑带。"},
        {"category": "战斗/武装", "style": "飒爽英气", "season": "四季通用", "fit": "女", "name": "银灰轻骑甲", "desc": "分片肩甲覆在深蓝软甲外，腰带固定短披风，配护膝、手套与骑行长靴。"},
        {"category": "战斗/武装", "style": "机能街头", "season": "四季通用", "fit": "男", "name": "沙色野外作战服", "desc": "耐磨长袖衫配多袋长裤，胸前套轻型防护背心，配护目镜与沙色高帮靴。"},
        {"category": "战斗/武装", "style": "暗黑哥特", "season": "四季通用", "fit": "通", "name": "暗夜巡卫甲", "desc": "黑色护胸刻细密藤纹，紫黑披风以银扣固定，搭配长护臂与皮质战靴。"},
        {"category": "战斗/武装", "style": "飒爽英气", "season": "冬季", "fit": "通", "name": "雪原巡逻服", "desc": "雪白防风罩衣内穿保暖夹层，灰色长裤配护膝、雪地靴与防风面罩。"},
        {"category": "节日/主题", "style": "权谋华贵", "season": "冬季", "fit": "女", "name": "朱红迎春礼服", "desc": "红色立领长袄绣金色梅枝，下配墨色马面裙和绣鞋，发髻别一对小金钗。"},
        {"category": "节日/主题", "style": "复古港风", "season": "秋季", "fit": "男", "name": "爵士舞会套装", "desc": "酒红双排扣马甲搭配奶白衬衣、深色长裤和拼色皮鞋，戴窄檐礼帽。"},
        {"category": "节日/主题", "style": "东方仙侠", "season": "夏季", "fit": "通", "name": "月下灯会长衫", "desc": "靛蓝轻衫叠穿月白中衣，腰侧系流苏香囊，袖口绣小片银色月纹。"},
        {"category": "节日/主题", "style": "暗黑哥特", "season": "四季通用", "fit": "通", "name": "假面舞会披风", "desc": "深紫短斗篷搭黑色立领礼服与修长西裤，配半脸金属面具和细链胸针。"},
        {"category": "特殊场景", "style": "职场干练", "season": "四季通用", "fit": "通", "name": "实验室防护服", "desc": "白色长袖实验服扣至领口，内搭素色长裤，配透明护目镜、手套和包头鞋。"},
        {"category": "特殊场景", "style": "机能街头", "season": "秋季", "fit": "通", "name": "山间雨行套装", "desc": "姜黄色连帽雨衣罩住背包，内搭深灰防水长裤，裤脚塞入橡胶雨靴。"},
        {"category": "特殊场景", "style": "权谋华贵", "season": "四季通用", "fit": "男", "name": "加冕典礼礼装", "desc": "深蓝长礼服绣金色枝蔓，肩披白色镶边长披风，胸前佩勋章，搭配黑色礼靴。"},
        {"category": "特殊场景", "style": "清冷克制", "season": "冬季", "fit": "女", "name": "冰上演出服", "desc": "银白长袖连衣裙以细小亮片勾出冰纹，渐变裙摆配保暖打底和白色冰鞋。"}
    ].map((item,i) => ({...item, id:'ws22_'+i,builtin:true}));

    const ERA_RULES = [
        { id: 'ancient',    label: '古风/仙侠', re: /仙侠|修仙|古风|古代|朝堂|江湖|武侠|门派|宗门|仙君|神君|武神|神明|天界|幽冥|阎罗|皇上|皇帝|陛下|王爷|侯爷|将军|妃|宫廷|大婚|汉服|襦裙|道袍|神袍|中衣|锦袍|朝服|长枪|配剑|御剑|灵力|魔气|煞气|元婴|筑基|香火|庙宇|成神/g },
        { id: 'scifi',      label: '赛博/科幻', re: /赛博|科幻|星际|机甲|飞船|太空|宇宙|联邦|义体|仿生|黑客|全息|霓虹都市|未来世界|星舰|异星|实验室|AI时代/g },
        { id: 'fantasy',    label: '西幻/魔法', re: /西幻|魔法|精灵|吸血鬼|教会|圣骑士|公爵|伯爵|骑士|魔杖|龙族|王国|魔导|恶魔|天使|巫师|占卜|哥特堡|领主|兽人|魔王/g },
        { id: 'republic',   label: '民国/复古', re: /民国|军阀|旗袍|洋行|租界|戏班|怀表|留声机|报馆|大帅|公馆|少帅|督军|旧上海|长衫/g },
        { id: 'apocalypse', label: '末世/废土', re: /末世|废土|丧尸|异能|安全区|基地|辐射|变异|避难所|晶核|灾变|极寒|高温求生/g },
        { id: 'campus',     label: '校园/青春', re: /校园|高中|大学|学院|宿舍|教室|学霸|校草|学长|学姐|同桌|社团|课桌|操场|校服/g },
        { id: 'modern',     label: '现代/都市', re: /现代|都市|总裁|霸总|公司|写字楼|豪宅|公寓|地铁|咖啡|甜品店|职场|律师|医生|明星|影帝|顶流|娱乐|微信|手机|开车|西装|风衣|高跟鞋|约会|酒吧/g }
    ];

    const STYLE_KEYWORDS = {
        '清冷克制': /清冷|克制|冷淡|禁欲|冷静|沉稳|疏离|冷峻|孤冷|寡言|洁癖|矜贵/,
        '极简轻奢': /极简|轻奢|豪宅|总裁|高定|剪裁|质感|财阀|精英|贵公子|千金/,
        '温柔法式': /温柔|法式|甜美|碎花|蕾丝|蝴蝶结|柔软|暖意|浪漫|清新|茶歇/,
        '纯欲暧昧': /纯欲|暧昧|撩|诱|媚|酥|敏感|亲密|吊带|丝质|半透|露肩|妖娆/,
        '甜酷辣妹': /辣妹|酷|拽|嚣张|张扬|明艳|热烈|短皮衣|链条|厚底|街头/,
        '优雅知性': /优雅|知性|温润|书卷|文雅|礼貌|分寸|茶道|从容|端庄/,
        '职场干练': /职场|干练|西装|律师|医生|秘书|总监|霸总|精英|助理|上班|商务/,
        '日系慵懒': /慵懒|日系|松弛|随性|居家|柔和|软糯|宅|舒适|亚麻/,
        '学院少年': /少年|少年意气|青春|校园|学院|明朗|清爽|热血|学生|学弟|学长/,
        '复古港风': /复古|港风|民国|旗袍|爵士|丝绒|珍珠|红唇|老洋房|胶片/,
        '机能街头': /机能|街头|冲锋衣|工装|运动|滑板|连帽|潮流|赛博|末世/,
        '暗黑哥特': /暗黑|堕魔|入魔|魔气|煞气|哥特|病娇|阴翳|嗜血|吸血鬼|诡秘|深渊|魔王/,
        '东方仙侠': /仙侠|仙君|神君|修仙|古风|古木|流仙|云纹|汉服|襦裙|道袍|神明|仙子|江湖|侠客/,
        '权谋华贵': /权谋|华贵|皇|帝|朝服|大婚|锦袍|王爷|贵族|宫廷|威仪|公爵|重工|金线/,
        '飒爽英气': /飒爽|英气|将军|武将|铠甲|战甲|骑马|持枪|长枪|剑|女侠|军|飒|护卫|骑士|特种/
    };

    const CHATU8_OVERRIDE_SNIPPET = [
        '【动态衣柜优先级覆写】',
        '如有本轮穿搭裁决指令，只重写出场人物的服装提示词。依次优先采用正文明确衣着、自定义指定、当轮换装规则。',
        '普通抽签且场景连续、没有换衣情节时保留上轮实际服装。强制换新或切换场景时按当轮方案重写，去除冲突的默认衣着标签。'
    ].join('\n');

    // 临时会话状态
    const ui = {
        editRole: '', openCats: new Set(),
        activeTab: 'board',
        wardrobeSide: 'user',
        addDrawerOpen: false,
        genDrawerOpen: false,
        genState: {
            target: 'char', // 'user' | 'char'
            count: 6,
            cats: [],
            hint: '',
            busy: false,
            error: '',
            lastAdded: ''
        },
        showAddDrawerVision: null,
        showContextDetail: false,
        reveal: { user: false, char: false, preview: false },
        picker: {
            user: { q: '', cat: 'all', style: 'all', season: 'all' },
            char: { q: '', cat: 'all', style: 'all', season: 'all' }
        },
        customVision: { user: null, char: null },
        wFilter: { q: '', cat: 'all', style: 'all', season: 'all' },
        showApiKey: false
    };



    // ==================== 基础工具 ====================

    function getSTContext() {
        return window.SillyTavern ? window.SillyTavern.getContext() : null;
    }

    function generateId() {
        return 'cw_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function pickNonRepeat(arr, lastVal) {
        if (!arr || arr.length === 0) return '';
        let pool = arr;
        if (arr.length > 1 && lastVal) {
            pool = arr.filter(x => x !== lastVal);
        }
        return pool[Math.floor(Math.random() * pool.length)];
    }

    function cleanCardText(raw, userName, charName, maxLen = 600) {
        let s = String(raw || '').replace(/\r\n/g, '\n').trim();
        if (!s) return '';
        if (charName) s = s.replace(/\{\{char\}\}/gi, charName);
        if (userName) s = s.replace(/\{\{user\}\}/gi, userName);
        s = s.replace(/\n{3,}/g, '\n\n').trim();
        if (maxLen && s.length > maxLen) {
            return s.slice(0, maxLen).trim() + '…';
        }
        return s;
    }

    function detectEraFromText(text) {
        const s = String(text || '');
        if (!s.trim()) return { id: 'modern', label: '未识别（按现代/通用）', confidence: 0 };
        let bestId = 'modern';
        let bestScore = 0;
        let bestLabel = '现代/都市';
        for (const rule of ERA_RULES) {
            const matches = s.match(rule.re);
            const score = matches ? matches.length : 0;
            if (score > bestScore) {
                bestScore = score;
                bestId = rule.id;
                bestLabel = rule.label;
            }
        }
        if (bestScore === 0) {
            return { id: 'modern', label: '通用（未检测到明显时代词）', confidence: 0 };
        }
        return { id: bestId, label: bestLabel, confidence: bestScore };
    }

    function inferStylesFromText(text, allowedStyles) {
        const src = String(text || '');
        if (!src.trim()) return [];
        const scored = [];
        for (const [styleName, regex] of Object.entries(STYLE_KEYWORDS)) {
            if (!allowedStyles.includes(styleName)) continue;
            const globalRe = new RegExp(regex.source, 'g');
            const m = src.match(globalRe);
            if (m && m.length > 0) {
                scored.push({ styleName, score: m.length });
            }
        }
        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, 4).map(x => x.styleName);
    }

    // ==================== 实时读取酒馆角色卡 & User 人设（核心） ====================

    function readActiveUserPersona() {
        const ctx = getSTContext();
        const pu = ctx?.powerUserSettings || window.power_user || {};
        const nameFromCtx = (ctx && ctx.name1) ? String(ctx.name1).trim() : '';

        // 读取当前启用的 Persona 头像 ID（多路径安全回退，兼容不同酒馆版本与聊天锁定）
        let avatarId = '';
        if (ctx?.chatMetadata?.persona) {
            avatarId = String(ctx.chatMetadata.persona).trim();
        }
        if (!avatarId && ctx?.user_avatar) {
            avatarId = String(ctx.user_avatar).trim();
        }
        if (!avatarId && typeof window.user_avatar === 'string' && window.user_avatar) {
            avatarId = window.user_avatar.trim();
        }
        if (!avatarId && pu?.default_persona) {
            avatarId = String(pu.default_persona).trim();
        }
        if (!avatarId) {
            try {
                const selectedEl = document.querySelector('#user_avatar_block .avatar-container.selected');
                if (selectedEl) {
                    avatarId = selectedEl.getAttribute('data-avatar-id')
                        || selectedEl.getAttribute('title')
                        || '';
                    if (!avatarId) {
                        const imgSrc = selectedEl.querySelector('img')?.getAttribute('src') || '';
                        const m = imgSrc.match(/file=([^&]+)/);
                        if (m) avatarId = decodeURIComponent(m[1]);
                    }
                }
            } catch (_) {}
        }

        // Persona 名称
        let name = nameFromCtx;
        if (!name && avatarId && pu?.personas && pu.personas[avatarId]) {
            name = String(pu.personas[avatarId]).trim();
        }
        if (!name) name = '当前玩家';

        // Persona 描写
        let description = '';
        if (avatarId && pu?.persona_descriptions?.[avatarId]?.description) {
            description = String(pu.persona_descriptions[avatarId].description);
        }
        if (!description && typeof pu?.persona_description === 'string' && pu.persona_description.trim()) {
            description = pu.persona_description;
        }
        if (!description && typeof ctx?.persona_description === 'string' && ctx.persona_description.trim()) {
            description = ctx.persona_description;
        }
        if (!description) {
            try {
                const ta = document.getElementById('persona_description');
                if (ta && typeof ta.value === 'string' && ta.value.trim()) {
                    description = ta.value;
                }
            } catch (_) {}
        }

        const safeAvatarKey = avatarId ? avatarId.replace(/[^a-zA-Z0-9._\-\u4e00-\u9fa5]/g, '_') : '';
        return {
            name,
            avatarId: safeAvatarKey,
            declaredFit: pu?.persona_descriptions?.[avatarId]?.gender,
            description: description.trim(),
            hasProfile: description.trim().length > 0,
            sourceLabel: description.trim().length > 0 ? '已读入 Persona 人设' : (nameFromCtx ? '已读入名称（无详情）' : '未加载聊天')
        };
    }

    function readActiveCharacterCard() {
        const ctx = getSTContext();
        const fallbackName = (ctx && ctx.name2) ? String(ctx.name2).trim() : '当前角色';

        // 群聊模式读取
        if (ctx && ctx.groupId && Array.isArray(ctx.groups)) {
            const grp = ctx.groups.find(g => g.id === ctx.groupId);
            if (grp) {
                const memberAvatars = Array.isArray(grp.members) ? grp.members : [];
                const memberNames = [];
                const memberDescs = [];
                const memberTags = new Set();
                if (Array.isArray(ctx.characters)) {
                    for (const av of memberAvatars) {
                        const mc = ctx.characters.find(c => c.avatar === av);
                        if (!mc) continue;
                        memberNames.push(mc.name || av);
                        const d = mc.description || mc.data?.description || '';
                        if (d) memberDescs.push(`【${mc.name}】${String(d).slice(0, 180)}`);
                        const ts = mc.tags || mc.data?.tags || [];
                        if (Array.isArray(ts)) ts.forEach(t => memberTags.add(String(t)));
                    }
                }
                const combinedText = memberDescs.join('\n');
                return {
                    isGroup: true,
                    key: 'group_' + String(grp.id),
                    name: grp.name || fallbackName,
                    avatar: '',
                    description: combinedText,
                    personality: '',
                    scenario: '',
                    firstMes: '',
                    tags: Array.from(memberTags),
                    memberNames,
                    hasCard: true,
                    era: detectEraFromText(`${grp.name || ''}\n${Array.from(memberTags).join(' ')}\n${combinedText}`),
                    sourceLabel: `群聊 · ${memberNames.length} 名成员`
                };
            }
        }

        // 单人角色卡模式读取
        const cid = ctx?.characterId;
        const ch = (ctx && cid !== undefined && cid !== null && Array.isArray(ctx.characters))
            ? ctx.characters[cid]
            : null;

        if (!ch) {
            return {
                isGroup: false,
                key: '__no_char__',
                name: fallbackName,
                avatar: '',
                description: '',
                personality: '',
                scenario: '',
                firstMes: '',
                tags: [],
                memberNames: [],
                hasCard: false,
                era: { id: 'modern', label: '未打开角色卡', confidence: 0 },
                sourceLabel: '未检测到角色卡'
            };
        }

        const data = ch.data || {};
        const name = String((ctx && ctx.name2) || ch.name || data.name || '当前角色').trim();
        const avatar = String(ch.avatar || '').trim();
        const description = String(ch.description || data.description || '').trim();
        const personality = String(ch.personality || data.personality || '').trim();
        const scenario = String(ch.scenario || data.scenario || '').trim();
        const firstMes = String(ch.first_mes || data.first_mes || '').trim();
        const rawTags = ch.tags || data.tags || [];
        const tags = Array.isArray(rawTags)
            ? rawTags.map(t => String(t).trim()).filter(Boolean)
            : String(rawTags).split(/[,，]/).map(t => t.trim()).filter(Boolean);

        const merged = [name, tags.join(' '), description, personality, scenario, firstMes.slice(0, 300)].join('\n');
        const era = detectEraFromText(merged);

        return {
            isGroup: false,
            key: 'char_' + (avatar || name || cid),
            name,
            avatar,
            declaredFit: ch.gender || data.gender || data.extensions?.gender || ch.sex || data.sex,
            description,
            personality,
            scenario,
            firstMes,
            tags,
            memberNames: [],
            hasCard: true,
            era,
            sourceLabel: (description || personality || scenario) ? '已读入角色卡' : '已读入名称（卡片为空）'
        };
    }

    function getLiveContext() {
        const user = readActiveUserPersona();
        const char = readActiveCharacterCard();
        // 时代推断以角色卡为主、结合 User 人设补充
        const combinedEra = char.era?.confidence > 0
            ? char.era
            : detectEraFromText(`${char.description}\n${char.tags.join(' ')}\n${user.description}`);
        const s = getSettings();
        const world = s?.worlds?.[char.key];
        const selected = world === 'custom' && s.customWorlds?.[char.key]
            ? {id:'custom',label:s.customWorlds[char.key]} : ERA_RULES.find(x => x.id === world);
        return {user,char,era:selected || combinedEra};
    }

    function getNames() {
        const { user, char } = getLiveContext();
        return { charName: char.name, userName: user.name };
    }

    function getCharKey() {
        const char = readActiveCharacterCard();
        return char.key || '__no_char__';
    }

    function getUserWardrobeKey() {
        const s = getSettings();
        if (s.userWardrobeMode === 'persona') {
            const user = readActiveUserPersona();
            // 优先使用 Persona 头像 ID（重命名不丢数据），同时兼容旧版 persona_<name>
            if (user.avatarId) {
                const newKey = 'persona_id_' + user.avatarId;
                const oldKey = 'persona_' + user.name;
                if (!s.userWardrobes[newKey] && Array.isArray(s.userWardrobes[oldKey]) && s.userWardrobes[oldKey].length > 0) {
                    s.userWardrobes[newKey] = s.userWardrobes[oldKey];
                    delete s.userWardrobes[oldKey];
                }
                return newKey;
            }
            return 'persona_' + user.name;
        }
        return '__shared__';
    }

    function getRolePrefKey(roleKey) {
        return roleKey === 'user' ? ('user:' + getUserWardrobeKey()) : ('char:' + getCharKey());
    }

    function normalizeOutfit(item) {
        return {
            id: item.id ? String(item.id) : generateId(),
            fit: outfitFit(item),
            category: String(item.category || '日常外出').trim() || '日常外出',
            season: SEASONS.includes(item.season) ? item.season : '四季通用',
            style: String(item.style || '通用/百搭').trim() || '通用/百搭',
            name: String(item.name || '').trim(),
            desc: String(item.desc || '').trim(),
            enTags: String(item.enTags || '').trim()
        };
    }

    // 提取紧凑的角色/人设上下文（用于给智绘姬和 AI 按卡生成衣柜，严控长度不爆 Token）
    function buildRoleExcerpt(roleKey, maxLen = 220) {
        const { user, char } = getLiveContext();
        if (roleKey === 'user') {
            return cleanCardText(user.description, user.name, char.name, maxLen);
        }
        const parts = [];
        if (char.tags.length) parts.push(`标签：${char.tags.slice(0, 8).join('、')}`);
        if (char.description) parts.push(cleanCardText(char.description, user.name, char.name, Math.round(maxLen * 0.72)));
        if (char.personality) parts.push(`性格：${cleanCardText(char.personality, user.name, char.name, Math.round(maxLen * 0.28))}`);
        if (char.scenario && parts.join('；').length < maxLen - 30) {
            parts.push(`场景：${cleanCardText(char.scenario, user.name, char.name, 80)}`);
        }
        const joined = parts.join('；');
        return joined.length > maxLen ? joined.slice(0, maxLen).trim() + '…' : joined;
    }

    // ==================== 设置初始化与无缝迁移 ====================

    function migrateToLatest(s) {
        if (!s.migratedV2) {
            if (!s.userWardrobes) s.userWardrobes = { __shared__: [] };
            if (!s.charWardrobes) s.charWardrobes = {};
            s.categories = Array.from(new Set([...(Array.isArray(s.categories) ? s.categories : []), ...DEFAULT_CATEGORIES]));
            s.styles = Array.from(new Set([...(Array.isArray(s.styles) ? s.styles : []), ...DEFAULT_STYLES]));

            if (s.wardrobes && typeof s.wardrobes === 'object') {
                if (!s.userWardrobes.__shared__) s.userWardrobes.__shared__ = [];
                const userDedup = new Set(s.userWardrobes.__shared__.map(x => `${x.category}||${x.name}`));
                for (const [k, list] of Object.entries(s.wardrobes)) {
                    if (!Array.isArray(list)) continue;
                    for (const raw of list) {
                        if (!raw || !raw.name) continue;
                        // 跳过旧版 v1.0 自动塞入的示例 demo_ 条目（若用户要保留则保留，仅非 demo 自动迁）
                        const norm = normalizeOutfit({...raw,id:generateId()});
                        if (!s.categories.includes(norm.category)) s.categories.push(norm.category);
                        if (!s.styles.includes(norm.style)) s.styles.push(norm.style);
                        if (raw.owner === 'user') {
                            const dk = `${norm.category}||${norm.name}`;
                            if (!userDedup.has(dk)) { userDedup.add(dk); s.userWardrobes.__shared__.push(norm); }
                        } else {
                            if (!s.charWardrobes[k]) s.charWardrobes[k] = [];
                            s.charWardrobes[k].push(norm);
                        }
                    }
                }
            }
            s.migratedV2 = true;
        }
        if (typeof s.includeCardContext !== 'boolean') {
            s.includeCardContext = true;
        }
    }

    function getSettings() {
        const ctx = getSTContext();
        if (!ctx) return null;
        if (!ctx.extensionSettings[EXT_KEY]) {
            ctx.extensionSettings[EXT_KEY] = {
                migratedV2: true,
                enabled: true,
                theme: 'slate',
                revealDrawResult: false,
                wardrobeChance: 70,
                seasonLock: '自动跟随剧情',
                userWardrobeMode: 'shared',
                includeCardContext: true,
                syncToWorldInfo: true,
                injectToMainPrompt: false,
                categories: [...DEFAULT_CATEGORIES],
                styles: [...DEFAULT_STYLES],
                userWardrobes: { __shared__: [] },
                charWardrobes: {},
                rolePrefs: {},
                states: {},
                visionApi: {
                    provider: 'openai',
                    baseUrl: '',
                    apiKey: '',
                    model: '',
                    includeEnglishTags: true
                }
            };
        }

        const s = ctx.extensionSettings[EXT_KEY];
        migrateToLatest(s);

        if (typeof s.theme !== 'string' || !THEMES.some(t => t.id === s.theme)) s.theme = 'slate';
        if (typeof s.revealDrawResult !== 'boolean') s.revealDrawResult = false;
        if (!Number.isFinite(s.wardrobeChance)) s.wardrobeChance = 70;
        s.wardrobeChance = Math.min(100,Math.max(0,Math.round(s.wardrobeChance)));
        if (!s.seasonLock) s.seasonLock = '自动跟随剧情';
        if (s.userWardrobeMode !== 'persona') s.userWardrobeMode = 'shared';
        if (s.imageMode !== 'world') s.imageMode = 'chatu';
        if (typeof s.syncToWorldInfo !== 'boolean') s.syncToWorldInfo = true;
        if (typeof s.injectToMainPrompt !== 'boolean') s.injectToMainPrompt = false;
        if (!Array.isArray(s.categories) || s.categories.length === 0) s.categories = [...DEFAULT_CATEGORIES];
        if (!Array.isArray(s.styles) || s.styles.length === 0) s.styles = [...DEFAULT_STYLES];
        if (!s.userWardrobes) s.userWardrobes = { __shared__: [] };
        if (!s.charWardrobes) s.charWardrobes = {};
        if (!s.rolePrefs) s.rolePrefs = {};
        if (!s.states) s.states = {};
        if (!s.visionApi) {
            s.visionApi = { provider: 'openai', baseUrl: '', apiKey: '', model: '', includeEnglishTags: true };
        }
        return s;
    }

    function saveSettings() {
        const ctx = getSTContext();
        if (ctx && typeof ctx.saveSettingsDebounced === 'function') {
            ctx.saveSettingsDebounced();
        }
    }

    // 默认预设直接使用旧衣柜，独立预设仅存各自的个人款。
    const DEFAULT_PRESET_NAME = '默认预设';
    function presetStore(role) {
        const s = getSettings();
        s.wardrobePresets ??= {};
        return s.wardrobePresets[getRolePrefKey(role)] ??= { active: '', entries: [] };
    }

    function currentPreset(role) {
        const store = presetStore(role);
        return store.entries.find(x => x.id === store.active);
    }

    function availablePresets(role) {
        const store = presetStore(role);
        const base = {id:'',name:store.baseName || DEFAULT_PRESET_NAME};
        return store.baseDeleted ? store.entries : [base,...store.entries];
    }

    function validatePresetName(name, entries, exceptId) {
        if (!name || name.length > 32) return '请输入 1 至 32 字的预设名称';
        if (entries.some(x => x.id !== exceptId && x.name === name)) return '预设名称已使用';
        return '';
    }

    function activatePreset(role, id) {
        const store = presetStore(role);
        if (!availablePresets(role).some(x => x.id === id)) return;
        store.active = id;
        ui.managePresets = false;
        ui.wFilter = { q:'', cat:'all', style:'all', season:'all' };
        ui.picker[role] = { ...ui.wFilter };
        ui.openCats.clear();
        ui.customVision[role] = null;
        ui.genState.error = ui.genState.lastAdded = '';
        lastEvent = null;
        getRoleState();
        saveSettings();
        renderWardrobePanel();
    }

    function presetsHtml(role) {
        const store = presetStore(role);
        const options = availablePresets(role);
        const last = options.length <= 1;
        return `<div class="cw-presets">
            <div class="cw-preset-bar">
                <label for="cw-preset-select">衣柜预设</label>
                <select class="cw-select" id="cw-preset-select">
                    ${options.map(x => `<option value="${escapeHtml(x.id)}" ${store.active === x.id ? 'selected' : ''}>${escapeHtml(x.name)}</option>`).join('')}
                </select>
                <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-preset-manage" aria-expanded="${!!ui.managePresets}">${ui.managePresets ? '收起' : '管理'}</button>
            </div>
            ${ui.managePresets ? `<div class="cw-preset-tools">
                <div class="cw-preset-bar">
                    <input type="text" class="cw-input" maxlength="32" id="cw-preset-name" placeholder="新名称">
                    <button type="button" class="cw-btn cw-btn-soft cw-btn-xs" id="cw-preset-new">新建</button>
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-preset-copy">复制预设</button>
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-preset-rename">重命名</button>
                </div>
                <div class="cw-preset-bar">
                    ${last ? '<span class="cw-setting-hint">至少保留一个预设</span>' : '<button type="button" class="cw-btn cw-btn-soft cw-btn-xs" id="cw-preset-pull">从其他预设复制服装</button>'}
                    <button type="button" class="cw-btn cw-btn-danger cw-btn-xs" id="cw-preset-delete" ${last ? 'disabled' : ''}>删除预设</button>
                </div>
            </div>` : ''}
        </div>`;
    }

    function bindPresets(panel,role,scope) {
        const store = presetStore(role);
        const options = availablePresets(role);
        const current = options.find(x => x.id === store.active);
        const el = id => panel.querySelector('#cw-preset-' + id);
        el('select').onchange = e => {
            if (chatKey() === scope) activatePreset(role,e.target.value);
        };
        el('manage').onclick = () => { ui.managePresets = !ui.managePresets; renderWardrobePanel(); };
        if (!ui.managePresets || !current) return;
        function save(kind) {
            if (scope !== chatKey()) return;
            let name = el('name').value.trim();
            if (kind === 'copy' && !name) {
                const label = current.name.slice(0,20) + ' 副本';
                name = label;
                for (let n=2;options.some(x=>x.name===name);n++) name=label+' '+n;
            }
            const error = validatePresetName(name,options,kind === 'rename' ? current.id : undefined);
            if (error) return showToast(error);
            if (kind === 'rename') {
                if (current.id) current.name = name;
                else store.baseName = name;
                saveSettings();
                renderWardrobePanel();
                return;
            }
            // 整套复制包含所有适用款式，不受当前搜索和性别筛选影响。
            const items = kind === 'copy' ? allOutfits(role).map(x => normalizeOutfit({...x,id:generateId()})) : [];
            const preset = {id:generateId(),name,items};
            store.entries.push(preset);
            activatePreset(role,preset.id);
        }
        el('new').onclick = () => save('new');
        el('copy').onclick = () => save('copy');
        el('rename').onclick = () => save('rename');
        if (el('pull')) el('pull').onclick = () => copyFromPreset(role,scope);
        el('delete').onclick = () => {
            if (scope !== chatKey() || availablePresets(role).length <= 1) return;
            const count = getWardrobeArray(role).length;
            if (!window.confirm('删除预设「' + current.name + '」及其中的 ' + count + ' 套个人款？此操作不可撤销，其他预设不受影响。')) return;
            const next = options.find(x=>x.id !== current.id);
            if (current.id) store.entries = store.entries.filter(x => x.id !== current.id);
            else {
                store.baseDeleted = true;
                defaultWardrobe(role).length = 0;
                delete getSettings().hiddenDefaults?.[getRolePrefKey(role)];
            }
            activatePreset(role,next.id);
        };
    }

    function outfitImportKey(x) {
        return JSON.stringify([x.category,x.name]);
    }

    function copyFromPreset(role, scope) {
        const store = presetStore(role);
        const options = availablePresets(role);
        const destination = options.find(x => x.id === store.active);
        const sources = options.filter(x => x !== destination);
        if (!sources.length || !destination) return;
        const modal = document.createElement('div');
        modal.className = 'cw-submodal-backdrop';
        modal.innerHTML = `<div class="cw-submodal" role="dialog" aria-modal="true" aria-label="从其他预设复制">
            <div class="cw-section-title">复制到「${escapeHtml(destination.name)}」</div>
            <label class="cw-field-label" for="cw-source-preset">来源预设</label>
            <select class="cw-select" id="cw-source-preset">
                ${sources.map(x => `<option value="${escapeHtml(x.id)}">${escapeHtml(x.name)}</option>`).join('')}
            </select>
            <input class="cw-input" id="cw-source-query" type="search" placeholder="搜索名称、场景或风格">
            <div class="cw-source-list" id="cw-source-list"></div>
            <div id="cw-source-count" class="cw-setting-hint" role="status"></div>
            <div class="cw-preset-bar cw-dest-actions">
                <button class="cw-btn cw-btn-ghost cw-btn-sm" type="button" id="cw-source-cancel">取消</button>
                <button class="cw-btn cw-btn-primary cw-btn-sm" type="button" id="cw-source-ok">复制</button>
            </div>
        </div>`;
        document.getElementById('cw-modal-overlay').appendChild(modal);
        const el = name => modal.querySelector('#cw-source-' + name);
        const close = () => modal.remove();
        const existing = new Set(allOutfits(role).map(outfitImportKey));
        const selected = new Set();
        let source = sources[0];
        function count() {
            el('count').textContent = '已选 ' + selected.size + ' 套，勾选会在搜索时保留。';
            el('ok').disabled = !selected.size;
        }
        function render() {
            const rows = source.id ? source.items : defaultOutfits(role);
            const matches = fuzzyFilterOutfits(rows,el('query').value,'all','all','all');
            el('list').innerHTML = matches.length ? matches.map((x,i) => {
                const exists = existing.has(outfitImportKey(x));
                return `<label class="cw-source-row">
                    <input type="checkbox" id="cw-source-item-${i}" ${exists ? 'disabled' : ''} ${selected.has(x) ? 'checked' : ''}>
                    <span><b>${escapeHtml(x.name)}</b>
                    <small>${escapeHtml([x.category,x.style,fitLabel(outfitFit(x))].join(' · '))}${exists ? ' · 已有' : ''}</small>
                    <span>${escapeHtml(x.desc)}</span></span></label>`;
            }).join('') : '<div class="cw-hint">没有匹配的衣服</div>';
            matches.forEach((x,i) => {
                el('item-' + i).onchange = e => {
                    if (e.target.checked) selected.add(x);
                    else selected.delete(x);
                    count();
                };
            });
            count();
        }
        el('preset').onchange = e => {
            source = sources.find(x=>x.id===e.target.value) || sources[0];
            selected.clear();
            el('query').value = '';
            render();
        };
        el('query').oninput = render;
        el('cancel').onclick = close;
        modal.onclick = e => { if (e.target === modal) close(); };
        modal.onkeydown = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
        el('ok').onclick = () => {
            if (!selected.size) return;
            try {
                const report = saveToDestinations({scope,selected:{[role]:[destination]}},{[role]:[...selected]});
                ui.wFilter = {q:'',cat:'all',style:'all',season:'all'};
                close();
                renderWardrobePanel();
                showToast(report);
            } catch(error) { close(); showToast(error.message); }
        };
        render();
    }

    // 新预设先保留在弹窗中。确认并取得有效衣服后再持久化，取消或生成失败不留空预设。
    let cancelDestinations = null;
    function chooseDestinations(roles, action, counts = {}) {
        cancelDestinations?.();
        const scope = chatKey();
        const live = getLiveContext();
        const overlay = document.getElementById('cw-modal-overlay');
        const modal = document.createElement('div');
        modal.className = 'cw-submodal-backdrop';
        modal.innerHTML = `<div class="cw-submodal" role="dialog" aria-modal="true" aria-label="选择衣柜预设">
            <div class="cw-section-title">保存到预设 <span class="cw-status-badge">可多选</span></div>
            ${roles.map(role => `<div class="cw-dest-group">
                <strong>${role === 'user' ? '我的' : '角色'} · ${escapeHtml(live[role].name)}${counts[role] ? ' · '+counts[role]+' 套' : ''}</strong>
                <div class="cw-dest-options" id="cw-dests-${role}"></div>
                <div class="cw-preset-bar">
                    <input class="cw-input" type="text" maxlength="32" id="cw-new-dest-${role}" placeholder="新预设名称">
                    <button class="cw-btn cw-btn-soft cw-btn-xs" type="button" id="cw-create-dest-${role}">新建并勾选</button>
                </div>
            </div>`).join('')}
            <div class="cw-setting-hint" id="cw-dest-info" role="status"></div>
            <div class="cw-preset-bar cw-dest-actions">
                <button class="cw-btn cw-btn-ghost cw-btn-sm" id="cw-dest-cancel" type="button">取消</button>
                <button class="cw-btn cw-btn-primary cw-btn-sm" id="cw-dest-ok" type="button">${action}</button>
            </div>
        </div>`;
        overlay.appendChild(modal);
        const find = id => modal.querySelector('#cw-' + id);
        const info = find('dest-info');
        const choices = {};
        function update() {
            const total = roles.reduce((sum,r)=>sum+choices[r].filter(x=>x.checked).length,0);
            info.textContent = '已选 ' + total + ' 个预设，按预设分别去重。';
        }
        for (const role of roles) {
            const store = presetStore(role);
            const list = choices[role] = availablePresets(role).map(x => ({
                id:x.id, name:x.name, checked:x.id === store.active
            }));
            const box = find('dests-' + role);
            const field = find('new-dest-' + role);
            const render = () => {
                box.innerHTML = list.map((x,i) => `<label>
                    <input type="checkbox" id="cw-dest-${role}-${i}" ${x.checked ? 'checked' : ''}>
                    <span>${escapeHtml(x.name)}${x.fresh ? ' · 新' : ''}</span>
                </label>`).join('');
                list.forEach((x,i) => {
                    find('dest-' + role + '-' + i).onchange = e => { x.checked = e.target.checked; update(); };
                });
            };
            render();
            const create = () => {
                const name = field.value.trim();
                const error = validatePresetName(name,list);
                if (error) { info.textContent = error; return false; }
                list.push({id:generateId(),name,checked:true,fresh:true});
                field.value = '';
                render();
                box.scrollTop = box.scrollHeight;
                update();
                return true;
            };
            find('create-dest-' + role).onclick = create;
            field.onkeydown = e => {
                if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); create(); }
            };
        }
        update();
        return new Promise(resolve => {
            function finish(selection) {
                cancelDestinations = null;
                modal.remove();
                resolve(selection);
            }
            cancelDestinations = () => finish(null);
            find('dest-cancel').onclick = cancelDestinations;
            modal.onclick = e => { if (e.target === modal) finish(null); };
            modal.onkeydown = e => {
                if (e.key === 'Escape') { e.stopPropagation(); finish(null); }
            };
            find('dest-ok').onclick = () => {
                if (scope !== chatKey()) { showToast('衣柜已变化，请重新选择'); finish(null); return; }
                const selected = {};
                for (const role of roles) {
                    if (find('new-dest-' + role).value.trim()) {
                        info.textContent = '请先点「新建并勾选」，或清空未提交的名称。';
                        return;
                    }
                    selected[role] = choices[role].filter(x => x.checked);
                    if (!selected[role].length) {
                        info.textContent = '请为「' + live[role].name + '」至少选择一个预设';
                        return;
                    }
                }
                finish({scope,selected});
            };
        });
    }

    // 每个目标单独判重，预设之间不共享对象或 ID。所有目标校验通过后再写入。
    function saveToDestinations(plan, batches) {
        if (plan.scope !== chatKey()) throw Error('已切换人物或预设，请重新操作');
        const s = getSettings(), writes = [];
        let added = 0, skipped = 0;
        const key = outfitImportKey;
        for (const [role,targets] of Object.entries(plan.selected)) {
            const store = presetStore(role);
            for (const target of targets) {
                const preset = target.fresh ? {id:target.id,name:target.name,items:[]} :
                    store.entries.find(x=>x.id === target.id);
                if ((!target.id && store.baseDeleted) || (target.id && (!preset || (target.fresh && validatePresetName(target.name,availablePresets(role)))))) {
                    throw Error('预设已变化，请重新选择');
                }
                const arr = preset ? preset.items : defaultWardrobe(role);
                const seen = new Set((preset ? arr : defaultOutfits(role)).map(key));
                const items = [];
                for (const input of batches[role]) {
                    const item = normalizeOutfit({...input,id:generateId()});
                    if (!item.name) continue;
                    if (seen.has(key(item))) { skipped++; continue; }
                    seen.add(key(item));
                    items.push(item);
                }
                writes.push({role,store,preset,arr,items,fresh:target.fresh});
                added += items.length;
            }
        }
        for (const {store,preset,arr,items,fresh} of writes) {
            if (!items.length) continue;
            if (fresh) store.entries.push(preset);
            for (const it of items) {
                if (!s.categories.includes(it.category)) s.categories.push(it.category);
                if (!s.styles.includes(it.style)) s.styles.push(it.style);
            }
            for (let i=items.length-1;i>=0;i--) arr.unshift(items[i]);
        }
        saveSettings();
        return '已向 ' + writes.filter(x=>x.items.length).length + ' 个预设新增共 ' + added + ' 套' +
            (skipped ? '，跳过重复 ' + skipped + ' 套' : '');
    }


    function getWardrobeArray(roleKey) {
        return currentPreset(roleKey)?.items ?? defaultWardrobe(roleKey);
    }

    function defaultWardrobe(roleKey) {
        const s = getSettings();
        if (roleKey === 'user') {
            const k = getUserWardrobeKey();
            if (!s.userWardrobes[k]) s.userWardrobes[k] = [];
            return s.userWardrobes[k];
        }
        const ck = getCharKey();
        if (!s.charWardrobes[ck]) s.charWardrobes[ck] = [];
        return s.charWardrobes[ck];
    }

    function getPreferredStyles(roleKey) {
        const s = getSettings();
        const pk = getRolePrefKey(roleKey);
        if (!s.rolePrefs[pk]) s.rolePrefs[pk] = { styles: [] };
        if (!Array.isArray(s.rolePrefs[pk].styles)) s.rolePrefs[pk].styles = [];
        return s.rolePrefs[pk].styles;
    }

    function ensureRoleSubState(obj) {
        if (!obj) {
            return {
                currentText: '',
                currentMode: 'none',
                currentSource: '待抽取',
                lastOutfitIds: {},
                nextMode: 'auto',
                nextCustomId: '',
                nextCustomText: '',
                nextCustomEnTags: ''
            };
        }
        if (!obj.lastOutfitIds) obj.lastOutfitIds = {};
        if (!obj.currentMode) obj.currentMode = obj.currentText ? 'wardrobe' : 'none';
        if (typeof obj.nextCustomEnTags !== 'string') obj.nextCustomEnTags = '';
        return obj;
    }

    function getRoleState() {
        const s = getSettings();
        const ck = getCharKey();
        if (!s.states[ck]) {
            s.states[ck] = {
                user: ensureRoleSubState(null),
                char: ensureRoleSubState(null),
                lastInstruction: '',
                lastRollTag: '',
                lastSyncStatus: '尚未同步'
            };
        } else {
            s.states[ck].user = ensureRoleSubState(s.states[ck].user);
            s.states[ck].char = ensureRoleSubState(s.states[ck].char);
            delete s.states[ck].forceSwapOnce;
        }
        const state = s.states[ck];
        const live = getLiveContext();
        // 保存的衣服继续按原键存放。更换人设或款式偏好后，清掉不再适用的临时指令。
        const contextId = chatKey(live,false);
        if (state.contextId !== contextId) {
            state.user = ensureRoleSubState(null);
            state.char = ensureRoleSubState(null);
            delete state.pending;
            state.lastInstruction = state.lastRollTag = '';
            state.lastSyncStatus = '尚未同步';
            state.contextId = contextId;
        }
        state.presetIds ??= {};
        for (const role of ['user','char']) {
            const next = presetStore(role).active;
            if ((state.presetIds[role] || '') === next) continue;
            state.presetIds[role] = next;
            state[role] = ensureRoleSubState(null);
            state.lastInstruction = state.lastRollTag = '';
            state.lastSyncStatus = '下次抽签时生效';
            delete state.pending;
        }
        if (state.lastMode !== s.imageMode) {
            state.lastMode = s.imageMode;
            state.lastInstruction = state.lastRollTag = '';
            state.lastSyncStatus = '下次抽签时生效';
        }
        return state;
    }

    function showToast(msg) {
        const old = document.querySelector('.cw-toast');
        if (old) old.remove();
        const s = getSettings();
        const el = document.createElement('div');
        el.className = 'cw-toast';
        if (s && s.theme) el.setAttribute('data-cw-theme', s.theme);
        el.textContent = msg;
        document.body.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transition = 'opacity 0.28s ease';
            setTimeout(() => el.remove(), 300);
        }, 2500);
    }

    // ==================== 模糊搜索引擎 ====================

    function isSubsequence(needle, haystack) {
        let i = 0, j = 0;
        while (i < needle.length && j < haystack.length) {
            if (needle[i] === haystack[j]) i++;
            j++;
        }
        return i === needle.length;
    }

    function fuzzyFilterOutfits(list, query, cat, style, season) {
        const base = list.filter(item => {
            if (cat && cat !== 'all' && item.category !== cat) return false;
            if (style && style !== 'all' && item.style !== style) return false;
            if (season && season !== 'all' && item.season !== season) return false;
            return true;
        });

        const q = String(query || '').trim().toLowerCase();
        if (!q) return base;

        const tokens = q.split(/\s+/).filter(Boolean);
        const scored = [];

        for (const item of base) {
            const nameL = (item.name || '').toLowerCase();
            const descL = (item.desc || '').toLowerCase();
            const metaL = `${item.category || ''} ${item.style || ''} ${item.season || ''}`.toLowerCase();
            const enL = (item.enTags || '').toLowerCase();
            const allL = `${nameL} ${metaL} ${descL} ${enL}`;

            let score = 0;
            let matchedAll = true;
            for (const tk of tokens) {
                if (nameL.includes(tk)) {
                    score += nameL === tk ? 20 : 12;
                } else if (metaL.includes(tk)) {
                    score += 8;
                } else if (descL.includes(tk) || enL.includes(tk)) {
                    score += 5;
                } else if (isSubsequence(tk, nameL)) {
                    score += 4;
                } else if (isSubsequence(tk, allL)) {
                    score += 2;
                } else {
                    matchedAll = false;
                    break;
                }
            }
            if (matchedAll) scored.push({ item, score });
        }

        scored.sort((a, b) => b.score - a.score);
        return scored.map(x => x.item);
    }

    // ==================== 抽签与指令生成（随角色卡时代自适应） ====================

    function formatOutfit(item, includeEnTags = false) {
        if (!item) return '';
        let txt = item.desc ? `${item.name}（${item.desc}）` : item.name;
        if (includeEnTags && item.enTags) txt += ` [参考英文Tag: ${item.enTags}]`;
        return txt;
    }

    function allOutfits(role) {
        return currentPreset(role)?.items ?? defaultOutfits(role);
    }

    function defaultOutfits(role) {
        const own = defaultWardrobe(role);
        const s = getSettings();
        if (s.useBuiltins === false) return own;
        const hidden = new Set(s.hiddenDefaults?.[getRolePrefKey(role)] || []);
        const keys = new Set(own.map(x => x.category + '|' + x.name));
        return own.concat(BUILTINS.filter(x => !hidden.has(x.id) &&
            s.categories.includes(x.category) && s.styles.includes(x.style) &&
            !keys.has(x.category + '|' + x.name)));
    }

    function hideDefault(role, item) {
        const s = getSettings();
        s.hiddenDefaults ??= {};
        (s.hiddenDefaults[getRolePrefKey(role)] ??= []).push(item.id);
    }

    function genderKey(role, live) {
        return role === 'user' ? 'user:' + (live.user.avatarId || live.user.name) : 'char:' + live.char.key;
    }

    // 仅基于该人物自己的字段推断。配角、伴侣和对方人设中的性别不作证据。
    function fitValue(v) {
        const text = String(v || '').toLowerCase().trim();
        if (/^(男|男性|男生|男装|男款|男士|male|man|men|m)$/.test(text)) return '男';
        if (/^(女|女性|女生|女装|女款|女士|female|woman|women|f)$/.test(text)) return '女';
        if (/^(通|通用|中性|男女通用|unisex|neutral|不限)$/.test(text)) return '通';
        return '';
    }

    function genderOf(role, live) {
        const person = live[role];
        const override = getSettings().genderPrefs?.[genderKey(role, live)];
        if (['男','女','不限'].includes(override)) return override;
        if (person.isGroup) return '通';
        const direct = fitValue(person.declaredFit);
        if (direct) return direct;
        const label = role === 'char' ? 'char' : 'user';
        const markers = new Set();
        const own = [person.name,'{{'+label+'}}',label,role === 'char' ? '角色' : '玩家'].filter(Boolean);
        const fields = String(person.description || '').split(/[\n，,；;。|]/);
        let other = false;
        for (let line of fields) {
            line = line.trim().replace(/^[\s*#>\-【\[{"']+/,'').replace(/[*"']/g,'').trim();
            if (!line) continue;
            if ((role === 'char' ? /^(?:user|玩家|用户)/i : /^(?:char|角色)/i).test(line) ||
                /^(?:配角|家人|关系网|伴侣|恋人|妻子|丈夫|妹妹|姐姐|哥哥|弟弟|朋友|母亲|父亲|NPC|其他人物)/i.test(line)) { other = true; continue; }
            if (/^(?:姓名|名字|name)\s*[:：=]/i.test(line)) {
                other = !own.some(x => line.toLowerCase().includes(x.toLowerCase()));
                continue;
            }
            const who = own.find(x => line.toLowerCase().startsWith(x.toLowerCase()));
            if (who) {
                line = line.slice(who.length).replace(/^[\s}:：的、\-]+/,'');
                other = false;
            }
            if (other) continue;
            const match = line.match(/^(?:(?:性别|gender|sex)[\s:：=【】\[\]]*|(?:是|为)(?:一个|一名|一位)?\s*)?(男(?:性|生|人|孩|士)?|女(?:性|生|人|孩|士)?|female\b|male\b|woman\b|man\b)(?=$|[\s。\]】,，/；;]|性格|年龄|职业|身高)/i);
            if (match) markers.add(/^(男|male|man)/i.test(match[1]) ? '男' : '女');
        }
        if (!markers.size) for (const tag of person.tags || []) {
            const fit = fitValue(tag);
            if (fit) markers.add(fit);
        }
        return markers.size === 1 ? [...markers][0] : '通';
    }

    // 对旧记录只在读取时推断，避免改写用户原始数据。
    function guessedFit(item) {
        const text = [item.name,item.desc,item.enTags].filter(Boolean).join(' ').replace(/_/g,' ');
        if (/男女通用|男女同款|中性款|\bunisex\b/i.test(text)) return '通';
        const male = /男装|男式|男款|男士|男用|\b(?:menswear|men'?s|male)\b/i.test(text);
        const female = /女装|女式|女款|女士|女用|连衣裙|长裙|半身裙|短裙|吊带裙|百褶裙|礼裙|抹胸裙|裙装|襦裙|文胸|胸罩|比基尼|\b(?:womenswear|women'?s|female|dress(?! shirt| pants| shoes| socks)|skirt|bra|bikini)\b/i.test(text);
        return male === female ? '' : male ? '男' : '女';
    }

    function outfitFit(item) {
        return fitValue(item.fit) || fitValue(item.gender) || fitValue(item.sex) || guessedFit(item) || '通';
    }

    function matchesFit(item, fit) {
        const kind = outfitFit(item);
        return fit === '不限' || kind === '通' || kind === fit;
    }

    function fitLabel(fit) {
        return fit === '通' ? '通用' : ['不限','自动'].includes(fit) ? fit : fit + '装';
    }

    function listOutfits(role, live = getLiveContext()) {
        const fit = genderOf(role,live);
        return allOutfits(role).filter(x => matchesFit(x, fit));
    }

    function wardrobeView(role) {
        return ui.showAllFits ? allOutfits(role) : listOutfits(role);
    }

    function fitHint(role, live) {
        const gender = genderOf(role, live);
        if (gender === '不限') return '款式不限，按该人物自己的设定选衣';
        if (gender === '通') return live[role].isGroup ? '按各出场成员本人设定分别设计，不互换衣着' : '只选中性通用款，不从其他人物推断该人物性别';
        return '该人物选用' + gender + '装或通用款，勿借用另一人物的衣物';
    }


    function rollForRole(role, live) {
        const s = getSettings();
        const state = getRoleState()[role];
        const pref = getPreferredStyles(role);
        const outfits = listOutfits(role,live);
        if (state.nextMode === 'custom' && (state.nextCustomText || state.nextCustomId)) {
            const chosen = outfits.find(x => x.id === state.nextCustomId);
            const text = state.nextCustomText?.trim() || formatOutfit(chosen);
            const tags = state.nextCustomEnTags || chosen?.enTags;
            Object.assign(state, { nextMode:'auto', nextCustomText:'', nextCustomId:'', nextCustomEnTags:'' });
            if (text) {
                state.currentText = text + (tags ? ' [' + tags + ']' : '');
                state.currentMode = 'custom';
                state.currentSource = '自定义';
                return '自定义，正文未指定时本轮直接采用：' + state.currentText;
            }
        }
        const person = live[role];
        const hints = pref.length ? pref : inferStylesFromText(
            [person.description,person.personality,...(person.tags || [])].join(' '), s.styles
        );
        const design = fitHint(role, live) + '。结合当前地点、活动、天气、身份与时代设计一套完整穿搭，按情景决定配色、材质、风格与款式。' +
            (hints.length ? '个人偏好仅供参考：' + hints.slice(0,3).join('、') + '。' : '');
        if (!outfits.length || Math.random() * 100 >= s.wardrobeChance) {
            const focus = pickNonRepeat(['场合的正式程度','当下的行动需求','人物此刻的心境','环境与气候'],state.lastFocus);
            state.lastFocus = focus;
            state.currentMode = 'ai';
            state.currentSource = 'AI 生成';
            state.currentText = live.era.label + ' · ' + fitHint(role,live) + '，结合' + focus + '设计。';
            return 'AI 生成：' + design + '可多考虑' + focus + '。';
        }
        const groups = new Map();
        for (const item of outfits) {
            if (!groups.has(item.category)) groups.set(item.category, []);
            groups.get(item.category).push(item);
        }
        const pairs = [], preview = [];
        for (const [cat, items] of groups) {
            let pool = items.filter(x => s.seasonLock === '自动跟随剧情' || x.season === '四季通用' || x.season === s.seasonLock);
            if (!pool.length) continue;
            const own = pool.filter(x => !x.builtin);
            if (own.length) pool = own;
            const preferred = pool.filter(x => pref.includes(x.style));
            if (preferred.length) pool = preferred;
            const fresh = pool.filter(x => x.id !== state.lastOutfitIds[cat]);
            if (fresh.length) pool = fresh;
            const item = pool[Math.floor(Math.random()*pool.length)];
            state.lastOutfitIds[cat] = item.id;
            pairs.push(cat + (item.season === '四季通用' ? '' : '·' + item.season) + '：' + formatOutfit(item,true));
            preview.push(cat + ' · ' + item.name);
        }
        state.currentText = preview.length ? preview.join('\n') : live.era.label + ' · 按剧情设计';
        state.currentMode = preview.length ? 'wardrobe' : 'ai';
        state.currentSource = preview.length ? '衣柜抽取' : 'AI 生成';
        return preview.length ? '从以下候选中只选一套符合当前场景、时代和季节的服装。均不合适时，' + design + '\n' + pairs.join('\n') : design;
    }

    // 正文模型负责生成原有绘图块。这里仅补充穿搭，不创建新触发词。
    function worldPrompt(userRoll, charRoll, force, live) {
        const s = getSettings();
        const lines = [
            '【衣柜 · 仅供已有生图世界书使用】',
            '仅当原生图规则要求绘图时，才在原有提示词对应人物的服装部分应用下列信息。若本轮无需绘图，忽略本段。',
            '遵循原规则的语言、标记、字段、顺序、次数和出图时机。不要另建图块，不输出本指令或候选清单，不要求在正文描写换装。',
            '只为画面中已出场的人物分别选衣，不添加人物，不混用彼此穿搭。同场连续多图保持一致。保留原有外貌、动作、场景和构图。',
            '优先级：剧情明确的当前衣着 > 本人自定义 > 以下抽签规则。',
            force ? '强制换新：以新方案替换旧服装，避免叠加冲突的服装描述。' :
                '普通抽签：同一场景没有换衣时延续已穿服装，换场、明确换衣或穿着未知时再选新方案。',
            '世界观：' + live.era.label + '。季节：' + s.seasonLock + '。'
        ];
        for (const [role,plan] of [['user',userRoll],['char',charRoll]]) {
            lines.push('■ ' + (role === 'user' ? '玩家' : '角色') + ' · ' + live[role].name + ' · ' + fitLabel(genderOf(role,live)));
            if (s.includeCardContext) {
                const excerpt = buildRoleExcerpt(role,100);
                if (excerpt) lines.push('本人资料参考：' + excerpt);
            }
            lines.push(plan);
        }
        lines.push('只使用符合本场景的那一套，按原生图世界书的格式输出。没有触发生图时正常回复。');
        return lines.join('\n');
    }

    // 只处理本扩展生成的常驻条目，避免旧缓存和正文补充指令同时生效。
    function onLoreLoaded(payload) {
        const s = getSettings();
        if (!s || !payload) return;
        const current = s.imageMode === 'world' ? '' : getRoleState().lastInstruction;
        for (const list of [payload.globalLore,payload.characterLore,payload.chatLore,payload.personaLore]) {
            if (!Array.isArray(list)) continue;
            for (let i = list.length - 1; i >= 0; i--) {
                const item = list[i];
                if (item?.world !== WI_BOOK_NAME || String(item.uid) !== '0' ||
                    item.comment !== '动态衣柜自动生成（请勿手动修改）') continue;
                if (!s.enabled || s.imageMode === 'world' || !s.syncToWorldInfo || !current) list.splice(i,1);
                else list[i] = {...item, content:current, disable:false};
            }
        }
    }

    function buildInstructionText(userRoll, charRoll, force, tag, live) {
        if (getSettings().imageMode === 'world') return worldPrompt(userRoll,charRoll,force,live);
        const s = getSettings();
        const lines = [
            '【动态衣柜 · 本轮穿搭裁决指令】' + tag,
            '世界观：' + live.era.label + '。季节：' + s.seasonLock + '。',
            '只重写实际出场人物的服装提示词，保留人物外貌与动作。将选定的穿搭转成简洁英文标签，替换冲突的默认服装标签。',
            '优先遵循正文明确写出的当前衣着，其次是该人物本轮自定义。',
            force ? '强制换新：其余人物即使场景未变也换用新方案，覆盖上一轮服装。' :
                '普通抽签：同一连续场景且没有换衣情节时，沿用上轮实际穿搭，忽略新候选。仅在换场、换衣或穿着未知时启用新方案。'
        ];
        for (const [role,plan] of [['user',userRoll],['char',charRoll]]) {
            lines.push('■ ' + live[role].name + (role === 'user' ? '（User）' : '（角色）') + ' · ' + fitLabel(genderOf(role,live)));
            const excerpt = s.includeCardContext && buildRoleExcerpt(role,150);
            if (excerpt) lines.push('人设参考：' + excerpt);
            lines.push(plan);
        }
        return lines.join('\n');
    }

    async function syncInstructionToST(instructionText, rollTag) {
        const ctx = getSTContext();
        const s = getSettings();
        const state = getRoleState();
        if (!ctx) return;

        const worldMode = s.imageMode === 'world';
        const activeText = s.enabled ? instructionText : '';
        state.lastInstruction = instructionText;
        if (rollTag) state.lastRollTag = rollTag;

        try {
            if (ctx.chatMetadata && (!worldMode || ctx.chatMetadata.variables?.cute_wardrobe)) {
                if (!ctx.chatMetadata.variables) ctx.chatMetadata.variables = {};
                ctx.chatMetadata.variables['cute_wardrobe'] = worldMode ? '' : activeText;
                if (typeof ctx.saveMetadata === 'function') ctx.saveMetadata();
            }
        } catch (e) {
            console.warn('[WardrobeStudio] 写入变量失败:', e);
        }

        try {
            if (typeof ctx.setExtensionPrompt === 'function') {
                if (worldMode) {
                    ctx.setExtensionPrompt(PROMPT_KEY, activeText, 1, 0, false, 0);
                    state.lastSyncStatus = activeText ? '已为正文模型补充穿搭' : '本轮未注入穿搭';
                } else if (s.enabled && s.injectToMainPrompt && instructionText) {
                    const mainNote = `${instructionText}\n（给正文模型的提示：请在不打断剧情的前提下，自然带过本轮换装或穿着细节。）`;
                    ctx.setExtensionPrompt(PROMPT_KEY, mainNote, 1, 0, false, 0);
                } else {
                    ctx.setExtensionPrompt(PROMPT_KEY, '', 1, 0, false, 0);
                }
            } else if (worldMode) state.lastSyncStatus = '正文提示接口不可用，请检查酒馆版本';
        } catch (e) {
            if (worldMode) state.lastSyncStatus = '正文提示写入异常，请检查酒馆控制台';
            console.warn('[WardrobeStudio] setExtensionPrompt 失败:', e);
        }

        if (worldMode) {
            saveSettings();
            return;
        }
        if (s.syncToWorldInfo) {
            try {
                const headers = typeof ctx.getRequestHeaders === 'function'
                    ? ctx.getRequestHeaders()
                    : { 'Content-Type': 'application/json' };

                const wiPayload = {
                    name: WI_BOOK_NAME,
                    data: {
                        entries: {
                            "0": {
                                uid: 0,
                                key: ["换装", "衣服", "穿搭", "服装"],
                                keysecondary: [],
                                comment: "动态衣柜自动生成（请勿手动修改）",
                                content: s.enabled ? instructionText : "",
                                constant: true,
                                selective: false,
                                order: 999,
                                position: 0,
                                disable: !s.enabled,
                                probability: 100,
                                useProbability: true
                            }
                        }
                    }
                };

                const resp = await fetch('/api/worldinfo/edit', {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(wiPayload)
                });

                if (resp.ok) {
                    let verified = false;
                    try {
                        const getResp = await fetch('/api/worldinfo/get', {
                            method: 'POST',
                            headers,
                            body: JSON.stringify({ name: WI_BOOK_NAME })
                        });
                        if (getResp.ok) {
                            const getData = await getResp.json();
                            const saved = getData?.entries?.['0']?.content ? String(getData.entries['0'].content) : '';
                            if (!s.enabled || (rollTag && saved.includes(rollTag)) || (!rollTag && saved.length > 0)) {
                                verified = true;
                            }
                        }
                    } catch (_) {}

                    state.lastSyncStatus = verified
                        ? `已同步并校验世界书「${WI_BOOK_NAME}」`
                        : `世界书写入已返回成功（请核对蓝灯条目）`;
                } else {
                    state.lastSyncStatus = `世界书写入异常 (${resp.status})`;
                }
            } catch (err) {
                console.warn('[WardrobeStudio] 世界书同步失败:', err);
                state.lastSyncStatus = '世界书接口不可用，已写入变量兜底';
            }
        } else {
            state.lastSyncStatus = '已关闭世界书同步（仅变量生效）';
        }

        saveSettings();
    }

    // 同一轮的消息发送和生成开始共用一次抽签。手动抽的结果在生成时再同步一次。
    let lastEvent;
    let syncQueue = Promise.resolve();
    function enqueueSync(text, tag) {
        const key = chatKey();
        const mode = getSettings().imageMode;
        const run = () => key === chatKey() && mode === getSettings().imageMode ? syncInstructionToST(text,tag) : undefined;
        syncQueue = syncQueue.then(run,run);
        return syncQueue;
    }
    function chatKey(live = getLiveContext(), includePresets = true) {
        const ctx = getSTContext();
        return JSON.stringify([live.char.key,ctx.getCurrentChatId?.() || ctx.chatId || '',
            genderKey('user',live),genderOf('user',live),genderOf('char',live),getSettings().userWardrobeMode,
            ...(includePresets ? [presetStore('user').active,presetStore('char').active] : [])]);
    }
    function clearPending() {
        delete getRoleState().pending;
        lastEvent = null;
    }
    async function triggerRollAndSync(mode = 'auto') {
        const s = getSettings();
        const manual = mode === 'normal' || mode === 'force';
        if (!s?.enabled) {
            if (manual) showToast('请先开启衣柜');
            return;
        }
        const live = getLiveContext(), st = getRoleState(), key = chatKey();
        if (!manual) {
            const now = Date.now();
            if (lastEvent?.key === key && lastEvent.mode !== mode &&
                (lastEvent.mode === 'sent' || now - lastEvent.time < 6000)) {
                lastEvent = null;
                return syncQueue;
            }
            lastEvent = {key,mode,time:now};
        } else lastEvent = null;
        const reuse = !manual && st.pending?.key === key;
        const force = reuse ? st.pending.force : mode === 'force';
        const tag = reuse ? st.pending.tag : 'roll#' + generateId();
        const user = reuse && st.pending.user ? st.pending.user : rollForRole('user', live);
        const char = reuse && st.pending.char ? st.pending.char : rollForRole('char', live);
        const instruction = buildInstructionText(user,char,force,tag,live);
        if (manual) st.pending = {key,force,tag,user,char};
        else delete st.pending;
        ui.reveal = {user:s.revealDrawResult,char:s.revealDrawResult,preview:false};
        ui.editRole = '';
        saveSettings();
        if (ui.activeTab === 'board') renderBoardPanel();
        await enqueueSync(instruction,tag);
        if (manual && key === chatKey()) {
            const status = document.querySelector('#cw-panel-board .cw-guide small');
            if (status) status.textContent = '同步状态 · ' + st.lastSyncStatus;
            showToast(/异常|不可用/.test(st.lastSyncStatus) ? st.lastSyncStatus :
                (force ? '已抽签，下一轮换新' : '已抽签，同场景沿用原穿搭'));
        }
    }

    // ==================== 通用 LLM API 调用（识图 & 按当前角色卡生成衣柜） ====================

    function normalizeOpenAIEndpoint(rawUrl) {
        let u = String(rawUrl || '').trim().replace(/\/+$/, '');
        if (!u) return '';
        if (/\/chat\/completions$/i.test(u)) return u;
        if (/\/v1(\beta\/openai)?$/i.test(u) || /\/api\/v1$/i.test(u)) return `${u}/chat/completions`;
        return `${u}/v1/chat/completions`;
    }

    function normalizeOpenAIModelsEndpoint(rawUrl) {
        let u = String(rawUrl || '').trim().replace(/\/+$/, '');
        if (!u) return '';
        if (/\/chat\/completions$/i.test(u)) return u.replace(/\/chat\/completions$/i, '/models');
        if (/\/models$/i.test(u)) return u;
        if (/\/v1(\beta\/openai)?$/i.test(u) || /\/api\/v1$/i.test(u)) return `${u}/models`;
        return `${u}/v1/models`;
    }

    function extractJsonFromText(text, expectArray = false) {
        const cleaned = String(text || '').trim();
        const fence = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
        const target = fence ? fence[1].trim() : cleaned;
        const openCh = expectArray ? '[' : '{';
        const closeCh = expectArray ? ']' : '}';
        const start = target.indexOf(openCh);
        const end = target.lastIndexOf(closeCh);
        if (start !== -1 && end > start) {
            try {
                return JSON.parse(target.slice(start, end + 1));
            } catch (_) {}
        }
        return null;
    }

    async function callConfiguredLLM({ promptText, imageDataUrl = null, temperature = 0.4 }) {
        const s = getSettings();
        const api = s.visionApi || {};
        const provider = api.provider || 'openai';
        const baseUrl = String(api.baseUrl || '').trim();
        const apiKey = String(api.apiKey || '').trim();
        const model = String(api.model || '').trim();

        if (!apiKey) throw new Error('请先在「设置 → API 设置」填写 API Key');
        if (!model) throw new Error('请先在「设置 → API 设置」填写模型名称');
        if (provider === 'openai' && !baseUrl) throw new Error('请先在「设置 → API 设置」填写 API 地址');

        if (provider === 'gemini') {
            const root = baseUrl ? baseUrl.replace(/\/+$/, '') : 'https://generativelanguage.googleapis.com';
            const endpoint = /generateContent/.test(root)
                ? `${root}${root.includes('?') ? '&' : '?'}key=${encodeURIComponent(apiKey)}`
                : `${root}/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

            const parts = [{ text: promptText }];
            if (imageDataUrl) {
                const base64Data = imageDataUrl.includes(',') ? imageDataUrl.split(',')[1] : imageDataUrl;
                parts.push({ inline_data: { mime_type: 'image/jpeg', data: base64Data } });
            }

            const resp = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts }],
                    generationConfig: { temperature }
                })
            });

            if (!resp.ok) {
                const errText = await resp.text().catch(() => '');
                throw new Error(`Gemini 接口报错 (${resp.status})：${errText.slice(0, 140) || '请检查地址、Key 或模型名'}`);
            }
            const json = await resp.json();
            return json?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
        }

        const endpoint = normalizeOpenAIEndpoint(baseUrl);
        const content = imageDataUrl
            ? [{ type: 'text', text: promptText }, { type: 'image_url', image_url: { url: imageDataUrl } }]
            : promptText;

        const resp = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model,
                temperature,
                messages: [{ role: 'user', content }]
            })
        });

        if (!resp.ok) {
            const errText = await resp.text().catch(() => '');
            throw new Error(`接口报错 (${resp.status})：${errText.slice(0, 140) || '请检查地址、Key 或模型配置'}`);
        }
        const json = await resp.json();
        const msg = json?.choices?.[0]?.message?.content;
        return Array.isArray(msg) ? msg.map(c => c.text || '').join('') : String(msg || '');
    }

    function compressImageToDataUrl(file, maxSide = 1024, quality = 0.82) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('读取图片失败'));
            fileInp.value = '';
            reader.onerror = () => showToast('文件读取失败');
            reader.onload = async () => {
                const img = new Image();
                img.onerror = () => reject(new Error('图片解码失败，请换用 JPG/PNG 图片'));
                img.onload = () => {
                    let w = img.naturalWidth || img.width;
                    let h = img.naturalHeight || img.height;
                    if (w > maxSide || h > maxSide) {
                        if (w >= h) { h = Math.round((h * maxSide) / w); w = maxSide; }
                        else { w = Math.round((w * maxSide) / h); h = maxSide; }
                    }
                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx2d = canvas.getContext('2d');
                    ctx2d.fillStyle = '#ffffff';
                    ctx2d.fillRect(0, 0, w, h);
                    ctx2d.drawImage(img, 0, 0, w, h);
                    resolve(canvas.toDataURL('image/jpeg', quality));
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    async function analyzeOutfitImage(dataUrl) {
        const s = getSettings();
        const includeEn = !!s.visionApi?.includeEnglishTags;
        const enHint = includeEn
            ? '同时生成简短准确的 Danbooru / NovelAI 英文服装标签（仅服装/鞋袜/配饰，不含画风/人物五官发色/背景）。'
            : 'enTags 字段可留空字符串。';

        const promptText = [
            '你是一位专业的服装造型与生图提示词助手。请只分析图片中的【服装、鞋袜与配饰】，忽略背景、水印与人物身份/长相/发型（发饰/头饰/帽子除外）。',
            '严格输出一个 JSON 对象，不要附加任何解释或多余文字：',
            '{',
            '  "fit": "仅根据衣物款式填 男、女 或 通，无法判断填通，不判断照片中人物性别",',
            '  "name": "简短中文穿搭名称（10-20字，概括颜色与主款式）",',
            '  "desc": "细腻准确的中文描述（面料材质、剪裁版型、叠穿层次、领口袖口细节、配色、鞋袜与配饰）",',
            `  "category": "从以下类别选最匹配的一个：${s.categories.join('、')}",`,
            '  "season": "从以下选最匹配的一个：四季通用、春季、夏季、秋季、冬季",',
            `  "style": "从以下风格选最匹配的一个：${s.styles.join('、')}",`,
            '  "enTags": "逗号分隔的简短英文服装 Tag"',
            '}',
            enHint
        ].join('\n');

        const rawReply = await callConfiguredLLM({ promptText, imageDataUrl: dataUrl, temperature: 0.3 });
        if (!rawReply.trim()) throw new Error('接口返回为空，可能该模型不支持图片理解');

        const parsed = extractJsonFromText(rawReply, false);
        if (parsed && (parsed.name || parsed.desc)) {
            return normalizeOutfit({
                fit: guessedFit(parsed) || fitValue(parsed.fit),
                name: parsed.name || '图片识别穿搭',
                desc: parsed.desc || '',
                category: s.categories.includes(parsed.category) ? parsed.category : s.categories[0],
                season: SEASONS.includes(parsed.season) ? parsed.season : '四季通用',
                style: s.styles.includes(parsed.style) ? parsed.style : '通用/百搭',
                enTags: includeEn ? String(parsed.enTags || '') : ''
            });
        }
        return normalizeOutfit({
            name: '图片识别穿搭',
            desc: rawReply.trim().slice(0, 320),
            category: s.categories[0],
            season: '四季通用',
            style: '通用/百搭',
            enTags: ''
        });
    }

    async function generateOutfitsFromCurrentCard(targetRole, count, chosenCats, extraHint) {
        const s = getSettings();
        const liveCtx = getLiveContext();
        const includeEn = !!s.visionApi?.includeEnglishTags;

        const targetFit = genderOf(targetRole,liveCtx);
        const targetName = targetRole === 'user' ? liveCtx.user.name : liveCtx.char.name;
        const targetInfo = targetRole === 'user'
            ? (liveCtx.user.description || '（当前 User Persona 未填写详细描述，请结合对方角色卡的时代与氛围设计）')
            : [
                liveCtx.char.tags.length ? `标签：${liveCtx.char.tags.join('、')}` : '',
                liveCtx.char.description ? `描述：${cleanCardText(liveCtx.char.description, liveCtx.user.name, liveCtx.char.name, 1000)}` : '',
                liveCtx.char.personality ? `性格：${cleanCardText(liveCtx.char.personality, liveCtx.user.name, liveCtx.char.name, 300)}` : '',
                liveCtx.char.scenario ? `场景：${cleanCardText(liveCtx.char.scenario, liveCtx.user.name, liveCtx.char.name, 260)}` : ''
            ].filter(Boolean).join('\n') || '（当前角色卡描述为空）';

        const worldRef = targetRole === 'user'
            ? [
                `对方角色卡名：${liveCtx.char.name}`,
                `世界观：${liveCtx.era.label}`,
                liveCtx.char.tags.length ? `世界观标签：${liveCtx.char.tags.slice(0, 10).join('、')}` : '',
                liveCtx.char.scenario ? `剧情场景：${cleanCardText(liveCtx.char.scenario, liveCtx.user.name, liveCtx.char.name, 240)}` : ''
            ].filter(Boolean).join('\n')
            : `世界观：${liveCtx.era.label}`;

        const prefStyles = getPreferredStyles(targetRole);
        const catInstruction = chosenCats.length > 0
            ? `必须仅从以下场景类别中分配：${chosenCats.join('、')}。`
            : `请从以下类别中合理挑选并多样覆盖（贴合时代与人设）：${s.categories.join('、')}。`;

        const promptText = [
            `你是一位专业的角色服装设计师。请严格根据下方从酒馆实时读取的【${targetRole === 'user' ? 'User 人设' : '角色卡'}】资料，为「${targetName}」设计 ${count} 套互不重复、高度贴合世界观/身份/性别/气质的服装。`,
            '',
            `【目标人物资料】`,
            targetInfo,
            '',
            `【环境参考】`,
            worldRef,
            fitHint(targetRole,liveCtx) + '。按每个场景的活动与环境独立设计，不固定材质、配色和风格。',
            prefStyles.length ? `【风格偏好，仅供参考】：${prefStyles.join('、')}` : '',
            catInstruction,
            extraHint ? `【额外要求】：${extraHint}` : '',
            '',
            `输出要求：严格只输出一个 JSON 数组（长度为 ${count}），不要附加解释文字，每项格式：`,
            `{`,
            `  "fit": "款式填男、女或通。当前对象：${fitLabel(targetFit)}。只参考目标本人，不借用环境参考中其他人物的性别。",`,
            `  "name": "简短中文名称（8-18字，含主色与款式）",`,
            `  "desc": "具体中文细节（材质、版型、层叠、配饰与鞋履，避免空洞形容词）",`,
            `  "category": "类别名（严格取自可用列表）",`,
            `  "season": "四季通用 / 春季 / 夏季 / 秋季 / 冬季",`,
            `  "style": "风格名（严格取自：${s.styles.join('、')}）",`,
            `  "enTags": "${includeEn ? '简短准确的英文服装 Tag，不含人物外貌/画风' : ''}"`,
            `}`
        ].filter(Boolean).join('\n');

        const rawReply = await callConfiguredLLM({ promptText, temperature: 0.75 });
        const arr = extractJsonFromText(rawReply, true);
        if (!Array.isArray(arr) || arr.length === 0) {
            throw new Error('模型未返回有效的 JSON 服装数组，请重试或换个指令遵循更好的模型');
        }

        const results = [];
        for (const raw of arr) {
            if (!raw || !raw.name) continue;
            const explicit = fitValue(raw.fit) || fitValue(raw.gender);
            const guess = guessedFit(raw);
            if ([explicit,guess].some(f => f && !matchesFit({fit:f},targetFit))) continue;
            results.push(normalizeOutfit({
                fit: guess || explicit || (targetFit === '不限' ? '通' : targetFit),
                name: raw.name,
                desc: raw.desc || '',
                category: s.categories.includes(raw.category) ? raw.category : (chosenCats[0] || s.categories[0]),
                season: SEASONS.includes(raw.season) ? raw.season : '四季通用',
                style: s.styles.includes(raw.style) ? raw.style : (prefStyles[0] || '通用/百搭'),
                enTags: includeEn ? String(raw.enTags || '') : ''
            }));
        }
        if (results.length === 0) throw new Error('没有符合当前款式的有效条目，请检查「分类风格」里的穿搭设置');
        return results;
    }

    function probeSillyTavernApi() {
        const ctx = getSTContext();
        const s = getSettings();
        const found = [];

        try {
            const oai = ctx?.chatCompletionSettings;
            if (oai) {
                if (oai.custom_url && !s.visionApi.baseUrl) {
                    s.visionApi.baseUrl = String(oai.custom_url);
                    s.visionApi.provider = 'openai';
                    found.push('自定义API地址');
                } else if (oai.reverse_proxy && !s.visionApi.baseUrl) {
                    s.visionApi.baseUrl = String(oai.reverse_proxy);
                    s.visionApi.provider = 'openai';
                    found.push('反向代理地址');
                }
                const modelCand = oai.custom_model || oai.google_model || oai.openai_model || '';
                if (modelCand && !s.visionApi.model) {
                    s.visionApi.model = String(modelCand);
                    found.push('模型名');
                }
            }
        } catch (_) {}

        try {
            const extAll = ctx?.extensionSettings || {};
            for (const [k, v] of Object.entries(extAll)) {
                if (!/chatu8|chatu|draw|image/i.test(k) || !v || typeof v !== 'object') continue;
                const flat = JSON.stringify(v);
                if (!s.visionApi.baseUrl) {
                    const urlM = flat.match(/"(?:api_?url|base_?url|url|endpoint)"\s*:\s*"(https?:\/\/[^"]+)"/i);
                    if (urlM) { s.visionApi.baseUrl = urlM[1]; found.push(`${k} 地址`); }
                }
                if (!s.visionApi.model) {
                    const modM = flat.match(/"(?:model|llm_?model|api_?model)"\s*:\s*"([^"]+)"/i);
                    if (modM && !/nai|novelai|sd/i.test(modM[1])) { s.visionApi.model = modM[1]; found.push(`${k} 模型`); }
                }
            }
        } catch (_) {}

        saveSettings();
        return found;
    }

    // ==================== 弹窗壳与主题 ====================

    function applyTheme() {
        const s = getSettings();
        const overlay = document.getElementById('cw-modal-overlay');
        if (overlay && s) overlay.setAttribute('data-cw-theme', s.theme || 'slate');
    }

    function createModalShell() {
        if (document.getElementById('cw-modal-overlay')) return;

        const overlay = document.createElement('div');
        overlay.id = 'cw-modal-overlay';
        overlay.setAttribute('data-cw-theme', getSettings().theme || 'slate');
        overlay.innerHTML = `
            <div id="cw-modal-card" role="dialog" aria-modal="true" aria-label="衣柜 Studio" tabindex="-1">
                <div class="cw-header">
                    <div class="cw-brand">
                        <div class="cw-brand-mark">${ICONS.hanger}</div>
                        <div class="cw-brand-title">
                            <h2>衣柜 Studio</h2>
                            <span class="cw-ver-pill">v${VERSION}</span>
                        </div>
                    </div>
                    <div class="cw-header-right">
                        <label class="cw-switch" title="开启或暂停自动换装">
                            <input type="checkbox" id="cw-master-toggle">
                            <span class="cw-switch-track"></span>
                            <span id="cw-master-label">已开启</span>
                        </label>
                        <button class="cw-icon-btn" id="cw-close-btn" title="关闭">${ICONS.close}</button>
                    </div>
                </div>

                <div class="cw-tabs">
                    <button class="cw-tab-btn" data-tab="board">${ICONS.dashboard}<span>看板</span></button>
                    <button class="cw-tab-btn" data-tab="wardrobe">${ICONS.wardrobe}<span>衣柜</span></button>
                    <button class="cw-tab-btn" data-tab="taxonomy">${ICONS.tags}<span>分类风格</span></button>
                    <button class="cw-tab-btn" data-tab="settings">${ICONS.settings}<span>设置</span></button>
                </div>

                <div class="cw-body">
                    <div class="cw-tab-panel" id="cw-panel-board"></div>
                    <div class="cw-tab-panel" id="cw-panel-wardrobe"></div>
                    <div class="cw-tab-panel" id="cw-panel-taxonomy"></div>
                    <div class="cw-tab-panel" id="cw-panel-settings"></div>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
        overlay.querySelector('#cw-close-btn').addEventListener('click', closeModal);

        overlay.querySelector('#cw-master-toggle').addEventListener('change', async (e) => {
            const s = getSettings();
            s.enabled = e.target.checked;
            overlay.querySelector('#cw-master-label').textContent = s.enabled ? '已开启' : '已暂停';
            saveSettings();
            await enqueueSync(getRoleState().lastInstruction || '', getRoleState().lastRollTag || '');
            showToast(s.enabled ? '已开启自动穿搭联动' : '已暂停自动穿搭联动');
        });

        overlay.querySelectorAll('.cw-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                ui.editRole = '';
                overlay.querySelector('.cw-body').scrollTop = 0;
                ui.showAllFits = false;
                ui.managePresets = false;
                ui.activeTab = btn.getAttribute('data-tab');
                renderActiveTab();
            });
        });
    }

    // 打开期间只让聊天输入框暂时失去焦点，不修改草稿或衣柜内的输入控件。
    let suspendedComposer = null;

    function openModal() {
        createModalShell();
        ui.editRole = '';
        ui.showAllFits = false;
        applyTheme();
        const s = getSettings();
        ui.reveal.user = s.revealDrawResult;
        ui.reveal.char = s.revealDrawResult;
        ui.reveal.preview = false;
        renderActiveTab();
        const overlay = document.getElementById('cw-modal-overlay');
        const composer = document.getElementById('send_textarea');
        if (composer && document.activeElement === composer) composer.blur();
        if (composer && 'inert' in composer && !composer.inert) {
            composer.inert = true;
            suspendedComposer = composer;
        }
        overlay.classList.add('cw-open');
        overlay.querySelector('#cw-modal-card').focus({ preventScroll: true });
    }

    function closeModal() {
        cancelDestinations?.();
        ui.managePresets = false;
        const el = document.getElementById('cw-modal-overlay');
        if (el) el.classList.remove('cw-open');
        if (suspendedComposer) {
            suspendedComposer.inert = false;
            suspendedComposer = null;
        }
    }

    function renderActiveTab() {
        const overlay = document.getElementById('cw-modal-overlay');
        if (!overlay) return;
        const s = getSettings();
        if (!s) return;

        applyTheme();

        const toggle = overlay.querySelector('#cw-master-toggle');
        const label = overlay.querySelector('#cw-master-label');
        if (toggle) toggle.checked = s.enabled;
        if (label) label.textContent = s.enabled ? '已开启' : '已暂停';

        overlay.querySelectorAll('.cw-tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-tab') === ui.activeTab);
        });
        overlay.querySelectorAll('.cw-tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `cw-panel-${ui.activeTab}`);
        });

        if (ui.activeTab === 'board') renderBoardPanel();
        else if (ui.activeTab === 'wardrobe') renderWardrobePanel();
        else if (ui.activeTab === 'taxonomy') renderTaxonomyPanel();
        else if (ui.activeTab === 'settings') renderSettingsPanel();
    }

    // ==================== 实时读取状态条（证明零内置、全动态读取） ====================

    function renderContextReaderBarHtml(liveCtx) {
        const { user, char, era } = liveCtx;
        const uExcerpt = cleanCardText(user.description, user.name, char.name, 220);
        const cExcerpt = buildRoleExcerpt('char', 240);

        const detailHtml = ui.showContextDetail ? `
            <div class="cw-context-detail">
                <div class="cw-ctx-box">
                    <div class="cw-ctx-box-title">
                        <span>User 人设 · ${escapeHtml(user.name)}</span>
                        <span class="cw-status-badge">${escapeHtml(user.sourceLabel)}</span>
                    </div>
                    <div class="cw-ctx-excerpt">${escapeHtml(uExcerpt || '未填写 Persona 描述（插件仍会自动读取姓名，并在抽签/AI 生成时结合当前角色卡的世界观）。')}</div>
                </div>
                <div class="cw-ctx-box">
                    <div class="cw-ctx-box-title">
                        <span>角色卡 · ${escapeHtml(char.name)}</span>
                        <span class="cw-status-badge">${escapeHtml(char.sourceLabel)}</span>
                    </div>
                    ${char.isGroup && char.memberNames.length ? `<div style="font-size:11px; color:var(--cw-accent-text);">群成员：${escapeHtml(char.memberNames.join('、'))}</div>` : ''}
                    <div class="cw-ctx-excerpt">${escapeHtml(cExcerpt || '未检测到角色卡详情，请确认已打开角色对话窗口。')}</div>
                </div>
            </div>
        ` : '';

        return `
            <div class="cw-context-bar">
                <div class="cw-context-summary">
                    <div class="cw-context-pills">
                        <span style="display:inline-flex; align-items:center; gap:4px; font-weight:500; color:var(--cw-text-sub);">${ICONS.card}实时读取</span>
                        <span class="cw-ctx-pill ${user.hasProfile ? '' : 'warn'}" title="当前读取的 User Persona">User：${escapeHtml(user.name)}</span>
                        <span class="cw-ctx-pill ${char.hasCard ? '' : 'warn'}" title="当前读取的角色卡">角色：${escapeHtml(char.name)}</span>
                        <span class="cw-ctx-pill era">${escapeHtml(era.label)}</span>
                    </div>
                    <div style="display:flex; gap:5px; flex-shrink:0;">
                        <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-ctx-toggle">${ui.showContextDetail ? '收起详情' : '查看详情'}</button>
                        <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-ctx-refresh" title="重新从酒馆读取当前角色卡与 User 人设">${ICONS.refresh}</button>
                    </div>
                </div>
                ${detailHtml}
            </div>
        `;
    }

    function bindContextReaderBar(panel, rerenderFn) {
        panel.querySelector('#cw-ctx-toggle')?.addEventListener('click', () => {
            ui.showContextDetail = !ui.showContextDetail;
            rerenderFn();
        });
        panel.querySelector('#cw-ctx-refresh')?.addEventListener('click', () => {
            const lc = getLiveContext();
            showToast(`已刷新读取：${lc.user.name} · ${lc.char.name}（${lc.era.label}）`);
            rerenderFn();
        });
    }

    // ==================== Tab 1：看板 ====================

    function renderCustomPickerHtml(roleKey) {
        const s = getSettings();
        const st = getRoleState()[roleKey];
        const pk = ui.picker[roleKey];
        const selectedPreview = st.nextMode === 'custom' && st.nextCustomText ? `
            <div class="cw-custom-selected">
                <div class="cw-custom-selected-info">
                    <div class="cw-custom-selected-label">已指定</div>
                    <div>${escapeHtml(st.nextCustomText)}</div>
                    ${st.nextCustomEnTags ? `<div class="cw-outfit-tags-en">${escapeHtml(st.nextCustomEnTags)}</div>` : ''}
                </div>
                <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs cw-clear-custom" data-role="${roleKey}">清除</button>
            </div>
        ` : '';

        return `
            <div class="cw-custom-panel">
                ${selectedPreview}
                <div class="cw-search-row">
                    <span class="cw-search-icon">${ICONS.search}</span>
                    <input type="text" class="cw-input cw-picker-search" data-role="${roleKey}"
                        placeholder="搜索穿搭"
                        value="${escapeHtml(pk.q)}">
                </div>
                <div class="cw-filter-mini-grid">
                    <select class="cw-select cw-picker-cat" data-role="${roleKey}">
                        <option value="all">全部类别</option>
                        ${s.categories.map(c => `<option value="${escapeHtml(c)}" ${pk.cat === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
                    </select>
                    <select class="cw-select cw-picker-style" data-role="${roleKey}">
                        <option value="all">全部风格</option>
                        ${s.styles.map(stName => `<option value="${escapeHtml(stName)}" ${pk.style === stName ? 'selected' : ''}>${escapeHtml(stName)}</option>`).join('')}
                    </select>
                    <select class="cw-select cw-picker-season" data-role="${roleKey}">
                        <option value="all">全部季节</option>
                        ${SEASONS.map(sea => `<option value="${sea}" ${pk.season === sea ? 'selected' : ''}>${sea}</option>`).join('')}
                    </select>
                </div>
                <div class="cw-picker-list" data-role="${roleKey}">${pickerResults(roleKey)}</div>
                <div class="cw-write">
                    <input type="text" class="cw-input cw-custom-text-input" placeholder="手写穿搭" value="${escapeHtml(st.nextCustomText || '')}">
                    <button type="button" class="cw-btn cw-btn-primary cw-btn-sm cw-apply-text">确定</button>
                </div>
                <div class="cw-write">
                    ${ui.customVision[roleKey]?.busy ? '<span>识别中…</span><button type="button" class="cw-btn cw-btn-ghost cw-clear-vision">取消</button>' :
                    `<label class="cw-btn cw-btn-soft cw-btn-xs">图片识别<input type="file" accept="image/*" class="cw-custom-vision-file" hidden></label>
                    <label><input type="checkbox" class="cw-save-photo"> 同时存入衣柜</label>`}
                </div>
            </div>
        `;
    }

    function ratioLabel(n) {
        const gcd = (a,b) => b ? gcd(b,a%b) : a;
        const d = gcd(n,100);
        return '衣柜抽取和 AI 生成概率 ' + n/d + ':' + (100-n)/d;
    }

    function guideHtml() {
        if (getSettings().imageMode === 'world') return `<details class="cw-guide"><summary>新手指引</summary>
            <p>保留原生图世界书和配套的提示词识别规则。关闭智绘姬独立生成提示词的功能，保留原有出图后端。</p>
            <p>此模式无需挂载「${WI_BOOK_NAME}」。如旧版酒馆仍有重复提示，请在全局世界书取消勾选这一项。</p>
            <p>正常聊天即可。「抽签」保留同场景衣着，「强制换新」替换旧衣服。原规则不要求出图时不会额外要求出图。</p>
            <small>同步状态 · ${escapeHtml(getRoleState().lastSyncStatus)}</small>
        </details>`;
        return `<details class="cw-guide"><summary>新手指引</summary>
            <ol>
                <li>打开角色对话，在看板点一次「抽签」。</li>
                <li>在酒馆的全局世界书中勾选「${WI_BOOK_NAME}」。已有此条目且已启用可跳过。</li>
                <li>回到聊天，正常发送消息，配合智绘姬生图。</li>
            </ol>
            <p>抽签只刷新候选，同场景沿用原穿搭。想立即换掉旧衣服，点「强制换新」。</p>
            <p>点名字查看候选。点「自定义」选一套或手写，下一轮优先使用一次。世界观和男女装在「分类风格」调整。</p>
            <p>内置款可直接使用。只有识图和批量建衣柜需要单独配置 API。</p>
            <small>同步状态 · ${escapeHtml(getRoleState().lastSyncStatus)}</small>
        </details>`;
    }

    function renderRoleCard(role, name) {
        const state = getRoleState()[role];
        const custom = state.nextMode === 'custom' && state.nextCustomText;
        const expanded = ui.reveal[role];
        const editing = ui.editRole === role;
        const text = custom || state.currentText || '暂无结果，点下方「抽签」开始。';
        return `<section class="cw-person">
            <div class="cw-person-line">
                <button type="button" class="cw-disclose" data-role="${role}" aria-expanded="${expanded}" title="展开或收起穿搭">
                    <span class="cw-arrow"></span><span class="cw-person-meta">${role === 'user' ? '我' : '角色'}</span>
                    <strong>${escapeHtml(name)}</strong>${custom ? '<small>已指定</small>' : ''}
                </button>
                <button type="button" class="cw-btn cw-btn-sm ${editing || custom ? 'cw-btn-soft' : 'cw-btn-ghost'} cw-custom-toggle" data-role="${role}" aria-expanded="${editing}">自定义</button>
            </div>
            ${expanded ? `<div class="cw-result">${custom ? '下次指定' : state.currentText ? escapeHtml(state.currentSource) : ''}<div>${escapeHtml(text)}</div></div>` : ''}
            ${editing ? renderCustomPickerHtml(role) : ''}
        </section>`;
    }

    function setCustom(role, item) {
        const st = getRoleState();
        if (st.pending?.key === chatKey()) {
            st.pending[role] = '';
            st.pending.tag = 'roll#' + generateId();
            lastEvent = null;
        } else clearPending();
        const state = st[role];
        Object.assign(state, {
            nextCustomId: item?.id || '',
            nextCustomText: item ? formatOutfit(item) : '',
            nextCustomEnTags: item?.enTags || '',
            nextMode: item ? 'custom' : 'auto'
        });
        ui.editRole = '';
        ui.reveal[role] = false;
        ui.customVision[role] = null;
        saveSettings();
        renderBoardPanel();
    }

    function renderBoardPanel() {
        const panel = document.getElementById('cw-panel-board');
        if (!panel) return;
        const s = getSettings(), live = getLiveContext();
        const pending = getRoleState().pending;
        panel.innerHTML = `
            <div class="cw-board-top">
                <span>${escapeHtml(ratioLabel(s.wardrobeChance))}</span>
                <select id="cw-quick-season" aria-label="季节" class="cw-select">
                    <option value="自动跟随剧情">季节 · 自动</option>
                    ${SEASONS.map(sea => `<option value="${sea}" ${s.seasonLock === sea ? 'selected' : ''}>${sea}</option>`).join('')}
                </select>
            </div>
            <div class="cw-people">
                ${renderRoleCard('user',live.user.name)}
                ${renderRoleCard('char',live.char.name)}
            </div>
            <div class="cw-board-actions">
                <button type="button" id="cw-roll-normal" class="cw-btn cw-btn-primary" title="刷新候选，同场景保留原穿搭">抽签</button>
                <button type="button" id="cw-reroll-now" class="cw-btn cw-btn-ghost" title="重新抽取，下一轮覆盖旧穿搭">强制换新</button>
            </div>
            ${pending?.force && pending.key === chatKey() ? '<div class="cw-hint">下一轮强制换新，点「抽签」可恢复普通模式。</div>' : ''}
            ${guideHtml()}
        `;
        panel.querySelectorAll('.cw-disclose').forEach(btn => btn.onclick = () => {
            const role = btn.dataset.role;
            ui.reveal[role] = !ui.reveal[role];
            renderBoardPanel();
        });
        panel.querySelectorAll('.cw-custom-toggle').forEach(btn => btn.onclick = () => {
            ui.editRole = ui.editRole === btn.dataset.role ? '' : btn.dataset.role;
            renderBoardPanel();
        });
        panel.querySelector('#cw-roll-normal').onclick = () => triggerRollAndSync('normal');
        panel.querySelector('#cw-reroll-now').onclick = () => triggerRollAndSync('force');
        panel.querySelector('#cw-quick-season').onchange = e => {
            s.seasonLock = e.target.value;
            clearPending();
            saveSettings();
            renderBoardPanel();
        };
        const role = ui.editRole;
        if (!role) return;
        const pk = ui.picker[role];
        for (const [key,cls] of Object.entries({q:'search',cat:'cat',style:'style',season:'season'})) {
            const el = panel.querySelector('.cw-picker-' + cls);
            el.addEventListener(key === 'q' ? 'input' : 'change', () => {
                pk[key] = el.value;
                panel.querySelector('.cw-picker-list').innerHTML = pickerResults(role);
            });
        }
        panel.querySelector('.cw-picker-list').onclick = e => {
            const btn = e.target.closest('.cw-picker-item');
            if (!btn) return;
            const found = listOutfits(role).find(x => x.id === btn.dataset.id);
            if (found) setCustom(role, found);
        };
        const field = panel.querySelector('.cw-custom-text-input');
        const apply = () => {
            if (!field.value.trim()) return showToast('请填写穿搭');
            const state = getRoleState()[role];
            if (state.nextMode === 'custom' && field.value.trim() === state.nextCustomText) {
                ui.editRole = '';
                ui.reveal[role] = false;
                renderBoardPanel();
            } else setCustom(role, {name:field.value.trim()});
        };
        field.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) apply(); };
        panel.querySelector('.cw-apply-text').onclick = apply;
        panel.querySelector('.cw-clear-custom')?.addEventListener('click', () => setCustom(role,null));
        panel.querySelector('.cw-custom-vision-file')?.addEventListener('change', e => {
            if (e.target.files?.[0]) handleCustomVisionUpload(role,e.target.files[0]);
        });
        panel.querySelector('.cw-clear-vision')?.addEventListener('click', () => {
            ui.customVision[role] = null;
            renderBoardPanel();
        });
    }

    function pickerResults(role) {
        const pk = ui.picker[role];
        const matches = fuzzyFilterOutfits(listOutfits(role),pk.q,pk.cat,pk.style,pk.season);
        if (!matches.length) return '<div class="cw-hint">未找到穿搭，试试其他关键词或分类。</div>';
        return matches.map(item => `
            <button type="button" class="cw-picker-item" data-id="${escapeHtml(item.id)}">
                <span><strong class="cw-picker-item-title">${escapeHtml(item.name)}</strong>
                <span class="cw-picker-item-meta">${escapeHtml([item.category,item.style,item.season].join(' · '))}</span>
                <span class="cw-outfit-desc">${escapeHtml(item.desc)}</span></span>
            </button>`).join('');
    }

    async function handleCustomVisionUpload(role, file) {
        const task = {busy:true, save:document.querySelector('.cw-save-photo')?.checked}, key = chatKey();
        ui.customVision[role] = task;
        renderBoardPanel();
        try {
            const data = await compressImageToDataUrl(file);
            if (ui.customVision[role] !== task || key !== chatKey()) return;
            const result = await analyzeOutfitImage(data);
            if (ui.customVision[role] !== task || key !== chatKey()) return;
            if (task.save) {
                const plan = await chooseDestinations([role],'保存并指定');
                if (ui.customVision[role] !== task || key !== chatKey()) return;
                if (!plan) {
                    ui.customVision[role] = null;
                    renderBoardPanel();
                    return;
                }
                saveToDestinations(plan,{[role]:[result]});
            }
            setCustom(role,result);
            showToast('已指定识图穿搭');
        } catch (err) {
            if (ui.customVision[role] !== task) return;
            ui.customVision[role] = null;
            renderBoardPanel();
            showToast(err.message || '识图失败');
        }
    }

    // ==================== Tab 2：衣柜管理（含 AI 按当前角色卡实时生成） ====================

    function renderWardrobePanel() {
        const panel = document.getElementById('cw-panel-wardrobe');
        if (!panel) return;
        const s = getSettings();
        const liveCtx = getLiveContext();
        const side = ui.wardrobeSide;
        const scope = chatKey(liveCtx);
        if (ui.scope !== scope) {
            ui.scope = scope;
            ui.managePresets = false;
            ui.showAllFits = false;
            ui.showAddDrawerVision = null;
            ui.addDrawerOpen = false;
            ui.genDrawerOpen = false;
        }
        const activeList = wardrobeView(side);
        const targetFit = genderOf(side,liveCtx);

        const wf = ui.wFilter;
        const filtered = fuzzyFilterOutfits(activeList, wf.q, wf.cat, wf.style, wf.season);

        const drawerVision = ui.showAddDrawerVision;
        const pre = drawerVision?.result || {};
        const gs = ui.genState;

        const genDrawerHtml = ui.genDrawerOpen ? `
            <div class="cw-gen-drawer">
                <div class="cw-section-title" style="margin-bottom:2px;">
                    <span style="display:inline-flex; align-items:center; gap:6px;">${ICONS.sparkle} 按当前酒馆信息生成衣柜</span>
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-close-gen">${ICONS.close}</button>
                </div>
                <div style="font-size:12px; color:var(--cw-text-sub);">
                    将实时读取「<b>${escapeHtml(side === 'user' ? liveCtx.user.name : liveCtx.char.name)}</b>」的${side === 'user' ? ' User Persona 描述（结合当前卡世界观）' : '角色卡描述/性格/标签/场景'}，世界观：<b>${escapeHtml(liveCtx.era.label)}</b>。
                </div>
                <div class="cw-form-grid-2">
                    <div>
                        <label class="cw-field-label">生成数量</label>
                        <select class="cw-select" id="cw-gen-count">
                            ${[4, 6, 8, 12].map(n => `<option value="${n}" ${gs.count === n ? 'selected' : ''}>${n} 套</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="cw-field-label">补充要求（选填）</label>
                        <input type="text" class="cw-input" id="cw-gen-hint" placeholder="例：避开某类面料、偏冷色调" value="${escapeHtml(gs.hint)}">
                    </div>
                </div>
                <div>
                    <label class="cw-field-label">限定场景类别（不选则自动多样覆盖）</label>
                    <div class="cw-cat-pick-grid">
                        ${s.categories.map(c => `
                            <button type="button" class="cw-chip cw-gen-cat-chip ${gs.cats.includes(c) ? 'active' : ''}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>
                        `).join('')}
                    </div>
                </div>
                ${gs.error ? `<div style="font-size:12px; color:var(--cw-danger);">${escapeHtml(gs.error)}</div>` : ''}
                ${gs.lastAdded ? `<div style="font-size:12px; color:var(--cw-ok);">${escapeHtml(gs.lastAdded)}</div>` : ''}
                <div style="display:flex; justify-content:flex-end; gap:8px;">
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-sm" id="cw-cancel-gen">取消</button>
                    <button type="button" class="cw-btn cw-btn-primary cw-btn-sm" id="cw-run-gen" ${gs.busy ? 'disabled' : ''}>
                        ${gs.busy ? `${ICONS.loader}<span>生成中…</span>` : `${ICONS.sparkle}<span>选择预设并生成</span>`}
                    </button>
                </div>
            </div>
        ` : '';

        const addDrawerHtml = ui.addDrawerOpen ? `
            <div class="cw-add-drawer">
                <div class="cw-section-title" style="margin-bottom:2px;">
                    <span>添加穿搭到「${side === 'user' ? `${escapeHtml(liveCtx.user.name)} 主衣柜` : `${escapeHtml(liveCtx.char.name)} 专属衣柜`}」</span>
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-close-drawer">${ICONS.close}</button>
                </div>

                ${drawerVision ? `
                    <div class="cw-vision-bar">
                        <div class="cw-vision-preview">
                            ${drawerVision.thumb ? `<img src="${drawerVision.thumb}" class="cw-vision-thumb" alt="preview">` : ''}
                            <div class="cw-vision-status">
                                ${drawerVision.busy ? `${ICONS.loader} <span>${escapeHtml(drawerVision.status)}</span>` : ''}
                                ${!drawerVision.busy && drawerVision.error ? `<span style="color:var(--cw-danger);">${escapeHtml(drawerVision.error)}</span>` : ''}
                                ${!drawerVision.busy && drawerVision.result ? `<span style="color:var(--cw-ok); font-weight:500;">已自动识别填充下方字段，核对后点「保存」即可</span>` : ''}
                            </div>
                            <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-clear-drawer-vision">清除图片</button>
                        </div>
                    </div>
                ` : `
                    <div class="cw-vision-bar">
                        <span style="font-size:12px; color:var(--cw-text-sub);">可选：上传穿搭图由 AI 自动识别并填入下方全部字段</span>
                        <label class="cw-btn cw-btn-soft cw-btn-sm" style="cursor:pointer;">
                            ${ICONS.image}<span>上传图片自动填表</span>
                            <input type="file" accept="image/*" id="cw-drawer-vision-file" style="display:none;">
                        </label>
                    </div>
                `}

                <div class="cw-form-grid-3">
                    <div>
                        <label class="cw-field-label">场景类别</label>
                        <select class="cw-select" id="cw-add-cat">
                            ${s.categories.map(c => `<option value="${escapeHtml(c)}" ${(pre.category || '') === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="cw-field-label">服装风格</label>
                        <select class="cw-select" id="cw-add-style">
                            ${s.styles.map(stName => `<option value="${escapeHtml(stName)}" ${(pre.style || '') === stName ? 'selected' : ''}>${escapeHtml(stName)}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="cw-field-label">适用季节</label>
                        <select class="cw-select" id="cw-add-season">
                            ${SEASONS.map(sea => `<option value="${sea}" ${(pre.season || '') === sea ? 'selected' : ''}>${sea}</option>`).join('')}
                        </select>
                    </div>
                </div>
                <div class="cw-form-grid-2">
                    <div>
                        <label class="cw-field-label">穿搭名称 *</label>
                        <input type="text" class="cw-input" id="cw-add-name" placeholder="例：深蓝色短外套配长裤" value="${escapeHtml(pre.name || '')}">
                    </div>
                    <div>
                        <label class="cw-field-label">参考英文 Tag（选填，识图/AI自动生成）</label>
                        <input type="text" class="cw-input" id="cw-add-entags" placeholder="例：navy jacket, trousers" value="${escapeHtml(pre.enTags || '')}">
                    </div>
                </div>
                <div>
                    <label class="cw-field-label">适用款式</label>
                    <select id="cw-add-fit" class="cw-select">
                        ${['通','男','女'].map(x=>`<option value="${x}" ${(pre.fit || (targetFit === '不限' ? '通' : targetFit)) === x ? 'selected' : ''}>${fitLabel(x)}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label class="cw-field-label">材质与细节描写（选填）</label>
                    <input type="text" class="cw-input" id="cw-add-desc" placeholder="例：袖口有窄边，搭配棕色短靴" value="${escapeHtml(pre.desc || '')}">
                </div>
                <div style="display:flex; justify-content:flex-end; gap:8px;">
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-sm" id="cw-cancel-add">取消</button>
                    <button type="button" class="cw-btn cw-btn-primary cw-btn-sm" id="cw-save-add">选择预设并保存</button>
                </div>
            </div>
        ` : '';

        panel.innerHTML = `
            <div class="cw-seg cw-seg-lg">
                <button type="button" class="cw-seg-btn ${side === 'user' ? 'active' : ''}" data-side="user">
                    我的 · ${escapeHtml(liveCtx.user.name)}
                </button>
                <button type="button" class="cw-seg-btn ${side === 'char' ? 'active' : ''}" data-side="char">
                    角色 · ${escapeHtml(liveCtx.char.name)}
                </button>
            </div>

            ${presetsHtml(side)}
            <div class="cw-toolbar">
                <div class="cw-toolbar-left">
                    <button type="button" class="cw-btn cw-btn-primary cw-btn-sm" id="cw-open-add">${ICONS.plus}<span>新增 / 识图</span></button>
                    <button type="button" class="cw-btn cw-btn-soft cw-btn-sm" id="cw-open-gen">${ICONS.sparkle}<span>AI 生成</span></button>
                </div>
                <div class="cw-toolbar-right">
                    ${targetFit === '不限' ? '' : `<select class="cw-select" style="width:auto;font-size:12px;padding:4px 6px" id="cw-view-fit" aria-label="查看款式">
                        <option value="matched">${targetFit === '通' ? '通用款' : fitLabel(targetFit)+'及通用'}</option>
                        <option value="all" ${ui.showAllFits ? 'selected' : ''}>全部款式</option>
                    </select>`}
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-sm" id="cw-export-btn" title="只导出自己添加或编辑的款式">导出个人款</button>
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-sm" id="cw-import-btn">导入 JSON</button>
                    <input type="file" id="cw-import-file" accept=".json" style="display:none;">
                </div>
            </div>

            ${genDrawerHtml}
            ${addDrawerHtml}

            <div class="cw-filter-row">
                <div class="cw-search-row">
                    <span class="cw-search-icon">${ICONS.search}</span>
                    <input type="text" class="cw-input" id="cw-w-search" placeholder="搜索穿搭" value="${escapeHtml(wf.q)}">
                </div>
                <select class="cw-select" id="cw-w-cat">
                    <option value="all">全部类别</option>
                    ${s.categories.map(c => `<option value="${escapeHtml(c)}" ${wf.cat === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
                </select>
                <select class="cw-select" id="cw-w-style">
                    <option value="all">全部风格</option>
                    ${s.styles.map(stName => `<option value="${escapeHtml(stName)}" ${wf.style === stName ? 'selected' : ''}>${escapeHtml(stName)}</option>`).join('')}
                </select>
                <select class="cw-select" id="cw-w-season">
                    <option value="all">全部季节</option>
                    ${SEASONS.map(sea => `<option value="${sea}" ${wf.season === sea ? 'selected' : ''}>${sea}</option>`).join('')}
                </select>
            </div>

            <div class="cw-outfit-list" id="cw-outfit-list-container">
                ${renderWardrobeListHtml(filtered, side)}
            </div>
        `;

        bindPresets(panel,side,scope);
        panel.querySelector('#cw-view-fit')?.addEventListener('change',e => {
            ui.showAllFits = e.target.value === 'all';
            renderWardrobePanel();
        });
        panel.querySelectorAll('.cw-seg-btn[data-side]').forEach(btn => {
            btn.addEventListener('click', () => {
                ui.showAllFits = false;
                ui.managePresets = false;
                ui.wardrobeSide = btn.getAttribute('data-side');
                ui.addDrawerOpen = false;
                ui.genDrawerOpen = false;
                ui.showAddDrawerVision = null;
                ui.genState.error = '';
                ui.genState.lastAdded = '';
                renderWardrobePanel();
            });
        });

        // AI 生成抽屉
        panel.querySelector('#cw-open-gen')?.addEventListener('click', () => {
            ui.genDrawerOpen = !ui.genDrawerOpen;
            if (ui.genDrawerOpen) ui.addDrawerOpen = false;
            ui.genState.error = '';
            ui.genState.lastAdded = '';
            renderWardrobePanel();
        });
        panel.querySelector('#cw-close-gen')?.addEventListener('click', () => { ui.genDrawerOpen = false; renderWardrobePanel(); });
        panel.querySelector('#cw-cancel-gen')?.addEventListener('click', () => { ui.genDrawerOpen = false; renderWardrobePanel(); });
        panel.querySelector('#cw-gen-count')?.addEventListener('change', (e) => { ui.genState.count = Number(e.target.value) || 6; });
        panel.querySelector('#cw-gen-hint')?.addEventListener('input', (e) => { ui.genState.hint = e.target.value; });
        panel.querySelectorAll('.cw-gen-cat-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                const c = btn.getAttribute('data-cat');
                const idx = ui.genState.cats.indexOf(c);
                if (idx >= 0) ui.genState.cats.splice(idx, 1);
                else ui.genState.cats.push(c);
                btn.classList.toggle('active');
            });
        });
        panel.querySelector('#cw-run-gen')?.addEventListener('click', async () => {
            if (ui.genState.busy) return;
            const plan = await chooseDestinations([side],'确认生成');
            if (!plan || scope !== chatKey()) return;
            ui.genState.busy = true;
            ui.genState.error = '';
            ui.genState.lastAdded = '';
            renderWardrobePanel();
            try {
                const items = await generateOutfitsFromCurrentCard(side, ui.genState.count, ui.genState.cats, ui.genState.hint.trim());
                if (scope !== chatKey()) throw Error('人物或穿搭设置已变化，请重新生成');
                ui.genState.lastAdded = saveToDestinations(plan,{[side]:items});
                ui.genState.busy = false;
                showToast(ui.genState.lastAdded);
            } catch (err) {
                ui.genState.busy = false;
                ui.genState.error = err.message || '生成失败';
            }
            renderWardrobePanel();
        });

        // 新增 / 识图抽屉
        panel.querySelector('#cw-open-add')?.addEventListener('click', () => {
            ui.addDrawerOpen = !ui.addDrawerOpen;
            if (ui.addDrawerOpen) ui.genDrawerOpen = false;
            renderWardrobePanel();
        });
        panel.querySelector('#cw-close-drawer')?.addEventListener('click', () => { ui.addDrawerOpen = false; ui.showAddDrawerVision = null; renderWardrobePanel(); });
        panel.querySelector('#cw-cancel-add')?.addEventListener('click', () => { ui.addDrawerOpen = false; ui.showAddDrawerVision = null; renderWardrobePanel(); });

        panel.querySelector('#cw-drawer-vision-file')?.addEventListener('change', async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const task = ui.showAddDrawerVision = { thumb: '', busy: true, status: '正在压缩图片…', error: '', result: null };
            renderWardrobePanel();
            try {
                const dataUrl = await compressImageToDataUrl(file);
                if (ui.showAddDrawerVision !== task || scope !== chatKey()) return;
                Object.assign(task,{thumb:dataUrl,status:'正在调用 AI 识别穿搭…'});
                renderWardrobePanel();
                const res = await analyzeOutfitImage(dataUrl);
                if (ui.showAddDrawerVision !== task || scope !== chatKey()) return;
                ui.showAddDrawerVision = { thumb: dataUrl, busy: false, status: '', error: '', result: res };
                showToast(`已识别：${res.name}`);
            } catch (err) {
                if (ui.showAddDrawerVision !== task || scope !== chatKey()) return;
                ui.showAddDrawerVision = { thumb: ui.showAddDrawerVision?.thumb || '', busy: false, status: '', error: err.message || '识图失败', result: null };
            }
            renderWardrobePanel();
        });

        panel.querySelector('#cw-clear-drawer-vision')?.addEventListener('click', () => { ui.showAddDrawerVision = null; renderWardrobePanel(); });

        panel.querySelector('#cw-save-add')?.addEventListener('click', async () => {
            const name = panel.querySelector('#cw-add-name').value.trim();
            if (!name) { showToast('请填写穿搭名称'); return; }
            if (scope !== chatKey()) return showToast('已切换人物，请重新添加');
            const item = normalizeOutfit({
                fit: panel.querySelector('#cw-add-fit').value,
                category: panel.querySelector('#cw-add-cat').value,
                style: panel.querySelector('#cw-add-style').value,
                season: panel.querySelector('#cw-add-season').value,
                name,
                desc: panel.querySelector('#cw-add-desc').value.trim(),
                enTags: panel.querySelector('#cw-add-entags').value.trim()
            });
            const plan = await chooseDestinations([side],'保存');
            if (!plan) return;
            try {
                const report = saveToDestinations(plan,{[side]:[item]});
                ui.addDrawerOpen = false;
                ui.showAddDrawerVision = null;
                showToast(report + (matchesFit(item,targetFit) ? '' : '，可在「全部款式」查看'));
            } catch (error) { showToast(error.message); return; }
            renderWardrobePanel();
        });

        const refreshList = () => {
            const list = wardrobeView(side);
            const f = fuzzyFilterOutfits(list, ui.wFilter.q, ui.wFilter.cat, ui.wFilter.style, ui.wFilter.season);
            const container = panel.querySelector('#cw-outfit-list-container');
            if (container) {
                container.innerHTML = renderWardrobeListHtml(f, side);
                bindWardrobeCardActions(panel, side);
            }
        };
        panel.querySelector('#cw-w-search')?.addEventListener('input', (e) => { ui.wFilter.q = e.target.value; refreshList(); });
        panel.querySelector('#cw-w-cat')?.addEventListener('change', (e) => { ui.wFilter.cat = e.target.value; refreshList(); });
        panel.querySelector('#cw-w-style')?.addEventListener('change', (e) => { ui.wFilter.style = e.target.value; refreshList(); });
        panel.querySelector('#cw-w-season')?.addEventListener('change', (e) => { ui.wFilter.season = e.target.value; refreshList(); });

        bindWardrobeCardActions(panel, side);

        panel.querySelector('#cw-export-btn')?.addEventListener('click', () => {
            const exportData = getWardrobeArray(side).map(({id,...x}) => ({owner:side,...x,fit:outfitFit(x)}));
            if (!exportData.length) return showToast('还没有个人款，内置款无需重复导出');
            const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `wardrobe-${side}-${Date.now()}.json`;
            a.click();
            URL.revokeObjectURL(url);
            showToast(`已导出 ${exportData.length} 套穿搭`);
        });

        const fileInp = panel.querySelector('#cw-import-file');
        panel.querySelector('#cw-import-btn')?.addEventListener('click', () => fileInp.click());
        fileInp?.addEventListener('change', (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            fileInp.value = '';
            reader.onerror = () => showToast('文件读取失败');
            reader.onload = async () => {
                if (scope !== chatKey()) return showToast('已切换人物，请重新导入');
                try {
                    const data = JSON.parse(String(reader.result).replace(/^\uFEFF/,''));
                    if (!Array.isArray(data)) throw Error('JSON 须为数组格式');
                    const batches = {user:[],char:[]};
                    for (const raw of data) {
                        if (typeof raw?.name !== 'string' || !raw.name.trim()) continue;
                        const owner = ['user','char'].includes(raw.owner) ? raw.owner : side;
                        batches[owner].push(raw);
                    }
                    const roles = ['user','char'].filter(role => batches[role].length);
                    if (!roles.length) throw Error('未找到有名称的穿搭');
                    const plan = await chooseDestinations(roles,'确认导入',{user:batches.user.length,char:batches.char.length});
                    if (!plan) return;
                    showToast(saveToDestinations(plan,batches));
                    renderWardrobePanel();
                } catch (error) {
                    showToast(error instanceof SyntaxError ? '导入失败：JSON 格式不正确' : error.message);
                }
            };
            reader.readAsText(file);
        });
    }

    function fittingControls(live) {
        const s = getSettings();
        const era = s.worlds?.[live.char.key] || 'auto';
        const select = (role, label) => {
            const value = s.genderPrefs?.[genderKey(role,live)] || '自动';
            return `<label>${label}<select class="cw-select cw-fit" data-role="${role}">
                ${['自动','男','女','不限'].map(x => `<option value="${x}" ${value === x ? 'selected' : ''}>${x === '自动' && value === x ? '自动 · ' + fitLabel(genderOf(role,live)) : fitLabel(x)}</option>`).join('')}
            </select></label>`;
        };
        return `<div class="cw-section-card cw-fit-grid">
            <label>世界观<select class="cw-select" id="cw-world">
                <option value="auto">自动${era === 'auto' ? ' · ' + escapeHtml(live.era.label) : ''}</option>
                ${ERA_RULES.map(x => `<option value="${x.id}" ${era === x.id ? 'selected' : ''}>${x.label}</option>`).join('')}
                <option value="custom" ${era === 'custom' ? 'selected' : ''}>自定义</option>
            </select></label>
            ${select('user','我的穿搭')}${select('char','角色穿搭')}
            ${era === 'custom' ? `<input type="text" class="cw-input" style="grid-column:1/-1" maxlength="60" id="cw-world-text" placeholder="输入世界观，如蒸汽时代的海上城邦" value="${escapeHtml(s.customWorlds?.[live.char.key] || '')}">` : ''}
        </div>`;
    }

    function renderWardrobeListHtml(items, side) {
        const f = ui.wFilter;
        const grouped = !f.q.trim() && [f.cat,f.style,f.season].every(x => x === 'all');
        if (!items.length) return '<div class="cw-empty-state">' + (grouped ? '当前预设暂无匹配款式，可新增或导入。' : '没有匹配的穿搭。') + '</div>';
        if (!grouped) return outfitCards(items,side);
        function group(list, field, order, render) {
            const sections = new Map();
            for (const x of list) {
                const key = x[field] || '未分类';
                if (!sections.has(key)) sections.set(key,[]);
                sections.get(key).push(x);
            }
            return [...new Set([...order,...sections.keys()])].filter(k => sections.has(k))
                .map(k => render(escapeHtml(k),sections.get(k))).join('');
        }
        const s = getSettings();
        return group(items,'category',s.categories,(cat,byCat) =>
            `<details class="cw-branch" data-key="${side}|${cat}" ${ui.openCats.has(side+'|'+cat) ? 'open' : ''}>
                <summary>${cat}<small>${byCat.length}</small></summary>
                ${group(byCat,'style',s.styles,(style,byStyle) =>
                    `<div class="cw-style-block"><strong>${style}</strong>
                        ${group(byStyle,'season',SEASONS,(season,list) =>
                            `<div class="cw-season-block"><span>${season}</span>${outfitCards(list,side,true)}</div>`)}
                    </div>`)}
            </details>`);
    }

    function repoName(raw) {
        const m = String(raw || '').trim().replace(/\/$/,'').replace(/\.git$/i,'')
            .match(/^(?:https:\/\/github\.com\/)?([\w-]+)\/([\w.-]+)$/i);
        return m && !['.','..'].includes(m[2]) ? m[1] + '/' + m[2] : '';
    }

    async function checkUpdate(panel) {
        const result = panel.querySelector('#cw-update-result'), btn = panel.querySelector('#cw-update');
        const field = panel.querySelector('#cw-repo');
        const s = getSettings();
        const repo = repoName(field.value);
        if (!repo) {
            field.closest('details').open = true;
            field.focus();
            result.textContent = '请先填写插件的公开 GitHub 仓库地址。';
            return;
        }
        s.repo = repo;
        saveSettings();
        btn.disabled = true;
        result.textContent = '正在检查…';
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(),10000);
        try {
            const response = await fetch('https://api.github.com/repos/' + repo + '/contents/manifest.json', {
                credentials:'omit',cache:'no-store',signal:controller.signal,
                headers:{Accept:'application/vnd.github.raw+json'}
            });
            if (!response.ok) throw Error('HTTP ' + response.status);
            const data = await response.json();
            const version = String(data.version || '').trim().replace(/^v/,'');
            if (!/^\d+\.\d+\.\d+$/.test(version) || data.js !== 'index.js' || !/Wardrobe Studio/i.test(data.display_name || '')) {
                throw Error('请核对仓库和版本号');
            }
            const parts = VERSION.split('.').map(Number);
            const diff = version.split('.').map((v,i) => Number(v)-parts[i]).find(n => n !== 0) || 0;
            result.textContent = diff > 0 ? '发现 v' + version + '，可在酒馆扩展管理中更新。' :
                diff === 0 ? '当前已是最新版本。' : '当前版本高于仓库版本。';
            if (diff > 0) {
                const link = document.createElement('a');
                link.href = 'https://github.com/' + repo;
                link.textContent = '查看仓库';
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                result.append(link);
            }
        } catch (e) {
            result.textContent = '检查失败，' + (e.name === 'AbortError' ? '连接超时' : e.message) + '。';
        } finally {
            clearTimeout(timer);
            btn.disabled = false;
        }
    }


    function outfitCards(filtered,side,grouped = false) {
        return filtered.map(item => `
            <div class="cw-outfit-card">
                <div class="cw-outfit-main">
                    <div class="cw-outfit-title-line">
                        <span>${escapeHtml(item.name)}</span>
                        ${grouped ? '' : `<span class="cw-tag cw-tag-cat">${escapeHtml([item.category,item.style,item.season].join(' · '))}</span>`}
                        ${outfitFit(item) !== '通' ? `<span class="cw-tag">${fitLabel(outfitFit(item))}</span>` : ''}
                    </div>
                    ${item.desc ? `<div class="cw-outfit-desc">${escapeHtml(item.desc)}</div>` : ''}
                    ${item.enTags ? `<div class="cw-outfit-tags-en">${escapeHtml(item.enTags)}</div>` : ''}
                </div>
                <div class="cw-outfit-actions">
                    <button type="button" class="cw-btn cw-btn-soft cw-btn-xs cw-w-pick" data-id="${escapeHtml(item.id)}" data-side="${side}" title="指定为下一轮穿搭">指定</button>
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs cw-w-edit" data-id="${escapeHtml(item.id)}" data-side="${side}" title="编辑">${ICONS.edit}</button>
                    <button type="button" class="cw-btn cw-btn-danger cw-btn-xs cw-w-del" data-id="${escapeHtml(item.id)}" data-side="${side}" title="${item.builtin ? '隐藏内置款' : '删除'}">${ICONS.trash}</button>
                </div>
            </div>
        `).join('');
    }

    function bindWardrobeCardActions(panel, side) {
        panel.querySelectorAll('.cw-branch').forEach(el => el.ontoggle = () => {
            if (el.open) ui.openCats.add(el.dataset.key);
            else ui.openCats.delete(el.dataset.key);
        });
        panel.querySelectorAll('.cw-w-pick').forEach(btn => {
            btn.addEventListener('click', () => {
                const found = wardrobeView(side).find(x => x.id === btn.dataset.id);
                if (!found) return;
                setCustom(side,found);
                ui.activeTab = 'board';
                renderActiveTab();
            });
        });

        panel.querySelectorAll('.cw-w-edit').forEach(btn => {
            btn.addEventListener('click', () => {
                const found = wardrobeView(side).find(x => x.id === btn.getAttribute('data-id'));
                if (found) openEditSubmodal(found,side);
            });
        });

        panel.querySelectorAll('.cw-w-del').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const list = getWardrobeArray(side);
                const builtin = BUILTINS.find(x => x.id === id);
                if (builtin) {
                    hideDefault(side,builtin);
                    saveSettings();
                    renderWardrobePanel();
                    return;
                }
                const idx = list.findIndex(x => x.id === id);
                if (idx !== -1) {
                    list.splice(idx, 1);
                    saveSettings();
                    showToast('已删除该穿搭');
                    renderWardrobePanel();
                }
            });
        });
    }

    function openEditSubmodal(original,side) {
        const editScope = chatKey();
        const item = original.builtin ? normalizeOutfit({...original,id:generateId()}) : original;
        document.querySelector('.cw-submodal-backdrop')?.remove();
        const s = getSettings();
        const backdrop = document.createElement('div');
        backdrop.className = 'cw-submodal-backdrop';
        backdrop.innerHTML = `
            <div class="cw-submodal">
                <div class="cw-section-title" style="margin-bottom:4px;">
                    <span>编辑穿搭</span>
                    <button type="button" class="cw-icon-btn" id="cw-edit-close">${ICONS.close}</button>
                </div>
                <div class="cw-form-grid-3">
                    <div>
                        <label class="cw-field-label">场景类别</label>
                        <select class="cw-select" id="cw-ed-cat">
                            ${s.categories.map(c => `<option value="${escapeHtml(c)}" ${item.category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="cw-field-label">服装风格</label>
                        <select class="cw-select" id="cw-ed-style">
                            ${s.styles.map(stName => `<option value="${escapeHtml(stName)}" ${(item.style || '通用/百搭') === stName ? 'selected' : ''}>${escapeHtml(stName)}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="cw-field-label">季节</label>
                        <select class="cw-select" id="cw-ed-season">
                            ${SEASONS.map(sea => `<option value="${sea}" ${item.season === sea ? 'selected' : ''}>${sea}</option>`).join('')}
                        </select>
                    </div>
                </div>
                <div>
                    <label class="cw-field-label">适用款式</label>
                    <select class="cw-select" id="cw-ed-fit">
                        ${['通','男','女'].map(x => `<option value="${x}" ${outfitFit(item) === x ? 'selected' : ''}>${x === '通' ? '通用' : x+'装'}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label class="cw-field-label">名称 *</label>
                    <input type="text" class="cw-input" id="cw-ed-name" value="${escapeHtml(item.name)}">
                </div>
                <div>
                    <label class="cw-field-label">材质与细节描写</label>
                    <textarea class="cw-textarea" id="cw-ed-desc">${escapeHtml(item.desc || '')}</textarea>
                </div>
                <div>
                    <label class="cw-field-label">参考英文 Tag（选填）</label>
                    <input type="text" class="cw-input" id="cw-ed-entags" value="${escapeHtml(item.enTags || '')}">
                </div>
                <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:4px;">
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-sm" id="cw-edit-cancel">取消</button>
                    <button type="button" class="cw-btn cw-btn-primary cw-btn-sm" id="cw-edit-save">保存修改</button>
                </div>
            </div>
        `;
        (document.getElementById('cw-modal-overlay') || document.body).appendChild(backdrop);

        const close = () => backdrop.remove();
        backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
        backdrop.querySelector('#cw-edit-close').addEventListener('click', close);
        backdrop.querySelector('#cw-edit-cancel').addEventListener('click', close);
        backdrop.querySelector('#cw-edit-save').addEventListener('click', () => {
            if (editScope !== chatKey()) { close(); showToast('已切换人物，请重新编辑'); return; }
            const name = backdrop.querySelector('#cw-ed-name').value.trim();
            if (!name) { showToast('名称不能为空'); return; }
            item.category = backdrop.querySelector('#cw-ed-cat').value;
            item.style = backdrop.querySelector('#cw-ed-style').value;
            item.season = backdrop.querySelector('#cw-ed-season').value;
            item.fit = backdrop.querySelector('#cw-ed-fit').value || '通';
            item.name = name;
            item.desc = backdrop.querySelector('#cw-ed-desc').value.trim();
            item.enTags = backdrop.querySelector('#cw-ed-entags').value.trim();
            if (original.builtin) {
                hideDefault(side,original);
                getWardrobeArray(side).unshift(item);
            }
            saveSettings();
            close();
            showToast('已更新穿搭');
            renderWardrobePanel();
        });
    }

    // ==================== Tab 3：分类与风格 ====================

    function renderTaxonomyPanel() {
        const panel = document.getElementById('cw-panel-taxonomy');
        if (!panel) return;
        const s = getSettings();
        const liveCtx = getLiveContext();
        const userPrefs = getPreferredStyles('user');
        const charPrefs = getPreferredStyles('char');
        const activeCountList = [...new Set([...listOutfits('user'), ...listOutfits('char')])];
        const countByCat = (cat) => activeCountList.filter(x => x.category === cat).length;

        panel.innerHTML = `
            ${fittingControls(liveCtx)}
            ${renderContextReaderBarHtml(liveCtx)}

            <div class="cw-section-card" style="border-left: 3.5px solid var(--cw-accent);">
                <div class="cw-section-title">
                    <span>User 风格偏好 · ${escapeHtml(liveCtx.user.name)}</span>
                    <div style="display:flex; gap:6px; align-items:center;">
                        <button type="button" class="cw-btn cw-btn-soft cw-btn-xs" id="cw-auto-style-user">${ICONS.sparkle} 从人设匹配</button>
                        <span class="cw-status-badge accent">${userPrefs.length ? `已选 ${userPrefs.length} 项` : '未限定'}</span>
                    </div>
                </div>
                <div class="cw-section-desc">衣柜优先抽取选中风格，AI 设计时仅作参考。</div>
                <div class="cw-chip-group">
                    ${s.styles.map(stName => `
                        <button type="button" class="cw-chip cw-pref-chip ${userPrefs.includes(stName) ? 'active' : ''}" data-role="user" data-style="${escapeHtml(stName)}">${escapeHtml(stName)}</button>
                    `).join('')}
                </div>
            </div>

            <div class="cw-section-card">
                <div class="cw-section-title">
                    <span>角色风格偏好 · ${escapeHtml(liveCtx.char.name)}（当前卡专属）</span>
                    <div style="display:flex; gap:6px; align-items:center;">
                        <button type="button" class="cw-btn cw-btn-soft cw-btn-xs" id="cw-auto-style-char">${ICONS.sparkle} 从角色卡匹配</button>
                        <span class="cw-status-badge">${charPrefs.length ? `已选 ${charPrefs.length} 项` : '未限定'}</span>
                    </div>
                </div>
                <div class="cw-section-desc">切换角色卡后各自独立保存，也可点右上角一键从当前角色卡文本自动推断。</div>
                <div class="cw-chip-group">
                    ${s.styles.map(stName => `
                        <button type="button" class="cw-chip cw-pref-chip ${charPrefs.includes(stName) ? 'active' : ''}" data-role="char" data-style="${escapeHtml(stName)}">${escapeHtml(stName)}</button>
                    `).join('')}
                </div>
            </div>

            <div class="cw-section-card">
                <div class="cw-section-title">
                    <span>场景类别管理（${s.categories.length}）</span>
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-restore-cats">补齐默认类别</button>
                </div>
                <div class="cw-chip-group">
                    ${s.categories.map(c => `
                        <span class="cw-chip" style="cursor:default;">
                            <span>${escapeHtml(c)}</span>
                            <span class="cw-chip-count">${countByCat(c)}</span>
                            ${s.categories.length > 1 ? `<button type="button" class="cw-chip-del cw-del-cat" data-cat="${escapeHtml(c)}" title="移除类别">×</button>` : ''}
                        </span>
                    `).join('')}
                </div>
                <div class="cw-inline-add">
                    <input type="text" class="cw-input" id="cw-new-cat-input" placeholder="新增场景类别（如：温泉和服 / 舞会 / 病房）">
                    <button type="button" class="cw-btn cw-btn-primary cw-btn-sm" id="cw-add-cat-btn">添加</button>
                </div>
            </div>

            <div class="cw-section-card">
                <div class="cw-section-title">
                    <span>服装风格管理（${s.styles.length}）</span>
                    <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-restore-styles">补齐默认风格</button>
                </div>
                <div class="cw-chip-group">
                    ${s.styles.map(stName => `
                        <span class="cw-chip" style="cursor:default;">
                            <span>${escapeHtml(stName)}</span>
                            ${s.styles.length > 1 && stName !== '通用/百搭' ? `<button type="button" class="cw-chip-del cw-del-style" data-style="${escapeHtml(stName)}" title="移除风格">×</button>` : ''}
                        </span>
                    `).join('')}
                </div>
                <div class="cw-inline-add">
                    <input type="text" class="cw-input" id="cw-new-style-input" placeholder="新增风格标签（如：废土末世 / 美式复古 / 贵族洛丽塔）">
                    <button type="button" class="cw-btn cw-btn-primary cw-btn-sm" id="cw-add-style-btn">添加</button>
                </div>
            </div>
        `;

        bindContextReaderBar(panel, renderTaxonomyPanel);
        panel.querySelector('#cw-world').onchange = e => {
            (s.worlds ??= {})[liveCtx.char.key] = e.target.value;
            clearPending();
            saveSettings();
            renderTaxonomyPanel();
        };
        panel.querySelector('#cw-world-text')?.addEventListener('input',e => {
            (s.customWorlds ??= {})[liveCtx.char.key] = e.target.value.trim();
            clearPending();
            saveSettings();
            const era = panel.querySelector('.cw-ctx-pill.era');
            if (era) era.textContent = getLiveContext().era.label;
        });
        panel.querySelectorAll('.cw-fit').forEach(sel => sel.onchange = () => {
            (s.genderPrefs ??= {})[genderKey(sel.dataset.role,liveCtx)] = sel.value;
            clearPending();
            saveSettings();
            renderTaxonomyPanel();
        });

        panel.querySelector('#cw-auto-style-user')?.addEventListener('click', () => {
            const matched = inferStylesFromText(liveCtx.user.description, s.styles);
            if (matched.length === 0) {
                showToast('未从 User Persona 中识别出明显风格词（可先补充人设描述或手动勾选）');
                return;
            }
            const prefs = getPreferredStyles('user');
            matched.forEach(m => { if (!prefs.includes(m)) prefs.push(m); });
            saveSettings();
            showToast(`已从 User 人设匹配：${matched.join('、')}`);
            renderTaxonomyPanel();
        });

        panel.querySelector('#cw-auto-style-char')?.addEventListener('click', () => {
            const txt = `${liveCtx.char.tags.join(' ')}\n${liveCtx.char.description}\n${liveCtx.char.personality}\n${liveCtx.char.scenario}`;
            const matched = inferStylesFromText(txt, s.styles);
            if (matched.length === 0) {
                showToast('未从当前角色卡中识别出明显风格词，可手动勾选');
                return;
            }
            const prefs = getPreferredStyles('char');
            matched.forEach(m => { if (!prefs.includes(m)) prefs.push(m); });
            saveSettings();
            showToast(`已从角色卡匹配：${matched.join('、')}`);
            renderTaxonomyPanel();
        });

        panel.querySelectorAll('.cw-pref-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                const role = btn.getAttribute('data-role');
                const styleName = btn.getAttribute('data-style');
                const prefs = getPreferredStyles(role);
                const idx = prefs.indexOf(styleName);
                if (idx >= 0) prefs.splice(idx, 1);
                else prefs.push(styleName);
                saveSettings();
                renderTaxonomyPanel();
            });
        });

        panel.querySelector('#cw-add-cat-btn')?.addEventListener('click', () => {
            const val = panel.querySelector('#cw-new-cat-input').value.trim();
            if (!val) return;
            if (!s.categories.includes(val)) {
                s.categories.push(val);
                saveSettings();
                showToast(`已新增类别：${val}`);
                renderTaxonomyPanel();
            }
        });
        panel.querySelectorAll('.cw-del-cat').forEach(btn => {
            btn.addEventListener('click', () => {
                const c = btn.getAttribute('data-cat');
                s.categories = s.categories.filter(x => x !== c);
                saveSettings();
                renderTaxonomyPanel();
            });
        });
        panel.querySelector('#cw-restore-cats')?.addEventListener('click', () => {
            s.categories = Array.from(new Set([...s.categories, ...DEFAULT_CATEGORIES]));
            saveSettings();
            showToast('已补齐全部默认场景类别');
            renderTaxonomyPanel();
        });

        panel.querySelector('#cw-add-style-btn')?.addEventListener('click', () => {
            const val = panel.querySelector('#cw-new-style-input').value.trim();
            if (!val) return;
            if (!s.styles.includes(val)) {
                s.styles.push(val);
                saveSettings();
                showToast(`已新增风格：${val}`);
                renderTaxonomyPanel();
            }
        });
        panel.querySelectorAll('.cw-del-style').forEach(btn => {
            btn.addEventListener('click', () => {
                const stName = btn.getAttribute('data-style');
                s.styles = s.styles.filter(x => x !== stName);
                saveSettings();
                renderTaxonomyPanel();
            });
        });
        panel.querySelector('#cw-restore-styles')?.addEventListener('click', () => {
            s.styles = Array.from(new Set([...s.styles, ...DEFAULT_STYLES]));
            saveSettings();
            showToast('已补齐全部默认风格');
            renderTaxonomyPanel();
        });
    }

    // ==================== Tab 4：设置 ====================

    function renderSettingsPanel() {
        const panel = document.getElementById('cw-panel-settings');
        if (!panel) return;
        const s = getSettings();
        const st = getRoleState();
        const api = s.visionApi;
        const expanded = new Set(Array.from(panel.querySelectorAll('.cw-settings-fold')).filter(x => x.open).map(x => x.id));

        panel.innerHTML = `
            <div class="cw-section-card">
                <div class="cw-section-title">衣柜 Studio v${VERSION}
                    <button class="cw-btn cw-btn-soft cw-btn-sm" id="cw-update">检查更新</button>
                </div>
                <div id="cw-update-result" role="status"></div>
                <details class="cw-guide">
                    <summary>更新来源</summary>
                    <input id="cw-repo" class="cw-input" value="${escapeHtml(s.repo || DEFAULT_REPO)}" placeholder="https://github.com/用户名/仓库名">
                </details>
                ${guideHtml()}
            </div>
            <details class="cw-section-card cw-settings-fold" id="cw-themes-fold">
                <summary>面板配色</summary>
                <div class="cw-theme-grid">
                    ${THEMES.map(t => `
                        <button type="button" class="cw-theme-card ${s.theme === t.id ? 'active' : ''}" data-theme="${t.id}">
                            <div class="cw-theme-swatch">
                                <span style="background:${t.c1};"></span>
                                <span style="background:${t.c2};"></span>
                            </div>
                            <div>
                                <div class="cw-theme-name">${t.name}</div>
                                <div class="cw-theme-kind">${t.kind}</div>
                            </div>
                        </button>
                    `).join('')}
                </div>
            </details>

            <div class="cw-section-card">
                <div class="cw-section-title">
                    <span>抽签与偏好</span>
                    <span id="cw-prob-label" class="cw-status-badge accent">${ratioLabel(s.wardrobeChance)}</span>
                </div>
                <input type="range" min="0" max="100" step="5" value="${s.wardrobeChance}" class="cw-range" id="cw-prob-range" style="margin-bottom:8px;">

                <div class="cw-setting-row">
                    <div class="cw-setting-info">
                        <div class="cw-setting-label">使用内置穿搭</div>
                        <div class="cw-setting-hint">只影响默认预设，自建预设只使用其中的衣服。</div>
                    </div>
                    <button type="button" id="cw-restore-builtins" class="cw-btn cw-btn-xs cw-btn-ghost">恢复隐藏款</button>
                    <label class="cw-switch"><input type="checkbox" id="cw-builtins" ${s.useBuiltins !== false ? 'checked' : ''}><span class="cw-switch-track"></span></label>
                </div>
                <div class="cw-setting-row">
                    <div class="cw-setting-info">
                        <div class="cw-setting-label">联动时附带当前角色卡/人设摘要</div>
                        <div class="cw-setting-hint">开启后会在世界书指令里带上精简的角色卡与 User Persona 信息，方便智绘姬贴合人设搭配</div>
                    </div>
                    <label class="cw-switch">
                        <input type="checkbox" id="cw-card-ctx-toggle" ${s.includeCardContext ? 'checked' : ''}>
                        <span class="cw-switch-track"></span>
                    </label>
                </div>

                <div class="cw-setting-row">
                    <div class="cw-setting-info">
                        <div class="cw-setting-label">默认展示抽签穿搭内容</div>
                        <div class="cw-setting-hint">关闭时为盲盒模式：看板默认隐藏抽签结果，点人物名称临时展开</div>
                    </div>
                    <label class="cw-switch">
                        <input type="checkbox" id="cw-reveal-toggle" ${s.revealDrawResult ? 'checked' : ''}>
                        <span class="cw-switch-track"></span>
                    </label>
                </div>

                <div class="cw-setting-row">
                    <div class="cw-setting-info">
                        <div class="cw-setting-label">User 衣柜作用域</div>
                        <div class="cw-setting-hint">跨卡共享适合 1 个 User 玩多张角色卡；按 Persona 独立自动读取酒馆 Persona ID 区分</div>
                    </div>
                    <select class="cw-select" id="cw-user-mode-select" style="width:auto; min-width:136px;">
                        <option value="shared" ${s.userWardrobeMode === 'shared' ? 'selected' : ''}>跨角色卡共享</option>
                        <option value="persona" ${s.userWardrobeMode === 'persona' ? 'selected' : ''}>按 Persona 独立</option>
                    </select>
                </div>
            </div>

            <details class="cw-section-card cw-settings-fold" id="cw-api-fold">
                <summary>API 设置</summary>
                <div class="cw-section-title">
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-probe-api-btn">读取酒馆参数</button>
                        <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-fetch-models-btn">获取模型</button>
                    </div>
                </div>
                <div class="cw-section-desc">只需填一个 API：带视觉能力即可同时支持「上传图片识图」和「AI 按当前角色卡生成衣柜」。</div>

                <div class="cw-form-grid-2" style="margin-bottom:8px;">
                    <div>
                        <label class="cw-field-label">接口协议</label>
                        <select class="cw-select" id="cw-api-provider">
                            <option value="openai" ${api.provider === 'openai' ? 'selected' : ''}>OpenAI 兼容接口（推荐）</option>
                            <option value="gemini" ${api.provider === 'gemini' ? 'selected' : ''}>Gemini 原生接口</option>
                        </select>
                    </div>
                    <div>
                        <label class="cw-field-label">模型名称（识图须支持图片输入）</label>
                        <input type="text" class="cw-input" id="cw-api-model" list="cw-vision-model-list" placeholder="如 gpt-4o-mini / gemini-2.5-flash" value="${escapeHtml(api.model || '')}">
                        <datalist id="cw-vision-model-list">
                            <option value="gemini-2.5-flash"></option>
                            <option value="gemini-2.0-flash"></option>
                            <option value="gpt-4o-mini"></option>
                            <option value="gpt-4o"></option>
                        </datalist>
                    </div>
                </div>

                <div style="margin-bottom:8px;">
                    <label class="cw-field-label">API 地址（OpenAI 兼容填域名或 /v1，Gemini 原生可留空）</label>
                    <input type="text" class="cw-input" id="cw-api-url" placeholder="${api.provider === 'gemini' ? '默认 https://generativelanguage.googleapis.com' : '如 https://api.openai.com/v1 或你的中转地址'}" value="${escapeHtml(api.baseUrl || '')}">
                </div>

                <div style="margin-bottom:8px;">
                    <label class="cw-field-label">API Key</label>
                    <div style="display:flex; gap:6px;">
                        <input type="${ui.showApiKey ? 'text' : 'password'}" class="cw-input" id="cw-api-key" placeholder="sk-..." value="${escapeHtml(api.apiKey || '')}">
                        <button type="button" class="cw-btn cw-btn-ghost cw-btn-sm" id="cw-toggle-key">${ui.showApiKey ? ICONS.eyeOff : ICONS.eye}</button>
                    </div>
                </div>

                <div class="cw-setting-row" style="padding-bottom:0;">
                    <div class="cw-setting-info">
                        <div class="cw-setting-label">同时生成 NAI 英文服装 Tag</div>
                        <div class="cw-setting-hint">开启后识图与按卡生成均会附带简短英文 Tag，供智绘姬直接参考</div>
                    </div>
                    <label class="cw-switch">
                        <input type="checkbox" id="cw-api-entags" ${api.includeEnglishTags ? 'checked' : ''}>
                        <span class="cw-switch-track"></span>
                    </label>
                </div>
            </details>

            <details class="cw-section-card cw-settings-fold" id="cw-link-fold">
                <summary>生图联动与指令预览</summary>
                <div class="cw-setting-row">
                    <label class="cw-setting-label" for="cw-image-mode">生图方式</label>
                    <select class="cw-select" id="cw-image-mode" style="width:auto;font-size:13px">
                        <option value="chatu" ${s.imageMode === 'chatu' ? 'selected' : ''}>智绘姬 LLM</option>
                        <option value="world" ${s.imageMode === 'world' ? 'selected' : ''}>已有生图世界书</option>
                    </select>
                </div>
                ${s.imageMode === 'world' ? `<p class="cw-setting-hint">保留生图世界书和出图后端，关闭独立 LLM 写提示词。衣柜只给正文模型补充穿搭。</p>` : ''}
                <div class="cw-section-title">
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        ${s.imageMode === 'chatu' ? '<button type="button" class="cw-btn cw-btn-soft cw-btn-xs" id="cw-copy-preset-btn">复制覆写条目</button>' : ''}
                        <button type="button" class="cw-btn cw-btn-ghost cw-btn-xs" id="cw-toggle-preview-btn">${ui.reveal.preview ? '隐藏预览' : '展开指令预览'}</button>
                    </div>
                </div>

                ${s.imageMode === 'chatu' ? `<div class="cw-setting-row">
                    <div class="cw-setting-info">
                        <div class="cw-setting-label">自动同步至蓝灯世界书</div>
                        <div class="cw-setting-hint">沿用「${WI_BOOK_NAME}」，无需重新挂载</div>
                    </div>
                    <label class="cw-switch">
                        <input type="checkbox" id="cw-wi-toggle" ${s.syncToWorldInfo ? 'checked' : ''}>
                        <span class="cw-switch-track"></span>
                    </label>
                </div>

                <div class="cw-setting-row">
                    <div class="cw-setting-info">
                        <div class="cw-setting-label">同时告知正文主模型</div>
                        <div class="cw-setting-hint">开启后主模型写正文也会带过当前穿搭，触发智绘姬「正文优先」最高权重</div>
                    </div>
                    <label class="cw-switch">
                        <input type="checkbox" id="cw-main-prompt-toggle" ${s.injectToMainPrompt ? 'checked' : ''}>
                        <span class="cw-switch-track"></span>
                    </label>
                </div>` : ''}

                ${ui.reveal.preview ? `
                    <div class="cw-code-preview" style="margin-top:10px;">${escapeHtml(st.lastInstruction || '（尚未生成指令）')}</div>
                ` : `
                    <div style="margin-top:8px; font-size:12px; color:var(--cw-text-mute);">指令预览默认折叠隐藏，避免提前剧透抽签穿搭。</div>
                `}
            </details>
        `;

        panel.querySelectorAll('.cw-settings-fold').forEach(el => {el.open = expanded.has(el.id);});
        panel.querySelector('#cw-repo').onchange = e => {s.repo = e.target.value.trim();saveSettings();};
        panel.querySelector('#cw-update').onclick = () => checkUpdate(panel);
        panel.querySelector('#cw-builtins').onchange = e => {
            s.useBuiltins = e.target.checked;
            clearPending();
            saveSettings();
        };
        panel.querySelector('#cw-restore-builtins').onclick = () => {
            for (const role of ['user','char']) delete s.hiddenDefaults?.[getRolePrefKey(role)];
            saveSettings();
            showToast('已恢复当前双方的隐藏款');
        };
        panel.querySelectorAll('.cw-theme-card').forEach(btn => {
            btn.addEventListener('click', () => {
                s.theme = btn.getAttribute('data-theme');
                saveSettings();
                applyTheme();
                panel.querySelectorAll('.cw-theme-card').forEach(c => c.classList.toggle('active', c === btn));
            });
        });

        panel.querySelector('#cw-prob-range')?.addEventListener('input', (e) => {
            s.wardrobeChance = Number(e.target.value);
            clearPending();
            panel.querySelector('#cw-prob-label').textContent = `${ratioLabel(s.wardrobeChance)}`;
            saveSettings();
        });

        panel.querySelector('#cw-card-ctx-toggle')?.addEventListener('change', (e) => {
            s.includeCardContext = e.target.checked;
            saveSettings();
            showToast(s.includeCardContext ? '已开启附带角色卡/人设摘要' : '已关闭附带角色卡/人设摘要');
        });

        panel.querySelector('#cw-reveal-toggle')?.addEventListener('change', (e) => {
            s.revealDrawResult = e.target.checked;
            ui.reveal.user = s.revealDrawResult;
            ui.reveal.char = s.revealDrawResult;
            saveSettings();
            showToast(s.revealDrawResult ? '已改为默认显示抽签内容' : '已开启盲盒防剧透模式');
        });

        panel.querySelector('#cw-user-mode-select')?.addEventListener('change', (e) => {
            s.userWardrobeMode = e.target.value;
            clearPending();
            saveSettings();
            showToast(s.userWardrobeMode === 'shared' ? 'User 主衣柜已设为跨角色卡共享' : 'User 主衣柜已设为按酒馆 Persona 独立');
        });

        panel.querySelector('#cw-api-provider')?.addEventListener('change', (e) => {
            api.provider = e.target.value;
            saveSettings();
            renderSettingsPanel();
        });
        panel.querySelector('#cw-api-model')?.addEventListener('input', (e) => { api.model = e.target.value.trim(); saveSettings(); });
        panel.querySelector('#cw-api-url')?.addEventListener('input', (e) => { api.baseUrl = e.target.value.trim(); saveSettings(); });
        panel.querySelector('#cw-api-key')?.addEventListener('input', (e) => { api.apiKey = e.target.value.trim(); saveSettings(); });
        panel.querySelector('#cw-api-entags')?.addEventListener('change', (e) => { api.includeEnglishTags = e.target.checked; saveSettings(); });
        panel.querySelector('#cw-toggle-key')?.addEventListener('click', () => { ui.showApiKey = !ui.showApiKey; renderSettingsPanel(); });

        panel.querySelector('#cw-probe-api-btn')?.addEventListener('click', () => {
            const found = probeSillyTavernApi();
            showToast(found.length > 0 ? `已读取：${found.join('、')}（如无 Key 请补填）` : '未探测到可直接复用的参数，请手动填写');
            renderSettingsPanel();
        });

        panel.querySelector('#cw-fetch-models-btn')?.addEventListener('click', async () => {
            if (api.provider !== 'openai') { showToast('Gemini 原生模式请直接输入模型名，如 gemini-2.5-flash'); return; }
            if (!api.baseUrl || !api.apiKey) { showToast('请先填写 API 地址与 Key'); return; }
            try {
                const resp = await fetch(normalizeOpenAIModelsEndpoint(api.baseUrl), {
                    headers: { 'Authorization': `Bearer ${api.apiKey}` }
                });
                if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
                const data = await resp.json();
                const list = Array.isArray(data?.data) ? data.data.map(m => m.id).filter(Boolean) : [];
                if (list.length === 0) throw new Error('返回模型列表为空');
                const dl = panel.querySelector('#cw-vision-model-list');
                if (dl) dl.innerHTML = list.slice(0, 80).map(id => `<option value="${escapeHtml(id)}"></option>`).join('');
                showToast(`已获取 ${list.length} 个模型，点击模型框即可选择`);
            } catch (err) {
                showToast(`获取模型失败：${err.message}`);
            }
        });

        panel.querySelector('#cw-image-mode').onchange = async e => {
            s.imageMode = e.target.value === 'world' ? 'world' : 'chatu';
            lastEvent = null;
            ui.reveal.preview = false;
            st.lastMode = s.imageMode;
            st.lastInstruction = st.lastRollTag = '';
            st.lastSyncStatus = '下次抽签时生效';
            const ctx = getSTContext();
            ctx.setExtensionPrompt?.(PROMPT_KEY, '', 1, 0, false, 0);
            if (ctx.chatMetadata?.variables?.cute_wardrobe) {
                ctx.chatMetadata.variables.cute_wardrobe = '';
                ctx.saveMetadata?.();
            }
            saveSettings();
            renderSettingsPanel();
            showToast('已切换，下次抽签或发送消息时生效');
        };
        panel.querySelector('#cw-wi-toggle')?.addEventListener('change', (e) => { s.syncToWorldInfo = e.target.checked; saveSettings(); });
        panel.querySelector('#cw-main-prompt-toggle')?.addEventListener('change', async (e) => {
            s.injectToMainPrompt = e.target.checked;
            saveSettings();
            await enqueueSync(getRoleState().lastInstruction || '', getRoleState().lastRollTag || '');
            showToast(s.injectToMainPrompt ? '已开启告知正文主模型' : '已关闭告知正文主模型');
        });
        panel.querySelector('#cw-copy-preset-btn')?.addEventListener('click', async () => {
            try { await navigator.clipboard.writeText(CHATU8_OVERRIDE_SNIPPET); showToast('已复制智绘姬覆写条目'); }
            catch (_) { prompt('请长按复制以下内容，粘到智绘姬上下文预设中：', CHATU8_OVERRIDE_SNIPPET); }
        });
        panel.querySelector('#cw-toggle-preview-btn')?.addEventListener('click', () => {
            ui.reveal.preview = !ui.reveal.preview;
            renderSettingsPanel();
        });
    }

    // ==================== 魔法棒入口与事件监听 ====================

    function mountWandEntry() {
        if (document.getElementById('cw-wand-entry')) return true;
        const menu = document.getElementById('extensionsMenu');
        if (!menu) return false;

        const item = document.createElement('div');
        item.id = 'cw-wand-entry';
        item.className = 'list-group-item flex-container flexGap5';
        item.innerHTML = `
            <span class="fa-solid fa-shirt extensionsMenuExtensionButton"></span>
            <span>衣柜 Studio</span>
        `;
        // 让原始点击冒泡给酒馆关闭魔法棒菜单，避免再次点击输入栏上的按钮。
        item.addEventListener('click', openModal);
        menu.appendChild(item);
        return true;
    }

    function init() {
        const ctx = getSTContext();
        if (!ctx) {
            setTimeout(init, 600);
            return;
        }

        getSettings();

        if (!mountWandEntry()) {
            const timer = setInterval(() => {
                if (mountWandEntry()) clearInterval(timer);
            }, 800);
        }

        const { eventSource, event_types } = ctx;
        if (eventSource && event_types) {
            const onEnd = () => {
                lastEvent = null;
                if (getSettings().imageMode === 'world') {
                    getSTContext()?.setExtensionPrompt?.(PROMPT_KEY, '', 1, 0, false, 0);
                }
            };
            const onBeforeGen = (type, options, dryRun) => {
                if (dryRun === true || type === 'quiet' || type === 'impersonate') return;
                return triggerRollAndSync('generation');
            };
            const onContextRefresh = () => {
                if (document.getElementById('cw-modal-overlay')?.classList.contains('cw-open')) {
                    renderActiveTab();
                }
            };
            if (event_types.WORLDINFO_ENTRIES_LOADED) eventSource.on(event_types.WORLDINFO_ENTRIES_LOADED, onLoreLoaded);
            if (event_types.MESSAGE_SENT) eventSource.on(event_types.MESSAGE_SENT, () => triggerRollAndSync('sent'));
            if (event_types.GENERATION_STARTED) eventSource.on(event_types.GENERATION_STARTED, onBeforeGen);
            if (event_types.GENERATION_ENDED) eventSource.on(event_types.GENERATION_ENDED, onEnd);
            if (event_types.GENERATION_STOPPED) eventSource.on(event_types.GENERATION_STOPPED, onEnd);
            if (event_types.CHAT_CHANGED) eventSource.on(event_types.CHAT_CHANGED, () => {
                getSTContext()?.setExtensionPrompt?.(PROMPT_KEY, '', 1, 0, false, 0);
                cancelDestinations?.();
                ui.managePresets = false;
                document.querySelector('.cw-submodal-backdrop')?.remove();
                ui.editRole = '';
                ui.showAllFits = false;
                ui.showAddDrawerVision = null;
                ui.customVision = {user:null,char:null};
                ui.reveal.user = ui.reveal.char = getSettings().revealDrawResult;
                lastEvent = null;
                onContextRefresh();
            });
            if (event_types.CHARACTER_EDITED) eventSource.on(event_types.CHARACTER_EDITED, onContextRefresh);
            if (event_types.SETTINGS_UPDATED) eventSource.on(event_types.SETTINGS_UPDATED, onContextRefresh);
        }

        console.log('[WardrobeStudio] v' + VERSION + ' 已加载');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
