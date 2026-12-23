{
  "title": "零极点图能划出几种收敛域",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三4(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续 LTI 系统极点为 \(-1\pm2j,3\)，零点为 \(-3,2\)。列出所有可能收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>提取极点实部</span><span>两条竖线</span><span>三个区域</span></div>

## 原理与推导

双边拉普拉斯变换的指数衰减只由 \(s\) 的实部决定。两个共轭极点落在同一竖线上，故只有两条边界，零点不再分割区域。令 \(\sigma=\Re s\)。

\[
\sigma<-1,\qquad -1<\sigma<3,\qquad \sigma>3
\]

## 结论与核对

三者互斥，代表不同时间支撑的冲激响应。不能把边界极点纳入收敛域。

---

国防科技大学 2021 · 信号与系统 · 题册第 50 页 · 原题 三4(1) · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-28/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-30/)
