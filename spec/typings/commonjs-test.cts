import fxp = require('fast-xml-parser');

const xml: string = new fxp.XMLBuilder().build({ message: 'Hello' });
const parsed = new fxp.XMLParser().parse(xml);
const validation = fxp.XMLValidator.validate(xml);

console.log(parsed, validation);
