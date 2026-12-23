{
  "title": "正弦调制的矩形边带",
  "description": "福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 四1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(e(t)=\mathrm{Sa}(3t)/\pi\) 与 \(\cos(2000t)\) 相乘，\(\mathrm{Sa}(x)=\sin x/x\)，求乘积 \(f_s\) 的频谱。

<div class="solve-flow" aria-label="推导顺序"><span>基带宽六</span><span>搬移正负载频</span><span>各取半幅</span></div>

## 原理与推导

记 \(G_a(v)\) 为 \(|v|<a\) 时取一、外部为零的矩形。由矩形逆变换，原谱为 \(G_3(\omega)/3\)。余弦拆成两个系数各半的复指数。

\[
F_s(\omega)=\tfrac16[G_3(\omega-2000)+G_3(\omega+2000)]
\]

## 结论与核对

每侧宽六、高六分之一。正频带为 \(1997\) 到 \(2003\)，另一侧镜像。

---

福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 四1 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-11/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-13/)
