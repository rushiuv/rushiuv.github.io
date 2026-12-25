{
  "title": "用阶跃造成的导数跳变还原初态",
  "description": "天津大学 2021 · 第四题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(1)

已知

\[
y''(t)+3y'(t)+2y(t)=2f'(t)+6f(t)
\]

\(f(t)=\varepsilon(t)\)，\(y(0^-)=2\)，\(y'(0^-)=2\)，求零输入响应、零状态响应和全响应。

**本题各问**　**用阶跃造成的导数跳变还原初态**　·　[由阶跃谱求零状态部分](/wiki/basics/signal-processing/paper-21-43/)　·　[全响应为何少一种自然模态](/wiki/basics/signal-processing/paper-21-44/)

## 解题过程

**本问**　用阶跃造成的导数跳变还原初态

\(y''+3y'+2y=2f'+6f\)，\(f=u\)，给

\[
y(0^+)=2,y'(0^+)=2
\]

求零输入响应。

**第 1 步**　在正时间区间内阶跃导数为零，强迫项为常数 6。常数特解满足 \(2C=6\)，齐次根为 −1 和 −2。故

\[
y(t)=3+Ae^{-t}+Be^{-2t}
\]

若直接使用右初值，就不能再重复计入原点冲激引起的跳变。

**第 2 步**　右侧有面积二的冲激而无冲激导数，故位移连续、导数跳二。

**第 3 步**　输入前状态是二和零。

**第 4 步**　齐次解 \(Ae^{-t}+Be^{-2t}\) 代入得

\[
A+B=2,-A-2B=0
\]

## 作答

\[
y_{zi}=4e^{-t}-2e^{-2t},\quad t\ge0.
\]

 若直接使用右导数二，冲激造成的变化会被算两次。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-41/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-43/)
