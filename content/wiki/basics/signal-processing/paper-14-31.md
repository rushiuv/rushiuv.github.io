{
  "title": "直接通路是否妨碍系统稳定",
  "description": "昆明理工大学 2021 · 第四题第5小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(3)

连续时间 LTI 因果系统

\[
\begin{aligned}y''(t)+2y'(t)+2y(t)\\=-3f''(t)-3f'(t)-3f(t)\end{aligned}
\]

（1）求该系统的系统函数 \(H(s)\)。（2）画出该系统的信号流图。（3）判断并解释该系统是否稳定。

**本题各问**　[输入也含二阶导数时的系统函数](/wiki/basics/signal-processing/paper-14-29/)　·　[含直接通路的两积分器实现](/wiki/basics/signal-processing/paper-14-30/)　·　**直接通路是否妨碍系统稳定**

## 解题过程

**本问**　直接通路是否妨碍系统稳定

因果有理系统

\[
H(s)=-3(s^2+s+1)/(s^2+2s+2)
\]

判断稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　分母为 \((s+1)^2+1\)，两个极点实部都是 −1。

**第 3 步**　长除得

\[
H=-3+3(s+1)/[(s+1)^2+1]
\]

**第 4 步**　第一项只将当前输入放大并反号，其余核为衰减余弦。

## 作答

系统稳定。对输入上界 \(M\)，直接项最多 \(3M\)，衰减项不超过

\[
3M\int_0^\infty e^{-t}dt=3M
\]

合计有界。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-30/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-32/)
