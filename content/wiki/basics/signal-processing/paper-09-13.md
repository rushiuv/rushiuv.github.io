{
  "title": "阶跃响应求导不能漏跳变",
  "description": "广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 二2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

初始静止 LTI 系统的阶跃响应为 \(e^{-3t}u(t)\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃输入求导</span><span>启动跳变</span><span>加上指数导数</span></div>

## 原理与推导

因 \(\delta=u'\)，冲激响应就是阶跃响应的广义导数。指数项求导得到负的衰减函数，启动时从零跃至一还产生单位冲激。

\[
h=\delta(t)-3e^{-3t}u(t).
\]

## 结论与核对

将其积分恰好复原原响应。汇编把拉氏域的常数一还原成阶跃，应为冲激。

---

广州大学 2021 · 信号与系统 · 题册第 42 页 · 原题 二2 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-12/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-14/)
