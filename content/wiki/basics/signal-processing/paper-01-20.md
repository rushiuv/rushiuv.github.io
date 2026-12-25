{
  "title": "为什么最外层区域也救不了超前项",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 18 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 18 题（3 分）

某离散时间系统的系统函数如下。在不确定其收敛域的情况下，______（能或不能）判断其因果特性，理由是______。

\[
H(z)=\frac{z^3-2z^2+z}{z^2+\tfrac14z+\tfrac18}
\]

## 解题过程

**第 1 步**　因果响应只含非负时刻的样值。它的 Z 变换在无穷远处趋于有限的首项。

\[
H(z)=h[0]+h[1]z^{-1}+\cdots
\]

**第 2 步**　检查题给有理式，分子次数比分母高一。长除的前两项为

\[
H(z)=z-\tfrac94+O(z^{-1})
\]

**第 3 步**　即使取最外侧收敛域，也出现对应 \(n=-1\) 的超前项。其他收敛域又不延伸到无穷远，均不符合因果条件。

## 作答

填“能”和“系统函数在无穷远处有极点，系统必为非因果”。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-18/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-21/)
