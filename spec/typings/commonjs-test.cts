import fxp = require('fast-xml-parser');

const xml: string = new fxp.XMLBuilder().build({ message: 'Hello' });
new fxp.XMLParser().parse(xml);
fxp.XMLValidator.validate(xml);

const entityDecoder: fxp.EntityDecoderOptions = {
    setExternalEntities() {},
    addInputEntities() {},
    reset() {},
    decode: (text) => text,
    setXmlVersion() {},
};
new fxp.XMLParser({ entityDecoder }).parse(xml);
