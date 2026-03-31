export async function GET(endpoint) {
    let response = await fetch(
        process.env.NEXT_PUBLIC_SERVER_API + endpoint,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: "Bearer " + localStorage.getItem("access_token")
            }
        }
    );

    let json = await response.json();

    return json;
}

export async function POST(endpoint, data) {
    let response = await fetch(
        process.env.NEXT_PUBLIC_SERVER_API + endpoint,
        {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: "Bearer " + localStorage.getItem("access_token")
            },
            body: JSON.stringify(data)
        }
    );

    let json = await response.json();

    return json;
}

export async function UPLOAD(endpoint, data){
    let response = await fetch(
        process.env.NEXT_PUBLIC_SERVER_API + endpoint,
        {
            method: "POST",
            headers: {
                Accept: "application/json",
                Authorization: "Bearer " + localStorage.getItem("access_token")
            },
            body: data
        }
    );

    let json = await response.json();

    return json;

}
