{
  "title": "用傅里叶对偶求洛伦兹型波形的频谱",
  "description": "广东工业大学 2021 · 第一题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第5小题

\(\frac1{t^2+1}\) 的傅里叶变换为＿＿。

## 解题过程

按角频率约定求 \(1/(1+t^2)\) 的傅里叶变换。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　从容易积分的 \(e^{-|t|}\) 出发，拆成两侧指数得到频谱 \(2/(1+\omega^2)\)。

**第 3 步**　对偶性说明把这个频谱表达式当成时域信号，其变换是 \(2\pi e^{-|-\omega|}\)。

**第 4 步**　原题只取其一半。

## 作答

\[
X(j\omega)=\pi e^{-|\omega|}
\]

在原点等于原函数总面积 \(\pi\)，且保持实偶性。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-05/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-07/)
