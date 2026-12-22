import { XMLBuilder, XMLParser, type EntityDecoderOptions } from 'fast-xml-parser';

const options = { attributeNamePrefix: '$', ignoreAttributes: false };
const builder = new XMLBuilder({ ...options, format: true });
const xml: string = builder.build({ testsuites: { $name: 'Sample', $tests: 0 } });

const entityDecoder: EntityDecoderOptions | undefined = undefined;
const parser = new XMLParser({ ...options, entityDecoder });
parser.parse(xml);
