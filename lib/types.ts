export const MODEL_PROVIDER = {
  OpenAI: "OpenAI",
  Anthropic: "Anthropic",
  Groq: "Groq",
};

export interface ModelProvider {
  id: string;
  name: string;
  provider: (typeof MODEL_PROVIDER)[keyof typeof MODEL_PROVIDER];
  model: string;
  pricePerToken?: number; // USD per 1M tokens
}

export interface ComparisonRequest {
  prompt: string;
  models: string[];
  structuredOutput?: boolean;
  jsonSchema?: string;
}

export interface ModelResponse {
  modelId: string;
  response: string;
  latency: number; // milliseconds
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  cost: number; // USD
  scores: ResponseScores;
  error?: string;
}

export interface ResponseScores {
  lengthSimplicity: number; // tokens ÷ sentences
  readability: number; // Flesch reading ease score
  jsonValidity: boolean | null; // for structured prompts
  validationErrors?: string[]; // JSON schema validation errors
}

export interface ComparisonResult {
  request: ComparisonRequest;
  responses: ModelResponse[];
  timestamp: string;
}

export interface PricingTable {
  [modelId: string]: number; // USD per 1M tokens
}

// Default pricing table
export const DEFAULT_PRICING: PricingTable = {
  "openai:gpt-4.1-mini": 0.4,
  "openai:gpt-4o": 2.5,
  "openai:gpt-4o-mini": 0.15,
  "openai:gpt-5": 1.25,
  "openai:gpt-5-mini": 0.25,
  "openai:gpt-5-nano": 0.05,
  "anthropic:claude-haiku-3.5": 0.8,
  "anthropic:claude-sonnet-4": 3.0,
  "anthropic:claude-opus-4": 15.0,
  "groq:allam-2-7b": 0.06,
  "groq:groq/compound": 0.53,
  "groq:groq/compound-mini": 0.45,
  "groq:llama-3.1-8b-instant": 0.065,
  "groq:llama-3.3-70b-versatile": 0.69,
  "groq:meta-llama/llama-4-maverick-17b-128e-instruct": 0.40,
  "groq:meta-llama/llama-4-scout-17b-16e-instruct": 0.225,
  "groq:moonshotai/kimi-k2-instruct": 2.0,
  "groq:openai/gpt-oss-120b": 0.375,
  "groq:openai/gpt-oss-20b": 0.1875,
  "groq:qwen/qwen3-32b": 0.44,
};

// Available models configuration
export const AVAILABLE_MODELS: ModelProvider[] = [
  {
    id: "openai:gpt-4.1-mini",
    name: "GPT-4.1 Mini",
    provider: MODEL_PROVIDER.OpenAI,
    model: "gpt-4.1-mini",
    pricePerToken: DEFAULT_PRICING["openai:gpt-4.1-mini"],
  },
  {
    id: "openai:gpt-4o",
    name: "GPT-4o",
    provider: MODEL_PROVIDER.OpenAI,
    model: "gpt-4o",
    pricePerToken: DEFAULT_PRICING["openai:gpt-4o"],
  },
  {
    id: "openai:gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: MODEL_PROVIDER.OpenAI,
    model: "gpt-4o-mini",
    pricePerToken: DEFAULT_PRICING["openai:gpt-4o-mini"],
  },
  {
    id: "openai:gpt-5",
    name: "GPT-5",
    provider: MODEL_PROVIDER.OpenAI,
    model: "gpt-5",
    pricePerToken: DEFAULT_PRICING["openai:gpt-5"],
  },
  {
    id: "openai:gpt-5-mini",
    name: "GPT-5 Mini",
    provider: MODEL_PROVIDER.OpenAI,
    model: "gpt-5-mini",
    pricePerToken: DEFAULT_PRICING["openai:gpt-5-mini"],
  },
  {
    id: "openai:gpt-5-nano",
    name: "GPT-5 Nano",
    provider: MODEL_PROVIDER.OpenAI,
    model: "gpt-5-nano",
    pricePerToken: DEFAULT_PRICING["openai:gpt-5-nano"],
  },
  {
    id: "anthropic:claude-haiku-3.5",
    name: "Claude Haiku 3.5",
    provider: MODEL_PROVIDER.Anthropic,
    model: "claude-haiku-3.5",
    pricePerToken: DEFAULT_PRICING["anthropic:claude-haiku-3.5"],
  },
  {
    id: "anthropic:claude-sonnet-4",
    name: "Claude Sonnet 4",
    provider: MODEL_PROVIDER.Anthropic,
    model: "claude-sonnet-4",
    pricePerToken: DEFAULT_PRICING["anthropic:claude-sonnet-4"],
  },
  {
    id: "anthropic:claude-opus-4",
    name: "Claude Opus 4",
    provider: MODEL_PROVIDER.Anthropic,
    model: "claude-opus-4",
    pricePerToken: DEFAULT_PRICING["anthropic:claude-opus-4"],
  },
  {
    id: "groq:allam-2-7b",
    name: "ALLaM 2 7B",
    provider: MODEL_PROVIDER.Groq,
    model: "allam-2-7b",
    pricePerToken: DEFAULT_PRICING["groq:allam-2-7b"],
  },
  {
    id: "groq:groq/compound",
    name: "Compound",
    provider: MODEL_PROVIDER.Groq,
    model: "groq/compound",
    pricePerToken: DEFAULT_PRICING["groq:groq/compound"],
  },
  {
    id: "groq:groq/compound-mini",
    name: "Compound Mini",
    provider: MODEL_PROVIDER.Groq,
    model: "groq/compound-mini",
    pricePerToken: DEFAULT_PRICING["groq:groq/compound-mini"],
  },
  {
    id: "groq:llama-3.1-8b-instant",
    name: "Llama 3.1 8B Instant",
    provider: MODEL_PROVIDER.Groq,
    model: "llama-3.1-8b-instant",
    pricePerToken: DEFAULT_PRICING["groq:llama-3.1-8b-instant"],
  },
  {
    id: "groq:llama-3.3-70b-versatile",
    name: "Llama 3.3 70B Versatile",
    provider: MODEL_PROVIDER.Groq,
    model: "llama-3.3-70b-versatile",
    pricePerToken: DEFAULT_PRICING["groq:llama-3.3-70b-versatile"],
  },
  {
    id: "groq:meta-llama/llama-4-maverick-17b-128e-instruct",
    name: "Llama 4 Maverick 17B 128E",
    provider: MODEL_PROVIDER.Groq,
    model: "meta-llama/llama-4-maverick-17b-128e-instruct",
    pricePerToken: DEFAULT_PRICING["groq:meta-llama/llama-4-maverick-17b-128e-instruct"],
  },
  {
    id: "groq:meta-llama/llama-4-scout-17b-16e-instruct",
    name: "Llama 4 Scout 17B 16E",
    provider: MODEL_PROVIDER.Groq,
    model: "meta-llama/llama-4-scout-17b-16e-instruct",
    pricePerToken: DEFAULT_PRICING["groq:meta-llama/llama-4-scout-17b-16e-instruct"],
  },
  {
    id: "groq:moonshotai/kimi-k2-instruct",
    name: "Kimi K2 Instruct",
    provider: MODEL_PROVIDER.Groq,
    model: "moonshotai/kimi-k2-instruct",
    pricePerToken: DEFAULT_PRICING["groq:moonshotai/kimi-k2-instruct"],
  },
  {
    id: "groq:openai/gpt-oss-120b",
    name: "GPT OSS 120B",
    provider: MODEL_PROVIDER.Groq,
    model: "openai/gpt-oss-120b",
    pricePerToken: DEFAULT_PRICING["groq:openai/gpt-oss-120b"],
  },
  {
    id: "groq:openai/gpt-oss-20b",
    name: "GPT OSS 20B",
    provider: MODEL_PROVIDER.Groq,
    model: "openai/gpt-oss-20b",
    pricePerToken: DEFAULT_PRICING["groq:openai/gpt-oss-20b"],
  },
  {
    id: "groq:qwen/qwen3-32b",
    name: "Qwen 3 32B",
    provider: MODEL_PROVIDER.Groq,
    model: "qwen/qwen3-32b",
    pricePerToken: DEFAULT_PRICING["groq:qwen/qwen3-32b"],
  },
];
