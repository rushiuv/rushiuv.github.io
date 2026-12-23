{
  "title": "一阶低通能否无失真传输",
  "description": "陆军工程大学 2021 年 · 第四题第2小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(H=2/(2+j\omega)\) 是否对一般宽带信号无失真。

<div class="solve-flow" aria-label="推导顺序"><span>比较两个频点</span><span>增益比例改变</span><span>波形失真</span></div>

## 原理与推导

若只允许整体缩放和固定延迟，则带内需等幅且展开相位为线性。这里零频增益一，二弧度处增益 \(1/\sqrt2\)，相位为反正切函数。

## 结论与核对

不满足。以直流加余弦为例，余弦相对直流被压低，整体乘一个常数无法同时恢复两项。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-26/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-28/)
