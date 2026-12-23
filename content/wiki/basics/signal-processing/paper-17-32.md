{
  "title": "单位圆走一圈时增益怎样变化",
  "description": "南京大学 2021 年 · 第十题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=z(z-1/2)/[(z+1/2)(z+1/4)]\)。画极零图与 \(0\) 到 \(2\pi\) 的幅频曲线，并判断类型。

![单位圆走一圈时增益怎样变化](/images/signal819/papers/paper-17-32.svg)

<div class="solve-flow" aria-label="推导顺序"><span>实轴标点</span><span>距离比</span><span>半周上升</span><span>另外半周镜像</span></div>

## 原理与推导

实轴上 0 和 0.5 处画零点，−0.5 和 −0.25 处画极点。单位圆上的点从 1 走向 −1 时，离正零点越来越远，同时靠近两个负极点，增益单调上升。

## 结论与核对

依次标出 \((0,4/15),(\pi,4),(2\pi,4/15)\)，左右镜像平滑连接。属高通型，低频被削弱但没有完全滤除。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-31/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-33/)
