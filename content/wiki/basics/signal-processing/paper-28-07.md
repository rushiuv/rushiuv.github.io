{
  "title": "对数级数读负下标",
  "description": "中国海洋大学 2021 · 第三题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(3)

按照题目要求计算相应的变换式。

（1）求信号

\[
x(t)=\begin{cases}\cos(\frac\pi2t),&|t|\le1\\0,&|t|>1\end{cases}
\]

 的傅里叶变换。

（2）求

\[
X(s)=\frac{s^2-s+1}{(s+1)^2}
\]

\[
-1<\operatorname{Re}\{s\}
\]

 的逆变换 \(x(t)\)。

（3）已知幂级数展开式

\[
\log(1-w)=-\sum_{i=1}^{+\infty}\frac{w^i}{i}
\]

\(|w|<1\)，求 \(X(z)=\log(1-2z)\)，\(|z|<1/2\) 的逆 z 变换。

**本题各问**　[截断余弦的傅里叶变换](/wiki/basics/signal-processing/paper-28-05/)　·　[同阶分式的冲激项](/wiki/basics/signal-processing/paper-28-06/)　·　**对数级数读负下标**

## 解题过程

**本问**　对数级数读负下标

给出 \(X(z)=\log(1-2z)\)，\(|z|<1/2\)，用对数级数求逆 Z 变换。

**第 1 步**　反演前先由收敛域决定展开方向。拉氏变换的右半平面对应右边项。Z 变换若在原点附近展开为正幂，则按 \(z^{-n}\) 的定义，正幂 \(z^m\) 应读作负序号 \(n=-m\)。

**第 2 步**　在原点展开为

\[
-\sum_{i=1}^\infty 2^iz^i/i
\]

**第 3 步**　变换中下标 \(n\) 对应 \(z^{-n}\)，因此每个正幂都来自负下标。

**第 4 步**　令 \(i=-n\) 得

\[
x[n]=\begin{cases}2^{-n}/n&n\le-1\\0&n\ge0\end{cases}
\]

## 作答

第负一项为负二，第负二项也为负二，恰好对应级数前两项。零号单列，避免除零。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-06/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-08/)
