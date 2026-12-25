{
  "title": "差分取绝对值还是线性的吗",
  "description": "西南交通大学 2021 · 第三题第2小题(a) · 分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析题 · 第三题第2小题(a)

若离散时间系统的输出 \(y[n]\) 与输入 \(x[n]\) 的关系为 \(y[n]=|x[n+1]-x[n-1]|\)，判断系统是不是线性系统、是不是时不变系统，写出分析过程。

**本题各问**　**差分取绝对值还是线性的吗**　·　[非线性系统也能保持时不变吗](/wiki/basics/signal-processing/paper-26-18/)

## 解题过程

**本问**　差分取绝对值还是线性的吗

判断

\[
T[x][n]=|x[n+1]-x[n-1]|
\]

 的线性。

**第 1 步**　线性系统必须满足取反后的输出也取反。取 \(x[n]=\delta[n]\)，在 \(n=1\) 时两项的差为 \(0-1\)，输入取反后变成 \(0+1\)。两次绝对值都等于 1，已经足以检验齐次性。

**第 2 步**　测试负比例系数。

**第 3 步**　输入整体反号时，括号内差值反号，外面的绝对值却消除这个负号，故 \(T[-x]=T[x]\)。

**第 4 步**　选择任意差值不全为零的输入即可得到反例。

## 作答

非线性。取 \(x[n]=\delta[n]\)，在 \(n=1\) 处正负输入均给出 1，违反负比例齐次性。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-16/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-18/)
