// #region Variables

export const ARRAY_COMPARISON_ADDED = 'added';

export const ARRAY_COMPARISON_DISSIMILAR = 'dissimilar';

export const ARRAY_COMPARISON_REMOVED = 'removed';

export const ATTRIBUTE_CLASS_PREFIX_LENGTH: number = 'class.'.length;

export const ATTRIBUTE_NAME_DELIMITER = '.';

export const CHANGE_INPUTS: Set<string> = new Set(['checkbox', 'radio']);

export const EVENT_CHANGE = 'change';

export const EVENT_INPUT = 'input';

export const EVENT_SUBMIT = 'submit';

export const EVENT_DEFAULTS: Record<string, string> = {
	A: 'click',
	BUTTON: 'click',
	DETAILS: 'toggle',
	FORM: EVENT_SUBMIT,
	SELECT: EVENT_CHANGE,
	TEXTAREA: EVENT_INPUT,
};

export const EVENT_ON_VALUE = 'on';

export const EVENT_OPTIONS_DELIMITER = ':';

export const EXPRESSION_ABYDON_ATTRIBUTE_FULL: RegExp =
	/(?<![\w.:@-])(@?[\w.-]+(?::[a-z:]+)?)="<!--abydon\.(\d+)-->"/g;

export const EXPRESSION_ABYDON_ATTRIBUTE_PREFIX: RegExp = /^abydon-/;

export const EXPRESSION_ABYDON_CONTENT: RegExp = /^abydon\.(\d+)$/;

export const EXPRESSION_ATTRIBUTE_CLASS: RegExp = /^class\./;

export const EXPRESSION_ATTRIBUTE_STYLE_FULL: RegExp = /^style\.([\w-]+)(?:\.([\w-]+))?$/;

export const EXPRESSION_ATTRIBUTE_STYLE_PREFIX: RegExp = /^style\./;

export const EXPRESSION_ATTRIBUTE_STYLE_VARIABLE: RegExp = /^style\.--/;

export const EXPRESSION_EVENT_ATTRIBUTE: RegExp = /^@([\w-]+)(?::([a-z:]+))?="$/i;

export const EXPRESSION_EVENT_NAME: RegExp = /^@?([\w-]+)(?::([a-z:]+))?$/i;

export const EXPRESSION_EVENT_OPTIONS_ACTIVE: RegExp = /^a(?:ctive)?$/i;

export const EXPRESSION_EVENT_OPTIONS_CAPTURE: RegExp = /^c(?:apture)?$/i;

export const EXPRESSION_EVENT_OPTIONS_ONCE: RegExp = /^o(?:nce)?$/i;

export const EXPRESSION_EVENT_PREFIX: RegExp = /^@/;

export const EXPRESSION_TEXTAREA_VALUE: RegExp = /(?:<|&lt;)!--abydon\.(\d+)--(?:>|&gt;)/;

export const EXPRESSION_WHITESPACE: RegExp = /\s+/g;

export const MESSAGE_FRAGMENT_VALUE =
	'Fragment template must be a string or a template strings array';

export const MESSAGE_FRAGMENTS_FRAGMENT_RESULT =
	'Fragment function must return a Fragment instance';

export const MESSAGE_FRAGMENTS_FRAGMENT_TYPE = 'Fragment handler must be a function';

export const MESSAGE_FRAGMENTS_IDENTIFIER_RESULT_DUPLICATE = "Duplicate identifier found: '<>'";

export const MESSAGE_FRAGMENTS_IDENTIFIER_RESULT_TYPE = 'Identifier cannot be null or undefined';

export const MESSAGE_FRAGMENTS_IDENTIFIER_TYPE = 'Identifier handler must be a function';

export const MESSAGE_FRAGMENTS_VALUE = 'Fragments array must be a reactive array';

export const NAME_FRAGMENT = 'fragment';

export const NAME_FRAGMENTS = 'fragments';

export const PROPERTY_IDENTIFIER = 'identifier';

export const PROPERTY_VALUE = 'value';

export const SYMBOL: unique symbol = Symbol('abydon');

export const TEMPLATE_ITEM = '<>';

export const VALUE_TRUE = 'true';

// #endregion
