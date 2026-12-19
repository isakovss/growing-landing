import { base, requestJSON } from "./api.js";

// Запускается вручную из консоли, отдельно от сайта.
export async function runDemo() {
    for (const method of ["GET", "POST", "PUT", "PATCH", "DELETE"]) {
        const url = base + (method === "POST" ? "/posts" : "/posts/1");
        const options = { method };
        if (["POST", "PUT", "PATCH"].includes(method)) {
            const post = method === "PATCH" ? { title: "Updated" }
                : { title: "Growing Landing", body: "Lab 15", userId: 1 };
            options.headers = { "Content-Type": "application/json" };
            options.body = JSON.stringify(post);
        }
        try {
            console.log(method, await requestJSON(url, options));
        } catch (error) {
            console.error(method, error.message);
        }
    }
}
