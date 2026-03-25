// getting elements from the HTML document
let compareBtn = document.getElementById("compare-btn");
let clearBtn = document.getElementById("clear-btn");
let result = document.getElementById("result");

//Compares the area texts.
compareBtn.addEventListener("click", function () {
    let expected = document.getElementById("expected").value.trim();
    let actual = document.getElementById("actual").value.trim();
    result.innerHTML = "";

    // split into lines
    let expectedLines = expected.split("\n");
    let actualLines = actual.split("\n");

    // create ordered list
    let ol = document.createElement("ol");
    ol.id = "differences";
    let differences = false;

    // compare line by line
    for (let i = 0; i < Math.max(expectedLines.length, actualLines.length); i++) {
        if (expectedLines[i] !== actualLines[i]) {
            differences = true;
            let li = document.createElement("li");
            li.textContent = `Line ${i + 1}: < ${expectedLines[i] || ""} > ${actualLines[i] || ""}`;
            ol.appendChild(li);
        }
    }

    // check lengths
    if (expectedLines.length !== actualLines.length) {
        differences = true;
        let li = document.createElement("li");
        li.textContent = `Lengths differ: < ${expectedLines.length}, > ${actualLines.length}`;
        ol.appendChild(li);
    }

    // show result
    if (differences) {
        ol.className = "change";
        let header = document.createElement("li");
        header.textContent = "Texts are different";
        ol.insertBefore(header, ol.firstChild);
    } else {
        ol.className = "nochange";
        let li = document.createElement("li");
        li.textContent = "No differences found";
        ol.appendChild(li);
    }

    result.appendChild(ol);
});

// clearing the areas
clearBtn.addEventListener("click", function () {
    document.getElementById("expected").value = "";
    document.getElementById("actual").value = "";
    result.innerHTML = "";
});
