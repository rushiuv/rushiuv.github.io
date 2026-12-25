{
  "title": "固定网格能否跟随任意时移",
  "description": "重庆邮电大学 2021 · 第3题(2) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第3题(2)

\(f(t)\) 和 \(y(t)\) 分别是某连续系统的激励和响应，且

\[
y(t)=\sum_{n=-\infty}^{\infty}f(t)\delta(t-nT)
\]

其中，\(n\) 为整数，\(T\) 为常数。分析该系统是否是线性系统？是否具有时不变性？

**本题各问**　[时钟采样的线性](/wiki/basics/signal-processing/paper-32-03/)　·　**固定网格能否跟随任意时移**

## 解题过程

**本问**　固定网格能否跟随任意时移

固定冲激串间隔为 \(T\)，连续输入乘该冲激串得到输出。判断系统有无时不变性。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　以恒定输入 1 做实验。

**第 3 步**　把输入推迟半个周期仍然得到 1，输出冲激仍出现于 \(nT\)。若把原输出推迟半周期，冲激则落在 \(nT+T/2\)。

**第 4 步**　两组位置完全错开。

**第 5 步**

\[
S[1](t-T/2)\ne S[1(\cdot-T/2)](t)
\]

## 作答

系统时变。整数倍周期移动时两者相同，但时不变性要求对所有允许的连续时移都成立。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-03/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-05/)
