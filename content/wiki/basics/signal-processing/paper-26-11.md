{
  "title": "奇偶分量的平方和对复数是否成立",
  "description": "西南交通大学 2021 · 第二题第1小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第1小题

对于任意离散时间序列 \(x[n]\)，\(x_e[n]\) 代表其偶部，\(x_o[n]\) 代表其奇部，则有

\[
\sum_{n=-\infty}^{+\infty}x^2[n]=\sum_{n=-\infty}^{+\infty}x_e^2[n]+\sum_{n=-\infty}^{+\infty}x_o^2[n]
\]

## 解题过程

判断

\[
\sum x^2=\sum x_e^2+\sum x_o^2
\]

 对任意序列是否成立。

**第 1 步**　对实序列展开平方和，交叉项为偶部与奇部的乘积。

\[
2\sum_n x_e[n]x_o[n]=0
\]

正负下标相消，零下标处奇部为零。复序列求能量时需用模平方。

**第 2 步**　若序列平方可和且按普通平方理解，交叉项 \(x_e[n]x_o[n]\) 在相反索引互为负数，连复数也会相消。

**第 3 步**　按能量理解应全部改用模平方，此时交叉项实部同样奇对称。

## 作答

无条件说任意序列并不严谨，级数可能不存在。但汇编限定只有实序列才成立也过强。可和条件下普通平方和模平方两种对应等式都成立。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-10/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-12/)
