{
  "title": "平移递推式时哪个系数不跟着走",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一3(b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y[k]-ky[k-1]+y[k-2]=f[k]\) 所描述的零状态系统是否时不变。

<div class="solve-flow" aria-label="推导顺序"><span>原冲激</span><span>晚一拍冲激</span><span>第二个样值改变</span></div>

## 原理与推导

把原输出延迟一拍，原方程中的系数变为 \(k-1\)。但给原系统输入延迟一拍的信号时，设备在当前时刻仍乘 \(k\)。取零时刻冲激，头两拍输出为 1、1。换成第一拍冲激，头两项非零输出为 1、2。

## 结论与核对

系统时变。相同激励晚到一拍，响应形状发生变化，无法只用输出平移解释。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一3(b) · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-03/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-05/)
