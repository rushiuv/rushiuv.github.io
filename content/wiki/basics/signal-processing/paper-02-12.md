{
  "title": "四只相同电阻构成的减法器",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 三2(c) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

四只 10 kΩ 组成差动级，第一路 −5.2 V 经电阻进反相端，第二路 −5 V 经二分压进同相端，反馈电阻也为 10 kΩ。求第三路输出。

<div class="solve-flow" aria-label="推导顺序"><span>同相端减半</span><span>虚短</span><span>反相端列电流</span><span>两路相减</span></div>

## 原理与推导

同相端电位为 \(U_{o2}/2\)，反相端也等于它。反相端两边电阻相同，节点电位正好是第一路和输出的平均值。

\[
U_{o3}=U_{o2}-U_{o1}
\]

## 结论与核对

代入得到 \(-5-(-5.2)=0.2\) V。前两级数值接近但均为负，差动级只留下它们的差。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 三2(c) · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-11/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-13/)
