{
  "title": "差分方程如何变成频率响应",
  "description": "北京工业大学 2021 · 822 信号与系统 · 分析计算证明题 · 第 25 题（15 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析计算证明题 · 第 25 题（15 分）

用差分方程描述离散时间系统时，传递函数的一般形式如下。若收敛域包括单位圆，试给出频率响应函数的通式。

\[
H(z)=\frac{Y(z)}{X(z)}=\frac{\sum_{k=0}^M b_kz^{-k}}{1+\sum_{\ell=1}^N a_\ell z^{-\ell}}
\]

## 解题过程

**第 1 步**　由定义写出系统函数。

\[
H(z)=\sum_n h[n]z^{-n}
\]

**第 2 步**　单位圆位于收敛域内，故沿单位圆取值恰好得到冲激响应的 DTFT。

\[
H(e^{j\omega})=\sum_n h[n]e^{-j\omega n}
\]

**第 3 步**　将分子每个延迟 \(k\) 换为对应的相位因子，分母各延迟同理。常数项对应零延迟，保持为 1。

## 作答

频率响应为

\[
H(e^{j\omega})=\frac{\sum_{k=0}^M b_ke^{-jk\omega}}{1+\sum_{\ell=1}^N a_\ell e^{-j\ell\omega}}
\]

代入零频时所有指数为 1，可用系数和之比核对。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-31/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-35/)
