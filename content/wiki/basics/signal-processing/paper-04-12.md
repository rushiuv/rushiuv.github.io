{
  "title": "稳定逆系统的零点条件",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 二2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H(s)=(s^2-2s-3)/(s^2+7s+10)\)，判断能否得到因果且稳定的逆系统。

<div class="solve-flow" aria-label="推导顺序"><span>原零点</span><span>逆极点</span><span>因果域排除虚轴</span></div>

## 原理与推导

逆系统要把原增益逐频率抵消。原分子为 \((s-3)(s+1)\)，故逆系统有极点三和负一，均无约消。因果时只能取最右极点右侧。

\[
\Re s>3
\]

## 结论与核对

判断为假。此域不包含虚轴，逆响应含增长项。若要稳定就必须允许负时间响应。

---

北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 二2 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-11/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-13/)
