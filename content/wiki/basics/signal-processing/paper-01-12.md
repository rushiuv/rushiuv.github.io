{
  "title": "初始条件进入方程的哪一部分",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 12 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 12 题（3 分）

用拉普拉斯变换求解微分方程时，在数学上系统的下列初始条件在变换过程中作为______出现。

\[
f'(0^-),\ldots,f^{(n-1)}(0^-)
\]

## 解题过程

**第 1 步**　以二阶导数为例，连续使用两次单边拉普拉斯微分性质。

\[
\mathcal L_+\{f''\}=s[sF(s)-f(0^-)]-f'(0^-)
\]

**第 2 步**　代入二阶方程，记输入变换为 \(X(s)\)。

\[
f''+af'+bf=x
\]

\[
F(s)=\frac{X(s)}{s^2+as+b}+\frac{(s+a)f(0^-)+f'(0^-)}{s^2+as+b}
\]

**第 3 步**　令外部输入为零，第一项消失，第二项仍由初始条件决定。高阶方程中的各阶初值同样进入这一部分。

## 作答

填“与零输入响应有关的项”。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-11/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-13/)
