{
  "title": "乘余弦后四块谱怎样摆放",
  "description": "陆军工程大学 2021 年 · 第四题第3小题(B)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

A 点频谱在 \(10<|\omega|<20\) 为一，其他为零。乘 \(\cos10t\) 后求 B 点谱。

<div class="solve-flow" aria-label="推导顺序"><span>向左搬十</span><span>向右搬十</span><span>各副本减半</span></div>

## 原理与推导

余弦分成两个幅度一半的复指数，故 \(B(\omega)=[A(\omega-10)+A(\omega+10)]/2\)。正侧原块产生零至十和二十至三十，负侧镜像。

## 结论与核对

在 \(|\omega|<10\) 与 \(20<|\omega|<30\) 高度均为一半，其余为零。中心两块首尾相接，没有在整段叠加。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-28/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-30/)
