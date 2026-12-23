{
  "title": "常量与衰减正弦的分离",
  "description": "陆军工程大学 2021 年 · 第三题第2小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按右边信号求 \((s^2+s+5)/[s(s^2+2s+5)]\) 的拉氏逆变换。

<div class="solve-flow" aria-label="推导顺序"><span>提取常量</span><span>分母配方</span><span>衰减正弦</span></div>

## 原理与推导

将分子写作 \(s^2+2s+5-s\)，得到 \(1/s-1/[(s+1)^2+4]\)。第二项需要先把分子配成二才能使用频率二的正弦变换对。

## 结论与核对

\[
f=(1-\tfrac12e^{-t}\sin2t)u(t).
\]

 起值和终值均为一，暂态给出衰减振荡。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-18/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-20/)
