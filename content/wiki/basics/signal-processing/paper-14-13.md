{
  "title": "积分器在零频率的例外",
  "description": "昆明理工大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求从负无穷起积分的理想积分器频率响应。

<div class="solve-flow" aria-label="推导顺序"><span>积分变微分关系</span><span>非零频相除</span><span>单独考察直流</span></div>

## 原理与推导

由 \(y'=x\) 得非零频率上 \(j\omega Y=X\)，故积分器使幅度按频率倒数变化，正频率相位滞后 90°。直流持续积分会产生斜坡，没有有限稳态增益。

## 结论与核对

常规填空为 \(1/(j\omega)\)。若严格求因果阶跃核的分布变换，需写 \(\pi\delta(\omega)+\operatorname{pv}(1/(j\omega))\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-12/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-14/)
