{
  "title": "单边正弦的分布频谱",
  "description": "福州大学 2021 · 第一题第5小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第5小题

求傅里叶变换

\[
\mathcal F[\sin(\omega_0t)u(t)]
\]

## 解题过程

求 \(\sin(\omega_0t)u(t)\) 的傅里叶变换，取核 \(e^{-j\omega t}\)。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　单边正弦没有衰减，需按广义函数处理。

**第 3 步**　给阶跃乘 \(e^{-\epsilon t}\) 后令 \(\epsilon\) 从正侧趋零，得到

\[
U(\omega)=\pi\delta(\omega)+\mathrm{PV}(1/(j\omega))
\]

**第 4 步**　将正弦展开成两支复指数，分别搬移阶跃谱。

**第 5 步**

\[
X=\frac{U(\omega-\omega_0)-U(\omega+\omega_0)}{2j}
\]

## 作答

两处频移都要保留冲激与主值部分。只写冲激对会把负时间也补上，变成双边正弦。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-04/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-06/)
