{
  "title": "本振时钟的移位测试",
  "description": "天津大学 2021 · 第一题第2小题(2b) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第2小题(2b)

设 \(e(t)\) 为输入，\(r(t)\) 为输出，请判断下列系统的线性、时不变性、因果性和稳定性，并解释原因。

（1）\(r(t)=e(-t)\)。

（2）\(r(t)=e(t)\cos(t)\)。

**本题各问**　[时间反转的线性](/wiki/basics/signal-processing/paper-21-03/)　·　[反转与平移不交换](/wiki/basics/signal-processing/paper-21-04/)　·　[负时间的输出引用未来](/wiki/basics/signal-processing/paper-21-05/)　·　[时间重排不增加最大幅度](/wiki/basics/signal-processing/paper-21-06/)　·　[正弦本振作为固定乘数](/wiki/basics/signal-processing/paper-21-07/)　·　**本振时钟的移位测试**　·　[瞬时乘法的因果性](/wiki/basics/signal-processing/paper-21-09/)　·　[有界本振的稳定界](/wiki/basics/signal-processing/paper-21-10/)

## 解题过程

**本问**　本振时钟的移位测试

判断 \(r(t)=e(t)\cos t\) 的时不变性。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　取恒输入一。

**第 3 步**　输入移动 \(\pi\) 后什么也没变，但原输出延迟 \(\pi\) 变成 \(-\cos t\)，与新输出相反。

## 作答

时变。本振的相位基准固定在绝对时间上，不会随输入一起移动。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-07/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-09/)
