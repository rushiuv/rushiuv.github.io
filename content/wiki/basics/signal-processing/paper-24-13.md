{
  "title": "全响应中怎样识别零输入项",
  "description": "西安邮电大学 2021 · 第二题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第2小题

设连续系统的微分方程为 \(y'(t)+2y(t)=2f(t)\)，已知 \(y(0_-)=4/3\)，\(f(t)=\varepsilon(t)\)，系统的全响应

\[
y(t)=(\frac13e^{-2t}+1)\varepsilon(t)
\]

则系统全响应中的 \(\frac43e^{-2t}\) 是（　）。

**A.** 零输入响应

**B.** 零状态响应

**C.** 自由响应

**D.** 强迫响应

## 解题过程

\(y'+2y=2u(t)\)，\(y(0^-)=4/3\)，全响应为 \(1+e^{-2t}/3\)。如何分类 \(4e^{-2t}/3\)？

**第 1 步**　保留初值并把外部激励置零。

\[
y'_{\rm zi}+2y_{\rm zi}=0,\qquad y_{\rm zi}(0)=4/3
\]

分离变量或乘积分因子得到 \(e^{2t}y_{\rm zi}=4/3\)。若先把初值清零则求得另一部分。

**第 2 步**　令右边为零，保持原初值，解齐次方程得到 \(4e^{-2t}/3\)。

**第 3 步**　另一个零状态项为 \(1-e^{-2t}\)，两者合并后实际指数系数只有三分之一。

## 作答

选 A，零输入响应。不能把合并后的全部自然模态系数与初始储能所给的系数混同。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-12/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-14/)
