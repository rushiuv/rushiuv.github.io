{
  "title": "先识别元件再求斜坡响应",
  "description": "福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 六 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

题中文字称电容，图中实际为 \(0.3\) H 电感。按图取输入 \(0\le t\le1\) 时 \(e=2(1-t)\)、其他时刻零。串联二欧后并接二欧与五欧串电感支路，零初态，求电感上端对地电压。

<div class="solve-flow" aria-label="推导顺序"><span>等效电源</span><span>六欧串电感</span><span>加入初始跳变</span><span>延时补偿</span></div>

## 原理与推导

左侧戴维南等效电压为输入一半，内阻一欧，加上五欧得六欧，故 \(H(s)=s/[2(s+20)]\)。输入在原点跳升二，导数含冲激，\(sE(s)=2-2(1-e^{-s})/s\)。令 \(g(t)=(1-e^{-20t})u(t)/20\)，分别反变换。

\[
v(t)=e^{-20t}u(t)-g(t)+g(t-1)
\]

## 结论与核对

初始电流不能突变，故 \(v(0^+)=1\) V。忽略初始跳变会漏掉首项。图上没有电容参数，不能另求电容电压。

---

福州大学 2021 · 信号与系统 · 题册第 39 页 · 原题 六 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-17/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-19/)
