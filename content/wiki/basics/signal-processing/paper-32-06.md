{
  "title": "衰减正弦的频谱",
  "description": "重庆邮电大学 2021 · 第5题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第5题

求信号

\[
f(t)=e^{-2t}\sin(4t)\varepsilon(t)
\]

 的傅里叶变换。

## 解题过程

求 \(e^{-2t}\sin(4t)u(t)\) 的傅里叶变换。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　正弦的两支复指数分别把衰减指数谱平移到正负 4。

**第 3 步**　由欧拉公式，先取两支之差再除以 \(2j\)。

**第 4 步**

\[
F=\frac1{2j}\left(\frac1{2+j(\omega-4)}-\frac1{2+j(\omega+4)}\right)
\]

\[
F=\frac4{20-\omega^2+4j\omega}
\]

## 作答

零频率取值为 0.2，对应衰减振荡的净面积。实部偶、虚部奇，符合实时域信号的共轭对称性。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-05/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-07/)
