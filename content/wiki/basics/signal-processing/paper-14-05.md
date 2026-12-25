{
  "title": "离散冲激累加的上下限",
  "description": "昆明理工大学 2021 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

下列关系式错误的是（　）。

**A.**

\[
\varepsilon(k)=\sum_{i=-\infty}^k\delta(i)
\]

**B.**

\[
\delta(k)=\varepsilon(k)-\varepsilon(k-1)
\]

**C.**

\[
1=\sum_{i=-\infty}^{\infty}\delta(i)
\]

**D.**

\[
\varepsilon(k)=\sum_{i=-\infty}^{\infty}\delta(i)
\]

## 解题过程

比较累加冲激到 \(k\)、阶跃一阶差分、全时冲激总和及重复无限累加的四条关系，选出错误项。

**第 1 步**　验证阶跃差分时分别代入负拍、零拍、正拍，只有零拍得到 1。

\[
\begin{aligned}&u[k]-u[k-1]=\delta[k],\\&\quad \sum_{m=-\infty}^k\delta[m]=u[k]\end{aligned}
\]

去掉随 \(k\) 变化的求和上限就只剩常数。

**第 2 步**　单位样值只在索引 0 处为 1。

**第 3 步**　累加到当前拍，得到 \(u[k]\)。

**第 4 步**　阶跃与上一拍相减恢复冲激。

**第 5 步**　对所有整数求和恒为 1，与 \(k\) 无关。

## 作答

选 D。要得到阶跃，求和上限必须随当前拍变化，不能恒取正无穷。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-04/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-06/)
