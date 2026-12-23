{
  "title": "有限卷积的零拍位置",
  "description": "西南交通大学 2021 年 · 第二题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入从 −1 拍起依次为 1、2、4、3，冲激响应从 −1 拍起为 2、−2、1。判断输出 2、2、5、0、−2、3 的第二项是否在零拍。

<div class="solve-flow" aria-label="推导顺序"><span>相加起点</span><span>列出零拍乘积</span><span>重标原点</span></div>

## 原理与推导

卷积起点为两个起始索引之和，即 −2。零拍有三对样值参与，\(1\times1+2\times(-2)+4\times2=5\)。这说明数列本身对了，但时间标记错位。

## 结论与核对

判断错误，零拍是第三项 5。末拍是 \(2+1=3\)，一共六个样值。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-13/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-15/)
