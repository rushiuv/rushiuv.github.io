{
  "title": "正弦的正负频率各带多少相位",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 14 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 14 题（3 分）

求周期函数的指数型傅里叶级数系数 \(c_k\)。

\[
x(t)=\sin(t+\pi/4)
\]

## 解题过程

**第 1 步**　角频率为 1，周期为 \(2\pi\)，指数基底为 \(e^{jkt}\)。

**第 2 步**　用欧拉公式展开，分离时间变量。

\[
x(t)=\frac{e^{j\pi/4}}{2j}e^{jt}-\frac{e^{-j\pi/4}}{2j}e^{-jt}
\]

**第 3 步**　把除以 \(j\) 写成相位减去 \(\pi/2\)，再分别读出正负频率项。两项互为共轭，符合实信号的性质。

## 作答

填

\[
c_1=\tfrac12 e^{-j\pi/4},\qquad c_{-1}=\tfrac12 e^{j\pi/4}
\]

\[
c_k=0\quad(k\ne\pm1)
\]

---

[← 上一题](/wiki/basics/signal-processing/paper-01-13/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-15/)
