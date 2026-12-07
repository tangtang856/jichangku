(function () {
  var SEARCH_ITEMS = [
    { title: '机场仓库首页 - 首选机场推荐', desc: '机场推荐、排行、测评、知识库、使用教程与博客入口', path: 'index.html', tag: '首页' },
    { title: '首选机场推荐总览（15 家品牌汇总）', desc: '微风网络、隐形人、飞猫云、大佬云、闪跃等 15 家机场价格、流量与官网入口', path: 'recommend/index.html', tag: '机场推荐' },
    { title: '流媒体与 AI 工具解锁首选机场推荐', desc: '隐形人、闪跃 FlashLeap、大佬云、微风网络、暮光网络等专线推荐', path: 'recommend/streaming-and-ai.html', tag: '机场推荐' },
    { title: '入门与高性价比首选机场推荐', desc: '飞V ¥4.9起、飞猫云 ¥7起、微风网络 ¥8起、萤火虫 ¥8起等高性价比方案', path: 'recommend/budget-entry.html', tag: '机场推荐' },
    { title: '机场排行总览与评分标准', desc: '晚高峰稳定性、延迟质量、解锁与价格透明度维度说明', path: 'ranking/index.html', tag: '机场排行' },
    { title: '2027年12月专线与稳定性排行', desc: '隐形人、微风网络、大佬云、闪跃、浪网、暮光网络、灵猫、跨界、无忧对比', path: 'ranking/monthly-stability.html', tag: '机场排行' },
    { title: '月付性价比与单GB价格排行', desc: '15 家机场按每 GB 单价与起步月付从低到高排序（¥0.04/GB 起）', path: 'ranking/cost-performance.html', tag: '机场排行' },
    { title: '机场测评栏目与 15 家服务档案', desc: '汇总 15 家机场线路架构、价格、流量与详细实测入口', path: 'reviews/index.html', tag: '机场测评' },
    { title: '#1 微风网络 Breezenet 测评档案', desc: '¥8/月起 · 200GB/月 · ¥0.04/GB · 优惠码 weifeng90 · IEPL/IPLC VLESS', path: 'reviews/breezenet.html', tag: '机场测评' },
    { title: '#2 暮光网络测评档案', desc: '¥20/月起 · 120GB/月 · ¥0.167/GB · 专线节点 VLESS', path: 'reviews/twilight.html', tag: '机场测评' },
    { title: '#3 飞猫云测评档案', desc: '¥7/月起 · 150GB/月 · ¥0.047/GB · 优惠码 flycat888 · IEPL/IPLC 混合', path: 'reviews/flycat.html', tag: '机场测评' },
    { title: '#4 大佬云测评档案', desc: '¥18/月起 · 180GB/月 · ¥0.10/GB · 骨干中转/专线 Hysteria2', path: 'reviews/dalaoyun.html', tag: '机场测评' },
    { title: '#5 无忧测评档案', desc: '¥19/月起 · 100GB/月 · ¥0.19/GB · 优惠码 wuyou666 · IPLC 专线', path: 'reviews/worryfree.html', tag: '机场测评' },
    { title: '#6 灵猫测评档案', desc: '¥25/月起 · 150GB/月 · ¥0.167/GB · IPLC 专线', path: 'reviews/civet.html', tag: '机场测评' },
    { title: '#7 闪跃 FlashLeap 测评档案', desc: '¥24/月起 · 150GB/月 · ¥0.16/GB · 优惠码 shanyue · IPLC 纯专线', path: 'reviews/flashleap.html', tag: '机场测评' },
    { title: '#8 萤火虫（Firefly）测评档案', desc: '¥8/月起 · 60GB/月 · ¥0.133/GB · 优惠码 firefly · 优质线路', path: 'reviews/firefly.html', tag: '机场测评' },
    { title: '#9 跨界测评档案', desc: '¥20/月起 · 120GB/月 · ¥0.167/GB · 全专线架构', path: 'reviews/kuajie.html', tag: '机场测评' },
    { title: '#10 隐形人测评档案', desc: '¥24/月起 · 144GB/月 · ¥0.167/GB · 优惠码 yxr888 · IEPL 纯专线', path: 'reviews/invisible-man.html', tag: '机场测评' },
    { title: '#11 飞V 测评档案', desc: '¥4.9/月起 · 100GB/月 · ¥0.049/GB · Trojan 不限时流量包', path: 'reviews/flyv.html', tag: '机场测评' },
    { title: '#12 梯子云 LadderCloud 测评档案', desc: '¥25/月起 · 125GB/月 · ¥0.20/GB · 优化中转/专线', path: 'reviews/laddercloud.html', tag: '机场测评' },
    { title: '#13 浪网 WaveNet 测评档案', desc: '¥30/月起 · 150GB/月 · ¥0.20/GB · 自研客户端优化线路', path: 'reviews/wavenet.html', tag: '机场测评' },
    { title: '#14 灵动云测评档案', desc: '¥20/月起 · 100GB/月 · ¥0.20/GB · 优化节点', path: 'reviews/lingdong.html', tag: '机场测评' },
    { title: '#15 全球云测评档案', desc: '¥20/月起 · 120GB/月 · ¥0.167/GB · 优惠码 tt88 · 中转优化', path: 'reviews/globalcloud.html', tag: '机场测评' },
    { title: '知识库总览', desc: '专线原理、常见代理协议对比与高频 FAQ', path: 'wiki/index.html', tag: '知识库' },
    { title: 'IEPL / IPLC 专线与中转线路的区别与选择', desc: '直连、公网中转与国际专线的架构差异与选型建议', path: 'wiki/iepl-iplc-vs-relay.html', tag: '知识库' },
    { title: '常见代理协议解析：SS、Trojan、VLESS、Hysteria2', desc: '协议加密特点、弱网表现与客户端兼容性对比', path: 'wiki/protocols-explained.html', tag: '知识库' },
    { title: '机场选择与日常使用常见问题（FAQ）', desc: '流量倍率、延迟测试、订阅更新失败与月付建议', path: 'wiki/faq.html', tag: '知识库' },
    { title: '使用教程总览', desc: 'Windows、macOS、iOS 与 Android 客户端安装与配置指南', path: 'tutorials/index.html', tag: '使用教程' },
    { title: 'Clash Verge Rev 新手入门与订阅导入教程', desc: '客户端安装、导入订阅、系统代理与 TUN 模式开启步骤', path: 'tutorials/clash-verge-quickstart.html', tag: '使用教程' },
    { title: 'iOS 小火箭（Shadowrocket）配置与分流教程', desc: '美区商店下载、订阅导入、全局路由配置与自动更新', path: 'tutorials/shadowrocket-ios-guide.html', tag: '使用教程' },
    { title: '博客文章列表', desc: '行业动态观察、避坑经验与专题解读', path: 'blog/index.html', tag: '博客文章' },
    { title: '机场跑路特征识别与风险规避指南', desc: '5 个常见风险信号与 4 项实用风控建议', path: 'blog/how-to-avoid-runaway-airports.html', tag: '博客文章' },
    { title: '2027 年跨境网络协议与线路演进观察', desc: 'AI 需求、Mihomo/Sing-box 内核收敛与线路分层趋势', path: 'blog/2027-network-trends.html', tag: '博客文章' },
    { title: '关于机场仓库', desc: '站点定位、收录与评测标准及更新周期说明', path: 'about.html', tag: '关于' },
    { title: '免责声明与联系说明', desc: '时效性声明、合法合规提示及维护者联系邮箱', path: 'disclaimer.html', tag: '说明' }
  ];

  var rootPrefix = document.documentElement.getAttribute('data-root') || '';

  var themeBtn = document.getElementById('theme-toggle');
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem('jck-theme');
  } catch (e) {}

  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('jck-theme', next);
      } catch (e) {}
    });
  }

  var menuBtn = document.getElementById('menu-toggle');
  var navEl = document.getElementById('site-nav');
  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', function () {
      var expanded = navEl.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  var searchOpenBtn = document.getElementById('search-open');
  var searchModal = document.getElementById('search-modal');
  var searchCloseBtn = document.getElementById('search-close');
  var searchInput = document.getElementById('search-input');
  var searchResults = document.getElementById('search-results');

  function renderResults(keyword) {
    if (!searchResults) return;
    var q = (keyword || '').trim().toLowerCase();
    var list = SEARCH_ITEMS.filter(function (item) {
      if (!q) return true;
      return (
        item.title.toLowerCase().indexOf(q) !== -1 ||
        item.desc.toLowerCase().indexOf(q) !== -1 ||
        item.tag.toLowerCase().indexOf(q) !== -1
      );
    }).slice(0, 12);

    if (list.length === 0) {
      searchResults.innerHTML = '<div class="search-empty">未找到匹配内容，可尝试搜索“微风”“隐形人”“飞猫云”或“首选机场推荐”</div>';
      return;
    }

    searchResults.innerHTML = list
      .map(function (item) {
        return (
          '<a class="search-item" href="' +
          rootPrefix +
          item.path +
          '">' +
          '<div class="search-item-title">[' +
          item.tag +
          '] ' +
          item.title +
          '</div>' +
          '<div class="search-item-desc">' +
          item.desc +
          '</div>' +
          '</a>'
        );
      })
      .join('');
  }

  if (searchOpenBtn && searchModal) {
    searchOpenBtn.addEventListener('click', function () {
      searchModal.classList.add('open');
      renderResults('');
      if (searchInput) searchInput.focus();
    });
  }

  if (searchCloseBtn && searchModal) {
    searchCloseBtn.addEventListener('click', function () {
      searchModal.classList.remove('open');
    });
  }

  if (searchModal) {
    searchModal.addEventListener('click', function (e) {
      if (e.target === searchModal) {
        searchModal.classList.remove('open');
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderResults(searchInput.value);
    });
  }

  // 联络我们弹窗
  var contactOpenBtn = document.getElementById('contact-open');
  var contactModal = document.getElementById('contact-modal');
  var contactCloseBtn = document.getElementById('contact-close');

  if (contactOpenBtn && contactModal) {
    contactOpenBtn.addEventListener('click', function () {
      contactModal.classList.add('open');
      if (navEl && navEl.classList.contains('open')) {
        navEl.classList.remove('open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (contactCloseBtn && contactModal) {
    contactCloseBtn.addEventListener('click', function () {
      contactModal.classList.remove('open');
    });
  }

  if (contactModal) {
    contactModal.addEventListener('click', function (e) {
      if (e.target === contactModal) {
        contactModal.classList.remove('open');
      }
    });
  }

  var copyButtons = document.querySelectorAll('[data-copy]');
  for (var i = 0; i < copyButtons.length; i++) {
    copyButtons[i].addEventListener('click', function () {
      var btn = this;
      var text = btn.getAttribute('data-copy');
      var orig = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = '已复制';
          setTimeout(function () { btn.textContent = orig; }, 1600);
        });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        btn.textContent = '已复制';
        setTimeout(function () { btn.textContent = orig; }, 1600);
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (searchModal && searchModal.classList.contains('open')) {
        searchModal.classList.remove('open');
      }
      if (contactModal && contactModal.classList.contains('open')) {
        contactModal.classList.remove('open');
      }
    }
  });
})();
