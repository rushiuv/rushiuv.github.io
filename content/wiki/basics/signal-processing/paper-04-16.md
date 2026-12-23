{
  "title": "升余弦脉冲的五个定位点",
  "description": "北京邮电大学 2021 年 · 第三题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\omega>0\)，在 \(|t|\le\pi/\omega\) 取 \(x(t)=(1+\cos\omega t)/2\)，窗外为零。画脉冲。

![升余弦脉冲的五个定位点](/images/signal819/papers/paper-04-16.svg)

<div class="solve-flow" aria-label="推导顺序"><span>左端零</span><span>半高</span><span>峰顶一</span><span>半高</span><span>右端零</span></div>

## 原理与推导

横轴改用 \(\theta=\omega t\)，窗内恰好是一整周期余弦。将余弦缩小一半再上移半格，负峰刚好贴住零轴。

\[
x(0)=1,\quad x(\pm\pi/(2\omega))=1/2
\]

## 结论与核对

从左端零开始，依次通过半高、峰顶、半高，回到右端零。两端斜率也是零，接入水平轴时没有折角。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-15/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-17/)
