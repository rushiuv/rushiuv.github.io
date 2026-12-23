{
  "title": "有限项展开一定有吉布斯现象吗",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断所有连续时间周期信号用有限项傅里叶级数近似时是否必有吉布斯现象。

<div class="solve-flow" aria-label="推导顺序"><span>单一余弦</span><span>两条谱线</span><span>有限项精确重构</span></div>

## 原理与推导

吉布斯现象指在跳变旁增加项数仍不消失的相对过冲。取 \(x(t)=\cos t\)，只有两条谱线，保留一对谐波就有 

\[
S_1(t)=(e^{jt}+e^{-jt})/2=x(t).
\]

 误差处处为零，已经构成反例。

## 结论与核对

按题面应判错。汇编判对依赖隐含的跳变条件，连续时间并不蕴含跳变。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-01/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-03/)
