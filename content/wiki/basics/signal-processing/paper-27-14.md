{
  "title": "单周期向右复制的拉氏谱",
  "description": "长安大学 2021 · 第二题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第4小题

信号 \(f(t)\) 的拉普拉斯变换为 \(F(s)\)，将 \(f(t)\) 以 \(T\) 为周期延拓所得周期信号的拉普拉斯变换为＿＿。

## 解题过程

已知单周期片段 \(f(t)\) 仅在 \([0,T)\) 有效，变换 \(F(s)\)，求从零开始周期延拓的单边变换。

**第 1 步**　第一个周期贡献 \(F(s)\)，第二个周期贡献 \(e^{-sT}F(s)\)。第三个周期再多乘一次同样的延迟因子。

\[
F_p(s)=F(s)\sum_{n=0}^{\infty}(e^{-sT})^n
\]

公比模小于 1 时才能把它换成闭式。

**第 2 步**　每迟 \(T\) 复制一份带来因子 \(e^{-sT}\)。

**第 3 步**　连续累加等于几何级数，要求公比模小于一。

## 作答

\[
F_p(s)=\frac{F(s)}{1-e^{-sT}},\quad\Re s>0.
\]

 若原信号并非单周期截段，分子应先改为首周期积分。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-13/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-15/)
