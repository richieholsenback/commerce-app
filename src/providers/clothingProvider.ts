export async function getData() {
  const response = await fetch("https://fakestoreapi.com/products");
  const resData = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return resData;
}

export default getData;
