{
  "title": "从零时刻跳起的下降直线",
  "description": "陆军工程大学 2021 · 第三题第1小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题(1)

（1）求如图 5 所示信号 \(f(t)\) 的傅里叶变换。

（2）已知信号 \(f(t)\) 的频谱图如图 6 所示，求信号 \(f(t)\)。

![题图](/images/signal819/diagrams/15-16.svg)

**本题各问**　**从零时刻跳起的下降直线**　·　[一对对称带通矩形的逆变换](/wiki/basics/signal-processing/paper-15-17/)

## 解题过程

**本问**　从零时刻跳起的下降直线

波形在零至二为 \(2-t\)，区间外零。求傅里叶变换。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　原点上跳二，其余斜段斜率负一，因此导数为

\[
2\delta(t)-[u(t)-u(t-2)]
\]

**第 3 步**　后者是宽二、中心一的门，导数变换则是 \(j\omega F\)。

## 作答

\[
F=\frac{2-2e^{-j\omega}\sin\omega/\omega}{j\omega}.
\]

 零频取连续极限二，等于三角形面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-15/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-17/)
