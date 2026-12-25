{
  "title": "由零直流增益和瞬时响应确定系统函数",
  "description": "电子科技大学 2021 · 第五题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第1小题

一因果连续时间线性时不变系统，其系统函数 \(H(s)\) 是一有理函数，且系统满足三个条件。

（a）\(H(s)\) 仅有两个极点，分别位于 \(s\) 平面上的 \(s=-2\) 和 \(s=-3\) 处。

（b）当输入信号 \(x(t)=2\) 时，输出信号 \(y(t)=0\)。

（c）该系统单位冲激响应 \(h(t)\) 在 \(t=0_+\) 时值为 1。

（1）确定 \(H(s)\) 的表达式及其收敛域。

（2）求系统的单位冲激响应 \(h(t)\)，该系统是否为稳定系统？

（3）若系统有初始条件 \(y(0_-)=2\)、\(y'(0_-)=1\)，当输入信号为 \(u(t)\) 时，求系统的全响应。

**本题各问**　**由零直流增益和瞬时响应确定系统函数**　·　[由两项衰减指数检查稳定性](/wiki/basics/signal-processing/paper-05-17/)　·　[阶跃驱动下的全响应与导数跳变](/wiki/basics/signal-processing/paper-05-18/)

## 解题过程

**本问**　由零直流增益和瞬时响应确定系统函数

因果有理系统仅有两个简单极点 −2、−3，输入常数 2 时输出为零，普通冲激响应初值 \(h(0^+)=1\)。求系统函数和收敛域。

**第 1 步**　先设严格真分式

\[
H(s)=(as+b)/[(s+2)(s+3)]
\]

恒定输入为 2，对应直流输出为

\[
2H(0)=2b/6=0
\]

故常数项必须为零。剩余的比例系数再由冲激响应的初值决定。

**第 2 步**　常数激励检验直流增益，故分子在原点有零点。

**第 3 步**　无直接冲激项时分子次数低于分母，只能为 \(As\)。

**第 4 步**　初值定理给

\[
\lim_{s\to\infty}sH(s)=A=1
\]

## 作答

\[
H(s)=\frac{s}{(s+2)(s+3)},\quad\Re s>-2
\]

因果性把收敛域放到最右极点右侧。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-15/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-17/)
