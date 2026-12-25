{
  "title": "倍角频率的周期折返",
  "description": "北京交通大学 2017 · 第三题第5小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第5小题(2)

已知某离散时间 LTI 系统 \(H(z)\) 的频率响应 \(H(e^{j\Omega})\) 如图 2 所示。

（1）若输入

\[
\begin{aligned}x[k]&=5+3\sin(0.3\pi k)\\&\quad+2\cos(0.7\pi k),\quad -\infty<k<\infty\end{aligned}
\]

试求该系统的输出 \(y[k]\)。

（2）试画出离散系统 \(G(z)=H(z)H(z^2)\) 的频率响应 \(G(e^{j\Omega})\)。

![题图](/images/signal819/diagrams/03-31.svg)

**本题各问**　[高通滤波后保留哪条谱线](/wiki/basics/signal-processing/paper-03-31/)　·　**倍角频率的周期折返**

## 解题过程

**本问**　倍角频率的周期折返

数字高通 \(H\) 在主值区间的 \(|\Omega|>\pi/2\) 取一，其余为零。作 \(G(z)=H(z)H(z^2)\) 的频响。

**第 1 步**　计算离散谐波时，先将角频率折回一个主值周期。

\[
\Omega_{\rm p}=\Omega-2k\pi,\qquad-\pi\le\Omega_{\rm p}<\pi
\]

再比较其绝对值与半圆周率，不能直接把未折回的倍频值送入高通判据。

**第 2 步**　先将第二项写为 \(H(e^{j2\Omega})\)。

**第 3 步**　当正频率从零走到 \(\pi\)，倍角走完一圈，故它只在 \(\pi/4<\Omega<3\pi/4\) 通过。

**第 4 步**　再与第一项的高通区取交集，负频轴镜像。

![倍角频率的周期折返](/images/signal819/papers/paper-03-32.svg)

## 作答

\[
G(e^{j\Omega})=1\quad(\pi/2<|\Omega|<3\pi/4).
\]

 其余为零并周期延拓，边界按原高通约定。靠近 \(\pi\) 的倍角已折回零频。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-31/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-33/)
