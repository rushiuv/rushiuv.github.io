{
  "title": "用阶跃造成的导数跳变还原初态",
  "description": "天津大学 2021 年 · 第四题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+3y'+2y=2f'+6f\)，\(f=u\)，给 \(y(0^+)=2,y'(0^+)=2\)，求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>冲激面积二</span><span>还原左导数零</span><span>配齐次项</span></div>

## 原理与推导

右侧有面积二的冲激而无冲激导数，故位移连续、导数跳二。输入前状态是二和零。齐次解 \(Ae^{-t}+Be^{-2t}\) 代入得 \(A+B=2,-A-2B=0\)。

## 结论与核对

\[
y_{zi}=4e^{-t}-2e^{-2t},\quad t\ge0.
\]

 若直接使用右导数二，冲激造成的变化会被算两次。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-41/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-43/)
