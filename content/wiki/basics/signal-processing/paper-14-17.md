{
  "title": "低通核与带外余弦卷积",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \([\sin(100t)/(50t)]*\cos(1000t)\) 的最高角频率，星号按卷积解释。

<div class="solve-flow" aria-label="推导顺序"><span>矩形通带</span><span>两根带外谱线</span><span>相乘全零</span></div>

## 原理与推导

前一项频谱只在 \(|\omega|\le100\) 有值。余弦仅有 \(\pm1000\) 两条谱线。卷积要求频谱相乘，两者没有共同支集，所以乘积恒零。

## 结论与核对

输出是零信号，没有非零最高谱线。汇编填 100 忽略了余弦不是从零连续占到 1000 的低通信号。若改成点乘，最高才是 1100 rad/s。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二7 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-16/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-18/)
