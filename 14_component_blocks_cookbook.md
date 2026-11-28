# 14 · 独立高定组件积木配方手册 (`Component Blocks Cookbook`)

当用户或大模型只需要制作**某一个独立的精致网页组件或局部功能板块**（例如：定格停靠导航坞、月付/年付动态定价卡、零 JS 平滑折叠规格手风琴、命令行演示终端、交互步骤时间轴、多状态标签系统），无需照搬整页模板，可直接按本手册拷贝对应的最小语义标签结构，挂载 [`./snippets/ui-components.css`](./snippets/ui-components.css) 即刻生效。

---

## 一、物理邻近放大停靠导航坞 (`.ui-dock`)

受 `Apple macOS Dock` 与 `MagicUI Dock` 启发，利用原生 `:has()` 兄弟选择器实现纯 CSS 邻近物理放大——悬停中央图标时自身放大 `1.36x` 并上浮，左右紧邻图标同步平滑放大 `1.15x`，全程零 JS 监听：

```html
<nav class="ui-dock fx-glass-material" aria-label="快捷工具坞">
  <a href="#hero" class="ui-dock-item" data-tooltip="概览">...SVG图标...</a>
  <a href="#specs" class="ui-dock-item" data-tooltip="参数">...SVG图标...</a>
  <a href="#models" class="ui-dock-item" data-tooltip="样机">...SVG图标...</a>
  <a href="#contact" class="ui-dock-item" data-tooltip="询盘">...SVG图标...</a>
</nav>
```

---

## 二、零脚本平滑展开手风琴 / FAQ 规格面板 (`.ui-accordion`)

传统 `<details>` 展开永远生硬瞬跳。本组件采用现代 CSS `grid-template-rows: 0fr -> 1fr` 与 `interpolate-size` 理念，配合旋转十字 `+` 标志，不用写一行 JS 即可实现阻尼感平滑高度展开与收起：

```html
<div class="ui-accordion">
  <details open>
    <summary>
      <span>机身是否采用食品级 SUS316L 激光满焊？</span>
      <span class="ui-acc-icon" aria-hidden="true"></span>
    </summary>
    <div class="ui-acc-body">
      <div><p>所有直接接触食材腔体均标配 2.0mm SUS316L，焊缝经过内壁酸洗钝化与食品级抛光。</p></div>
    </div>
  </details>
  <details>
    <summary>
      <span>是否支持 380V / 220V 多国工业电压定制？</span>
      <span class="ui-acc-icon" aria-hidden="true"></span>
    </summary>
    <div class="ui-acc-body">
      <div><p>出口欧州 CE（400V/50Hz）与北美 UL（208-240V/60Hz）电控箱均支持产线定制与双认证交付。</p></div>
    </div>
  </details>
</div>
```

---

## 三、月付 / 年付（或单台 / 整线）动态切换定价与方案双卡 (`.ui-pricing-grid`)

配合 `.ui-segmented` 分段控制器与 `.fx-border-beam` 主推旋转极光框，点击切换周期时结合 `initCountUp()` 或文本平滑替换：

```html
<div class="ui-pricing-grid">
  <article class="ui-pricing-card">
    <div class="tag-kicker">STANDARD // 单台标准装机</div>
    <div class="ui-price-num">&yen;<span data-price-monthly="18800" data-price-annual="15800">18,800</span></div>
    <p>适合单店升级或样品测试交付。</p>
    <ul class="ui-check-list">
      <li>标配 PID 精密双温区控制</li>
      <li>含 12 个月整机质保与远程指导</li>
    </ul>
    <button class="btn-outline fx-pressable">获取标准配置单</button>
  </article>

  <article class="ui-pricing-card ui-pricing-featured fx-border-beam">
    <div class="tag-kicker">ENTERPRISE // 中央厨房整线工程</div>
    <div class="ui-price-num">&yen;<span data-price-monthly="68000" data-price-annual="58000">68,000</span></div>
    <p>包含整线 CAD 排布、PLC 联动与现场调试。</p>
    <ul class="ui-check-list">
      <li>PROFINET 全厂能源监控接入</li>
      <li>工程师上门安装与 48H 备件先行</li>
    </ul>
    <button class="btn-accent fx-pressable" data-magnetic>预约工程方案报价</button>
  </article>
</div>
```

---

## 四、工业工程流程 / 交付时间轴 (`.ui-timeline`)

用连续垂直导轨线连接带编号节点（自动套用 `tabular-nums` 等宽编号），适合展示“需求确认 → 图纸深化 → 工厂试机 → 全球海运安装”或软件工作流：

```html
<ol class="ui-timeline">
  <li class="ui-timeline-step">
    <span class="ui-timeline-dot">01</span>
    <div>
      <h4>现场测量与热负荷计算</h4>
      <p>依据厨房产能峰谷输出 BIM 级管路图。</p>
    </div>
  </li>
  <li class="ui-timeline-step">
    <span class="ui-timeline-dot">02</span>
    <div>
      <h4>72 小时连续满载出厂烤机测试</h4>
      <p>出具每台独立序列号温差记录曲线档案。</p>
    </div>
  </li>
</ol>
```

---

## 五、命令行 / 工业协议遥测终端卡片 (`.ui-terminal`)

适合开发工具演示、或展示工业设备的自动化接口协议日志：

```html
<div class="ui-terminal">
  <div class="ui-terminal-bar">
    <span>TERMINAL // OPC-UA LIVE STREAM</span>
    <span class="ui-badge ui-badge-success">ONLINE</span>
  </div>
  <pre class="ui-terminal-body"><code><span class="t-muted">$</span> probe-line --node=chamber-01 --temp-unit=C
<span class="t-accent">[OK]</span> chamber_core = 184.2°C (stability ±0.15°C)
<span class="t-muted">[INFO]</span> blower_rpm = 2400 · energy_recovery = 34.8%</code></pre>
</div>
```

---

## 六、状态微徽章与认证芯片 (`.ui-badge`)

提供克制、符合无障碍对比度的工业微徽章体系（拒绝廉价发荧光胶囊）：
- `.ui-badge`（中性默认细边标签）
- `.ui-badge-accent`（跟随流派主强调色）
- `.ui-badge-success`（稳定绿点状态）
- `.ui-badge-warn`（告警琥珀标签）
