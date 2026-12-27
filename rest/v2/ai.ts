/**
 * A text part of a chat message. The text parts of one message are joined with
 * a line break. Audio and file parts are refused.
 */
export interface APIAIChatTextPart {
	type: "text";
	text: string;
}

/**
 * An image of a user message. A request takes at most 3 images, counting every
 * message in it. A GIF is read by its first frame.
 */
export interface APIAIChatImagePart {
	type: "image_url";
	image_url: {
		/** A public `https` link, or a `data:image/<jpeg|png|webp|gif>;base64,...` URL of up to 2 MB. */
		url: string;
	};
}

/** A call to one of your tools, in the OpenAI function-calling format. */
export interface APIAIChatToolCall {
	id: string;
	type: "function";
	function: {
		name: string;
		/** The arguments, as a JSON string. */
		arguments: string;
	};
}

/** One message of a chat, in the OpenAI format. */
export interface APIAIChatMessage {
	role: "system" | "user" | "assistant" | "tool";
	/** A string, or parts: text, joined with a line break, and images, in user messages only. */
	content?: string | (APIAIChatTextPart | APIAIChatImagePart)[];
	/** On an assistant message, the tool calls that the `tool` messages after it answer. */
	tool_calls?: APIAIChatToolCall[];
	/** On a `tool` message, the id of the tool call it answers. Required there. */
	tool_call_id?: string;
}

/**
 * How much the model thinks before it answers. `none`, the default, answers
 * at once, and the other levels raise the reasoning ceiling. The reasoning
 * counts as completion tokens, and its text is never returned.
 */
export type APIAIReasoningEffort =
	"none" | "minimal" | "low" | "medium" | "high";

/**
 * Body of `POST /v2/ai/chat/completions`, the OpenAI-compatible chat
 * completions of the Square Cloud AI Gateway. Any OpenAI SDK works with
 * `https://api.squarecloud.app/v2/ai` as its base URL.
 *
 * The gateway is available on the Standard, Pro and Enterprise plans and
 * needs the `ai:chat` scope. Its errors use the OpenAI shape,
 * {@link APIAIError}, instead of the usual envelope.
 *
 * @see https://docs.squarecloud.app/en/api-reference/ai-gateway
 */
export interface RESTPostAPIAIChatCompletionJSONBody {
	/** Ignored. The response always reports `cubic`. */
	model?: string;
	messages: APIAIChatMessage[];
	/** Your own tools, in the OpenAI function-calling format. */
	tools?: {
		type: "function";
		function: {
			name: string;
			description?: string;
			/** A JSON Schema of the arguments. */
			parameters?: Record<string, unknown>;
		};
	}[];
	/** `auto`, the default, `none`, `required`, or one tool by name. */
	tool_choice?:
		| "auto"
		| "none"
		| "required"
		| { type: "function"; function: { name: string } };
	/** The most completion tokens, clamped to the plan's output ceiling. It wins over `max_tokens`. */
	max_completion_tokens?: number;
	/** The legacy name of `max_completion_tokens`. */
	max_tokens?: number;
	/** From 0 to 2. */
	temperature?: number;
	/** Up to 4 sequences where the model stops. The sequence is not returned. */
	stop?: string | string[];
	/**
	 * `true` answers Server-Sent Events of OpenAI `chat.completion.chunk`
	 * frames that end with `data: [DONE]`, instead of a
	 * {@link RESTPostAPIAIChatCompletionResult}.
	 */
	stream?: boolean;
	stream_options?: {
		/** With `stream`, a last chunk before `[DONE]` carries `usage`. */
		include_usage?: boolean;
	};
	reasoning_effort?: APIAIReasoningEffort;
}

/**
 * Response of `POST /v2/ai/chat/completions` without `stream`, in the OpenAI
 * `chat.completion` shape.
 *
 * @see https://docs.squarecloud.app/en/api-reference/ai-gateway
 */
export interface RESTPostAPIAIChatCompletionResult {
	id: string;
	object: "chat.completion";
	/** When the completion was created, as a Unix timestamp in seconds. */
	created: number;
	model: string;
	choices: {
		index: number;
		message: {
			role: "assistant";
			/** The answer. It can be `null` when the message carries `tool_calls`. */
			content: string | null;
			tool_calls?: APIAIChatToolCall[];
		};
		/**
		 * `tool_calls` when the model calls one of your tools, and `length`
		 * when the answer hit the completion cap or the built-in web search
		 * ran past the plan's budget.
		 */
		finish_reason: "stop" | "length" | "tool_calls";
	}[];
	usage: {
		prompt_tokens: number;
		completion_tokens: number;
		total_tokens: number;
		/** The reasoning share of `completion_tokens`, present when the model reasoned. */
		completion_tokens_details?: { reasoning_tokens: number };
	};
}

/**
 * One question of a decision. `noul` asks yes or no and can describe each
 * side in `criteria` as `{ true, false }`. `choice` picks one of 2 to 32
 * options, given in `criteria` as an object of option name to meaning.
 * `score` picks a level of an ordered scale of 2 to 32 levels, lowest
 * first, given in `criteria` as an array.
 */
export interface APIAIDecisionQuestion {
	type: "noul" | "choice" | "score";
	/** Guidance for the question, as a string or as structured JSON. */
	instructions?: string | Record<string, unknown> | unknown[];
	criteria?: Record<string, unknown> | unknown[];
}

/**
 * Body of `POST /v2/ai/decisions`, which asks the `cubic-decision` model
 * typed questions about `state` and returns one typed answer per question,
 * for classification, routing, moderation, triage or scoring.
 *
 * It shares the chat completions' plans, `ai:chat` scope, limits and token
 * budget, and its errors use the OpenAI shape, {@link APIAIError}. Only
 * text is accepted.
 *
 * @see https://docs.squarecloud.app/en/api-reference/ai-gateway
 */
export interface RESTPostAPIAIDecisionJSONBody {
	/** Ignored. The response always reports `cubic-decision`. */
	model?: string;
	/** The content to evaluate: a non-empty string, or a JSON object or array of context. */
	state: string | Record<string, unknown> | unknown[];
	/**
	 * Up to 16 questions by name. A name holds up to 64 letters, digits,
	 * `_`, `-` and `.`.
	 */
	questions: Record<string, APIAIDecisionQuestion>;
}

/**
 * The answer to one question of a decision. A question the model declines
 * comes back as `{ type: "refusal" }`.
 */
export interface APIAIDecisionAnswer {
	type: "noul" | "choice" | "score" | "refusal";
	/** For `noul`, the probability of yes, from 0 to 1. */
	noul?: number;
	/** For `choice`, the option picked. */
	choice?: string;
	/** For `score`, the number on the scale. */
	score?: number;
	/** How sure the model is, from 0 to 1. */
	confidence?: number;
	/** For `choice` and `score`, the probability of each option or level. */
	probabilities?: Record<string, number>;
	/** For `score`, the name of each level, as the model returns it. */
	legend?: unknown;
}

/**
 * Response of `POST /v2/ai/decisions`.
 *
 * @see https://docs.squarecloud.app/en/api-reference/ai-gateway
 */
export interface RESTPostAPIAIDecisionResult {
	id: string;
	object: "decision";
	/** When the decision was made, as a Unix timestamp in seconds. */
	created: number;
	model: string;
	/** One answer per question, by the question's name. */
	answers: Record<string, APIAIDecisionAnswer>;
	usage: {
		input_tokens: number;
		output_tokens: number;
		total_tokens: number;
	};
}

/**
 * The error body of the AI Gateway routes, in the OpenAI shape. New codes
 * can appear, so handle a code you do not know by its HTTP status.
 *
 * @see https://docs.squarecloud.app/en/api-reference/ai-gateway
 */
export interface APIAIError {
	error: {
		message: string;
		type: string;
		param?: string | null;
		/** A code such as `rate_limit_exceeded`, `invalid_stop` or `invalid_reasoning_effort`. */
		code?: string;
	};
}
