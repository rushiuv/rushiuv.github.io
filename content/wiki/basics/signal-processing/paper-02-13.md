{
  "title": "积分器输出为何必须说明初值",
  "description": "北京航空航天大学 2021 年 · 第三题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第三路输出 0.2 V 经 100 kΩ 输入反相积分器，反馈电容 1 μF，求输出随时间的表达式。

<div class="solve-flow" aria-label="推导顺序"><span>恒定输入</span><span>电阻限流</span><span>电容积累电荷</span><span>负斜坡</span></div>

## 原理与推导

反相节点为虚地，所以输入电流为 2 μA。它全部流入反馈电容，使左端相对右端的电压增加，右端输出因此下降。

\[
U_{o4}(t)=U_{o4}(0)-\frac{1}{RC}\int_0^t U_{o3}(v)\,dv
\]

## 结论与核对

时间用秒，输出用伏，得到 \(U_{o4}(t)=U_{o4}(0)-2t\)。若从零初值开始才是 \(-2t\)，单独给出恒定输入不能决定初始电压。（题中答案未收录，本页独立推导。）

---

[← 上一问](/wiki/basics/signal-processing/paper-02-12/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-14/)
