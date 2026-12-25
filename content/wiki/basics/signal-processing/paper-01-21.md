{
  "title": "已知极点和初值还差什么",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 19 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 19 题（3 分）

某系统传递函数的极点位于 \(-2\pm j\) 处，且 \(h(0^+)=-4\)，求该系统的传递函数。

## 解题过程

**第 1 步**　按普通实系数因果系统、无直通冲激、所给两极点均为单极点处理。由极点构造分母。

\[
(s+2-j)(s+2+j)=s^2+4s+5
\]

**第 2 步**　分子至多一次，先保留两个待定系数。

\[
H(s)=\frac{bs+c}{s^2+4s+5}
\]

**第 3 步**　用初值定理确定最高次项。

\[
-4=\lim_{s\to\infty}sH(s)=b
\]

常数项在极限中消失，不能由这一个初值确定。

## 作答

填一族函数，\(c\) 为任意实数。

\[
H(s)=\frac{-4s+c}{s^2+4s+5}
\]

---

[← 上一题](/wiki/basics/signal-processing/paper-01-19/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-22/)
