{
  "title": "同时改变初始状态与激励的全响应",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 四1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同一初态下，激励 \(f\) 与 \(-f\) 分别得到 \(u[k]\) 和 \([2(0.5)^k-1]u[k]\)。初态翻倍、激励变为 \(4f\) 后求输出。

<div class="solve-flow" aria-label="推导顺序"><span>半和取初态</span><span>半差取激励</span><span>分别缩放</span><span>合并</span></div>

## 原理与推导

两组相加再除二，抵消输入得到零输入项 \((0.5)^ku[k]\)。两组相减再除二，得到零状态项 \([1-(0.5)^k]u[k]\)。两部分分别乘 2 与 4。

## 结论与核对

\[
y[k]=[4-2(0.5)^k]u[k]
\]

首值为 2，最后趋于 4，分别检验初态与持续激励贡献。

---

昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 四1 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-22/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-24/)
