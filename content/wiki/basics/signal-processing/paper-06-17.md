{
  "title": "幅值与相位的计算方法（题干不全）",
  "description": "东北大学 2020 · 第三题第3小题 · 计算题 · 条件不全",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题

**原件说明**　题面给出的条件不足，下文区分可以推出的结果与仍缺少的信息。

求幅频特性曲线、求幅值和相位的一道题目，具体记不清了！

## 条件核对

原题未给出完整频响。以下只说明实部、虚部与幅值、相位之间的关系，例子不作为原题答案。

**第 1 步**　若

\[
H(j\omega)=A(\omega)+jB(\omega)
\]

幅值是复平面向量长度，相位是其相对正实轴的有向角。

**第 2 步**

\[
|H|=\sqrt{A^2+B^2},\qquad\phi=\operatorname{atan2}(B,A).
\]

 例如自拟 \(H=1/(1+j\omega)\) 在一弧度每秒处得幅值 \(1/\sqrt2\)、相位 \(-\pi/4\)。

**第 3 步**　示例仅演示方法。

![幅值和相位怎样从复频响分离](/images/signal819/papers/paper-06-17.svg)

## 作答

原卷缺传递函数、图和具体频点，无法确定唯一数值，单凭幅频曲线通常也不能反推相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-16/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-18/)
