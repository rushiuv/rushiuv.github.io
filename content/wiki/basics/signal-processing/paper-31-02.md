{
  "title": "反向压缩后的斜坡与冲激",
  "description": "中南大学 2021 年 · 第一题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f\) 在负一秒有权重二的冲激，零至二秒高二，二至四秒降至零，其他为零。画 \(f(-1-2t)\)。

![反向压缩后的斜坡与冲激](/images/signal819/papers/paper-31-02.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负二点五起升</span><span>负一点五平台</span><span>负半秒截止</span><span>原点冲激</span></div>

## 原理与推导

旧时刻 \(a\) 对应新位置 \(-(1+a)/2\)。四、二、零秒分别映到负二点五、负一点五、负零点五。冲激落在零秒，权重因横轴压缩变为一。

## 结论与核对

从 \((-2.5,0)\) 升到 \((-1.5,2)\)，水平到 \((-0.5,2)\) 再跳回零。原点另画权重一的冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-01/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-03/)
