{
  "title": "只算第二拍何必完整反变换",
  "description": "南京大学 2021 · 第一题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第3小题

已知因果的线性移不变离散时间系统函数

\[
H(z)=\frac{2-z^{-1}}{1-2z^{-1}-\tfrac14z^{-2}+\tfrac12z^{-3}}
\]

若激励信号 \(x(n)=(\frac12)^nu(n)\)，其零状态响应为 \(y(n)\)，则 \(y(1)=\)＿＿。

## 解题过程

因果系统

\[
H=(2-z^{-1})/(1-2z^{-1}-z^{-2}/4+z^{-3}/2)
\]

输入 \((1/2)^nu[n]\)，求零状态 \(y[1]\)。

**第 1 步**　初始静止时负拍输出均为零。第零拍先由当前输入得到 \(y[0]=2\)。第一拍右边为 \(2x[1]-x[0]=0\)，左边只剩 \(y[1]-2y[0]\)。

**第 2 步**　由分母恢复递推。

**第 3 步**　零时刻历史全零，故 \(y[0]=2\)。

**第 4 步**　第一拍时二拍和三拍反馈还没到，输入组合 \(2x[1]-x[0]=0\)。

## 作答

\[
y[1]=2y[0]+0=4
\]

高阶反馈要等到相应延迟时间后才开始贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-03/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-05/)
