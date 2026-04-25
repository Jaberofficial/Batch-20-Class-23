

let number1 = 20;
let number2 = 10;

let result = number1 + number2;

let headingTag1 = document.createElement('h1'); // <h1> </h1>
headingTag1.innerHTML = "The Result is = " + result; //<h1>This is h1 Tag From Javascript</h1>

//document.body.append(headingTag1);
//document.body.prepend(headingTag1);


//let bTag = document.querySelector('#btag');
//document.body.insertBefore(headingTag1, bTag);

let testDiv = document.querySelector('#testdiv');
document.body.insertBefore(headingTag1, testDiv);

let spanTag = document.createElement('span');
spanTag.innerHTML = "Hello World ";

let testSection = document.querySelector('#testSection');
let bTag = document.querySelector('#testB');
// testSection.insertBefore(spanTag, bTag);
//testSection.prepend(spanTag);
//testSection.append(spanTag);

let sectionHtag = document.querySelector('#sectionHtag');
testSection.insertBefore(spanTag, sectionHtag);

