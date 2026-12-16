const API_URL = "https://dummyjson.com/products";

const GetData = async (page = 0, limit = 10, category = "", search = "") => {
  try {
    const skip = page * limit;
    let url = "";
    if (search.trim()) {
      url = `${API_URL}/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`;
    } else if (category) {
      url = `${API_URL}/category/${category}?limit=${limit}&skip=${skip}`;
    } else {
      url = `${API_URL}?limit=${limit}&skip=${skip}`;
    }
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.status}`);
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
export default GetData;
