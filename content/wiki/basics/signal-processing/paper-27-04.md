{
  "title": "奇函数与半周重复的区别",
  "description": "长安大学 2021 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

如图所示周期信号满足 \(f(t)=-f(-t)\)，且

\[
f(-t)=-f(t\pm\frac T2)
\]

 时，其傅里叶级数展开式中所含频率分量有（　）。

**A.** 只有正弦项

**B.** 只有余弦项

**C.** 只有偶次正弦项

**D.** 只有偶次余弦项

![题图](/images/signal819/diagrams/27-04.svg)

## 解题过程

题面给 \(f(t)=-f(-t)\) 和 \(f(-t)=-f(t+T/2)\)，判断谐波种类。

**第 1 步**　先把两个等式中相同的反折项消去。

\[
f(t)=-f(-t)=f(t+T/2)
\]

第 \(k\) 次谐波平移半个周期会乘 \((-1)^k\)。因此奇次项必须为零。再由奇对称性排除直流与余弦。

**第 2 步**　两式联立得 \(f(t+T/2)=f(t)\)。

**第 3 步**　按参考周期 \(T\)，平移半周期使第 \(k\) 次系数乘 \((-1)^k\)，只有偶次能保持。

**第 4 步**　时间奇性又排除直流和余弦。

## 作答

按文字取 C，仅偶次正弦。图中三角形看似半波反号，则会保留奇次正弦，图文条件不可混用。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-03/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-05/)
