{
  "title": "专硕卷的临界采样梯形谱",
  "description": "天津大学 2021 年 · 第六题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

将 \(\mathrm{Sa}(1000\pi t)\mathrm{Sa}(2000\pi t)\) 用单位面积冲激列每秒采三千次，画幅谱。

![专硕卷的临界采样梯形谱](/images/signal819/papers/paper-21-48.svg)

<div class="solve-flow" aria-label="推导顺序"><span>矩形重叠平台</span><span>采样增益三千</span><span>等距复制</span></div>

## 原理与推导

两矩形谱高度分别为 \(1/1000,1/2000\)。卷积最大重合宽 \(2000\pi\)，乘 \(1/(2\pi)\) 后平台为 \(1/2000\)。采样后复制且整体乘三千。

## 结论与核对

每隔 \(6000\pi\) 重复一份梯形。中心左右 \(1000\pi\) 内高 1.5，至 \(\pm3000\pi\) 线性降为零，相邻梯形恰好接触。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-47/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-49/)
