{
  "title": "共轭成对化为余弦",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四3(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

双边谱有直流一和三对谱线，正侧为 \(e^{j\pi/4},2j,e^{-j\pi/4}\)，基频一，写实三角级数。

<div class="solve-flow" aria-label="推导顺序"><span>共轭配对</span><span>二次项化负正弦</span><span>加回直流</span></div>

## 原理与推导

用 \(Ce^{jnt}+C^*e^{-jnt}=2|C|\cos(nt+\arg C)\) 合并。第二对纯虚系数产生相位正半个圆周角的余弦，也就是负正弦。

## 结论与核对

\[
f=1+2\cos(t+\pi/4)-4\sin(2t)+2\cos(3t-\pi/4).
\]

 一个周期平均值应回到一。

---

华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四3(3) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-35/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-37/)
