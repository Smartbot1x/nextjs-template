async function demoFunc() {
    const response = await fetch("address");
    if (!response.ok) {
        throw new Error({ message: "Failed to fetch data" });
    }
}
fetch("address")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error))
    .finally(() => console.log("Fetch completed"));