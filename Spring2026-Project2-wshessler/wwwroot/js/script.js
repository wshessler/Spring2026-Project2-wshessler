const apiKey = "8c82fdcd2b82b42e0ad2b245a4726664b76b28ed";

const backgrounds = [
    "https://images.unsplash.com/photo-1649259441622-6d78703f4ea2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dW5pdmVyc2l0eSUyMG9mJTIwYWxhYmFtYXxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1649687064416-63e29e986aea?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dW5pdmVyc2l0eSUyMG9mJTIwYWxhYmFtYXxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1627556704302-624286467c65?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dW5pdmVyc2l0eXxlbnwwfHwwfHx8MA%3D%3D"
];

let bgIndex = 0;

//Pressing Enter in Search Box Performs the Search
$("#query").keypress(function (event) {
    if (event.which == 13) {
        performSearch();
    }
});

//Search Button
$("#searchButton").click(function () {
    performSearch();
});

//Lucky Button
$("#luckyButton").click(function () {
    performSearch(true);
});

//Rotating Background Images
$("#searchEngineName").click(function () {
    bgIndex = (bgIndex + 1) % backgrounds.length;
    $("body").css("background-image", `url(${backgrounds[bgIndex]})`);
});

//Time Button
$("#timeButton").click(function () {
    const now = new Date();
    const formatted =
        now.getHours().toString().padStart(2, '0') + ":" +
        now.getMinutes().toString().padStart(2, '0');

    $("#time").html(`<p> ${formatted} </p>`);
    $("#time").css("visibility", "visible");

    $("#time").dialog();
});

//Search Function
function performSearch(lucky = false) {
    const query = encodeURIComponent($("#query").val().trim());

    if (query == "") {
        return;
    }

    $.ajax({
        url: `https://google.serper.dev/search?q=${query}&apiKey=${apiKey}`,
        method: "GET",

        success: function (data) {
            if (lucky && data.organic.length > 0) {
                window.location.href = data.organic[0].link;
                return;
            }

            displayResults(data);
        },

        error: function () {
            alert("Error retrieving results.");
        }
    });
}

//Displaying Search Results
function displayResults(data) {
    let html = "";

    //Knowledge Graph
    if (data.knowledgeGraph) {
        html += `<div id="knowledge-graph">`;
        html += `<h2> Knowledge Graph </h2>`;
        html += `<p><strong> ${data.knowledgeGraph.title} </strong></p>`;

        if (data.knowledgeGraph.description) {
            html += `<p> ${data.knowledgeGraph.description} </p>`;
        }
        else {
            html += `<p> No description available. </p>`;
        }

        html += `</div>`;
    }
    else {
        html += `<div id="knowlege-graph">`;
        html += `<h2> Knowledge Graph </h2>`;
        html += `<p> No knowledge graph available. </p>`;
        html += `</div>`;
    }

    //Organic Results
    if (data.organic) {

        html += `<h2> Results </h2>`;

        data.organic.forEach(result => {
            html +=
                `<div>
                <a href="${result.link}" target="_blank">
                    ${result.title}
                </a>

                <p> ${result.snippet} </p>
            </div>`;
        });

    }

    //People Also Ask
    if (data.peopleAlsoAsk) {

        html += `<h2> People Also Ask </h2>`;

        data.peopleAlsoAsk.forEach(item => {
            html += `<p> ${item.question} </p>`;
        });

    }

    //Related Searches
    if (data.relatedSearches) {
        html += `<h2> Related Searches </h2>`;

        data.relatedSearches.forEach(item => {
            html += `<p> ${item.query} </p>`;
        });
    }

    $("#searchResults").html(html);
    $("#searchResults").css("visibility", "visible");
}