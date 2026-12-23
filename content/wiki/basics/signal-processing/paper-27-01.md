{
  "title": "固定差分也能时不变",
  "description": "长安大学 2021 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较含时间反转的 A、同一时间输出线性求和的 B、\(y[k]+y[k-1]+y[k-2]=f[k-1]\) 的 C 和含绝对值的 D，找 LTI 系统。

<div class="solve-flow" aria-label="推导顺序"><span>检验叠加</span><span>全部下标同移</span><span>固定延迟通过</span></div>

## 原理与推导

反转使延迟方向改变，绝对值破坏齐次性。B 按印刷式为常数倍映射。C 在初始静止的常系数实现下，若输入输出同移 \(m\) 拍，原式所有下标统一减 \(m\)，关系仍成立。

## 结论与核对

选 B，但按可见题面 B 与 C 均可。延迟依赖历史样本不等于系统时变。

---

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-02/)
