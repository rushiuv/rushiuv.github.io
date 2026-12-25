{
  "title": "由单位样值响应确定系统函数",
  "description": "华北电力大学 2021 · 第三题第3小题(1) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第3小题(1)

简要说明线性离散系统函数 \(H(z)\) 的三种求取方法。

**本题各问**　**由单位样值响应确定系统函数**　·　[由输入与零状态输出求系统函数](/wiki/basics/signal-processing/paper-12-25/)　·　[由递推关系写系统函数](/wiki/basics/signal-processing/paper-12-26/)

## 解题过程

**本问**　由单位样值响应确定系统函数

离散 LTI 系统已知 \(h[n]\) 时怎样求 \(H\)？

**第 1 步**　对单位样值响应逐拍取 Z 变换。

\[
H(z)=\sum_n h[n]z^{-n}
\]

在单位圆位于收敛域内时，再令 \(z=e^{j\omega}\) 得到频率响应。若题目给的是有限抽头，可直接按下标列多项式。

**第 2 步**　把输入设为单位样值，其 Z 变换为一。

**第 3 步**　因零状态输出就是 \(h\)，由卷积定理直接得到

\[
H(z)=\sum_n h[n]z^{-n}.
\]

## 作答

还需记录级数收敛范围。例如右边 \(a^nu[n]\) 的收敛域是 \(|z|>|a|\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-23/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-25/)
