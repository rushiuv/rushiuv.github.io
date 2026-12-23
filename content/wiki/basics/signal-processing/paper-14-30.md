{
  "title": "含直接通路的两积分器实现",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四5(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

画出 \(H(s)=-3(s^2+s+1)/(s^2+2s+2)\) 的信号流图。

<div class="solve-flow" aria-label="推导顺序"><span>入口加反馈</span><span>第一级积分</span><span>第二级积分</span><span>三路加权</span></div>

## 原理与推导

同除 \(s^2\)，定义入口 \(w=f-2v_1-2v_2\)。两只积分器串联，第一级输出 \(v_1=\int w\)，第二级输出 \(v_2=\int v_1\)。两级输出各乘 −2 反馈。

## 结论与核对

取三路前馈

\[
y=-3w-3v_1-3v_2
\]

第一路直接来自入口，无需积分，删掉这条线就会丢失分子最高次项。

---

昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四5(2) · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-29/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-31/)
