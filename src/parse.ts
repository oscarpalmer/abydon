import {getString} from '@oscarpalmer/atoms/string';
import {
	EXPRESSION_ABYDON_ATTRIBUTE_FULL,
	EXPRESSION_EVENT_ATTRIBUTE,
	EXPRESSION_WHITESPACE,
} from './constants';
import type {FragmentState} from './models';

// #region Functions

function handleExpression(
	data: FragmentState,
	prefix: string,
	expression: unknown,
	inText: boolean,
): string {
	if (Array.isArray(expression)) {
		if (EXPRESSION_EVENT_ATTRIBUTE.test(prefix.split(EXPRESSION_WHITESPACE).at(-1)!)) {
			return transformExpression(prefix, data.values.push(expression) - 1);
		}

		const {length} = expression;

		let expressions = '';

		for (let index = 0; index < length; index += 1) {
			expressions += handleExpression(data, '', expression[index], inText);
		}

		return `${prefix}${expressions}`;
	}

	if (typeof expression === 'function' || (typeof expression === 'object' && expression != null)) {
		return transformExpression(prefix, data.values.push(expression) - 1);
	}

	const asString = getString(expression);

	if (asString.trim().length === 0) {
		return prefix;
	}

	return inText
		? transformExpression(prefix, data.values.push(asString) - 1)
		: `${prefix}${asString}`;
}

export function parse(data: FragmentState): string {
	if (data.template != null) {
		return data.template;
	}

	const {length} = data.strings;

	data.template = '';

	let inText = true;

	for (let index = 0; index < length; index += 1) {
		const prefix = data.strings[index];

		const open = prefix.lastIndexOf('<');
		const close = prefix.lastIndexOf('>');

		if (open !== close) {
			inText = close > open;
		}

		data.template += handleExpression(data, prefix, data.expressions[index], inText);
	}

	data.template = data.template.replaceAll(EXPRESSION_ABYDON_ATTRIBUTE_FULL, transformAttribute);

	data.expressions = [];
	data.strings = [];

	return data.template;
}

function transformAttribute(_: string, name: string, index: string): string {
	return `abydon-${name}="abydon.${index}"`;
}

function transformExpression(prefix: string, index: number): string {
	return `${prefix}<!--abydon.${index}-->`;
}

// #endregion
