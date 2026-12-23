{
  "title": "平面波磁场的叉乘方向",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 十2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

介质 \(\epsilon_r=3,\mu_r=1\)，沿正 z 传播，电场 \(10(1,2j,0)e^{-j2\pi z}\) V/m。求波阻抗与磁场相量。

<div class="solve-flow" aria-label="推导顺序"><span>介质参数</span><span>波阻抗</span><span>传播方向叉乘电场</span><span>磁场相量</span></div>

## 原理与推导

波阻抗为介质磁导率与介电常数之比的平方根。

\[
\eta=\eta_0/\sqrt3\approx217.7\,\Omega
\]

磁场由传播单位向量叉乘电场再除以波阻抗得到。正 z 叉乘正 x 指向正 y，正 z 叉乘正 y 则指向负 x。

## 结论与核对

\[
\mathbf H=\frac{10}{\eta}(-2j,1,0)e^{-j2\pi z}\ \mathrm{A/m}
\]

电场与磁场的瞬时叉乘沿正 z，反过来叉乘会使符号整体翻转。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 十2 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-35/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-37/)
