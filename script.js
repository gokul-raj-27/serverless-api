// ============================================
// Serverless API Dashboard
// Project 3 of 4
// ============================================


// Get HTML elements
const methodButtons =
    document.querySelectorAll(".method-btn");

const methodBadge =
    document.getElementById("methodBadge");

const postSection =
    document.getElementById("postSection");

const sendBtn =
    document.getElementById("sendBtn");

const responseBox =
    document.getElementById("responseBox");

const responseStatus =
    document.getElementById("responseStatus");

const nameInput =
    document.getElementById("nameInput");

const roleInput =
    document.getElementById("roleInput");


// Current selected method
let selectedMethod = "GET";


// ============================================
// Method Selection
// ============================================

methodButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active state
        methodButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Add active state
        button.classList.add("active");

        // Get selected method
        selectedMethod =
            button.dataset.method;

        // Update badge
        methodBadge.textContent =
            selectedMethod;


        // Show POST inputs only for POST
        if (selectedMethod === "POST") {

            postSection.style.display =
                "grid";

        } else {

            postSection.style.display =
                "none";
        }

    });

});


// ============================================
// Send API Request
// ============================================

sendBtn.addEventListener("click", function () {

    let response;


    // GET
    if (selectedMethod === "GET") {

        response = {

            statusCode: 200,

            success: true,

            message:
                "Serverless API is working successfully!",

            data: [

                {
                    id: 1,

                    name: "Gokul Raj",

                    role: "IT Student"
                },

                {
                    id: 2,

                    name: "Cloud Project",

                    role:
                        "Serverless Application"
                }

            ]

        };

    }


    // POST
    else if (selectedMethod === "POST") {

        const name =
            nameInput.value.trim();

        const role =
            roleInput.value.trim();


        if (name === "" || role === "") {

            responseStatus.textContent =
                "400 Bad Request";

            responseStatus.style.color =
                "#fca5a5";

            responseBox.textContent =
                JSON.stringify({

                    success: false,

                    message:
                        "Please enter both name and role."

                }, null, 4);

            return;
        }


        response = {

            statusCode: 201,

            success: true,

            message:
                "Data created successfully",

            data: {

                id: Date.now(),

                name: name,

                role: role

            }

        };

    }


    // DELETE
    else if (selectedMethod === "DELETE") {

        response = {

            statusCode: 200,

            success: true,

            message:
                "Data deleted successfully"

        };

    }


    // Display response
    responseStatus.textContent =
        response.statusCode +
        " " +
        getStatusText(response.statusCode);

    responseStatus.style.color =
        "#86efac";


    responseBox.textContent =
        JSON.stringify(
            response,
            null,
            4
        );

});


// ============================================
// HTTP Status Text
// ============================================

function getStatusText(statusCode) {

    const statuses = {

        200: "OK",

        201: "Created",

        400: "Bad Request",

        405: "Method Not Allowed"

    };

    return statuses[statusCode] ||
        "Response";

}