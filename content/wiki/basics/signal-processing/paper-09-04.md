{
  "title": "拉氏收敛为何不保证傅里叶收敛",
  "description": "广州大学 2021 · 第一题第4小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第4小题

一个信号如果拉普拉斯变换存在，它的傅里叶变换不一定存在。

## 解题过程

拉普拉斯变换存在时，普通傅里叶变换仍可能不存在吗？

**第 1 步**　取 \(e^tu(t)\)，变换核使被积函数变为 \(e^{(1-s)t}\)。实部大于 1 时积分收敛，而在虚轴上幅度随时间增长。

**第 2 步**　取 \(f=e^tu(t)\)，拉氏积分的指数部分是 \(e^{(1-s)t}\)，只要 \(\Re s>1\) 便收敛。

**第 3 步**　傅里叶积分相当于把实部置零，指数增长未受抑制。

## 作答

正确。应当先看虚轴是否落在收敛域，再考虑令 \(s=j\omega\)。仅有代数式能代入不足以证明积分存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-03/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-05/)
