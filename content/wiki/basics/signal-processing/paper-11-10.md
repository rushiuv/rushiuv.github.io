{
  "title": "响应与激励的变换比何时等于系统函数",
  "description": "海南大学 2021 · 第二题第5小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第5小题

系统函数 \(H(s)\) 定义为系统响应的拉普拉斯变换与激励的拉普拉斯变换之比。

## 解题过程

判断是否总能把响应的拉普拉斯变换与激励变换之比定义成系统函数。

**第 1 步**　将输出写成两部分再相除。

\[
Y/X=H+Y_{\rm zi}/X
\]

如果存在初始储能，第二项会随测试输入变化，不能作为固定的系统属性。

**第 2 步**　有初始储能时 \(Y=HX+Y_{zi}\)。

**第 3 步**　直接相除多出 \(Y_{zi}/X\)，这个量随所选激励而变化，不能刻画系统自身。

## 作答

原说法缺少零状态条件。应取 \(H=Y_{zs}/X\)，或直接求冲激响应的拉普拉斯变换。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-09/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-11/)
