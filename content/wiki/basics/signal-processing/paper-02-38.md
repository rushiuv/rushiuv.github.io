{
  "title": "用横向性检查斜入射题中的符号",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 19 页 · 原题 十一1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

导体位于正 z 一侧，空气在负 z 一侧。扫描式给入射场 \((-\sqrt3,2,1)e^{-j(x-\sqrt3 z)}\) V/m。判断入射方向和入射角。

<div class="solve-flow" aria-label="推导顺序"><span>读相位梯度</span><span>检验传播方向</span><span>检验横向性</span><span>按图修正</span></div>

## 原理与推导

按正时间指数，照抄相位会得到波矢 \((1,0,-\sqrt3)\)。它背离导体，且与电场振幅点乘为 \(-2\sqrt3\)，违反空气中均匀平面波的横向性。保留题图与电场振幅，须改用 \(e^{-j(x+\sqrt3 z)}\)。

## 结论与核对

在这一明确修正下，单位传播方向为 \((1,0,\sqrt3)/2\)，与正 z 法线成 30°。仅由扫描式无法得到与图和横向条件同时一致的物理解。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 19 页 · 原题 十一1 · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-37/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-39/)
