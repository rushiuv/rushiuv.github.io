{
  "title": "正幂对应负时间",
  "description": "陆军工程大学 2021 年 · 第二题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(X(z)=2z^{-2}+1-0.5z+2z^3\) 的原序列。

<div class="solve-flow" aria-label="推导顺序"><span>幂次反号</span><span>标原点</span><span>空位补零</span></div>

## 原理与推导

定义 \(X=\sum_nx[n]z^{-n}\)，故幂次应先取负再作为下标。\(z^3\) 对应负三拍，\(z\) 对应负一拍，常数对应零拍，负二次幂对应正二拍。

## 结论与核对

从负三至正二依次为 \(2,0,-0.5,1,0,2\)。原点位于第四个数，缺幂必须补零。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-13/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-15/)
