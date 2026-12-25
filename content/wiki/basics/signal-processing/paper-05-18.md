{
  "title": "阶跃驱动下的全响应与导数跳变",
  "description": "电子科技大学 2021 · 第五题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第3小题

一因果连续时间线性时不变系统，其系统函数 \(H(s)\) 是一有理函数，且系统满足三个条件。

（a）\(H(s)\) 仅有两个极点，分别位于 \(s\) 平面上的 \(s=-2\) 和 \(s=-3\) 处。

（b）当输入信号 \(x(t)=2\) 时，输出信号 \(y(t)=0\)。

（c）该系统单位冲激响应 \(h(t)\) 在 \(t=0_+\) 时值为 1。

（1）确定 \(H(s)\) 的表达式及其收敛域。

（2）求系统的单位冲激响应 \(h(t)\)，该系统是否为稳定系统？

（3）若系统有初始条件 \(y(0_-)=2\)、\(y'(0_-)=1\)，当输入信号为 \(u(t)\) 时，求系统的全响应。

**本题各问**　[由零直流增益和瞬时响应确定系统函数](/wiki/basics/signal-processing/paper-05-16/)　·　[由两项衰减指数检查稳定性](/wiki/basics/signal-processing/paper-05-17/)　·　**阶跃驱动下的全响应与导数跳变**

## 解题过程

**本问**　阶跃驱动下的全响应与导数跳变

系统 \(H(s)=s/(s^2+5s+6)\)，已知 \(y(0^-)=2\)、\(y'(0^-)=1\)，输入单位阶跃。求全响应。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　微分方程右边为输入的导数，即单位冲激。

**第 3 步**　单边变换保留导数初值，得

\[
(s^2+5s+6)Y=1+2s+1+10
\]

**第 4 步**　分解得

\[
Y(s)=\frac8{s+2}-\frac6{s+3}
\]

## 作答

\(t\ge0\) 时

\[
y(t)=8e^{-2t}-6e^{-3t}
\]

起点仍为 2，右导数变为 2，比左导数多 1，恰好来自冲激面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-17/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-19/)
