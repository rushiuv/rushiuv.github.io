{
  "title": "同步相乘得到三块矩形谱",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 28 页 · 原题 十二2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(e(t)=\mathrm{Sa}(2\Omega_0t)\cos\omega_0t\) 乘 \(2\cos\omega_0t\) 得 \(s\)，\(\omega_0\gg\Omega_0>0\)，\(\mathrm{Sa}(v)=\sin v/v\)。求频谱并作图。

![同步相乘得到三块矩形谱](/images/signal819/papers/paper-04-34.svg)

<div class="solve-flow" aria-label="推导顺序"><span>左侧半高</span><span>基带全高</span><span>右侧半高</span></div>

## 原理与推导

由倍角式得 \(s=\mathrm{Sa}(2\Omega_0t)(1+\cos2\omega_0t)\)。令 \(G\) 在 \(|\omega|<2\Omega_0\) 内为 \(\pi/(2\Omega_0)\)，外部为零。这是原包络的频谱。

\[
S(\omega)=G(\omega)+\tfrac12[G(\omega-2\omega_0)+G(\omega+2\omega_0)]
\]

## 结论与核对

画三块宽 \(4\Omega_0\) 的矩形，中心在 \(-2\omega_0,0,2\omega_0\)，两边高度是中央一半。谱搬移中心看载频，宽度看包络。

---

北京邮电大学 2021 · 信号与系统 · 题册第 28 页 · 原题 十二2 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-33/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-35/)
