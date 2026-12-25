{
  "title": "全响应为何少一种自然模态",
  "description": "天津大学 2021 · 第四题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(3)

已知

\[
y''(t)+3y'(t)+2y(t)=2f'(t)+6f(t)
\]

\(f(t)=\varepsilon(t)\)，\(y(0^-)=2\)，\(y'(0^-)=2\)，求零输入响应、零状态响应和全响应。

**本题各问**　[用阶跃造成的导数跳变还原初态](/wiki/basics/signal-processing/paper-21-42/)　·　[由阶跃谱求零状态部分](/wiki/basics/signal-processing/paper-21-43/)　·　**全响应为何少一种自然模态**

## 解题过程

**本问**　全响应为何少一种自然模态

\(y''+3y'+2y=2u'+6u\)，

\[
y(0^+)=2,y'(0^+)=2
\]

求全响应。

**第 1 步**　在正时间区间内阶跃导数为零，强迫项为常数 6。常数特解满足 \(2C=6\)，齐次根为 −1 和 −2。故

\[
y(t)=3+Ae^{-t}+Be^{-2t}
\]

若直接使用右初值，就不能再重复计入原点冲激引起的跳变。

**第 2 步**　正时间右侧恒为六，常数特解三。

**第 3 步**　设 \(y=3+Ae^{-t}+Be^{-2t}\)。

**第 4 步**　由右初值得

\[
A+B=-1,-A-2B=2
\]

解得零和负一。

## 作答

\[
y=3-e^{-2t},\quad t>0.
\]

 衰减率一的模态在两部分相消，系统的极点仍然存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-43/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-45/)
