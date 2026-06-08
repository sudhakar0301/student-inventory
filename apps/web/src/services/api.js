const headers = {
    'Content-Type': 'application/json',
};

export async function apiGet(path) {
    const response = await fetch(path, { headers });
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }
    return response.json();
}

export async function apiSend(path, method, body) {
    const response = await fetch(path, {
        method,
        headers,
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}
