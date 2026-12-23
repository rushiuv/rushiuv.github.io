{
  "title": "实信号偶分量为何对应谱实部",
  "description": "长安大学 2021 年 · 第三题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实信号 \(f\) 的谱为 \(R+jX\)，求 \([f(t)+f(-t)]/2\) 的谱并判断是否为 \(R\)。

<div class="solve-flow" aria-label="推导顺序"><span>反转时间</span><span>频谱共轭</span><span>平均保留实部</span></div>

## 原理与推导

反转时间把谱变成 \(F(-\omega)\)。实信号具有共轭对称，所以 \(F(-\omega)=R-jX\)，与原谱相加再减半，虚部正好抵消。

## 结论与核对

结论正确。实信号条件十分关键，复信号单纯时间反转不一定等于取共轭。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-26/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-28/)
