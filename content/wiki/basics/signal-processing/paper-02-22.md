{
  "title": "第一次混频产生两个三角谱",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 六(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入频谱在 \([-\omega_m,\omega_m]\) 内为对称三角形，中心高度 2，外部为零。乘 \(\cos(6\omega_m t)\) 后求第一节点频谱并画图。

![第一次混频产生两个三角谱](/images/signal819/papers/paper-02-22.svg)

<div class="solve-flow" aria-label="推导顺序"><span>原点三角谱</span><span>正负平移</span><span>两峰各减半</span></div>

## 原理与推导

余弦等于两个反向旋转的复指数各取一半。时域乘复指数会将原谱整体平移，谱线宽度保持不变。记 \(c=6\omega_m\)，则 

\[
F_1(\omega)=\tfrac12[F(\omega-c)+F(\omega+c)]
\]

两份谱的中心距离大于各自宽度，不发生叠加。

## 结论与核对

横坐标以 \(\omega_m\) 为单位，依次连结 \((-7,0),(-6,1),(-5,0)\) 和 \((5,0),(6,1),(7,0)\)，其余贴着横轴。每个三角形都只有原来的一半高。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 六(1) · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-21/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-23/)
