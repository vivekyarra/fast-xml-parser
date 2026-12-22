import { XMLBuilder, XMLParser } from 'fast-xml-parser';

const builder = new XMLBuilder({
    format: true,
    attributeNamePrefix: '$',
    ignoreAttributes: false,
});
const xml: string = builder.build({ testsuite: { $name: 'example', testcase: ['passes'] } });

const parser = new XMLParser({ attributeNamePrefix: '$', ignoreAttributes: false });
parser.parse(xml);
