{
  "title": "四个极点有几种收敛域",
  "description": "长安大学 2021 · 第二题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第3小题

某系统有极点 \(s_1=1\)，\(s_2=2\)，\(s_{3,4}=1\pm j\)，则该系统的收敛域有＿＿种。

## 解题过程

系统极点为 \(1,2,1+j,1-j\)，问双边拉氏变换可能有几种收敛域。

**第 1 步**　若极点为 \(p\)，右边指数在极点右侧收敛，左边指数在极点左侧收敛。

\[
\int_0^\infty e^{-(s-p)t}dt=\frac1{s-p},\qquad \operatorname{Re}s>\operatorname{Re}p
\]

要检查绝对可积性，还要看公共收敛域是否包含虚轴。

**第 2 步**　竖直收敛边界由极点实部确定。

**第 3 步**　这里只出现一、二两条竖线，故分成 \(\Re s<1\)、\(1<\Re s<2\)、\(\Re s>2\)。

## 作答

未额外限制因果性应为三种。汇编计两种漏左边域；若强制因果，反而仅剩最右域。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-12/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-14/)
