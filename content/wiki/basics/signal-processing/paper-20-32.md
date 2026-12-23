{
  "title": "避免直接求导的二阶框图",
  "description": "四川大学 2020 年 · 第五题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

为 \(H=2s/(s^2+2s+3)\) 构造一个结构框图。

![避免直接求导的二阶框图](/images/signal819/papers/paper-20-32.svg)

<div class="solve-flow" aria-label="推导顺序"><span>误差加法器</span><span>一级积分并取输出</span><span>二级积分</span><span>两路反馈</span></div>

## 原理与推导

设两个积分器的输出为 \(v_1,v_2\)，先从输入减去 \(2v_1\) 与 \(3v_2\)，然后依次积分。这样 \(\dot v_1=x-2v_1-3v_2\)、\(\dot v_2=v_1\)。

## 结论与核对

取 \(y=2v_1\)。消去内部量得 \(V_2/X=1/(s^2+2s+3)\)，因此第一级恰好提供所需分子中的 \(s\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-31/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-33/)
