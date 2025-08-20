/**
 * trim all string values in an object
 * 
 * @param {Object} object 
 * @returns {Object}
 */
/*
{
    "name": "John Doe",
    "age": 30,
    "street": " 123 Main St ",
    "city": " New York "
}

--->

{   
    "name": "John Doe",
    "age": 30,
    "street": "123 Main St",
    "city": "New York"
}
*/

export const trimAllStringValues = (object) => {
    if(!object || typeof object !== "object"){
        throw new Error("Please provide a valid object");
    };
    for (const key in object) {
        if(typeof object[key] === "string"){
            object[key] = object[key].trim();
        }
        /*
        if(!object[key]){
            delete object[key];
        }
        */
    }
    return object;
};