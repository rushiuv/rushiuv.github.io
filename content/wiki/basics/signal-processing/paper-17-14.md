{
  "title": "卷积与时间反转能否交换",
  "description": "南京大学 2021 · 第二题第4小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第4小题

卷积 \(g(t)=x(t)*y(t)\)，则 \(g(-t)=x(-t)*y(-t)\)。

## 解题过程

已知 \(g=x*y\)，判断 \(g(-t)=x(-t)*y(-t)\)。

**第 1 步**　在卷积的反折式中令 \(v=-\tau\)。

\[
g(-t)=\int x(-v)h(-(t-v))dv
\]

负号随上下限交换而消失，积分范围仍为全轴。

**第 2 步**　把右式写成

\[
\int x(-v)y(v-t)dv
\]

积分范围为整个实轴。

**第 3 步**　用 \(w=-v\) 换元，上下限颠倒与微分符号抵消，得到

\[
\int x(w)y(-t-w)dw
\]

## 作答

成立。两个因子一起反转才对应整体反转，单独反转一个通常改变波形。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-13/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-15/)
