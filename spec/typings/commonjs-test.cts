import { deepStrictEqual, match } from 'node:assert/strict';
import { XMLBuilder, XMLParser } from 'fast-xml-parser';

const parser = new XMLParser({
    processEntities: { enabled: true, maxTotalExpansions: 50_000 },
    ignoreDeclaration: false,
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
});
const parsed = parser.parse(
    '<?xml version="1.0"?><CustomLabels xmlns="urn:labels"><labels><fullName>Example</fullName><value>One &amp; Two</value></labels></CustomLabels>'
);
deepStrictEqual(parsed, {
    '?xml': { '@_version': '1.0' },
    CustomLabels: {
        '@_xmlns': 'urn:labels',
        labels: { fullName: 'Example', value: 'One & Two' },
    },
});

const builder = new XMLBuilder({
    attributeNamePrefix: '@_',
    ignoreAttributes: false,
    format: true,
    indentBy: '    ',
});
const built = builder.build(parsed);
match(built, /^ {4}<labels>$/m);
deepStrictEqual(parser.parse(built), parsed);
