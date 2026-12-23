{
  "title": "双边相位怎样处理负幅值",
  "description": "西安邮电大学 2021 年 · 第三题(2b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(f=1-\cos(\pi t/4-2\pi/3)/2+\sin(\pi t/3-\pi/6)/4\)，画相谱。

![双边相位怎样处理负幅值](/images/signal819/papers/paper-24-25.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负号化相移</span><span>正弦化余弦</span><span>负频反号</span></div>

## 原理与推导

负余弦相位加 \(\pi\) 后为 \(\pi/3\)。正弦改为余弦须减 \(\pi/2\)，正四次相位为 \(-2\pi/3\)。负侧系数取共轭。

## 结论与核对

按负四、负三、零、正三、正四排列，相位为 \(2\pi/3,-\pi/3,0,\pi/3,-2\pi/3\)，其余无谱线处相位未定义。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-24/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-26/)
