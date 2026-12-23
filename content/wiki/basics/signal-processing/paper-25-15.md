{
  "title": "从抽样函数读输入谱宽",
  "description": "西北工业大学 2020 年 · 第四题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(f(t)=\sin(\pi t/4)/(\pi t)\) 的傅里叶变换并作图。

![从抽样函数读输入谱宽](/images/signal819/papers/paper-25-15.svg)

<div class="solve-flow" aria-label="推导顺序"><span>比较正弦角频率</span><span>标两端</span><span>高度一</span></div>

## 原理与推导

将高度一的矩形谱从 \(-a\) 积到 \(a\)，逆变换为 \(\sin(at)/(\pi t)\)。比对自变量知 \(a=\pi/4\)。

\[
F(j\omega)=u(\omega+\pi/4)-u(\omega-\pi/4)
\]

## 结论与核对

在正负 \(\pi/4\) 之间画高一的水平线，外部归零。面积除以 \(2\pi\) 为四分之一，与 \(f(0)\) 相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-14/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-16/)
