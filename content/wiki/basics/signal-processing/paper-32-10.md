{
  "title": "无穷回声的收敛半平面",
  "description": "重庆邮电大学 2021 · 第8题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第8题(2)

在长途电话通信中，由于传输线与发射机和接收机的阻抗不匹配，信号在接收端和发射端之间来回反射，这种现象的传输系统可用一个因果 LTI 系统来模拟，其单位冲激响应

\[
h(t)=\sum_{k=0}^{\infty}\alpha^k\delta(t-kT)
\]

其中，\(\alpha\) 和 \(T\) 分别是信号在接收机和发射机之间来回反射的传输衰减和传播时间，且 \(0<\alpha<1\)。求系统函数 \(H(s)\) 和收敛域。

**本题各问**　[无穷回声的系统函数](/wiki/basics/signal-processing/paper-32-09/)　·　**无穷回声的收敛半平面**

## 解题过程

**本问**　无穷回声的收敛半平面

因果回声每次延迟 \(T>0\)、振幅乘 \(0<\alpha<1\)，系统函数为 \(1/(1-\alpha e^{-sT})\)。求收敛域。

**第 1 步**　将第 \(k\) 次回声写成延迟 \(kT\)、幅度为 \(\alpha^k\) 的冲激。

\[
H(s)=\sum_{k=0}^{\infty}(\alpha e^{-sT})^k
\]

有闭式的条件是公比的模小于 1。幅度衰减与时间延迟必须同时保留在公比内。

**第 2 步**　令 \(s=\sigma+j\omega\)。

**第 3 步**　旋转部分只影响相位，实部决定每次回声在加权后的幅度。

**第 4 步**　几何级数需要

\[
\alpha e^{-\sigma T}<1
\]

两侧取自然对数得

\[
\operatorname{Re}s>\frac{\ln\alpha}{T}
\]

## 作答

边界严格小于零，收敛域包含虚轴，与回声绝对面积之和有限相符。边界上各项不趋零，不能包含等号。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-09/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-11/)
