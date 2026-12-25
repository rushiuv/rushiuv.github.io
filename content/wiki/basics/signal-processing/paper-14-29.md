{
  "title": "输入也含二阶导数时的系统函数",
  "description": "昆明理工大学 2021 · 第四题第5小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(1)

连续时间 LTI 因果系统

\[
\begin{aligned}y''(t)+2y'(t)+2y(t)\\=-3f''(t)-3f'(t)-3f(t)\end{aligned}
\]

（1）求该系统的系统函数 \(H(s)\)。（2）画出该系统的信号流图。（3）判断并解释该系统是否稳定。

**本题各问**　**输入也含二阶导数时的系统函数**　·　[含直接通路的两积分器实现](/wiki/basics/signal-processing/paper-14-30/)　·　[直接通路是否妨碍系统稳定](/wiki/basics/signal-processing/paper-14-31/)

## 解题过程

**本问**　输入也含二阶导数时的系统函数

因果系统

\[
y''+2y'+2y=-3f''-3f'-3f
\]

求系统函数。

**第 1 步**　初始静止时，输出和输入的二阶导数分别对应 \(s^2Y\) 与 \(s^2F\)。

\[
(s^2+2s+2)Y=-3(s^2+s+1)F
\]

两边同除输入变换与左侧多项式。高频极限为负三，说明存在直达分量。

**第 2 步**　零状态下每次微分对应乘 \(s\)。

**第 3 步**　把输出导数合并在左，输入合并在右，再取二者之比。

**第 4 步**

\[
H(s)=-3\frac{s^2+s+1}{s^2+2s+2}
\]

## 作答

分子分母同阶，高频极限为 −3，说明有直接通路。因果收敛域为 \(\Re s>-1\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-28/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-30/)
