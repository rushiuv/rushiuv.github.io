{
  "title": "理想低通的冲激响应绝对可积吗",
  "description": "西南交通大学 2021 年 · 第一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较 \(\sin t\,u(t)\)、\(t^2e^{-t}u(t)\)、\(e^{2t}u(3-t)\)、\(2\sin t/t\) 的有界输入有界输出稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>取绝对值</span><span>检验尾部衰减</span><span>区分条件收敛</span></div>

## 原理与推导

第一项振幅不衰减，绝对积分发散。中间两项分别在正方向和负方向指数衰减，绝对可积。第四项虽有条件收敛积分，取绝对值后每半周期的贡献与谐和级数同阶。

## 结论与核对

按 BIBO 判据 A 和 D 都不稳定。如果只选 A，漏掉理想低通核的绝对积分发散，原单选条件有歧义。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-01/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-03/)
