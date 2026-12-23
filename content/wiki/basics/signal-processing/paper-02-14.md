{
  "title": "根据电容标注判断输出起点",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 三4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

反相积分器反馈电容左正右负，初始电容电压为 2 V。左端为虚地，输入 0.2 V，电阻 100 kΩ，电容 1 μF，多久输出到 −8 V？

<div class="solve-flow" aria-label="推导顺序"><span>辨认电容极性</span><span>输出起点负二伏</span><span>再下降六伏</span><span>三秒到达</span></div>

## 原理与推导

电容电压等于左端电位减右端电位，故输出最初是 −2 V。输入维持不变，斜率为 \(-0.2/(100000\times10^{-6})=-2\) V/s。

\[
-2-2t=-8
\]

## 结论与核对

得到 3 秒。输出只需要再下降 6 V，若从正 2 V 起算会多算两秒。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 16 页 · 原题 三4 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-13/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-15/)
