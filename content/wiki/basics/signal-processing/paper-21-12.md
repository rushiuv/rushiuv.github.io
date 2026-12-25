{
  "title": "奇谱与偶谱卷积的奇偶性",
  "description": "天津大学 2021 · 第一题第3小题(2) · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第3小题(2)

判断对错，并说明理由。

（1）一个奇的且为纯虚数的信号总有一个奇的且为纯虚数的傅里叶变换。

（2）一个奇的傅里叶变换和一个偶的傅里叶变换的卷积总是奇的。

**本题各问**　[纯虚奇信号的谱是实还是虚](/wiki/basics/signal-processing/paper-21-11/)　·　**奇谱与偶谱卷积的奇偶性**

## 解题过程

**本问**　奇谱与偶谱卷积的奇偶性

若频域函数 \(A\) 为奇、\(B\) 为偶，判断其卷积是否为奇。

**第 1 步**　先列出已知的两个反折关系。

\[
A(-q)=-A(q),\qquad B(-q)=B(q)
\]

若卷积中同时把自变量和积分变量反号，只有第一个因子会改变符号。

**第 2 步**　在

\[
C(-\omega)=\int A(v)B(-\omega-v)dv
\]

 中作 \(v=-q\)，积分方向换回。

**第 3 步**　奇函数给一个负号，偶函数消去其自变量前的负号。

## 作答

\[
C(-\omega)=-C(\omega).
\]

 在卷积存在时正确。结论不依赖两者是否实值。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-11/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-13/)
