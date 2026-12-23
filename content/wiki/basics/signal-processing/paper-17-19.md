{
  "title": "如何逐次消除延迟回声",
  "description": "南京大学 2021 年 · 第五题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

传输后信号为 \(e(t)+Ce(t-T)\)，\(T>0\)。设计因果接收系统恢复 \(e(t)\)。

<div class="solve-flow" aria-label="推导顺序"><span>识别回声</span><span>反相抵消</span><span>递归消余项</span><span>检查稳定</span></div>

## 原理与推导

先减去接收信号的 \(C\) 倍延迟副本，原来的一次回声消失，却多出负的二次回声。不断重复可得几何级数。

\[
h(t)=\sum_{n=0}^\infty(-C)^n\delta(t-nT)
\]

## 结论与核对

与原通道卷积后相邻项两两抵消，只剩原点冲激。要求稳定的因果逆系统还需 \(|C|<1\)，否则这些延迟权重绝对和发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-18/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-20/)
