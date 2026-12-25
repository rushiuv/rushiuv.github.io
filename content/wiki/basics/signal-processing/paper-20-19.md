{
  "title": "正弦乘法器的四种系统性质",
  "description": "四川大学 2020 · 第三题第4小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第4小题

系统输入输出满足

\[
y(t)=x(t)\sin\omega_0t
\]

分析该系统的线性、时不变性、因果性和稳定性。

## 解题过程

对

\[
y(t)=x(t)\sin\omega_0t
\]

\(\omega_0\ne0\)，判断线性、时不变、因果及稳定。

**第 1 步**　记 \(m(t)=\sin\omega_0t\)。每个时刻只取当前输入与固定系数相乘。对延迟量 \(d\)，两种运算顺序的系数分别是 \(m(t)\) 和 \(m(t-d)\)。检验稳定性则用 \(|m(t)|\le1\)。

**第 2 步**　乘已知函数服从叠加，所以线性。

**第 3 步**　延迟输入不改变本振相位，延迟输出却会把本振一起延迟，因此时变。

**第 4 步**　计算当前值只用当前输入，所以因果。

## 作答

若 \(|x|\le M\)，则 \(|y|\le M\)，系统稳定。结论为线性、时变、因果、稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-18/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-20/)
