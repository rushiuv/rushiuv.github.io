{
  "title": "反相加法器的两路权重",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 三2(a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

理想反相加法器两路输入 \(U_{i1}=0.6\) V、\(U_{i2}=0.4\) V，分别经 4、6 kΩ 接反相端，反馈为 24 kΩ，同相端接地。求第一路输出。

<div class="solve-flow" aria-label="推导顺序"><span>两路电压</span><span>分别换算电流</span><span>汇合</span><span>反相输出</span></div>

## 原理与推导

负反馈使反相端近似零电位，两个输入各自通过电阻产生电流。运放输入不吸收电流，所以两路电流都经过反馈电阻。

\[
U_{o1}=-24(U_{i1}/4+U_{i2}/6)
\]

## 结论与核对

输出为 \(-6(0.6)-4(0.4)=-5.2\) V。阻值较小的输入支路权重更大，正输入引起负输出。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 三2(a) · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-09/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-11/)
