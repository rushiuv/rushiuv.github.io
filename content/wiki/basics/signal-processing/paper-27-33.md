{
  "title": "两次混频为何只剩四分之一",
  "description": "长安大学 2021 年 · 第四题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入三角谱在零频高为 1，至 \(\pm\omega_0\) 线性降为零，外侧为零。乘 \(\cos\omega_0t\)，经单位带通 \(\omega_0<|\omega|<3\omega_0\)，再乘同一余弦并经单位低通 \(|\omega|<\omega_0\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>双向频移</span><span>保留外半片</span><span>搬回基带</span><span>两半拼接</span></div>

## 原理与推导

第一次相乘把三角谱向左右平移，各减半。带通只留下正侧三角的右半和负侧三角的左半。第二次混频又使幅度减半，正侧向左、负侧向右的两片恰好在基带拼回原谱，其他副本被低通截去。

## 结论与核对

\[
y(t)=f(t)/4
\]

两片各占半边频带，没有在整个基带叠加。孤立端点不影响反变换。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-32/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-34/)
