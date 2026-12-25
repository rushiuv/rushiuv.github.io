{
  "title": "二阶分母配方后读衰减振荡",
  "description": "西北工业大学 2020 · 第一题第11小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第11小题

\(\frac1{s^2+s+1}\) 的时域是什么？

## 解题过程

按因果约定求 \(1/(s^2+s+1)\) 的时域函数。

**第 1 步**　对二次分母配方。

\[
s^2+s+1=(s+1/2)^2+3/4
\]

角频率为 \(\sqrt3/2\)，分子要补成该角频率，变换外相应乘 \(2/\sqrt3\)。

**第 2 步**　分母配成 \((s+1/2)^2+3/4\)。

**第 3 步**　对应频率 \(\sqrt3/2\) 的正弦及衰减率二分之一。

**第 4 步**　正弦变换分子是角频率，因此还要除以它。

**第 5 步**

\[
x(t)=\frac2{\sqrt3}e^{-t/2}\sin(\sqrt3t/2)u(t)
\]

## 作答

初始值零，初始右斜率为一。两极点实部均为负二分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-10/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-12/)
