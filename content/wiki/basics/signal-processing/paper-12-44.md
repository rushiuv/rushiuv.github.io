{
  "title": "临界样本的恢复滤波器",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四5(4b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

带限于 \([-\pi,\pi]\) 的主瓣以 \(T=1\) 秒抽样，要求重构输出完全等于原信号，求 \(H_3\)。

<div class="solve-flow" aria-label="推导顺序"><span>保留中心</span><span>消除副本</span><span>零相位还原</span></div>

## 原理与推导

相邻副本中心为 \(\pm2\pi\)。需要让中心主瓣原样通过，其余副本全部阻断，因此在 \(|\omega|<\pi\) 设增益一、相位零，带外置零。

## 结论与核对

在 \(\pm\pi\) 处原谱为零，端点赋值无关。一般采样周期为 \(T\) 时需补偿倍率 \(T\)，本题为一。

---

华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四5(4b) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-43/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-45/)
