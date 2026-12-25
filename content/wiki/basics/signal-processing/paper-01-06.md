{
  "title": "单位圆上读到谁的频谱",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 6 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 6 题（2 分）

从下列四个备选答案中选出正确答案。

如果系统传递函数 \(H(z)\) 的收敛域包括单位圆，则可以在单位圆上计算得到频率响应，它正好是系统______的 DTFT。

**A.** 零状态响应

**B.** 单位样值响应 \(h(n)\)

**C.** 冲激响应 \(h(t)\)

**D.** 零输入响应

## 解题过程

**第 1 步**　写出离散 LTI 系统单位样值响应的双边 Z 变换。

\[
H(z)=\sum_{n=-\infty}^{\infty}h[n]z^{-n}
\]

**第 2 步**　题设保证单位圆上级数收敛，代入 \(z=e^{j\omega}\)。

\[
H(e^{j\omega})=\sum_n h[n]e^{-j\omega n}
\]

**第 3 步**　右端正是序列的 DTFT。A 还取决于输入，C 用连续时间变量，D 取决于初始储能。

## 作答

答 B。被变换的序列是单位样值响应。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-05/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-07/)
