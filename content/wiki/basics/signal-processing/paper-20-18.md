{
  "title": "接通前的余弦为何不改变长期响应",
  "description": "四川大学 2020 年 · 第三题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定线性时不变系统分别输入全时余弦和零时刻才接通的同一余弦，解释稳态为何相同。

<div class="solve-flow" aria-label="推导顺序"><span>相减得到前史</span><span>卷积尾部估计</span><span>误差趋零</span></div>

## 原理与推导

差值输入只在负时间存在。对大于零的时刻，卷积中仅延迟超过 \(t\) 的核还看得到这段前史。若输入幅度为 \(A\)，差值输出绝对值不超过 \(|A|\int_t^\infty|h(v)|dv\)。

## 结论与核对

绝对可积核的尾积分趋零。两者的暂态可能不同，最终留下相同的幅度缩放和相位移动。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-17/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-19/)
