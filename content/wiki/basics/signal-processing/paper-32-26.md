{
  "title": "电源撤掉后电感怎样放电",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 18(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

1 H 电感与 1 Ω 电阻并联，零负电感电流为 1 A。求正时间的零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>电流源开路</span><span>保留初值</span><span>回路放电</span><span>指数衰减</span></div>

## 原理与推导

将独立电流源置零等于将其开路，电感与电阻仍构成回路。由于没有冲激电压，电感电流保持连续。电阻电流方向与电感相反，所以 \(y'=-y\)。

\[
y_{zi}(t)=e^{-t},\qquad t>0
\]

## 结论与核对

时间常数为 \(L/R=1\) 秒。电感储能从半焦耳开始衰减，恰好等于电阻上总耗散 \(\int_0^\infty e^{-2t}dt\)。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 18(2) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-25/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-27/)
