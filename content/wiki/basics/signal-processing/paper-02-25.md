{
  "title": "低通后的频谱与原波形比例",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 六(4) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原谱是原点高 2、半宽 \(\omega_m\) 的三角形。两次余弦混频与中间内侧带通后，中心三角形同宽、高 0.5，另有绝对频率在 \(11\omega_m\) 至 \(12\omega_m\) 的边带。经过截止 \(2\omega_m\) 的单位低通，求输出谱图和时域关系。

![低通后的频谱与原波形比例](/images/signal819/papers/paper-02-25.svg)

<div class="solve-flow" aria-label="推导顺序"><span>中心三角谱</span><span>滤除远端</span><span>对比峰高</span><span>四分之一输出</span></div>

## 原理与推导

低通保留整个中心三角形，远端两段均被阻断。以 \(\omega_m\) 为横轴单位，输出连接 \((-1,0),(0,0.5),(1,0)\)，其余为零。宽度未变，高度之比在整个有效频带内相同，故 

\[
Y(\omega)=F(\omega)/4
\]

## 结论与核对

反变换给出 \(y(t)=f(t)/4\)。每个非零基带频率只经历一条保留下来的路径，两次混频各减半，没有第二条等幅路径相加。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 六(4) · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-24/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-26/)
