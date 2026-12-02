# Flow / Diffusion 全领域调研 · 多模态视觉 2025–2027

一份中文文献调研站点，围绕 **flow matching / diffusion** 的理论、动力学、生成应用，以及 **多模态视觉** 的理解、编辑、检索与评测。

- **885 篇论文**（2017–2026，100% 有摘要，全部核验 arXiv ID）
- **21 个领域**：卷一 8 域（数学、动力学与蒸馏、图像、视频、音频、文本流匹配、分子材料、科学应用）；卷二 9 域（统一模型、OCR、图像编辑、视频理解、全模态、3D、GUI grounding、世界模型/VLA、检索与 RAG）；横切 4 域（数据训练、RL 对齐、蒸馏压缩、评测幻觉）
- **404 条精选札记**：每篇 2–3 句中文，说明做了什么、为什么重要、局限在哪
- 每域含核心公式（KaTeX）、基准与数据、入门/进阶/前沿阅读路线、趋势判断

## 在线访问

https://zhangjianbang-nb.github.io/flow-mm-survey/

## 本地构建

```bash
python3 tools/build_site.py    # data/papers.json + content/*.json → site/
python3 tools/verify_site.py   # 20 项断言：页数/链接/KaTeX/札记覆盖/检索索引
```

## 目录

```
content/     21 个领域 JSON + 卷首/方法页
data/        papers.json（885 篇元数据与摘要）
tools/       采集、合并、构建、断言脚本
site/        构建产物（GitHub Pages 根目录）
```

## 方法与局限

语料以 arXiv 为主，Semantic Scholar 仅补充少量引用数（配额限制，71/885）。札记基于摘要撰写，未逐篇读全文；领域归属按主要贡献，允许交叉。证据分级 E1–E6 与完整局限见站点「方法」页。

领域分类与卷帙结构经 ChatGPT 外部评审（19,134 字符），评审全文见项目源目录 `chatgpt-review-full.txt`。
