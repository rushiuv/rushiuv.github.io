{
  "title": "右半平面零点与低通特性",
  "description": "国防科技大学 2021 · 第一题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第9小题

某因果系统的系统函数为

\[
H(s)=\frac{s-2}{s^2+5s+6}
\]

则该系统是（　）滤波器。

**A.** 低通

**B.** 带通

**C.** 带阻

**D.** 高通

## 解题过程

因果系统 \(H=(s-2)/(s^2+5s+6)\) 属于哪类滤波器？

**第 1 步**　令 \(v=\omega^2\)，分母按两极点分解后求模平方。

\[
|H|^2=\frac{v+4}{(v+4)(v+9)}=\frac1{v+9}
\]

随频率绝对值单调下降。右半平面零点影响相位，不能依此判为高通。

**第 2 步**　分母拆为 \((s+2)(s+3)\)。

**第 3 步**　其中 \((s-2)/(s+2)\) 在虚轴模为一，只改变相位。

**第 4 步**　剩余的一阶环节决定整个幅频曲线。

**第 5 步**

\[
|H(j\omega)|=1/\sqrt{9+\omega^2}
\]

## 作答

选 A，低通。直流增益的模为三分之一，随着频率增加单调减小。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-08/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-10/)
