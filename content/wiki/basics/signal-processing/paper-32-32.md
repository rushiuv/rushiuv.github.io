{
  "title": "如何从单边带复原消息",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 19(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号 \(s=f\cos4t+\hat f\sin4t\)，\(\hat f\) 为希尔伯特变换，消息带宽为 2 rad/s。设计同步解调结构。

<div class="solve-flow" aria-label="推导顺序"><span>接收单边带</span><span>乘二倍同相余弦</span><span>低通截止三</span><span>恢复消息</span></div>

## 原理与推导

本振取同相的 \(2\cos4t\)。第一支路乘后含原消息和一份八弧度每秒的调制项，第二支路乘后只剩倍频项。

\[
2s\cos4t=f+f\cos8t+\hat f\sin8t
\]

高频镜像最近处是 6 rad/s，因此可选截止为 3 rad/s 的单位低通。

## 结论与核对

先相乘再低通，得到 \(f(t)\)。本振若缺少倍数 2，输出只剩原来一半。选择 3 给通带和最近镜像都留出了余量。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 19(3) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-31/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-33/)
