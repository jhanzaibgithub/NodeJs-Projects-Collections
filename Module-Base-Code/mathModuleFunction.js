// add and minus function is a module 
function add(a, b) {
    return (a + b);
}

function minus(a, b) {
    return (a - b);
}

// module.expots => this is use to export module which in this file to
//  access this function publically any where in this prroject
module.exports = {
    add,
    minus,
};