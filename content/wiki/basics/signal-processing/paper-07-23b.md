{
  "title": "串联传函该选择哪个收敛环",
  "description": "福州大学 2021 年 · 第八题第2小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

串联 \(H_1=z^2-0.4z\) 与 \(H_2=z^{-2}/(1-z^{-1}/3)\)，第二级初始静止并向前递推，求总系统收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>相乘约简</span><span>唯一极点</span><span>外侧收敛</span></div>

## 原理与推导

相乘得 \((z-0.4)/(z-1/3)\)。第一段的超前与第二段的延迟相消，只剩一个未约去的极点。向前递推对应右边响应，等比级数公比为 \(1/(3z)\)。

\[
|z|>1/3
\]

## 结论与核对

因果实现的收敛域包含单位圆，故稳定。若只给双边有理式而未给方向约定，内域对应另一种左边响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-23/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-24/)
