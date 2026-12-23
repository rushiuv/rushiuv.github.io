{
  "title": "上路低通截出的中心谱",
  "description": "清华大学 2022 年 · 第五题②",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

设 \(a=\omega_m/2\)，余弦混频后中心区 \(|\omega|\le a\) 的谱为 \(1-|\omega|/(2a)\)，再经截止 \(a\) 的单位低通。画输出。

![上路低通截出的中心谱](/images/signal819/papers/paper-18-41.svg)

<div class="solve-flow" aria-label="推导顺序"><span>左端半高</span><span>中心一</span><span>右端半高</span><span>带外零</span></div>

## 原理与推导

频域相乘只保留中心区，故

\[
X_2=1-|\omega|/(2a),\quad|\omega|<a.
\]

 其他位置为零。

## 结论与核对

左右边缘内侧高一半，中心高一。到边界时要垂直落零，不应沿原侧带一直画到三倍截止频率。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-40/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-42/)
