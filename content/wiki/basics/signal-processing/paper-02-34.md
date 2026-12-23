{
  "title": "同时满足平面和球面的三个镜像",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 九2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

地面上有半径 \(a\) 的接地半球，轴上高 \(h>a\) 放置点电荷 \(Q\)。求外部空气中的电位。

<div class="solve-flow" aria-label="推导顺序"><span>对平面镜像</span><span>两电荷分别球反演</span><span>叠加四项</span><span>检查两段边界</span></div>

## 原理与推导

先放 \(-Q\) 于 \(-h\) 使平面等势。再对这两个电荷分别作球反演。记 \(b=a^2/h\)，球内 \(b,-b\) 处的镜像电荷依次为 \(-Qa/h,+Qa/h\)。它们本身也是反对称的一对，不会破坏平面条件。记 \(R_c=\sqrt{\rho^2+(z-c)^2}\)。

## 结论与核对

\[
V=\frac Q{4\pi\epsilon_0}\left[\frac1{R_h}-\frac1{R_{-h}}-\frac a{hR_b}+\frac a{hR_{-b}}\right]
\]

平面上正负高度距离相等，球面上 \(R_{\pm b}=(a/h)R_{\pm h}\)，两段均为零。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 九2 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-33/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-35/)
