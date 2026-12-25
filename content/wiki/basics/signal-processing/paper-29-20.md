{
  "title": "右半平面零点为何破坏最小相位",
  "description": "中国科学院大学 2021 · 第三题第2小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第三题第2小题

一个系统函数的极点都在虚轴的左侧且零点在虚轴的右侧的连续系统是最小的相位系统。

## 解题过程

判断极点全在左侧、零点全在右侧的有理连续系统是否为最小相位。

**第 1 步**　把系统函数取倒数，原零点转成逆系统的极点。右半平面零点将使因果逆系统包含增长模态，违背最小相位的要求。

**第 2 步**　最小相位要求有限零点也位于左半平面。

**第 3 步**　右侧零点一旦作逆，就会成为逆系统的右侧极点，使因果逆系统不稳定。

## 作答

判断错误。例如 \((s-1)/(s+1)\) 幅度恒定却有右半平面零点，稳定的原系统并不保证最小相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-19/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-21/)
