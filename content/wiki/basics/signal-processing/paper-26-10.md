{
  "title": "负比例反转拉普拉斯收敛半平面",
  "description": "西南交通大学 2021 · 第一题第10小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第10小题

若已知信号 \(x(t)\) 拉氏变换的收敛域为 \(\Re\{s\}>-1\)，则信号 \(x(-0.5t+1)\) 拉氏变换的收敛域为（　）。

**A.** \(\Re\{s\}>-2\)

**B.** \(\Re\{s\}>-1/2\)

**C.** \(\Re\{s\}<2\)

**D.** \(\Re\{s\}<1/2\)

## 解题过程

\(X(s)\) 收敛于 \(\Re s>-1\)，求 \(x(-0.5t+1)\) 对应的收敛域。

**第 1 步**　令 \(v=1-t/2\)，则 \(t=2-2v\)。上下限在换元后反向，微分中的负号抵消。

\[
Y(s)=2e^{-2s}\int x(v)e^{2sv}dv
\]

代入原收敛不等式，除以负二时要改变不等号方向。

**第 2 步**　把自变量写成 \(-0.5(t-2)\)。

**第 3 步**　双边变换为 \(2e^{-2s}X(-2s)\)，平移因子不影响有限频率处的收敛性。

**第 4 步**　原限制变成 \(\Re(-2s)>-1\)。

## 作答

选 D，\(\Re s<1/2\)。除以负数时不等号要反向。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-09/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-11/)
