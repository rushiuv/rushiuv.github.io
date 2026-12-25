{
  "title": "压缩延迟信号再积分",
  "description": "武汉理工大学 2021 · 第一题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第3小题

已知信号 \(f(t)\) 的傅里叶变换为 \(F(j\omega)\)，则信号

\[
\int_{-\infty}^t f(2\tau-2)d\tau
\]

 的傅里叶变换为＿＿。

## 解题过程

已知 \(f\) 的频谱为 \(F(j\omega)\)，求

\[
\int_{-\infty}^tf(2\tau-2)d\tau
\]

 的傅里叶变换。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　先把被积信号写成 \(f(2(t-1))\)，其谱为

\[
G=\tfrac12e^{-j\omega}F(j\omega/2)
\]

**第 3 步**　从负无穷累计相当于与阶跃卷积，阶跃谱含主值项和零频冲激。

**第 4 步**

\[
Y=G\,\mathrm{PV}\frac1{j\omega}+\tfrac\pi2F(0)\delta(\omega)
\]

## 作答

零频冲激的系数由被积信号总面积决定。仅写除以 \(j\omega\) 会遗漏积分常量。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-02/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-04/)
