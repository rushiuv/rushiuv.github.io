{
  "title": "时间索引作增益的系统",
  "description": "海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 二2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y[k]=(k-2)f[k]\) 是否时变。

<div class="solve-flow" aria-label="推导顺序"><span>先延迟输入</span><span>再比较延迟输出</span><span>增益相差一</span></div>

## 原理与推导

输入整体延迟一拍，系统在当前时刻仍乘 \(k-2\)。若输出整体延迟一拍，增益却是 \(k-3\)。两个结果相差 \(f[k-1]\)，选择非零输入即可看出不同。

## 结论与核对

确实时变。特别是同一脉冲在第 2 拍被完全抑制，在第 3 拍却能通过。

---

海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 二2 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-06/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-08/)
