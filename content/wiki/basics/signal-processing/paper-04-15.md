{
  "title": "绝对值系统的反例",
  "description": "北京邮电大学 2021 · 第二题第5小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第5小题

系统的输入和输出分别为 \(x(t)\) 和 \(y(t)\)，则系统 \(y(t)=|x(t)|\) 是线性系统。

## 解题过程

判断 \(T[x](t)=|x(t)|\) 是否线性。

**第 1 步**　取输入恒为 1，标量为负一。

\[
T[-1]=1,\qquad -T[1]=-1
\]

线性要求两值相等，一次失败就足以判错。

**第 2 步**　线性要求任意实数倍都能移出算子。

**第 3 步**　选择非零输入并乘负一，系统输出仍为正的绝对值。

**第 4 步**

\[
T[-x]=|x|\ne -T[x]
\]

## 作答

判断为假。也可以输入一与负一，先加后处理得零，分别处理再相加得二。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-14/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-16/)
