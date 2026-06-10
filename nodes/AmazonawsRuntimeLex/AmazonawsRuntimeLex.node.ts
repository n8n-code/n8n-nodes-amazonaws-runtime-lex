import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsRuntimeLex implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Runtime Lex',
		name: 'N8nDevAmazonawsRuntimeLex',
		icon: { light: 'file:./amazonaws-runtime-lex.png', dark: 'file:./amazonaws-runtime-lex.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Amazon Lex offers build and runtime endpoints with APIs. Bots use the runtime API to process user utterances.',
		defaults: { name: 'Amazonaws Runtime Lex' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsRuntimeLexApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
