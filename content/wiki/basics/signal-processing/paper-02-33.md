{
  "title": "接地半球的静电边值条件",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 九1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

接地无限平面在原点有半径 \(a\) 的导体半球，轴上 \(z=h>a\) 处有点电荷 \(Q\)。列出空气区域的电位条件。

<div class="solve-flow" aria-label="推导顺序"><span>识别接地面</span><span>两段边界置零</span><span>保留点源奇性</span><span>远场衰减</span></div>

## 原理与推导

半球与平面电连接，整块导体电位均为零。在柱坐标下，平面外露部分 \(z=0,\rho\ge a\) 与球面 \(\rho^2+z^2=a^2,z\ge0\) 都满足同一零电位条件。无穷远处电位趋于零。

## 结论与核对

靠近点电荷时，扣除 \(Q/(4\pi\epsilon_0|\mathbf r-h\hat z|)\) 后的剩余电位应当有限。此条件保留真实源，防止把全零解误当成答案。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 九1 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-32/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-34/)
