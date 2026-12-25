{
  "title": "信号面积应读哪一个谱值",
  "description": "北京邮电大学 2021 · 第一题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第6小题

已知信号 \(x(t)\) 的傅里叶变换 \(X(\omega)\) 如图一 A 所示，则

\[
\int_{-\infty}^{\infty}x(t)dt=
\]

＿＿。

![题图](/images/signal819/diagrams/04-06.svg)

## 解题过程

频谱在 \([-1,1]\) 内由两条直线连接

\[
(-1,1.5),(0,1),(1,1.5)
\]

外部为零。求时域信号的全程积分。

**第 1 步**　将正变换中的角频率置为零。

\[
X(0)=\int_{-\infty}^\infty x(t)e^{-j0t}dt=\int_{-\infty}^\infty x(t)dt
\]

图中零频点的纵坐标为 1，故积分值为 1。

**第 2 步**　傅里叶变换把不同时间的信号乘旋转相位再求和。

**第 3 步**　频率取零时，相位恒为一，于是所有值按原符号相加。

**第 4 步**

\[
\int_{-\infty}^{\infty}x(t)dt=X(0)=1
\]

![信号面积应读哪一个谱值](/images/signal819/papers/paper-04-06.svg)

## 作答

读的是中间谷底。谱的面积除以 \(2\pi\) 给出的是 \(x(0)\)，两者含义不同。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-05/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-07/)
