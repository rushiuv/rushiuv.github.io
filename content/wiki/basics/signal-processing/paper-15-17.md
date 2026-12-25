{
  "title": "一对对称带通矩形的逆变换",
  "description": "陆军工程大学 2021 · 第三题第1小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题(2)

（1）求如图 5 所示信号 \(f(t)\) 的傅里叶变换。

（2）已知信号 \(f(t)\) 的频谱图如图 6 所示，求信号 \(f(t)\)。

![题图](/images/signal819/diagrams/15-16.svg)

**本题各问**　[从零时刻跳起的下降直线](/wiki/basics/signal-processing/paper-15-16/)　·　**一对对称带通矩形的逆变换**

## 解题过程

**本问**　一对对称带通矩形的逆变换

频谱在 \(6<|\omega|<8\) 高二，其余为零，求时域波形。

**第 1 步**　整个频带可看成半宽为 8 的矩形扣去半宽为 6 的矩形，两个矩形的高度均为 2。

\[
x(t)=\frac{2}{\pi t}[\sin(8t)-\sin(6t)]
\]

在零点取极限应等于两频带总面积除以 \(2\pi\)。

**第 2 步**　把频谱视为宽二、高二的基带矩形分别平移至正负七。

**第 3 步**　其逆变换为 \(2\sin t/(\pi t)\)，两次搬移所乘指数之和为 \(2\cos7t\)。

## 作答

\[
f(t)=\frac4\pi\frac{\sin t}{t}\cos7t.
\]

 原点值 \(4/\pi\) 可由两块矩形总面积八除以 \(2\pi\) 核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-16/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-18/)
