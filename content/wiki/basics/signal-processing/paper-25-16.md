{
  "title": "系统理想低通的截止点",
  "description": "西北工业大学 2020 年 · 第四题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(h(t)=\sin(\pi t/8)/(\pi t)\) 的频率响应并作图。

![系统理想低通的截止点](/images/signal819/papers/paper-25-16.svg)

<div class="solve-flow" aria-label="推导顺序"><span>时域抽样函数</span><span>半宽八分之π</span><span>单位低通</span></div>

## 原理与推导

由矩形谱与抽样函数的变换对，正弦的角频率给出半宽，分母 \(\pi t\) 使通带高度为一。

\[
H(j\omega)=u(\omega+\pi/8)-u(\omega-\pi/8)
\]

## 结论与核对

横轴在 \(\pm\pi/8\) 作竖边，内部高度一，外面为零。通带宽度只有原输入矩形谱的一半。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-15/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-17/)
