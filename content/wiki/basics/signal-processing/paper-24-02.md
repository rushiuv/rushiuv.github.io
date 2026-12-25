{
  "title": "有限卷积的时间原点",
  "description": "西安邮电大学 2021 · 第一题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第2小题

已知

\[
f_1(k)=\{2,\underset{k=0}3,-1\}
\]

\[
f_2(k)=\{\underset{k=0}3,1,0,0,2\}
\]

则卷积和 \(f_1(k)*f_2(k)=\)＿＿。

## 解题过程

第一序列从负一开始为 \(2,3,-1\)，第二序列从零开始为 \(3,1,0,0,2\)，求线性卷积。

**第 1 步**　第二个序列只有第零、一、四拍非零。

\[
y[n]=3x[n]+x[n-1]+2x[n-4]
\]

首下标为负一，末下标为五。三个平移分量按同一横轴逐列相加。

**第 2 步**　设第二序列为 \(b\)，第一序列的三项给出 \(2b[k+1]+3b[k]-b[k-1]\)。

**第 3 步**　负一拍为六，零拍为 \(2+9=11\)，一拍为 \(3-3=0\)。

## 作答

从负一至五依次 \(6,11,0,-1,4,6,-2\)。长度七，元素和 24，等于两输入和的乘积。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-01/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-03/)
