import fxp = require('fast-xml-parser');

const builder = new fxp.XMLBuilder({ ignoreAttributes: false });
const xml: string = builder.build({ greeting: 'hello' });

const entityDecoder: fxp.EntityDecoderOptions = {
    setExternalEntities() {},
    addInputEntities() {},
    reset() {},
    decode: text => text,
    setXmlVersion() {},
};

new fxp.XMLParser({ entityDecoder }).parse(xml);
