{
  "title": "奇频谱对应什么时间对称性",
  "description": "南京大学 2021 · 第二题第1小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第1小题

时域信号 \(f(t)\) 有傅里叶变换 \(F(j\omega)\)，如果 \(F(j\omega)\) 是奇函数，那么 \(f(t)\) 也是奇函数。

## 解题过程

若 \(F(j\omega)\) 为奇函数，\(f(t)\) 是否一定为奇函数？

**第 1 步**　对反折信号作变换。

\[
f(-t)\longleftrightarrow F(-j\omega)=-F(j\omega)
\]

再利用变换的唯一性回到时域。

**第 2 步**　时间反转的谱为 \(F(-j\omega)\)，由奇性等于 \(-F(j\omega)\)，与 \(-f(t)\) 的谱相同。

**第 3 步**　利用傅里叶变换唯一性得到结论。

## 作答

成立。在普通可积函数框架中等式按几乎处处理解，孤立点赋值不由频谱决定。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-10/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-12/)
