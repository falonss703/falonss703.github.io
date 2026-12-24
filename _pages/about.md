---
permalink: /
title: "Jingze Wu"
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Hi, I am Jingze Wu. I graduated from [Sun Yat-sen University](https://www.sysu.edu.cn/) with a Master's degree in Electronic and Information Engineering, supervised by Professor Hongbo Chen. I am currently a Research Assistant at [Centre for Artificial Intelligence and Robotics](https://www.cair-cas.org.hk/), [Hong Kong Institute of Science & Innovation](https://www.hkisi.cas.cn/), [Chinese Academy of Sciences](https://english.cas.cn/), supervised by Assistant Professor Fei Zhu.

**Research Interests**
{: .subhead}

My long-term goal is to build intelligent agents that can perceive, reason, and interact with the physical world, continuously learning from experience and evolving beyond their existing capabilities. Toward this goal, I seek to understand what models have actually learned and what limits them, addressing the root causes of failure rather than relying on more data alone. My current research focuses on:

- **Diagnosis-Driven Learning**: Understanding why models fail and designing targeted, data-efficient methods to improve their capability and generalization. My previous work explores this through training data ([VideoThinker, CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Beyond_Perceptual_Shortcuts_Causal-Inspired_Debiasing_Optimization_for_Generalizable_Video_Reasoning_CVPR_2026_paper.pdf)) and training signals ([TW-GRPO, ECCV 2026](https://arxiv.org/abs/2505.24718)), with multimodal reasoning as the first testbed.
- **Recursive Self-Improvement (RSI)**: Enabling agents to autonomously discover their own limitations, develop solutions, and continuously improve through interaction. *[Coming soon]*
{: .interests}

I am actively seeking research collaborations. If you share similar interests or have ideas to discuss, feel free to [drop me an email](mailto:jingzewu1@gmail.com)!

# News

<div class="news-scroll">
<ul class="news-list">
  <li><time datetime="2026-08">2026/08</time><span>One paper is accepted by EAAI JCR Q1.</span></li>
  <li><time datetime="2026-06">2026/06</time><span>One paper is accepted by ECCV 2026.</span></li>
  <li><time datetime="2026-02">2026/02</time><span>Two papers are accepted by CVPR 2026.</span></li>
  <li><time datetime="2025-11">2025/11</time><span>One paper is accepted by AAAI 2026.</span></li>
  <li><time datetime="2025-04">2025/04</time><span>One paper is accepted by IJCAI 2025.</span></li>
</ul>
</div>

# Education
{: #education }

- **M.Eng. in Electronic and Information Engineering, [Sun Yat-sen University](https://www.sysu.edu.cn/)**  
  Supervisor: Professor Hongbo Chen

  Thesis: Causality-Enhanced Multimodal Large Language Model for Video Understanding

- **B.Sc. in Applied Statistics, [Northeastern University](http://english.neu.edu.cn/)**  
  Thesis: Research on The Random Error Modeling for Gyro

# Work Experience
{: #work }

- **Research Assistant, [Centre for Artificial Intelligence and Robotics](https://www.cair-cas.org.hk/), Hong Kong Institute of Science & Innovation, Chinese Academy of Sciences**

# Publications
{: #publication }

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">EAAI 2026</div><img src='images/publications/eaai_2026.png' alt="Overview figure: Causality-inspired kinematics-constrained adversarial trajectory generation for swarm intention recognition" loading="lazy"></div></div>
  <div class='paper-box-text' markdown="1">

  **Causality-inspired kinematics-constrained adversarial trajectory generation for swarm intention recognition**

  Guanjun Wang, **Jingze Wu**, Hongbo Chen$^{\ast}$
  {: .paper-authors}

  [Engineering Applications of Artificial Intelligence](https://www.sciencedirect.com/journal/engineering-applications-of-artificial-intelligence), 2026
  {: .paper-venue}

  [<i class="fas fa-file-pdf" aria-hidden="true"></i> Paper](https://doi.org/10.1016/j.engappai.2026.116123)
  {: .paper-links}

  </div>
  </div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2026</div><img src='images/publications/cvpr_2026_beyond.png' alt="Overview figure: Beyond Perceptual Shortcuts: Causal-Inspired Debiasing Optimization for Generalizable Video Reasoning in Lightweight MLLMs" loading="lazy"></div></div>
  <div class='paper-box-text' markdown="1">

  **Beyond Perceptual Shortcuts: Causal-Inspired Debiasing Optimization for Generalizable Video Reasoning in Lightweight MLLMs**

  **Jingze Wu**, Quan Zhang$^{\ast}$, Hongfei Suo, Zeqiang Cai, Hongbo Chen$^{\ast}$
  {: .paper-authors}

  [The IEEE/CVF Conference on Computer Vision and Pattern Recognition](https://cvpr.thecvf.com/), 2026
  {: .paper-venue}

  [<i class="fas fa-file-pdf" aria-hidden="true"></i> Paper](https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Beyond_Perceptual_Shortcuts_Causal-Inspired_Debiasing_Optimization_for_Generalizable_Video_Reasoning_CVPR_2026_paper.pdf) [<i class="fab fa-github" aria-hidden="true"></i> Code](https://github.com/falonss703/VideoThinker)
  {: .paper-links}

  </div>
  </div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2026</div><img src='images/publications/cvpr_2026_view.png' alt="Overview figure: View-Aware Semantic Alignment for Aerial-Ground Person Re-Identification" loading="lazy"></div></div>
  <div class='paper-box-text' markdown="1">

  **View-Aware Semantic Alignment for Aerial-Ground Person Re-Identification**

  Quan Zhang$\dagger$, Zeqiang Cai$\dagger$, Peiming Zhao, **Jingze Wu**, Cailun Wu, Hongbo Chen, Jianhuang Lai$^{\ast}$
  {: .paper-authors}

  [The IEEE/CVF Conference on Computer Vision and Pattern Recognition](https://cvpr.thecvf.com/), 2026
  {: .paper-venue}

  [<i class="fas fa-file-pdf" aria-hidden="true"></i> Paper](https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_View-Aware_Semantic_Alignment_for_Aerial-Ground_Person_Re-Identification_CVPR_2026_paper.pdf) [<i class="fab fa-github" aria-hidden="true"></i> Code](https://github.com/Cat-Zero/ViSA)
  {: .paper-links}

  </div>
  </div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge badge--pending">Under Review</div><img src='images/publications/arxiv_2604_19218.png' alt="Overview figure: Thinking Before Matching: A Reinforcement Reasoning Paradigm Towards General Person Re-Identification" loading="lazy"></div></div>
  <div class='paper-box-text' markdown="1">

  **Thinking Before Matching: A Reinforcement Reasoning Paradigm Towards General Person Re-Identification**

  Quan Zhang$\dagger$, **Jingze Wu$\dagger$** (Student first author), Jialong Wang, Xiaohua Xie, Jianhuang Lai$^{\ast}$, Hongbo Chen$^{\ast}$
  {: .paper-authors}

  arXiv preprint arXiv:2604.19218, 2026
  {: .paper-venue}

  [<i class="fas fa-file-pdf" aria-hidden="true"></i> Paper](https://arxiv.org/abs/2604.19218)
  {: .paper-links}

  </div>
  </div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">AAAI 2026</div><img src='images/publications/aaai_2026.png' alt="Overview figure: Primary visual cortex inspired point cloud analysis framework" loading="lazy"></div></div>
  <div class='paper-box-text' markdown="1">

  **Primary visual cortex inspired point cloud analysis framework**

  Jisheng Dang$\dagger$, Delin Deng$\dagger$, Bimei Wang, **Jingze Wu**, Hui Zhang, Haijiang Li, Jingmei Jiao, Dengyue Pan, Mangang Xie, Jizhao Liu$^{\ast}$
  {: .paper-authors}

  [Proceedings of the AAAI Conference on Artificial Intelligence](https://aaai.org/conference/aaai/aaai-26/), 40(5), 3506-3514, 2026
  {: .paper-venue}

  [<i class="fas fa-file-pdf" aria-hidden="true"></i> Paper](https://ojs.aaai.org/index.php/AAAI/article/view/37348)
  {: .paper-links}

  </div>
  </div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ECCV 2026</div><img src='images/publications/eccv_2026_twgrpo.png' alt="Overview figure: Reinforcing Video Reasoning with Focused Thinking" loading="lazy"></div></div>
  <div class='paper-box-text' markdown="1">

  **Reinforcing Video Reasoning with Focused Thinking**

  Jisheng Dang$\dagger$, **Jingze Wu$\dagger$** (Student first author), Teng Wang$^{\ast}$, Xuanhui Lin, Nannan Zhu, Hongbo Chen, Wei-Shi Zheng, Meng Wang, Tat-Seng Chua
  {: .paper-authors}

  [The 19th European Conference on Computer Vision](https://eccv.ecva.net/), 2026
  {: .paper-venue}

  [<i class="fas fa-file-pdf" aria-hidden="true"></i> Paper](https://arxiv.org/abs/2505.24718) [<i class="fab fa-github" aria-hidden="true"></i> Code](https://github.com/longmalongma/TW-GRPO)
  {: .paper-links}

  </div>
  </div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IJCAI 2025</div><img src='images/publications/ijcai_2025.png' alt="Overview figure: Diff-LMM: Diffusion Teacher-Guided Spatio-Temporal Perception for Video Large Multimodal Models" loading="lazy"></div></div>
  <div class='paper-box-text' markdown="1">

  **Diff-LMM: Diffusion Teacher-Guided Spatio-Temporal Perception for Video Large Multimodal Models**

  Jisheng Dang$\dagger$, Ligen Chen$\dagger$, **Jingze Wu**, Ronghao Lin, Bimei Wang, Yun Wang, Liting Wang, Nannan Zhu, Teng Wang$^{\ast}$
  {: .paper-authors}

  [The 34th International Joint Conference on Artificial Intelligence](https://ijcai-25.org/), 873-881, 2025
  {: .paper-venue}

  [<i class="fas fa-file-pdf" aria-hidden="true"></i> Paper](https://www.ijcai.org/proceedings/2025/0098.pdf)
  {: .paper-links}

  </div>
  </div>
  

# Awards
{: #award }

<ul class="award-list">
  <li><span>"HUAWEI Cup" the 21st China Post-Graduate Mathematical Contest in Modeling - <strong>Second Prize</strong></span><span class="award-year">2024</span></li>
  <li><span>The First-Class Postgraduate Scholarship</span><span class="award-year">2023</span></li>
  <li><span>The 22nd National Collegiate Robotics Competition ROBOCON 2023 - <strong>Second Prize</strong></span><span class="award-year">2023</span></li>
  <li><span>Science and Technology Star, College of Sciences, Northeastern University</span><span class="award-year">2022</span></li>
  <li><span>The 21st National Collegiate Robotics Competition ROBOCON 2022 - <strong>Runner-up</strong></span><span class="award-year">2022</span></li>
  <li><span>The 21st National Collegiate Robotics Competition ROBOCON 2022 - Quadruped Robot - <strong>Third Prize</strong></span><span class="award-year">2022</span></li>
  <li><span>The 20th National Collegiate Robotics Competition ROBOCON 2021 - <strong>First Prize</strong></span><span class="award-year">2021</span></li>
</ul>

# Competitions
{: #projects }

## ROBOCON National Robot Competition (2021-2023)

- Implemented a multi-sensor fusion system via an inertial navigation module (IMU & wheel odometry) while using tightly coupled LiDAR data to correct for cumulative drift.
- Designed and deployed the complete human-robot interaction pipeline, from low-level RF communication module to a high-level Android GUI

**Awards**: First Prize (2021), Runner-up (2022), Second Prize (2023)

<div class="media-row">
  <img src="images/image2.gif" alt="ROBOCON Demo 1" loading="lazy">
  <img src="images/image1.gif" alt="ROBOCON Demo 2" loading="lazy">
  <img src="images/image3.gif" alt="ROBOCON Demo 3" loading="lazy">
</div>

# Academic Services
{: #service }

- Conference Reviewer
  - AAAI, ICME, ICASSP, PRCV
- Journal Reviewer
  - IEEE TNNLS

<script type="text/javascript" id="mapmyvisitors" src="//mapmyvisitors.com/map.js?d=2PAaw5Mcc-6zCfBfM92U4oYhcVmD7DXUzdbYIhKYI-0&cl=ffffff&w=a"></script>
