// ============================================
// Serverless API - AWS Lambda Style Handler
// Project 3 of 4
// ============================================

exports.handler = async (event) => {

    const method = event.httpMethod || "GET";

    // GET request
    if (method === "GET") {

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                success: true,
                message: "Serverless API is working successfully!",
                data: [
                    {
                        id: 1,
                        name: "Gokul Raj",
                        role: "IT Student"
                    },
                    {
                        id: 2,
                        name: "Cloud Project",
                        role: "Serverless Application"
                    }
                ]
            })
        };
    }


    // POST request
    if (method === "POST") {

        let requestBody = {};

        try {
            requestBody =
                typeof event.body === "string"
                    ? JSON.parse(event.body)
                    : event.body || {};
        } catch (error) {

            return {
                statusCode: 400,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    success: false,
                    message: "Invalid JSON request body"
                })
            };
        }


        return {
            statusCode: 201,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                success: true,
                message: "Data created successfully",
                data: requestBody
            })
        };
    }


    // DELETE request
    if (method === "DELETE") {

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                success: true,
                message: "Data deleted successfully"
            })
        };
    }


    // Unsupported method
    return {
        statusCode: 405,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            success: false,
            message: "Method not allowed"
        })
    };
};