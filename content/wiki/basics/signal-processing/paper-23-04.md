{
  "title": "反向压缩后的折线与平台",
  "description": "西安理工大学 2020 年 · 第2题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原信号 −2 至 0 为 2，0 至 2 从 2 线性增至 4，其余为零。画 \(f(1-2t)\)。

![反向压缩后的折线与平台](/images/signal819/papers/paper-23-04.svg)

<div class="solve-flow" aria-label="推导顺序"><span>映射三个折点</span><span>反向排序</span><span>连接斜坡和平台</span></div>

## 原理与推导

旧坐标 \(v\) 对应 \(t=(1-v)/2\)。原来的 2、0、−2 从左至右落在 −0.5、0.5、1.5。原斜线为 \(v+2\)，所以反转后变成 \(3-2t\)。

## 结论与核对

在 −0.5 跳到 4，斜降到 \((0.5,2)\)，水平延伸到 \((1.5,2)\) 后归零。持续时间折半，幅度不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-03/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-05/)
