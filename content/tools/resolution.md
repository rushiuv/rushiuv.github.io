---
title: "分辨率与角度误差"
description: "输入位数与机械角，查看最近码、还原角和跨零后的量化误差。"
weight: 1
layout: "lab-tool"
instrument: "resolution"
---

把一圈分成 2ⁿ 格，码距是 360° ÷ 2ⁿ。取最近格，恰好半格时向角度增大的方向取整。误差按还原角减输入角，折回到半圈以内。16 位每格约 19.78 角秒，理想量化误差上限为半格。实际误差还包含非线性、噪声与安装误差。

[分辨率与精度 →](/wiki/basics/resolution-accuracy/)
