{
  "title": "乘法器算不算线性系统",
  "description": "西安理工大学 2020 · 第6题(a) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第6题(a)

如图 4 所示的调幅系统，当输入 \(f(t)\) 和载频信号 \(s(t)\) 加到乘法器后，其输出 \(y(t)=f(t)\cdot s(t)\)，请问该系统是线性的吗？如果

\[
f(t)=\frac{\sin t}{t}
\]

\(s(t)=\cos(3t)\)，请画出 \(y(t)\) 的频谱图。

![题图](/images/signal819/diagrams/23-10.svg)

**本题各问**　**乘法器算不算线性系统**　·　[正弦抽样核调制后的矩形频谱](/wiki/basics/signal-processing/paper-23-11/)

## 解题过程

**本问**　乘法器算不算线性系统

调制器输出为 \(y(t)=f(t)s(t)\)。判断线性时，说明载波与输入各自的角色。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　若本振 \(s\) 固定，输入换成 \(af_1+bf_2\)，输出恰为 \(af_1s+bf_2s\)，满足叠加。

**第 3 步**　若同时把两个端口都当作独立输入，两个信号各乘二会令输出乘四，破坏整体齐次性。

## 作答

按固定载波的调制模型，对 \(f\) 线性。对双端口联合输入则为双线性映射。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-09/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-11/)
