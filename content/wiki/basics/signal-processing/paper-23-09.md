{
  "title": "隔两拍负反馈的单位序列响应",
  "description": "西安理工大学 2020 年 · 第5题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输出从加法器直接取出，经过两拍延迟再乘 4 负反馈到入口。求零状态单位序列响应。

<div class="solve-flow" aria-label="推导顺序"><span>首拍直通</span><span>延迟两拍</span><span>乘负四</span><span>偶数拍增长</span></div>

## 原理与推导

递推 \(h[k]=\delta[k]-4h[k-2]\)，首项为 1，下一项为零。奇数拍永远为零，偶数拍每次乘 −4。用余弦的零点和符号交替可以合并两组。

## 结论与核对

\[
h[k]=2^k\cos(\pi k/2)u[k]
\]

头五项为 1、0、−4、0、16。虽然有负反馈，幅度仍随拍数增长。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-08/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-10/)
