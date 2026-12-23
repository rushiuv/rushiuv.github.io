{
  "title": "总体因果性需要收敛域",
  "description": "福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 八2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

串联 \(H_1=z^2-0.4z\)，\(H_2=z^{-2}/(1-z^{-1}/3)\)，判断整体因果性与收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>超前延时相消</span><span>确认递推方向</span><span>取外域</span></div>

## 原理与推导

相乘后超前与延时抵消，\(H=(z-0.4)/(z-1/3)\)。按第二级初始静止、向前递推的实现，输出只依赖现在和过去的输入。

\[
|z|>1/3
\]

## 结论与核对

此时整体因果且稳定，首级单独仍非因果。若只给双边有理式而不指定实现，也允许内域 \(|z|<1/3\) 对应左边响应。

---

福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 八2 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-22/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-24/)
