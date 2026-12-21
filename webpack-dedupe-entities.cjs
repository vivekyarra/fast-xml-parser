module.exports = function (source) {
    // @nodable/entities 2.1.0 defines the same euro entry twice in CURRENCY.
    return source.replace(/(  euro: '€',\r?\n  dollar: '\$',\r?\n)  euro: '€',\r?\n/, '$1');
};
