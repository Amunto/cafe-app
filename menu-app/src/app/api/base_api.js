export async function GET(endpoint){
    console.log("API URL:", process.env.NEXT_PUBLIC_SERVER_API + endpoint);
    const response = await fetch(
        process.env.NEXT_PUBLIC_SERVER_API + endpoint,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
                'Content-Type': 'application/json',
            }
        }
    );

    return await response.json();

}

export async function POST(endpoint, data){
    const response = await fetch(
        process.env.NEXT_PUBLIC_SERVER_API + endpoint,
        {
            method: "POST",
            headers: {
                Accept: "application/json",
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        }
    );

    return await response.json();

}

export async function UPLOAD(endpoint, data){
    const response = await fetch(
        process.env.NEXT_PUBLIC_SERVER_API + endpoint,
        {
            method: "POST",
            headers: {
                Accept: "application/json",
            },
            body: data
        }
    );

    return await response.json();

}