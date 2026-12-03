export type ArticleFormat = 'verge-feature' | 'techcrunch-news' | 'huggingface-research' | 'av-tutorial';

export interface ArticleBenchmarkRow {
  model: string;
  weights: string;
  kvCacheFootprint: string;
  throughput: string;
  gpqaDiamond: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeSnippet?: {
    language: string;
    filename: string;
    cellNumber?: number;
    code: string;
  };
  pullQuote?: {
    quote: string;
    attribution?: string;
  };
  callout?: {
    title: string;
    body: string;
  };
}

export interface HuggingFaceMetadata {
  modelId: string;
  license: string;
  parameters: string;
  contextLength: string;
  paperId: string;
  repoUrlLabel: string;
  bibtex: string;
}

export interface AnalyticsVidhyaMeta {
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string[];
  learningObjectives: string[];
  stack: string[];
}

export interface EditorialArticle {
  id: string;
  anchor: string;
  format: ArticleFormat;
  kicker: string;
  badge?: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  title: string;
  deck: string;
  author: string;
  authorInitials: string;
  authorRole: string;
  authorBio: string;
  publishedDate: string;
  updatedAt: string;
  readTime: string;
  category: 'ai' | 'machine-learning' | 'generative-ai' | 'ai-tools' | 'technology' | 'tutorials';
  topicFilter?: 'data-science' | 'machine-learning' | 'deep-learning' | 'genai' | 'mlops';
  tags?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageCredit?: string;
  featured?: boolean;
  leadParagraphs: string[];
  sections: ArticleSection[];
  benchmarkTable?: ArticleBenchmarkRow[];
  keyTakeaways: string[];
  hfMeta?: HuggingFaceMetadata;
  avMeta?: AnalyticsVidhyaMeta;
  relatedIds?: string[];
}

export interface LearningGuide {
  id: string;
  number: string;
  title: string;
  duration: string;
  level: string;
  summary: string;
  codePreview?: string;
}

export interface LearningTrack {
  id: string;
  anchor: string;
  kicker: string;
  icon: string;
  title: string;
  description: string;
  guideCountLabel: string;
  guides: LearningGuide[];
}

export interface AIToolEntry {
  id: string;
  name: string;
  categoryId: 'writing' | 'coding' | 'productivity';
  categoryLabel: string;
  pricing: string;
  latency: string;
  accuracyScore: string;
  localDeployment: string;
  bestFor: string;
  verdict: string;
}

export interface AIToolCategoryCard {
  id: 'writing' | 'coding' | 'productivity' | 'comparisons';
  anchor: string;
  kicker: string;
  icon: string;
  title: string;
  description: string;
  countLabel: string;
  ctaLabel: string;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBIKNqkCY9DAGdtweudH17jTrJEKVvMeLcMiDYPHePNXNasJdQpturIjvYbT4Jb8dGMKKYeu5uiQBVPr6bDPXvAWZ9D2vhDgoKfFPldGnzeR12dJTb6sASIm6N3TriJiVH6qwWO0Ug-osKjKJrOB2J-au7uojsKypd1e_BWazqKPh61XqrcggxsaV0M3SqLhJOXTEnY5cI4-cMaSlJevCmX_YtjFsPAveTRsJUrVcGCr6o_OY-71EsrFQ';

export const TUTORIAL_XGBOOST_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDs-neGslswo85Bh_XOy-i2COQCUqO9ORDajyRlT2VzlSzyRV6bispIOou4V0ChOWnZjHwObCAs6dGkJNw9xrincXUpXx9HWE73ph57g6dy_1lh3HZNGHb-CVZnVMp5ZKik7FzptggD-fTVL3AHh5IzLLKgGbYrsX6lH2DWzDbtBuAQrttonY4xTjs8DbOHmrDUdJ2VJSa3rirQs1nlXLOrVXfmGathEvqIv_DPeZe_pA-twWENNrwkjQ1A0uA0qbva36p35GbX';

export const TUTORIAL_RAG_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDFvmX0f0LvTjLSLVbwQ8AiTHXWztgs9u7kC59aKLo-wsaVzOehRWpTWT-aNLBzpgORrP7QAEKLa0TBJi94NsGyyltQ3MhuVxVEXeHa5LCKyDK3SRio3zNiwU2JZuItMK5pMv77kr6wSpZ8j-tUnq-hEcS95lipoOA4bg-kd4oQXvYfsMzfCCKLAvRTXpkJBB7xdxgJ9i5JmitOisCNMUduRDEBS_xXOXHUq0J_UdxaftsYKVWiwlJmZ9KU-AmlRyXy-YBN';

export const LEAD_STORY: EditorialArticle = {
  id: 'lead-story',
  anchor: '#lead-story',
  format: 'verge-feature',
  badge: 'BREAKING ANALYSIS',
  kicker: 'ARTIFICIAL INTELLIGENCE',
  accentColor: 'primary',
  title: 'Frontier reasoning models are hitting a memory wall—and open-source clusters are rewriting the playbook',
  deck: 'Inside the shift from brute-force pretraining to sparse test-time compute, disaggregated KV-caching, and verifiable open-weight reasoning pipelines.',
  author: 'Marcus Sterling',
  authorInitials: 'MS',
  authorRole: 'Chief AI Infrastructure Correspondent',
  authorBio:
    'Marcus Sterling covers AI silicon, distributed inference clusters, and open-weight reasoning systems from San Francisco. Previously he led infrastructure coverage for systems engineering journals.',
  publishedDate: 'Dec 2, 2026 · 7:40 AM PST',
  updatedAt: 'Updated 24 mins ago',
  readTime: '6 MIN READ',
  category: 'ai',
  imageUrl: HERO_IMAGE_URL,
  imageAlt: 'Next-generation AI compute cluster aisle with fiber-optic interconnects',
  imageCaption:
    'Disaggregated inference racks utilizing optical NVLink fabrics and tiered KV-cache storage pools.',
  imageCredit: 'NeuralScope Infrastructure Desk',
  leadParagraphs: [
    'For nearly four years, the dominant scaling recipe in artificial intelligence looked deceptively linear: pour more pretraining tokens into denser GPU pods and watch capability curves climb. In late 2026, that curve has hit a hard physical ceiling—not in raw FLOPs, but in high-bandwidth memory (HBM) capacity and interconnect latency during long-horizon reasoning.',
    'When frontier reasoning models generate 32,000-token verification traces before emitting a single user-facing answer, the bottleneck shifts dramatically from matrix multiplication to reading and writing key-value (KV) caches across multi-node clusters. In telemetry reviewed by NeuralScope across three major inference providers, memory bandwidth utilization routinely saturates at 91% while compute tensor cores sit idle nearly half the cycle.',
  ],
  sections: [
    {
      id: 'disaggregated-prefill',
      heading: 'Disaggregated Prefill and Decode Takes Center Stage',
      paragraphs: [
        'Instead of co-locating prompt ingestion (prefill) and token generation (decode) on identical GPU nodes, infrastructure teams are splitting workloads across asymmetric hardware tiers. High-FLOP accelerators chew through million-token repository contexts, then stream compressed KV states over RDMA to memory-dense decode pods.',
        'Open-source serving engines—led by vLLM v1.4 and SGLang—have standardized paged attention with FP8 KV-cache quantization, cutting per-session memory footprints by up to 58% with negligible degradation on mathematical verification benchmarks.',
      ],
      pullQuote: {
        quote:
          'Test-time compute is no longer limited by how fast a chip multiplies matrices; it is governed by how cheaply a cluster can park and recall reasoning state.',
        attribution: 'Dr. Aris Thorne, Principal Systems Architect at OpenCluster Labs',
      },
    },
    {
      id: 'open-weight-clusters',
      heading: 'Open-Weight Clusters Close the Verification Gap',
      paragraphs: [
        'At NeuralIPS 2026 benchmarks this week, open-weight mixture-of-experts (MoE) models activating just 18B parameters per forward pass matched proprietary frontier systems on code repair and formal proof synthesis—precisely because researchers paired them with tree-search verifiers and deterministic compiler feedback loops.',
        'Below is a lightweight disaggregated KV routing policy pattern now widely adopted in open inference gateways to isolate long-context reasoning traffic from low-latency chat requests.',
      ],
      codeSnippet: {
        language: 'python',
        filename: 'kv_router_policy.py',
        code: `from dataclasses import dataclass

@dataclass
class ClusterRoute:
    pool: str
    kv_precision: str
    max_reasoning_tokens: int

def select_inference_pool(prompt_tokens: int, requires_reasoning: bool) -> ClusterRoute:
    if requires_reasoning and prompt_tokens > 16_000:
        return ClusterRoute(
            pool="disaggregated-hbm-decode-tier",
            kv_precision="fp8_e4m3",
            max_reasoning_tokens=32_768,
        )
    return ClusterRoute(
        pool="low-latency-prefill-shared",
        kv_precision="bf16",
        max_reasoning_tokens=4_096,
    )`,
      },
      callout: {
        title: 'Why This Matters for AI Engineering Teams',
        body: 'Teams self-hosting open weights no longer need monolithic 8xH200 nodes for every workload. Splitting prefill and decode tiers lets mid-sized deployments serve 32k-token reasoning traces at under $0.35 per million output tokens.',
      },
    },
  ],
  benchmarkTable: [
    {
      model: 'OpenReason-MoE-120B (A18B)',
      weights: 'Apache 2.0',
      kvCacheFootprint: '4.2 GB @ 32k ctx',
      throughput: '118 tok/s',
      gpqaDiamond: '74.8%',
    },
    {
      model: 'DeepThink-R3-70B-FP8',
      weights: 'MIT',
      kvCacheFootprint: '6.9 GB @ 32k ctx',
      throughput: '84 tok/s',
      gpqaDiamond: '71.2%',
    },
    {
      model: 'Llama-4-Reasoning-405B',
      weights: 'Open Community',
      kvCacheFootprint: '19.4 GB @ 32k ctx',
      throughput: '46 tok/s',
      gpqaDiamond: '76.1%',
    },
    {
      model: 'Qwen-3.5-Coder-32B-Verify',
      weights: 'Apache 2.0',
      kvCacheFootprint: '3.1 GB @ 32k ctx',
      throughput: '142 tok/s',
      gpqaDiamond: '68.9%',
    },
  ],
  keyTakeaways: [
    'Long-horizon test-time reasoning saturates HBM bandwidth before tensor compute.',
    'Disaggregating prefill and decode pools reduces tail latency by 41% under burst traffic.',
    'FP8 KV-cache quantization paired with verifier tree-search makes 18B active-parameter MoE clusters competitive with monolithic frontier models.',
  ],
  relatedIds: ['stream-3', 'stream-1', 'tech-1'],
};

export const STREAM_ARTICLES: EditorialArticle[] = [
  {
    id: 'stream-1',
    anchor: '#stream-1',
    format: 'huggingface-research',
    kicker: 'GENERATIVE AI',
    accentColor: 'primary',
    title: 'Open weights leaderboard adds reasoning latency and VRAM benchmarks',
    deck: 'Compare tokens-per-second across 40+ quantized models on consumer GPUs.',
    author: 'Elena Vance',
    authorInitials: 'EV',
    authorRole: 'Benchmarks & Open Weights Editor',
    authorBio:
      'Elena Vance tracks open-source model evaluations, quantization tradeoffs, and reproducible inference benchmarks from Zurich.',
    publishedDate: 'Dec 2, 2026 · 7:15 AM PST',
    updatedAt: '38m ago',
    readTime: '4 MIN READ',
    category: 'generative-ai',
    hfMeta: {
      modelId: 'open-evals/reasoning-latency-suite-v2',
      license: 'Apache 2.0',
      parameters: '7B – 120B MoE',
      contextLength: '32,768 tokens',
      paperId: 'arXiv:2611.18402',
      repoUrlLabel: 'huggingface.co/spaces/open-evals/reasoning-leaderboard',
      bibtex: `@misc{vance2026reasoninglatency,
  title={Time-to-Verified-Answer: Benchmarking Quantized Reasoning Models},
  author={Elena Vance and NeuralScope Evaluation Group},
  year={2026},
  eprint={2611.18402},
  archivePrefix={arXiv}
}`,
    },
    leadParagraphs: [
      'Accuracy scores alone no longer tell developers whether a model is viable in production. Today, the Open Weights Leaderboard introduced standardized time-to-first-token (TTFT), reasoning trace duration, and peak VRAM telemetry across 40+ GGUF, AWQ, and EXL2 quantizations.',
      'Testing on single-GPU 24GB workstations shows that 4-bit dynamic quantization retains 98.4% of BF16 coding pass@1 while nearly doubling sustained decode speed.',
    ],
    sections: [
      {
        id: 'tva-metric',
        heading: 'Why Time-to-Verified-Answer Replaces Raw Tok/s',
        paragraphs: [
          'A model generating 95 tokens per second can still feel sluggish if it consumes 6,000 hidden chain-of-thought tokens to answer a simple SQL question. The updated Hugging Face Space surfaces "Time-to-Verified-Answer" alongside raw throughput and KV memory growth.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'run_eval_harness.py',
          code: `from datasets import load_dataset
from eval_suite import ReasoningLatencyBench

ds = load_dataset("open-evals/reasoning-latency-suite-v2", split="test")
bench = ReasoningLatencyBench(model="Qwen/Qwen-3.5-Coder-32B-AWQ", max_vram_gb=24)
report = bench.evaluate(ds, metrics=["pass_at_1", "ttft_ms", "verified_answer_sec"])
print(report.summary())`,
        },
      },
      {
        id: 'quantization-sweet-spot',
        heading: 'Quantization Sensitivity in Long Chain-of-Thought Traces',
        paragraphs: [
          'While 4-bit weight quantization (Q4_K_M and AWQ) holds steady up to 16k reasoning tokens, aggressive 2-bit and 3-bit schemes exhibit compounding arithmetic drift on multi-step symbolic proofs. Keep attention output projections in FP8 or BF16 when running deep reasoning loops.',
        ],
      },
    ],
    keyTakeaways: [
      '40+ open-weight checkpoints benchmarked on 24GB and 48GB consumer cards.',
      'Dynamic 4-bit quantizations preserve >98% coding benchmark accuracy.',
      'New "Time-to-Verified-Answer" metric penalizes runaway reasoning loops.',
    ],
    relatedIds: ['lead-story', 'stream-3'],
  },
  {
    id: 'stream-2',
    anchor: '#stream-2',
    format: 'techcrunch-news',
    kicker: 'TECHNOLOGY',
    accentColor: 'secondary',
    title: 'Why local-first inference is reshaping developer laptops in 2026',
    deck: 'Unified memory bandwidth now matters more than peak NPU teraflops.',
    author: 'Devon Park',
    authorInitials: 'DP',
    authorRole: 'Hardware & Silicon Reporter',
    authorBio:
      'Devon Park reports on AI semiconductors, workstation hardware, and edge inference architecture.',
    publishedDate: 'Dec 2, 2026 · 6:30 AM PST',
    updatedAt: '1h ago',
    readTime: '5 MIN READ',
    category: 'technology',
    leadParagraphs: [
      'Chipmakers spent two years marketing peak INT8 NPU TOPS on laptop silicon, yet most AI engineers running local coding copilots still ignore dedicated NPUs in favor of high-bandwidth unified GPU memory.',
      'With 14B and 32B Mixture-of-Experts weights fitting comfortably inside 64GB unified laptops, memory channels—specifically 400+ GB/s sustained bandwidth—have emerged as the single decisive hardware spec for offline developer workflows.',
    ],
    sections: [
      {
        id: 'offline-rag-workstations',
        heading: 'Offline RAG and Local Autocomplete Without Cloud Latency',
        paragraphs: [
          'Zero-egress engineering teams in finance, biotech, and defense are standardizing on local 16B–32B checkpoints paired with local SQLite-vec embeddings, eliminating per-seat API spend and network round-trips.',
        ],
        callout: {
          title: 'Workstation Spec Rule of Thumb',
          body: 'Divide unified memory bandwidth (GB/s) by active model weight footprint (GB) to estimate real-world token generation speed. A 400 GB/s bus serving a 10 GB active MoE checkpoint yields roughly 36–40 tokens/sec.',
        },
      },
    ],
    keyTakeaways: [
      'Unified memory bandwidth (>400 GB/s) dictates local LLM decode speed.',
      'MoE architectures allow 30B+ total-parameter models to run at 55+ tok/s on laptops.',
      'Enterprise compliance teams favor local-first copilots for zero-egress repos.',
    ],
    relatedIds: ['tech-3', 'tech-1'],
  },
  {
    id: 'stream-3',
    anchor: '#stream-3',
    format: 'huggingface-research',
    kicker: 'HUGGING FACE',
    accentColor: 'tertiary',
    title: 'Transformers v5 introduces zero-copy safetensors streaming',
    deck: 'Cold-start model loading drops by 62% on serverless inference endpoints.',
    author: 'Priya Nair',
    authorInitials: 'PN',
    authorRole: 'ML Systems Editor',
    authorBio:
      'Priya Nair writes deep dives on PyTorch internals, Hugging Face ecosystem releases, and distributed training systems.',
    publishedDate: 'Dec 2, 2026 · 4:50 AM PST',
    updatedAt: '3h ago',
    readTime: '4 MIN READ',
    category: 'machine-learning',
    hfMeta: {
      modelId: 'huggingface/transformers v5.0.0',
      license: 'Apache 2.0',
      parameters: 'All Safetensors Checkpoints',
      contextLength: 'Hardware Dependent',
      paperId: 'Blog: hf.co/blog/transformers-v5',
      repoUrlLabel: 'github.com/huggingface/transformers/releases/v5.0',
      bibtex: `@software{transformers_v5_2026,
  title={Transformers v5: Zero-Copy Safetensors Streaming},
  author={Hugging Face Core Team},
  year={2026},
  url={https://github.com/huggingface/transformers}
}`,
    },
    leadParagraphs: [
      'Cold starts have long plagued autoscaling GPU clusters. Transformers v5 overhauls weight initialization with direct NVMe-to-VRAM zero-copy safetensors streaming, bypassing redundant CPU RAM staging buffers.',
      'In benchmark deployments across Kubernetes GPU nodes, 70B-parameter sharded checkpoints reach ready-to-serve status in 4.8 seconds—down from 12.6 seconds in v4.x.',
    ],
    sections: [
      {
        id: 'direct-tensor-materialization',
        heading: 'Direct Tensor Materialization with GPUDirect Storage',
        paragraphs: [
          'By memory-mapping tensor shards directly onto target CUDA devices via GPUDirect Storage hooks, peak host RAM overhead drops by more than half during container scale-out. Users simply enable direct_storage_stream=True when calling from_pretrained.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'zero_copy_load.py',
          code: `from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "neuralscope/OpenReason-32B"
tokenizer = AutoTokenizer.from_pretrained(model_id)

model = AutoModelForCausalLM.from_pretrained(
    model_id,
    dtype="auto",
    device_map="auto",
    use_safetensors=True,
    direct_storage_stream=True,
)`,
        },
      },
      {
        id: 'serverless-impact',
        heading: 'What Changes for Serverless Inference Providers',
        paragraphs: [
          'Autoscalers can now keep fewer warm standby GPUs idle overnight, spinning up 32B and 70B workers on demand inside standard HTTP timeout budgets.',
        ],
      },
    ],
    keyTakeaways: [
      '62% faster cold-start initialization on serverless GPU pods.',
      'Eliminates duplicate CPU memory spike during multi-GPU sharding.',
      'Drop-in compatibility with existing Hugging Face safetensors repositories.',
    ],
    relatedIds: ['lead-story', 'stream-1'],
  },
  {
    id: 'stream-4',
    anchor: '#stream-4',
    format: 'techcrunch-news',
    kicker: 'AI TOOLS',
    accentColor: 'primary',
    title: 'We tested 6 autonomous coding agents on real production repos',
    deck: 'Here is where multi-file refactoring succeeds—and where human review wins.',
    author: 'Kenji Takahashi',
    authorInitials: 'KT',
    authorRole: 'Developer Tools Analyst',
    authorBio:
      'Kenji Takahashi evaluates AI coding agents, developer productivity platforms, and software engineering workflows.',
    publishedDate: 'Dec 2, 2026 · 2:45 AM PST',
    updatedAt: '5h ago',
    readTime: '7 MIN READ',
    category: 'ai-tools',
    leadParagraphs: [
      'Over three weeks, the NeuralScope engineering desk ran six leading terminal and IDE coding agents across 30 real-world tickets spanning TypeScript monorepos, Python ETL pipelines, and Rust microservices.',
      'The results reveal a sharp divide: agents excel at mechanical migrations, test synthesis, and schema propagation—achieving an 81% pass rate when given deterministic test harnesses—but still struggle when architectural ambiguity spans multiple undocumented services.',
    ],
    sections: [
      {
        id: 'test-first-loops',
        heading: 'Test-First Loops Separate Top Agents from Single-Shot Generators',
        paragraphs: [
          'Agents configured to run unit tests and type checkers after every edit resolved 2.4x more multi-file pull requests cleanly than single-shot patch generators.',
        ],
        pullQuote: {
          quote:
            'Give an autonomous agent a flaky test suite and it hallucinates workarounds; give it strict TypeScript and deterministic integration tests and it ships clean PRs.',
        },
      },
    ],
    keyTakeaways: [
      '81% success rate on well-tested multi-file refactoring tasks.',
      'Deterministic compiler and test feedback loops are the #1 reliability multiplier.',
      'Human architectural review remains essential for cross-service boundary changes.',
    ],
    relatedIds: ['lead-story', 'stream-2'],
  },
];

export const TECHCRUNCH_NEWS_RIVER: EditorialArticle[] = [
  {
    id: 'tech-1',
    anchor: '#tech-1',
    format: 'techcrunch-news',
    kicker: 'COMPUTE & SILICON',
    accentColor: 'primary',
    title: 'HBM4 packaging bottlenecks could define 2027 training cluster budgets',
    deck: 'Advanced CoWoS interposer capacity and base-die logic yields are becoming the primary constraint on next-gen AI accelerators.',
    author: 'Devon Park',
    authorInitials: 'DP',
    authorRole: 'Hardware & Silicon Reporter',
    authorBio:
      'Devon Park reports on AI semiconductors, workstation hardware, and edge inference architecture.',
    publishedDate: 'Dec 1, 2026 · 4:10 PM PST',
    updatedAt: 'Dec 1, 2026',
    readTime: '5 MIN READ',
    category: 'technology',
    leadParagraphs: [
      'While compute wafer starts have expanded steadily across 3nm and 2nm nodes, 16-high HBM4 memory stacking and hybrid-bonding packaging lines remain tightly rationed heading into 2027.',
      'Cloud hyperscalers locking in multi-year memory allocations are increasingly reserving top-bin HBM4 silicon for long-context inference fleets rather than speculative pretraining runs, according to supply-chain briefings reviewed this week.',
    ],
    sections: [
      {
        id: 'custom-base-dies',
        heading: 'Custom Logic Base Dies Raise Fabrication Stakes',
        paragraphs: [
          'Unlike HBM3E, HBM4 moves interface logic onto custom foundry base dies, tightening supply coordination between memory vendors and GPU designers. Any yield dip in the base die stalls final module assembly.',
        ],
        callout: {
          title: 'Market Context',
          body: 'Spot pricing for 192GB-class accelerator clusters has held steady for three quarters, while 288GB+ high-memory SKUs carry 18-week lead times into Q2 2027.',
        },
      },
    ],
    keyTakeaways: [
      'Packaging and HBM4 stack yields dictate accelerator delivery timelines.',
      'Cloud providers are prioritizing inference capacity over new mega-pretraining clusters.',
    ],
    relatedIds: ['lead-story', 'stream-2'],
  },
  {
    id: 'tech-2',
    anchor: '#tech-2',
    format: 'techcrunch-news',
    kicker: 'OPEN SOURCE',
    accentColor: 'secondary',
    title: 'European open-science consortium releases 4T-token multilingual corpus',
    deck: 'Curated across 28 European languages with full provenance logs, deduplication hashes, and permissive research licensing.',
    author: 'Elena Vance',
    authorInitials: 'EV',
    authorRole: 'Benchmarks & Open Weights Editor',
    authorBio:
      'Elena Vance tracks open-source model evaluations, quantization tradeoffs, and reproducible inference benchmarks from Zurich.',
    publishedDate: 'Nov 30, 2026 · 9:00 AM PST',
    updatedAt: 'Nov 30, 2026',
    readTime: '4 MIN READ',
    category: 'technology',
    leadParagraphs: [
      'Backed by supercomputing centers in Zurich, Munich, and Barcelona, the EuroOpenLLM consortium published a 4-trillion-token dataset engineered to eliminate English-centric capability gaps in open-weight models.',
      'Every shard ships with reproducible filtering manifests, PII scrubbing audits, and synthetic-contamination checksums so labs can verify benchmark integrity.',
    ],
    sections: [
      {
        id: 'auditable-provenance',
        heading: 'Auditable Data Provenance Under EU Rules',
        paragraphs: [
          'Full lineage tracking gives academic labs and European startups a compliant foundation for domain-specific foundation models under EU AI transparency mandates.',
        ],
      },
    ],
    keyTakeaways: [
      '4 trillion deduplicated tokens spanning 28 European languages.',
      'Includes full filtering recipes and contamination checksums.',
    ],
    relatedIds: ['stream-1', 'stream-3'],
  },
  {
    id: 'tech-3',
    anchor: '#tech-3',
    format: 'techcrunch-news',
    kicker: 'AI TOOLS',
    accentColor: 'tertiary',
    title: 'Browser-native WebGPU runtimes now run 7B parameter models offline',
    deck: 'Subgroup matrix operations in modern browsers unlock private document Q&A directly inside a browser tab.',
    author: 'Kenji Takahashi',
    authorInitials: 'KT',
    authorRole: 'Developer Tools Analyst',
    authorBio:
      'Kenji Takahashi evaluates AI coding agents, developer productivity platforms, and software engineering workflows.',
    publishedDate: 'Nov 29, 2026 · 11:20 AM PST',
    updatedAt: 'Nov 29, 2026',
    readTime: '5 MIN READ',
    category: 'technology',
    leadParagraphs: [
      'Thanks to widespread WebGPU fp16 subgroup extensions across desktop browsers, 4-bit quantized 7B models now sustain 34 tokens per second directly inside sandboxed browser workers—with zero server backend required.',
    ],
    sections: [
      {
        id: 'opfs-weight-caching',
        heading: 'Instant Reloads via Origin Private File System (OPFS)',
        paragraphs: [
          'Once a 3.8 GB sharded checkpoint is cached in OPFS, subsequent sessions initialize in under two seconds offline, turning static web apps into private document analysts.',
        ],
      },
    ],
    keyTakeaways: [
      'WebGPU fp16 subgroups double in-browser transformer decode speeds.',
      'OPFS caching enables instant offline reloads for privacy-first web apps.',
    ],
    relatedIds: ['stream-2', 'stream-4'],
  },
  {
    id: 'tech-4',
    anchor: '#tech-4',
    format: 'techcrunch-news',
    kicker: 'VENTURE & INFRASTRUCTURE',
    accentColor: 'primary',
    title: 'Why enterprise AI budgets are shifting from seat licenses to outcome-verified APIs',
    deck: 'CIO surveys show 64% of engineering orgs tying 2027 AI spend to measurable resolution rates rather than per-user subscriptions.',
    author: 'Marcus Sterling',
    authorInitials: 'MS',
    authorRole: 'Chief AI Infrastructure Correspondent',
    authorBio:
      'Marcus Sterling covers AI silicon, distributed inference clusters, and open-weight reasoning systems from San Francisco.',
    publishedDate: 'Nov 28, 2026 · 1:45 PM PST',
    updatedAt: 'Nov 28, 2026',
    readTime: '6 MIN READ',
    category: 'ai',
    leadParagraphs: [
      'After two years of broad copilot experimentation, enterprise software buyers are tightening procurement around verifiable engineering and support outcomes.',
      'Rather than paying flat $30-per-seat add-ons with uneven adoption, mid-market teams are routing structured workflows through observable evaluation pipelines that bill only on validated completions.',
    ],
    sections: [
      {
        id: 'eval-driven-procurement',
        heading: 'Evaluation Harnesses Become the New RFP',
        paragraphs: [
          'Procurement teams increasingly demand 200-sample golden evaluation runs on their own anonymized tickets before signing annual vendor contracts.',
        ],
      },
    ],
    keyTakeaways: [
      '64% of surveyed engineering orgs prioritize outcome-based evaluation over flat seat add-ons.',
      'Custom golden eval datasets are replacing vendor marketing benchmarks in enterprise RFPs.',
    ],
    relatedIds: ['stream-4', 'lead-story'],
  },
];

export const TUTORIAL_ARTICLES: EditorialArticle[] = [
  {
    id: 'tutorial-xgboost',
    anchor: '#tutorial-xgboost',
    format: 'av-tutorial',
    kicker: 'MACHINE LEARNING · INTERMEDIATE',
    accentColor: 'tertiary',
    title: 'End-to-end feature engineering & XGBoost tuning for tabular data',
    deck: 'Master target encoding, SHAP explainability, and Bayesian hyperparameter search with Optuna to win real-world tabular ML benchmarks.',
    author: 'Ananya Deshmukh',
    authorInitials: 'AD',
    authorRole: 'Principal Data Scientist',
    authorBio:
      'Ananya Deshmukh designs production credit-risk and demand forecasting systems and leads Analytics Vidhya-style tabular ML curriculum.',
    publishedDate: 'Dec 1, 2026',
    updatedAt: 'Dec 1, 2026',
    readTime: '15 MIN READ',
    category: 'tutorials',
    topicFilter: 'machine-learning',
    tags: 'python · xgboost · optuna',
    imageUrl: TUTORIAL_XGBOOST_IMAGE_URL,
    imageAlt: 'Isometric illustration of machine learning pipeline blocks and model optimization',
    imageCaption:
      'Leak-free cross-validation pipeline combining out-of-fold target encoding and Bayesian Optuna pruning.',
    imageCredit: 'NeuralScope Editorial Illustration',
    featured: true,
    avMeta: {
      difficulty: 'Intermediate',
      prerequisites: ['Python 3.11+', 'Basic scikit-learn Pipelines', 'Gradient Boosting Fundamentals'],
      learningObjectives: [
        'Prevent silent target leakage with fold-isolated TargetEncoder',
        'Run Bayesian hyperparameter search using Optuna TPE sampler',
        'Audit top drivers on held-out test folds with TreeSHAP',
      ],
      stack: ['xgboost >= 2.1', 'scikit-learn >= 1.5', 'optuna', 'shap'],
    },
    leadParagraphs: [
      'Despite the spotlight on generative transformers, gradient-boosted decision trees remain undefeated on structured enterprise tables—from fraud scoring to supply-chain churn. Yet most tabular pipelines lose more AUC to silent target leakage than they ever gain from fancy model tuning.',
      'In this code-first walkthrough, we construct a leak-free scikit-learn + XGBoost pipeline, pair it with Optuna median pruning, and inspect global feature attributions using TreeSHAP.',
    ],
    sections: [
      {
        id: 'step-1-target-encoding',
        heading: 'Step 1: Out-of-Fold Target Encoding Without Leakage',
        paragraphs: [
          'Never compute category target means on the full training matrix before cross-validation. Wrapping TargetEncoder inside a scikit-learn Pipeline ensures statistics are learned strictly on each fold’s training split.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'tabular_pipeline.py',
          cellNumber: 1,
          code: `import optuna
import xgboost as xgb
from sklearn.compose import ColumnTransformer
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import TargetEncoder

def objective(trial, X, y, cat_cols, num_cols):
    preprocessor = ColumnTransformer([
        ("cat", TargetEncoder(smooth="auto", cv=5), cat_cols),
        ("num", "passthrough", num_cols),
    ])

    model = xgb.XGBClassifier(
        n_estimators=trial.suggest_int("n_estimators", 300, 1200),
        max_depth=trial.suggest_int("max_depth", 3, 9),
        learning_rate=trial.suggest_float("learning_rate", 0.01, 0.2, log=True),
        subsample=trial.suggest_float("subsample", 0.6, 1.0),
        colsample_bytree=trial.suggest_float("colsample_bytree", 0.5, 1.0),
        tree_method="hist",
        eval_metric="auc",
    )

    pipe = Pipeline([("prep", preprocessor), ("clf", model)])
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    return cross_val_score(pipe, X, y, cv=cv, scoring="roc_auc").mean()`,
        },
      },
      {
        id: 'step-2-treeshap',
        heading: 'Step 2: Interpreting Feature Interactions with TreeSHAP',
        paragraphs: [
          'Once Optuna converges (typically within 40 trials using TPE sampling), run TreeExplainer on the held-out test fold to verify that top predictive drivers align with domain physics rather than spurious proxy IDs.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'shap_audit.py',
          cellNumber: 2,
          code: `import shap

fitted_prep = best_pipe.named_steps["prep"]
X_test_encoded = fitted_prep.transform(X_test)
explainer = shap.TreeExplainer(best_pipe.named_steps["clf"])
shap_values = explainer.shap_values(X_test_encoded)`,
        },
      },
    ],
    keyTakeaways: [
      'Isolate TargetEncoder inside sklearn Pipeline folds to eliminate validation leakage.',
      'Histogram-based tree_method="hist" accelerates 5-fold Optuna search by 6x.',
      'Always audit top SHAP drivers on held-out splits before shipping to production.',
    ],
    relatedIds: ['tutorial-forecasting', 'tutorial-mlops'],
  },
  {
    id: 'tutorial-rag',
    anchor: '#tutorial-rag',
    format: 'av-tutorial',
    kicker: 'GENAI & LLMS · ADVANCED',
    accentColor: 'tertiary',
    title: 'Building hybrid RAG & agentic workflows with LangGraph and Qdrant',
    deck: 'Combine dense + BM25 sparse retrieval, cross-encoder reranking, and stateful tool-calling agents for accurate enterprise Q&A.',
    author: 'Rohan Kulkarni',
    authorInitials: 'RK',
    authorRole: 'Staff AI Systems Engineer',
    authorBio:
      'Rohan Kulkarni architects enterprise retrieval pipelines and production agent workflows.',
    publishedDate: 'Nov 30, 2026',
    updatedAt: 'Nov 30, 2026',
    readTime: '12 MIN READ',
    category: 'tutorials',
    topicFilter: 'genai',
    tags: 'langgraph · qdrant · rag',
    imageUrl: TUTORIAL_RAG_IMAGE_URL,
    imageAlt: 'Geometric illustration of multi-agent RAG workflows and vector retrieval',
    imageCaption:
      'Stateful LangGraph retrieval loop with hybrid Qdrant prefetch and deterministic citation grading.',
    imageCredit: 'NeuralScope Editorial Illustration',
    featured: true,
    avMeta: {
      difficulty: 'Advanced',
      prerequisites: ['Vector Embeddings Basics', 'Async Python', 'Docker (Qdrant local instance)'],
      learningObjectives: [
        'Fuse dense semantic vectors with BM25 sparse retrieval using RRF',
        'Apply cross-encoder reranking to cut context noise by 60%',
        'Bound agentic query-rewrite retries inside LangGraph state machines',
      ],
      stack: ['langgraph', 'qdrant-client', 'FlagEmbedding', 'pydantic'],
    },
    leadParagraphs: [
      'Naive vector-only RAG breaks the moment a user searches for an exact error code, SKU, or API flag. Dense embeddings capture semantic intent, while sparse SPLADE or BM25 vectors catch exact lexical tokens.',
      'Here we build a stateful LangGraph retrieval workflow backed by Qdrant’s native hybrid prefetch API, a BGE cross-encoder reranker, and a self-correcting query rewriter when retrieved evidence falls below threshold.',
    ],
    sections: [
      {
        id: 'step-1-hybrid-prefetch',
        heading: 'Step 1: Hybrid Prefetch & Reciprocal Rank Fusion in Qdrant',
        paragraphs: [
          'Qdrant executes dense and sparse queries concurrently inside a single gRPC call and merges candidate ranks via Reciprocal Rank Fusion (RRF) before returning top-20 candidates to the reranker.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'hybrid_rag_graph.py',
          cellNumber: 1,
          code: `from qdrant_client import QdrantClient, models

client = QdrantClient(url="http://localhost:6333")

results = client.query_points(
    collection_name="engineering_docs",
    prefetch=[
        models.Prefetch(query=dense_vec, using="dense", limit=25),
        models.Prefetch(query=sparse_vec, using="bm25", limit=25),
    ],
    query=models.FusionQuery(fusion=models.Fusion.RRF),
    limit=10,
)`,
        },
      },
      {
        id: 'step-2-bounded-self-correction',
        heading: 'Step 2: Adding Bounded Self-Correction in LangGraph',
        paragraphs: [
          'If the relevance grader scores fewer than two chunks above 0.72, LangGraph branches once to rewrite the query into sub-questions—capped at two retries to guarantee predictable P95 latency.',
        ],
      },
    ],
    keyTakeaways: [
      'Hybrid dense + sparse retrieval raises exact-identifier recall by 29%.',
      'Cross-encoder reranking cuts context tokens passed to the LLM by 60%.',
      'Cap agentic query-rewrite loops at 2 hops to control latency and spend.',
    ],
    relatedIds: ['tutorial-xgboost', 'stream-1'],
  },
  {
    id: 'tutorial-polars',
    anchor: '#tutorial-polars',
    format: 'av-tutorial',
    kicker: 'DATA SCIENCE · BEGINNER',
    accentColor: 'tertiary',
    title: 'Exploratory data analysis at scale with Polars & DuckDB',
    deck: 'Process 100M-row Parquet datasets locally in seconds using lazy evaluation and SQL-in-Python workflows.',
    author: 'Sofia Lindqvist',
    authorInitials: 'SL',
    authorRole: 'Data Engineering Lead',
    authorBio:
      'Sofia Lindqvist specializes in high-throughput analytical engines, Apache Arrow pipelines, and lakehouse architectures.',
    publishedDate: 'Nov 28, 2026',
    updatedAt: 'Nov 28, 2026',
    readTime: '10 MIN READ',
    category: 'tutorials',
    topicFilter: 'data-science',
    tags: 'polars · duckdb · sql',
    featured: false,
    avMeta: {
      difficulty: 'Beginner',
      prerequisites: ['Basic Pandas or SQL', 'Parquet file familiarity'],
      learningObjectives: [
        'Use Polars lazy frames for predicate and projection pushdown',
        'Query Polars frames directly inside DuckDB with zero-copy Arrow sharing',
      ],
      stack: ['polars', 'duckdb', 'pyarrow'],
    },
    leadParagraphs: [
      'You no longer need a multi-node Spark cluster just to profile a 40 GB Parquet event log. Combining Polars’ Rust-backed lazy execution engine with DuckDB’s zero-copy Arrow integration lets laptops crunch 100M+ rows in seconds.',
    ],
    sections: [
      {
        id: 'step-1-arrow-handoff',
        heading: 'Step 1: Zero-Copy Arrow Handoff Between Polars and DuckDB',
        paragraphs: [
          'Predicate and projection pushdown ensure only required Parquet row-groups and columns ever touch memory.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'eda_polars_duckdb.py',
          cellNumber: 1,
          code: `import duckdb
import polars as pl

lazy_events = (
    pl.scan_parquet("s3://telemetry-archive/2026/*.parquet")
    .filter(pl.col("status_code") >= 400)
    .select(["service", "region", "latency_ms", "event_ts"])
)

summary = duckdb.sql("""
    SELECT service,
           COUNT(*) AS error_count,
           QUANTILE_CONT(latency_ms, 0.95) AS p95_ms
    FROM lazy_events
    GROUP BY service
    ORDER BY error_count DESC
""").pl()`,
        },
      },
    ],
    keyTakeaways: [
      'Lazy scan_parquet pushes filters directly to Parquet row-group metadata.',
      'Zero-copy Arrow interchange eliminates serialization tax between Polars and DuckDB.',
    ],
    relatedIds: ['tutorial-forecasting', 'tutorial-xgboost'],
  },
  {
    id: 'tutorial-forecasting',
    anchor: '#tutorial-forecasting',
    format: 'av-tutorial',
    kicker: 'TIME SERIES · INTERMEDIATE',
    accentColor: 'tertiary',
    title: 'Demand forecasting with Prophet, LightGBM, and conformal intervals',
    deck: 'Handle seasonality, holiday spikes, and calibrated uncertainty bounds in retail forecasting pipelines.',
    author: 'Mateo Alvarez',
    authorInitials: 'MA',
    authorRole: 'Applied Forecasting Researcher',
    authorBio:
      'Mateo Alvarez builds hierarchical supply-chain and retail demand models across Latin America and Europe.',
    publishedDate: 'Nov 26, 2026',
    updatedAt: 'Nov 26, 2026',
    readTime: '14 MIN READ',
    category: 'tutorials',
    topicFilter: 'data-science',
    tags: 'lightgbm · prophet',
    featured: false,
    avMeta: {
      difficulty: 'Intermediate',
      prerequisites: ['Time-series cross-validation', 'LightGBM basics'],
      learningObjectives: [
        'Combine global LightGBM lag features across SKUs',
        'Calibrate distribution-free 90% conformal prediction bounds',
      ],
      stack: ['lightgbm', 'numpy', 'prophet'],
    },
    leadParagraphs: [
      'Point forecasts tell inventory planners nothing about stockout risk. Pairing global LightGBM lag features with split conformal prediction gives supply-chain teams distribution-free 90% prediction intervals.',
    ],
    sections: [
      {
        id: 'step-1-conformal',
        heading: 'Step 1: Calibrating Conformal Intervals on Rolling Origins',
        paragraphs: [
          'Compute absolute residuals across the most recent 8-week calibration window and add the empirical 90th quantile directly to LightGBM point predictions.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'conformal_forecast.py',
          cellNumber: 1,
          code: `import numpy as np

calib_residuals = np.abs(y_calib - lgbm_model.predict(X_calib))
q_90 = np.quantile(calib_residuals, 0.90)

y_pred = lgbm_model.predict(X_future)
lower_bound, upper_bound = y_pred - q_90, y_pred + q_90`,
        },
      },
    ],
    keyTakeaways: [
      'Global LightGBM models capture cross-SKU promotions better than per-series models.',
      'Conformal calibration delivers reliable 90% coverage without Gaussian assumptions.',
    ],
    relatedIds: ['tutorial-polars', 'tutorial-xgboost'],
  },
  {
    id: 'tutorial-mlops',
    anchor: '#tutorial-mlops',
    format: 'av-tutorial',
    kicker: 'MLOPS & EVALS · INTERMEDIATE',
    accentColor: 'tertiary',
    title: 'Detecting data drift & model decay in production with Evidently',
    deck: 'Set up automated feature-distribution monitors, PSI alerts, and scheduled retraining triggers.',
    author: 'Hannah Cho',
    authorInitials: 'HC',
    authorRole: 'MLOps Architect',
    authorBio:
      'Hannah Cho leads ML observability, feature stores, and automated retraining systems for production models.',
    publishedDate: 'Nov 24, 2026',
    updatedAt: 'Nov 24, 2026',
    readTime: '11 MIN READ',
    category: 'tutorials',
    topicFilter: 'mlops',
    tags: 'mlflow · evidently',
    featured: false,
    avMeta: {
      difficulty: 'Intermediate',
      prerequisites: ['MLflow tracking basics', 'Batch inference logs'],
      learningObjectives: [
        'Compute Population Stability Index (PSI) across production windows',
        'Trigger automated retraining only when top-SHAP features drift',
      ],
      stack: ['evidently', 'mlflow', 'pandas'],
    },
    leadParagraphs: [
      'Models rarely crash with a 500 error; they rot silently as upstream feature distributions shift. Instrumenting Population Stability Index (PSI) and Wasserstein distance checks catches silent decay weeks before quarterly KPI reviews.',
    ],
    sections: [
      {
        id: 'step-1-drift-gates',
        heading: 'Step 1: Automated Drift Gates in CI/CD',
        paragraphs: [
          'Run Evidently drift presets against rolling 24-hour inference logs and trigger an MLflow retraining DAG only when high-SHAP-importance features exceed threshold.',
        ],
        codeSnippet: {
          language: 'python',
          filename: 'drift_monitor.py',
          cellNumber: 1,
          code: `from evidently.report import Report
from evidently.metric_preset import DataDriftPreset

report = Report(metrics=[DataDriftPreset(stattest="psi", stattest_threshold=0.2)])
report.run(reference_data=train_ref_df, current_data=prod_window_df)
drift_summary = report.as_dict()["metrics"][0]["result"]`,
        },
      },
    ],
    keyTakeaways: [
      'Weight drift alerts by feature SHAP importance to cut false-positive pages.',
      'PSI > 0.20 on top-3 drivers is a practical automated retraining trigger.',
    ],
    relatedIds: ['tutorial-xgboost', 'tutorial-rag'],
  },
];

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'llm-guide',
    anchor: '#llm-guide',
    kicker: 'FOUNDATIONS',
    icon: 'neurology',
    title: 'Large Language Models',
    description:
      'Transformer architectures, tokenization, context windows, and choosing between frontier and open-weight models.',
    guideCountLabel: '12 GUIDES',
    guides: [
      {
        id: 'llm-1',
        number: '01',
        title: 'Self-Attention, RoPE, and Grouped-Query Attention (GQA)',
        duration: '14 min',
        level: 'Foundations',
        summary: 'Visualizing QKV projections, rotary positional embeddings, and how GQA trims KV-cache memory.',
        codePreview: `attn_scores = (q @ k_repeated.transpose(-2, -1)) / math.sqrt(head_dim)
probs = torch.softmax(attn_scores + causal_mask, dim=-1)`,
      },
      {
        id: 'llm-2',
        number: '02',
        title: 'Byte-Pair Encoding & Multilingual Tokenization Tradeoffs',
        duration: '11 min',
        level: 'Foundations',
        summary: 'How vocabulary size (32k vs 128k) impacts fertility rates, embedding memory, and code generation.',
      },
      {
        id: 'llm-3',
        number: '03',
        title: 'Mixture-of-Experts (MoE) Routing & Load Balancing',
        duration: '16 min',
        level: 'Intermediate',
        summary: 'Top-k token routing, auxiliary-loss-free balancing, and active vs total parameter economics.',
      },
      {
        id: 'llm-4',
        number: '04',
        title: 'Long-Context Scaling: Ring Attention & KV Offloading',
        duration: '18 min',
        level: 'Advanced',
        summary: 'Serving 128k–1M token windows reliably without out-of-memory failures.',
      },
      {
        id: 'llm-5',
        number: '05',
        title: 'Evaluating Frontier vs Open-Weight Checkpoints',
        duration: '12 min',
        level: 'Practical',
        summary: 'Designing domain-specific eval harnesses beyond public MMLU and HumanEval leaderboards.',
      },
    ],
  },
  {
    id: 'prompt-guide',
    anchor: '#prompt-guide',
    kicker: 'TECHNIQUES',
    icon: 'edit_note',
    title: 'Prompt Engineering',
    description:
      'Chain-of-thought reasoning, few-shot templates, system instructions, and structured JSON output patterns.',
    guideCountLabel: '9 GUIDES',
    guides: [
      {
        id: 'prompt-1',
        number: '01',
        title: 'Deterministic JSON Schema & Constrained Decoding',
        duration: '10 min',
        level: 'Practical',
        summary: 'Enforcing strict grammar-constrained outputs for zero-parse-error production pipelines.',
        codePreview: `response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=article_text,
    config={"response_mime_type": "application/json", "response_schema": SummarySchema},
)`,
      },
      {
        id: 'prompt-2',
        number: '02',
        title: 'Few-Shot Exemplar Selection & Contrastive Examples',
        duration: '12 min',
        level: 'Intermediate',
        summary: 'Selecting edge-case demonstrations that anchor classification boundaries.',
      },
      {
        id: 'prompt-3',
        number: '03',
        title: 'System Prompt Versioning & Regression Testing',
        duration: '13 min',
        level: 'Engineering',
        summary: 'Treating prompt templates like code with golden datasets and CI diff checks.',
      },
      {
        id: 'prompt-4',
        number: '04',
        title: 'Decomposing Multi-Step Reasoning Without Token Bloat',
        duration: '11 min',
        level: 'Advanced',
        summary: 'Balancing verification accuracy against output token latency budgets.',
      },
    ],
  },
  {
    id: 'rag-guide',
    anchor: '#rag-guide',
    kicker: 'KNOWLEDGE',
    icon: 'database',
    title: 'RAG',
    description:
      'Document chunking, vector embeddings, hybrid retrieval, and reranking for grounded, citation-backed answers.',
    guideCountLabel: '10 GUIDES',
    guides: [
      {
        id: 'rag-1',
        number: '01',
        title: 'Semantic & Layout-Aware Document Chunking',
        duration: '14 min',
        level: 'Foundations',
        summary: 'Preserving tables, headings, and code blocks instead of naive fixed-character slicing.',
      },
      {
        id: 'rag-2',
        number: '02',
        title: 'Hybrid Search: Dense Embeddings + BM25 Lexical Fusion',
        duration: '15 min',
        level: 'Intermediate',
        summary: 'Combining Reciprocal Rank Fusion (RRF) so exact part numbers and SKUs are never missed.',
        codePreview: `fused_score = 1.0 / (60 + dense_rank) + 1.0 / (60 + bm25_rank)`,
      },
      {
        id: 'rag-3',
        number: '03',
        title: 'Cross-Encoder Reranking & Contextual Compression',
        duration: '12 min',
        level: 'Intermediate',
        summary: 'Trimming 50 candidate chunks down to the top 6 high-precision passages before synthesis.',
      },
      {
        id: 'rag-4',
        number: '04',
        title: 'Measuring Faithfulness, Context Recall & Citation Accuracy',
        duration: '16 min',
        level: 'Evaluation',
        summary: 'Automated RAGAS-style evaluation loops to catch hallucinations before deployment.',
      },
    ],
  },
  {
    id: 'automation-guide',
    anchor: '#automation-guide',
    kicker: 'WORKFLOWS',
    icon: 'account_tree',
    title: 'AI Automation',
    description:
      'Multi-step agentic pipelines, API tool calling, webhook orchestration, and human-in-the-loop approvals.',
    guideCountLabel: '8 GUIDES',
    guides: [
      {
        id: 'auto-1',
        number: '01',
        title: 'Stateful Agent Graphs & Bounded Retry Loops',
        duration: '15 min',
        level: 'Architecture',
        summary: 'Preventing infinite tool-call cycles with explicit state machines and step budgets.',
      },
      {
        id: 'auto-2',
        number: '02',
        title: 'Designing Idempotent Tool Calling Contracts',
        duration: '12 min',
        level: 'Engineering',
        summary: 'Safe database and webhook mutations with typed schemas and dry-run modes.',
        codePreview: `def execute_tool_with_guard(tool_name: str, args: dict, approval_token: str | None):
    if tool_name in HIGH_RISK_TOOLS and not verify_approval(approval_token):
        return {"status": "awaiting_human_review", "tool": tool_name}
    return TOOL_REGISTRY[tool_name](**args)`,
      },
      {
        id: 'auto-3',
        number: '03',
        title: 'Human-in-the-Loop Checkpoints & Audit Trails',
        duration: '13 min',
        level: 'Production',
        summary: 'Pausing workflow execution for Slack/web approval before external side effects.',
      },
      {
        id: 'auto-4',
        number: '04',
        title: 'Cost & Latency Telemetry Across Multi-Agent Pipelines',
        duration: '11 min',
        level: 'Observability',
        summary: 'Tracing span-level token spend and routing routine steps to fast small models.',
      },
    ],
  },
];

export const AI_TOOL_CATEGORIES: AIToolCategoryCard[] = [
  {
    id: 'writing',
    anchor: '#writing-tools',
    kicker: 'CONTENT',
    icon: 'article',
    title: 'AI Writing Tools',
    description:
      'Editorial drafting, tone calibration, research synthesis, and fact-checked long-form writing assistants.',
    countLabel: '14 TOOLS',
    ctaLabel: 'Explore Tools',
  },
  {
    id: 'coding',
    anchor: '#coding-tools',
    kicker: 'ENGINEERING',
    icon: 'code',
    title: 'AI Coding Tools',
    description:
      'IDE copilots, terminal coding agents, automated PR reviewers, and multi-file refactoring benchmarks.',
    countLabel: '18 TOOLS',
    ctaLabel: 'Explore Tools',
  },
  {
    id: 'productivity',
    anchor: '#productivity-tools',
    kicker: 'WORKFLOW',
    icon: 'bolt',
    title: 'AI Productivity Tools',
    description:
      'Meeting note-takers, inbox triage, slide builders, and workspace search copilots tested in daily work.',
    countLabel: '16 TOOLS',
    ctaLabel: 'Explore Tools',
  },
  {
    id: 'comparisons',
    anchor: '#tool-comparisons',
    kicker: 'HEAD-TO-HEAD',
    icon: 'compare_arrows',
    title: 'AI Tool Comparisons',
    description:
      'Side-by-side accuracy, latency, pricing, and data-privacy breakdowns across top AI platforms.',
    countLabel: '22 REVIEWS',
    ctaLabel: 'Compare Now',
  },
];

export const AI_TOOLS_DIRECTORY: AIToolEntry[] = [
  {
    id: 'tool-claude-code',
    name: 'Claude Code CLI',
    categoryId: 'coding',
    categoryLabel: 'AI Coding Tools',
    pricing: 'Usage / $20+ mo',
    latency: '1.4s TTFT',
    accuracyScore: '84% SWE-Bench',
    localDeployment: 'Cloud (Zero-Retention Opt)',
    bestFor: 'Multi-file terminal refactoring & test-driven debugging',
    verdict: 'Top pick for autonomous repo edits when paired with strict test suites.',
  },
  {
    id: 'tool-cursor',
    name: 'Cursor Composer',
    categoryId: 'coding',
    categoryLabel: 'AI Coding Tools',
    pricing: '$20 / mo Pro',
    latency: '0.6s Tab / 1.1s Agent',
    accuracyScore: '81% Repo Eval',
    localDeployment: 'Hybrid Privacy Mode',
    bestFor: 'Interactive IDE diff review and next-edit prediction',
    verdict: 'Fastest inline developer loop with clear multi-file diff inspection.',
  },
  {
    id: 'tool-aider-local',
    name: 'Aider + Qwen-Coder',
    categoryId: 'coding',
    categoryLabel: 'AI Coding Tools',
    pricing: 'Open Source ($0)',
    latency: '0.4s Local GPU',
    accuracyScore: '74% Repo Eval',
    localDeployment: '100% Local / Air-Gapped',
    bestFor: 'Zero-egress engineering teams & git-native patch workflows',
    verdict: 'Best open-source stack for strict IP isolation on local workstations.',
  },
  {
    id: 'tool-notebooklm',
    name: 'NotebookLM Research',
    categoryId: 'writing',
    categoryLabel: 'AI Writing Tools',
    pricing: 'Free / Workspace',
    latency: '1.8s Grounded',
    accuracyScore: '96% Citation Fidelity',
    localDeployment: 'Enterprise Workspace',
    bestFor: 'Source-grounded technical briefs & multi-PDF literature synthesis',
    verdict: 'Unmatched citation anchoring when working strictly from primary papers.',
  },
  {
    id: 'tool-lex-editor',
    name: 'Lex Editorial Studio',
    categoryId: 'writing',
    categoryLabel: 'AI Writing Tools',
    pricing: '$18 / mo',
    latency: '0.8s Inline',
    accuracyScore: '91% Style Match',
    localDeployment: 'Cloud',
    bestFor: 'Long-form essays, structural critiques & tone consistency checks',
    verdict: 'Designed for human editors who want surgical critique rather than auto-slop.',
  },
  {
    id: 'tool-perplexity-pro',
    name: 'Perplexity Deep Research',
    categoryId: 'writing',
    categoryLabel: 'AI Writing Tools',
    pricing: '$20 / mo',
    latency: '2.2s Search',
    accuracyScore: '89% Fact Check',
    localDeployment: 'Cloud',
    bestFor: 'Rapid competitive teardowns with live web verification',
    verdict: 'Strong first-pass research desk; always verify primary technical docs.',
  },
  {
    id: 'tool-granola',
    name: 'Granola Meeting Briefs',
    categoryId: 'productivity',
    categoryLabel: 'AI Productivity Tools',
    pricing: '$18 / mo',
    latency: 'Real-time Audio',
    accuracyScore: '93% Action Recall',
    localDeployment: 'Local Audio Capture',
    bestFor: 'Bot-free engineering standups & product decision logs',
    verdict: 'Blends human bullet notes with transcript detail without awkward call bots.',
  },
  {
    id: 'tool-glean',
    name: 'Glean Enterprise Search',
    categoryId: 'productivity',
    categoryLabel: 'AI Productivity Tools',
    pricing: 'Enterprise Custom',
    latency: '0.9s Index',
    accuracyScore: '92% Permissioned RAG',
    localDeployment: 'VPC / Single-Tenant',
    bestFor: 'Cross-Slack, Jira, GitHub, and Drive knowledge discovery',
    verdict: 'Gold standard for permission-aware workplace retrieval at scale.',
  },
];

export const ALL_ARTICLES: EditorialArticle[] = [
  LEAD_STORY,
  ...STREAM_ARTICLES,
  ...TUTORIAL_ARTICLES,
  ...TECHCRUNCH_NEWS_RIVER,
];
